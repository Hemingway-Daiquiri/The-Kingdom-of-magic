// Kad žaidimas nestrigtų: nepiešiame to, ko nesimato, o silpnesniame įrenginyje patys parenkame lengvesnį vaizdą.
const GREITIS = {
  kadrai: 60,        // daugiausia vaizdų per sekundę kompiuteryje
  kadraiTel: 60,     // daugiausia vaizdų per sekundę telefone: einant rečiau piešiamas vaizdas atrodo trūkčiojantis
  kadraiSilpnam: 30, // jei telefonas 60 nespėja: geriau lygiai 30 negu tai 60, tai 40
  kadraiRamu: 30,    // kompiuteryje, kai nieko nevyksta
  kadraiRamuTel: 30, // telefone, kai nieko nevyksta: pradžios ekranas, pokalbis, žemėlapis arba niekas nespaudžia
  ramuPo: 8,         // po kiek sekundžių be paspaudimų laikome, kad nieko nevyksta
  norime: .83,       // kokios dalies tų vaizdų būtinai norime; jei mažiau – vaizdą palengviname
  matuojame: 1.5,    // kiek sekundžių matuojame prieš spręsdami
  taskuKomp: 4.2e6,  // daugiausia taškelių ekrane kompiuteryje
  taskuTel: .8e6,    // daugiausia taškelių ekrane telefone ir planšetėje
  ryskumasTel: 1.25, // daugiausia taškelių vienam ekrano taškui telefone
  // Vaizdo lygiai: kiek ryškus, kas kiek vaizdų atnaujinami šešėliai, kiek piešiama kailio ir tolimos žolės
  lygiai: [{ r: 1, s: 1, k: 1, z: 1 }, { r: .85, s: 2, k: 1, z: .75 }, { r: .72, s: 2, k: .6, z: .5 }, { r: .6, s: 3, k: .5, z: .4 }, { r: .5, s: 4, k: .35, z: .3 }],
  lygiaiTel: [{ r: 1, s: 1, k: 1, z: .75 }, { r: .87, s: 1, k: .6, z: .6 }, { r: .75, s: 1, k: .6, z: .5 }, { r: .65, s: 2, k: .5, z: .4 }, { r: .55, s: 2, k: .35, z: .3 }] // tas pats telefone
};
const arTelefone = matchMedia('(pointer: coarse)').matches, LYGIO_VIETA = arTelefone ? 'vaizdo-lygis-tel' : 'vaizdo-lygis', LYGIAI = arTelefone ? GREITIS.lygiaiTel : GREITIS.lygiai;
let vaizdoLygis = 0, kadroNr = 0, pauzePiesti = false;
try { vaizdoLygis = Math.min(3, Math.max(0, +localStorage.getItem(LYGIO_VIETA) || 0)); } catch (e) { /* naršyklė neleidžia saugoti */ }
const lygisDabar = () => LYGIAI[vaizdoLygis];
function ryskumas() { const t = arTelefone ? GREITIS.taskuTel : GREITIS.taskuKomp; return Math.max(.6, Math.min(devicePixelRatio || 1, arTelefone ? GREITIS.ryskumasTel : 2, Math.sqrt(t / Math.max(1, innerWidth * innerHeight))) * lygisDabar().r); }

