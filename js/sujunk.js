// Telefone: vieno veikėjo smulkias dalis (žvynus, spyglius, sagas, ragus) sujungiame į kelis kūnus, kad vaizdo plokštei reikėtų kelis kartus mažiau nurodymų.
// Tikrosios dalys lieka ir juda kaip judėjusios, tik nepiešiamos atskirai: kiekviena tampa sujungto kūno „kaulu“. Jei dalis pakeičia spalvą ar formą, grupė vėl išskiriama.
const SUJUNKTA = { matyta: new WeakSet(), grupes: [], medziagos: new Map(), mazas: .22 }; // mazas – mažesnės už tiek metrų dalys šešėlio nemeta
const JNG_K = new THREE.Matrix4(), JNG_V = new THREE.Vector3(), JNG_B = new THREE.Box3(), JNG_N = new THREE.Vector3();

function jungimoZenklas(o) { // tik vienodai atrodančias dalis galima jungti
  const m = o.material, g = o.geometry; if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || Array.isArray(m) || m.transparent || m.alphaToCoverage || m.isShaderMaterial || m.wireframe || !m.color || !m.depthWrite || !m.depthTest || o.renderOrder || o.customDepthMaterial || o.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender || o.layers.mask !== 1 || !g.attributes.normal || g.morphAttributes.position || g.drawRange.count !== Infinity || Object.keys(g.attributes).some(k => !['position', 'normal', 'uv', 'color', 'skinIndex', 'skinWeight'].includes(k))) return null;
  const zinoma = m.userData.zenklas && m.userData.zenkloF === m.onBeforeCompile || m.onBeforeCompile === THREE.Material.prototype.onBeforeCompile;
  return [zinoma ? m.type + (m.userData.zenklas || '') : m.uuid, m.roughness, m.metalness, m.envMapIntensity, m.side, m.flatShading, m.fog, m.toneMapped, m.alphaTest, m.opacity, m.blending, m.map && m.map.uuid, m.emissiveMap && m.emissiveMap.uuid, m.normalMap && m.normalMap.uuid, m.emissive && m.emissive.getHex(), m.emissiveIntensity, o.castShadow, o.receiveShadow].join();
}
const daliesBusena = m => `${m.color.getHex()},${m.emissive ? m.emissive.getHex() : 0},${m.emissiveIntensity},${m.opacity},${m.transparent},${m.visible},${m.map ? m.map.uuid : ''}`;