// Jei palengvinus vaizdą greičiau netapo, vadinasi, stabdo ne vaizdas (pvz., telefonas taupo bateriją) – grąžiname gražesnį
let grMatuota = 0, grKadru = 0, grBuvo = 0, grRamu = 0, grPalauk = 0, grKilo = 0, grLetai = false; // grLetai – telefonas nespėja, todėl piešiame rečiau, bet lygiai
const kadruTelefone = () => grLetai ? GREITIS.kadraiSilpnam : GREITIS.kadraiTel;
function keiskLygi(n) { vaizdoLygis = n; try { localStorage.setItem(LYGIO_VIETA, n); } catch (e) { /* naršyklė neleidžia saugoti */ } dydis(); }
function saugokGreiti(dt) { // dt – tikras laikas tarp vaizdų
  if (document.hidden || dt <= 0 || dt > .4 || keliauja || pauzePiesti || arRamu()) { grMatuota = grKadru = 0; return; }
  grMatuota += dt; grKadru++; if (grMatuota < GREITIS.matuojame) return;
  const N = arTelefone ? kadruTelefone() : GREITIS.kadrai, g = grKadru / grMatuota; grMatuota = grKadru = 0; if (grPalauk > 0) { grPalauk--; return; }
  if (grBuvo) { const b = grBuvo; grBuvo = 0; if (g < b * 1.07 && vaizdoLygis > 0) { if (arTelefone && !grLetai) grLetai = true; else grPalauk = 30; return keiskLygi(vaizdoLygis - 1); } }
  if (arTelefone && !grLetai && g < N * GREITIS.norime && vaizdoLygis > 1) { grLetai = true; return; }
  if (g < N * GREITIS.norime && vaizdoLygis < LYGIAI.length - 1) { grBuvo = g; grRamu = 0; return keiskLygi(Math.min(LYGIAI.length - 1, vaizdoLygis + (g < N * .4 ? 2 : 1))); }
  grRamu = g > N * .95 ? grRamu + 1 : 0; if (vaizdoLygis > 0 && grRamu > (arTelefone ? 60 : 12) && grKilo < (arTelefone ? 1 : 2)) { grKilo++; grRamu = 0; keiskLygi(vaizdoLygis - 1); } // viskas lekia – pabandome gražiau
}

// ----- Ko nesimato, to nepiešiame -----
function ribok(o) { const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); o.boundingSphere = new THREE.Sphere(g.boundingSphere.center.clone(), g.boundingSphere.radius * 1.5 + .6); o.frustumCulled = true; } // atsarga, nes figūros juda
const SODINIAI = []; // medžiai, žolė, akmenys
const GR_R = new THREE.Sphere(), GR_F = new THREE.Frustum(), GR_M = new THREE.Matrix4(), GR_K = new THREE.Matrix4();
function luobas(g) { // tie patys taškai, bet savas „lapas“ – tada vaizdo plokštei nereikia kiekvieną kartą aiškinti, kur jie padėti
  const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.index = g.index; q.boundingSphere = g.boundingSphere; q.userData.luobas = g; return q;
}
function ismeskLuoba(q) { q.attributes = {}; q.index = null; q.dispose(); } // pačių taškų netrina, nes jais naudojasi kiti
const SKLYPAS = 16; // žolės lopinėlio dydis metrais
function sodinys(o) { // o – daug vienodų dalykų; žolę suskirstome lopinėliais, o medžius atrenkame po vieną
  const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const r = g.boundingSphere.radius + g.boundingSphere.center.length(); o.geometry = luobas(g); SODINIAI.push({ o, r, seselis: o.castShadow, visi: null, n: o.count }); return o;
}
function paruoskSodini(s) { // pirmą kartą: įsimena visas vietas
  const o = s.o, A = o.instanceMatrix.array, n = s.n; s.visi = A.slice(0, n * 16); s.d = new Float32Array(n); for (let i = 0; i < n; i++) s.d[i] = Math.hypot(A[i * 16 + 4], A[i * 16 + 5], A[i * 16 + 6]); for (let i = 0; i < n; i++) s.d[i] = Math.max(s.d[i], Math.hypot(A[i * 16], A[i * 16 + 1], A[i * 16 + 2])) * s.r;
  if (n > 400) { const L = new Map(); for (let i = 0; i < n; i++) { const k = Math.floor(A[i * 16 + 12] / SKLYPAS) * 1000 + Math.floor(A[i * 16 + 14] / SKLYPAS); if (!L.has(k)) L.set(k, []); L.get(k).push(i); }
    s.lop = [...L.values()].map(I => { const q = new THREE.InstancedMesh(luobas(o.geometry), o.material, I.length), B = new THREE.Box3(), P = new THREE.Vector3(); I.forEach((i, j) => { q.instanceMatrix.array.set(s.visi.subarray(i * 16, i * 16 + 16), j * 16); B.expandByPoint(P.fromArray(s.visi, i * 16 + 12)); }); const c = B.getCenter(new THREE.Vector3()), R = B.getSize(P).length() / 2 + s.r * 2; q.boundingSphere = new THREE.Sphere(c, R); q.castShadow = o.castShadow; q.receiveShadow = o.receiveShadow; q.customDepthMaterial = o.customDepthMaterial; q.frustumCulled = true; q.matrixAutoUpdate = false; o.parent.add(q); return { q, n: I.length, c, R }; }); o.visible = false; }
  else o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
}
function atrinkMatomus() {
  kamera.updateMatrixWorld(); GR_M.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse); const juda = !GR_M.equals(GR_K) || SODINIAI.some(s => !s.visi) || SODINIAI.lygis !== vaizdoLygis; if (!juda) return; GR_K.copy(GR_M); SODINIAI.lygis = vaizdoLygis; GR_F.setFromProjectionMatrix(GR_M); const K = kamera.position, z = lygisDabar().z;
  for (const s of SODINIAI) {
    if (!s.visi) paruoskSodini(s);
    if (s.lop) { for (const l of s.lop) { const d = l.c.distanceTo(K) - l.R; l.q.count = Math.ceil(l.n * (d < 18 ? Math.min(1, z + .25) : d < 40 ? z : z * .6)); } continue; } // toli žolės mažiau – ten ji vis tiek susilieja
    const A = s.o.instanceMatrix.array, V = s.visi; let m = 0, kinta = false;
    for (let i = 0; i < s.n; i++) { const k = i * 16; GR_R.center.set(V[k + 12], V[k + 13], V[k + 14]); GR_R.radius = s.d[i] + (s.seselis ? 5 : .5); if (!GR_F.intersectsSphere(GR_R)) continue; const q = m++ * 16; if (A[q + 12] !== V[k + 12] || A[q + 14] !== V[k + 14] || A[q + 13] !== V[k + 13]) { A.set(V.subarray(k, k + 16), q); kinta = true; } }
    s.o.count = m; s.o.visible = m > 0; if (kinta) s.o.instanceMatrix.needsUpdate = true;
  }
}