function jungtaMedziaga(zenklas, m) {
  let c = SUJUNKTA.medziagos.get(zenklas); if (c) return c; c = m.clone(); c.color.set(0xffffff); c.vertexColors = true; const raktas = m.customProgramCacheKey() + 'jungta', senas = m.onBeforeCompile;
  c.onBeforeCompile = (s, r) => { senas.call(m, s, r); if (s.vertexShader.includes('zP = position; zN = normal;')) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 zvP, zvN;').replace('zP = position; zN = normal;', 'zP = zvP; zN = zvN;').replace(/vec3 zs = vec3\(length\(modelMatrix[^\n]*\n?/, '\n'); };
  c.customProgramCacheKey = () => raktas; SUJUNKTA.medziagos.set(zenklas, c); return c;
}

function sujunkGrupe(g, zenklas, O) { // O – dalys, kurios taps vienu kūnu
  let n = 0, ni = 0; for (const o of O) { n += o.geometry.attributes.position.count; ni += o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count; }
  const F = k => new Float32Array(n * k), P = F(3), N = F(3), C = F(3), U = F(2), ZP = F(3), ZN = F(3), KI = new Uint16Array(n * 4), KS = F(4), id = n > 65535 ? new Uint32Array(ni) : new Uint16Array(ni), inv = [], G0 = new THREE.Matrix4().copy(g.matrixWorld).invert(); let v = 0, q = 0, R = 0;
  O.forEach((o, b) => {
    const a = o.geometry.attributes, m = o.material, S = [o.scale.x, o.scale.y, o.scale.z].map(s => Math.abs(s) < 1e-4 ? 1 : Math.abs(s)), dyd = (m.userData.zenklas || '').includes('"dyd":1'), E = o.matrixWorld.elements, W = dyd ? [Math.hypot(E[0], E[1], E[2]), Math.hypot(E[4], E[5], E[6]), Math.hypot(E[8], E[9], E[10])].map(s => s || 1) : [1, 1, 1], c = m.color, k = a.position.count;
    for (let i = 0; i < k; i++) { const j = (v + i) * 3, p = [a.position.getX(i), a.position.getY(i), a.position.getZ(i)], e = [a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i)];
      const l = Math.hypot(e[0] / S[0], e[1] / S[1], e[2] / S[2]) || 1, lz = Math.hypot(e[0] / W[0], e[1] / W[1], e[2] / W[2]) || 1; for (let x = 0; x < 3; x++) { P[j + x] = p[x] * S[x]; N[j + x] = e[x] / S[x] / l; ZP[j + x] = p[x] * W[x]; ZN[j + x] = e[x] / W[x] / lz; }
      const sp = m.vertexColors && a.color; C[j] = c.r * (sp ? a.color.getX(i) : 1); C[j + 1] = c.g * (sp ? a.color.getY(i) : 1); C[j + 2] = c.b * (sp ? a.color.getZ(i) : 1); if (a.uv) { U[(v + i) * 2] = a.uv.getX(i); U[(v + i) * 2 + 1] = a.uv.getY(i); } KI[(v + i) * 4] = b; KS[(v + i) * 4] = 1; }
    const I = o.geometry.index, kiek = I ? I.count : k, apv = JNG_K.multiplyMatrices(G0, o.matrixWorld).determinant() < 0; for (let i = 0; i < kiek; i += 3) { const t = [0, apv ? 2 : 1, apv ? 1 : 2]; for (const x of t) id[q++] = v + (I ? I.getX(i + x) : i + x); }
    v += k; inv.push(new THREE.Matrix4().makeScale(1 / S[0], 1 / S[1], 1 / S[2])); if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); const bs = o.geometry.boundingSphere; o.userData.jR = (bs.radius + bs.center.length()) * o.matrixWorld.getMaxScaleOnAxis(); R = Math.max(R, o.userData.jR);
  });
  const f = new THREE.BufferGeometry(), A = (k, s, d) => f.setAttribute(k, new THREE.BufferAttribute(d, s)); A('position', 3, P); A('normal', 3, N); A('color', 3, C); A('zvP', 3, ZP); A('zvN', 3, ZN); A('skinIndex', 4, KI); A('skinWeight', 4, KS); if (O[0].material.map) A('uv', 2, U); f.setIndex(new THREE.BufferAttribute(id, 1));
  const kunas = new THREE.SkinnedMesh(f, jungtaMedziaga(zenklas, O[0].material)), sk = new THREE.Skeleton(O, inv), j = { g, kunas, O, R, busenos: new Map(), formos: O.map(o => o.geometry), med: O.map(o => o.material), blogai: false }; for (const m of j.med) j.busenos.set(m, daliesBusena(m));
  sk.skaiciuok = () => { const D = sk.boneMatrices; for (let i = 0; i < O.length; i++) if (!j.matosi[i]) D.fill(0, i * 16, i * 16 + 16); else JNG_K.multiplyMatrices(O[i].matrixWorld, inv[i]).toArray(D, i * 16); };
  j.matosi = new Uint8Array(O.length); kunas.castShadow = O.some(o => o.castShadow && o.userData.jR > SUJUNKTA.mazas); kunas.receiveShadow = O[0].receiveShadow; kunas.boundingSphere = new THREE.Sphere(); kunas.userData.jungtas = 1; kunas.matrixAutoUpdate = false; g.add(kunas); kunas.updateMatrixWorld(true); kunas.bind(sk, new THREE.Matrix4()); for (const o of O) o.layers.mask = 0; SUJUNKTA.grupes.push(j); return j;
}
function isskirk(j) { for (const o of j.O) o.layers.mask = 1; j.kunas.removeFromParent(); j.kunas.geometry.dispose(); j.kunas.skeleton.dispose(); }

function sujunkNaujus() { // suranda naujai atsiradusius veikėjus; kviečiama tik kraunant, nes jungimas žaidžiant trumpam sustabdytų vaizdą
  for (const T of [scena, pasaulis.grupe]) if (T) for (const g of T.children) {
    if (SUJUNKTA.matyta.has(g) || g === pasaulis.grupe) continue; SUJUNKTA.matyta.add(g); g.traverse(o => { if (o.isInstancedMesh && !o.geometry.userData.luobas) o.geometry = luobas(o.geometry); }); if (!g.children.length) continue; g.updateWorldMatrix(true, true); const Z = new Map();
    g.traverse(o => { if (!o.isMesh) return; const z = jungimoZenklas(o); if (z === null) return; if (!Z.has(z)) Z.set(z, []); Z.get(z).push(o); }); for (const [z, O] of Z) for (let i = 0; i < O.length; i += 200) { const D = O.slice(i, i + 200); if (D.length > 1) sujunkGrupe(g, z, D); }
  }
}
function tikrinkJungtis() { // kas matosi, kas pasikeitė ir kur dabar yra sujungtas kūnas
  const L = SUJUNKTA.grupes; for (let i = L.length - 1; i >= 0; i--) {
    const j = L[i], g = j.g; let t = g; while (t.parent) t = t.parent; if (t !== scena) { if (j.nera = (j.nera || 0) + 1, j.nera > 400) { isskirk(j); SUJUNKTA.matyta.delete(g); L.splice(i, 1); } continue; } j.nera = 0; if (!g.visible) continue;
    JNG_B.makeEmpty(); let blogai = false; for (const [m, b] of j.busenos) if (daliesBusena(m) !== b) blogai = true;
    for (let k = 0; k < j.O.length && !blogai; k++) { const o = j.O[k]; if (o.geometry !== j.formos[k] || o.material !== j.med[k]) { blogai = true; break; } let q = o, mato = 1; while (q && q !== g) { if (!q.visible) { mato = 0; } q = q.parent; } if (!q) mato = 0; j.matosi[k] = mato; if (mato) { const e = o.matrixWorld.elements; JNG_B.expandByPoint(JNG_V.set(e[12], e[13], e[14])); } }
    if (blogai) { isskirk(j); L.splice(i, 1); continue; }
    j.kunas.visible = !JNG_B.isEmpty(); if (!j.kunas.visible) continue; const s = j.kunas.boundingSphere; JNG_B.getCenter(s.center); const M = g.matrixWorld.getMaxScaleOnAxis() || 1; s.radius = (JNG_B.getSize(JNG_N).length() / 2 + j.R * 1.6 + .6) / M; g.worldToLocal(s.center);
  }
}

// ----- Kaulai: jų vietas vaizdo plokštei nusiunčiame prieš piešdami ir tik tada, kai jos pasikeitė. Siunčiant piešimo viduryje telefonas kaskart sustoja, ir vaizdas stringa -----
const KAULAI = { nr: 0, F: new THREE.Frustum(), toli: 56 }; // toli – arčiau šio atstumo kaulai reikalingi ir šešėliams
{ const tikras = THREE.Skeleton.prototype.update; THREE.Skeleton.prototype.update = function () { if (arTelefone && this.nr === KAULAI.nr) return; this.skaiciuok ? this.skaiciuok() : tikras.call(this); if (this.skaiciuok && this.boneTexture) this.boneTexture.needsUpdate = true; }; }
function paruoskKaulus() {
  KAULAI.nr++; KAULAI.F.setFromProjectionMatrix(JNG_K.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse)); const C = saule.target.position;
  scena.traverseVisible(o => {
    if (!o.isSkinnedMesh || !o.layers.mask || o.skeleton.nr === KAULAI.nr) return; const e = o.matrixWorld.elements; if (o.frustumCulled && !(o.castShadow && Math.hypot(e[12] - C.x, e[14] - C.z) < KAULAI.toli) && !KAULAI.F.intersectsObject(o)) return;
    const s = o.skeleton; if (!s.boneTexture) s.computeBoneTexture(); const t = s.boneTexture, versija = t.version; s.update(); s.nr = KAULAI.nr; const M = s.boneMatrices, S = s.siusta; let kinta = !S; if (S) for (let i = 0; i < S.length; i++) if (S[i] !== M[i]) { kinta = true; break; }
    if (!kinta) { t.version = versija; return; } if (S) S.set(M.subarray(0, S.length)); else s.siusta = M.slice(0, s.bones.length * 16); piesejas.initTexture(t);
  });
}