// ----- Piešimas -----
function piesk() {
  if (pauzePiesti) return; kadroNr++; const S = piesejas.shadowMap, l = lygisDabar(); S.autoUpdate = false; if (kadroNr % l.s === 0) S.needsUpdate = true;
  if (arTelefone) scena.updateMatrixWorld(); paruoskLengvus(); atrinkMatomus(); if (arTelefone) { paruoskKaulus(); scena.matrixWorldAutoUpdate = false; } piesejas.render(scena, kamera); scena.matrixWorldAutoUpdate = true;
}
function matomi() { // kas dabar patenka į vaizdą; compileAsync iš jo ima tik tai, ką paduodame
  kamera.updateMatrixWorld(); scena.updateMatrixWorld(); const F = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse)), L = [];
  scena.traverseVisible(o => { if (o.material && o.layers.test(kamera.layers) && (o.isSprite || !o.frustumCulled || F.intersectsObject(o))) L.push(o); }); return { traverse: f => L.forEach(f), traverseVisible() {} };
}
async function paruoskVaizda(tikMatomus) { // vaizdo plokštė pasiruošia iš anksto, kad atvykus nesustingtų
  if (!piesejas || !piesejas.compileAsync) return; pauzePiesti = true; if (arTelefone) { scena.updateMatrixWorld(); sujunkNaujus(); } paruoskLengvus(); try { await Promise.race([tikMatomus ? piesejas.compileAsync(matomi(), kamera, scena) : piesejas.compileAsync(scena, kamera), new Promise(r => setTimeout(r, 6000))]); } catch (e) { /* paruoš piešdama */ } pauzePiesti = false; piesejas.shadowMap.needsUpdate = true; SODINIAI.lygis = -1;
}

// ----- Atmintis: išvykus iš karalystės jos dalykai paleidžiami -----
function paleiskPasauli(grupe) {
  SODINIAI.length = 0; SODINIAI.lygis = -1; const bendros = new Set([...Object.values(LIPDINIAI), ...Object.values(FORMOS), ...Object.values(LYGIOS), rutulys, kristaloForma]), bm = new Set(Object.values(LIPDINIAI));
  grupe.traverse(o => { if (o.geometry && o.geometry.userData.luobas) { const g = o.geometry.userData.luobas; ismeskLuoba(o.geometry); if (!bendros.has(g)) g.dispose(); } else if (o.geometry && !o.isSprite && !bendros.has(o.geometry)) o.geometry.dispose(); for (const m of [].concat(o.material || [])) { if (o.isSprite && m.map && !bm.has(m.map)) m.map.dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); if (o.isSkinnedMesh && o.skeleton) o.skeleton.dispose(); });
}
