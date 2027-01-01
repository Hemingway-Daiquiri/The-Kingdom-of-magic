// Nauja, pasakiška karalystės aplinka: dangus, kalnai, minkštas sniegas, eglės, ledas ir snaigės.
const triuksmas = (x, z) => { const h = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(z), u = sklandu(x - i), v = sklandu(z - j); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
const kalvos = (x, z, n = 4) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += triuksmas(x, z) * a; x = x * 2 + 5.2; z = z * 2 + 1.3; a *= .5; } return s; };
const LEDO_ORAS = { virsus: 0x2f7fd8, vidurys: 0x8ccbf5, apacia: 0xe6f0fb, saule: 0xfff0d0, debesis: 0xffffff };
const SAULES_KRYPTIS = new THREE.Vector3(.62, .5, -.53).normalize();

// Dangus: spalvos lieja viena į kitą, šviečia saulė, plaukia debesys
function kurkDangu(o) {
  const C = c => ({ value: new THREE.Color(c) }), m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: C(o.virsus), b: C(o.vidurys), c: C(o.apacia), s: C(o.saule), d: C(o.debesis), L: { value: SAULES_KRYPTIS }, t: { value: 0 } },
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 p; uniform vec3 a,b,c,s,d,L; uniform float t;
float h(vec2 q){ return fract(sin(dot(q, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float k(vec2 q){ float v=0., w=.5; for(int i=0;i<4;i++){ v+=n(q)*w; q=q*2.03+3.1; w*=.5; } return v; }
void main(){ vec3 e=normalize(p); float y=max(e.y,0.); vec3 o=mix(c,b,smoothstep(0.,.26,y)); o=mix(o,a,smoothstep(.2,.85,y));
 vec2 q=e.xz/(y+.22)*1.5+vec2(t*.012,0.); float m=k(q), u=smoothstep(.47,.72,m)*smoothstep(.03,.2,y), g=smoothstep(.45,.8,k(q+L.xz*.14)); o=mix(o,mix(d,b*.9+.08,g*.55),u*.9);
 float l=max(dot(e,L),0.); o+=s*(pow(l,6.)*.16+pow(l,60.)*.3)+s*smoothstep(.9975,.9985,l); gl_FragColor=vec4(o,1.);
 #include <colorspace_fragment>
}` });
  const g = new THREE.Mesh(new THREE.SphereGeometry(230, 32, 20), m); g.frustumCulled = false; g.renderOrder = -5; g.onBeforeRender = (r, s, k) => { g.position.copy(k.position); g.updateMatrixWorld(); g.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse, g.matrixWorld); m.uniforms.t.value = performance.now() / 1000; }; return g;
}
function paruoskAtspindzius() { // kad ledas ir auksas atspindėtų dangų
  if (!piesejas || scena.environment) return; const s = new THREE.Scene(), d = kurkDangu(LEDO_ORAS); s.add(d); const z = new THREE.Mesh(new THREE.CircleGeometry(200, 24), new THREE.MeshBasicMaterial({ color: 0xbcd3ea })); z.rotation.x = -1.57; z.position.y = -8; s.add(z); const p = new THREE.PMREMGenerator(piesejas); scena.environment = p.fromScene(s, 0, .1, 500).texture; p.dispose();
}

const suliek = sar => { // kelias formas sudeda į vieną: [forma, vieta, dydis, posūkis]
  const P = [], N = [], C = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), nm = new THREE.Matrix3();
  for (const [f, [x, y, z], [a, b, c], [rx, ry, rz] = [0, 0, 0]] of sar) { const g = f.index ? f.toNonIndexed() : f; m.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), new THREE.Vector3(a, b, c)); nm.getNormalMatrix(m); const p = g.attributes.position, n = g.attributes.normal, s = g.attributes.color; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m); P.push(v.x, v.y, v.z); v.fromBufferAttribute(n, i).applyNormalMatrix(nm); N.push(v.x, v.y, v.z); C.push(s.getX(i), s.getY(i), s.getZ(i)); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return g;
};
// Eglė: nulinkusios šakos, ant jų sniego pagalvėlės
function eglesForma(sekla, aukstu) {
  const v = [], s = [], id = [], a = atsitiktinis(sekla), W = 32, H = 5, zal = new THREE.Color(0x2f8a6c), tam = new THREE.Color(0x124a48), sn = new THREE.Color(0xf7fbff), zs = new THREE.Color(0xb9d8f2);
  const taskas = (x, y, z, c) => { v.push(x, y, z); s.push(c.r, c.g, c.b); };
  for (let i = 0; i <= 5; i++) for (let j = 0; j <= 10; j++) { const k = j * .6283, r = .3 - i * .03 + (i === 0 ? .1 : 0); taskas(Math.cos(k) * r, i * .36 - .25, Math.sin(k) * r, SP.set(j % 2 ? 0x6a4633 : 0x553526)); if (i < 5 && j < 10) { const c = i * 11 + j; id.push(c, c + 11, c + 1, c + 1, c + 11, c + 12); } }
  for (let t = 0; t < aukstu; t++) { const f = t / aukstu, y0 = 1.05 + f * 3.9, R = 1.95 * (1 - f) ** .85 + .36, h = 1.55 - f * .35, n = 9 - t, f0 = a() * 6, b = v.length / 3, ix = (a() - .5) * .1, iz = (a() - .5) * .1;
    for (let i = 0; i <= H; i++) for (let j = 0; j <= W; j++) { const u = i / H, k = j / W * 6.2832, l = Math.abs(Math.cos(k * n / 2 + f0)) ** .7, r = R * (u ** .8) * (1 - .3 * (1 - l) * u) * (1 + .07 * Math.sin(k * 3 + t)) + .02, y = y0 + h * (1 - u ** .75) - u * u * .34 * l + (i === H ? -.05 : 0);
      SP.copy(tam).lerp(zal, riboj(u * 1.3, 0, 1)); const q = riboj((Math.sin(k * 5 + t * 2 + f0) * .12 + l * .6 + .42 - Math.abs(u - .55) * 1.25) * 1.5 - .25, 0, 1) * (u > .97 ? 0 : 1), z = sklandu((q - .35) / .3); SP.lerp(SP2.copy(zs).lerp(sn, l), z); const st = z * .09; taskas(Math.cos(k) * (r + st) + ix, y + st, Math.sin(k) * (r + st) + iz, SP);
      if (i < H && j < W) { const c = b + i * (W + 1) + j; id.push(c, c + 1, c + W + 1, c + 1, c + W + 2, c + W + 1); } }
    const c0 = v.length / 3; taskas(ix, y0 + .1, iz, tam); for (let j = 0; j < W; j++) { const c = b + H * (W + 1) + j; id.push(c0, c, c + 1); } } // šakų apačia
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(s, 3)); g.setIndex(id); g.computeVertexNormals(); return g;
}
const SP2 = new THREE.Color();
// Daug vienodų dalykų vienu ypu
function daug(vietos, forma, med, y = 0, seseliai = true) { const o = new THREE.InstancedMesh(forma, med, vietos.length), d = new THREE.Object3D(); vietos.forEach((v, i) => { d.position.set(v.x, aukstis(v.x, v.z) + y, v.z); d.scale.set(v.d, v.d * (v.h || 1), v.d); d.rotation.set(0, v.r, 0); d.updateMatrix(); o.setMatrixAt(i, d.matrix); }); o.castShadow = seseliai; o.receiveShadow = true; o.frustumCulled = false; pasaulis.grupe.add(o); return o; }

function kurkSniegoZeme(g) {
  const R = SKAICIAI.pasaulioDydis, N = 130, f = new THREE.PlaneGeometry(R * 2 + 24, R * 2 + 24, N, N); f.rotateX(-Math.PI / 2); const p = f.attributes.position, s = new Float32Array(p.count * 3), a = new THREE.Color(0xf4f8fd), b = new THREE.Color(0xb4d3ef), c = new THREE.Color(0xfff4ea);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), h = aukstis(x, z); p.setY(i, h + (kalvos(x * .3, z * .3, 3) - .45) * .22); const d = (aukstis(x + 2, z) + aukstis(x - 2, z) + aukstis(x, z + 2) + aukstis(x, z - 2)) / 4 - h; SP.copy(a).lerp(b, riboj(.12 + d * 1.6 + (kalvos(x * .07, z * .07) - .45) * 1.1, 0, .85)).lerp(c, riboj(-d * 2, 0, .8)); SP.toArray(s, i * 3); }
  f.setAttribute('color', new THREE.BufferAttribute(s, 3)); f.computeVertexNormals();
  const gr = nulipdyk('sniegoRastas', () => paveikslas(256, 256, (t, w) => { const d = t.createImageData(w, w), q = (x, y) => { const u = x / w, v = y / w, e = (a, b) => kalvos(a * 8 + 3, b * 8 + 7, 4); return (e(u, v) * (1 - u) + e(u - 1, v) * u) * (1 - v) + (e(u, v - 1) * (1 - u) + e(u - 1, v - 1) * u) * v; }; for (let i = 0; i < w * w; i++) { d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = q(i % w, i / w | 0) * 255; d.data[i * 4 + 3] = 255; } t.putImageData(d, 0, 0); }, 22));
  const m = svelni(0xffffff, { vertexColors: true, roughness: .88, bumpMap: gr, bumpScale: 2.2, kr: 0xbfe0ff, ks: .25, envMapIntensity: .45 }), senas = m.onBeforeCompile;
  m.onBeforeCompile = s => { senas(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 zP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nzP = position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 zP; float zh(vec2 q){ return fract(sin(dot(q, vec2(12.9898,78.233)))*43758.5453); }').replace('#include <opaque_fragment>', 'vec2 zq = zP.xz * 7.; vec2 zi = floor(zq); float zr = zh(zi); float zd = length(fract(zq) - .5); float zs = step(.965, zr) * smoothstep(.16, .0, zd) * pow(max(0., sin(zr * 900. + dot(normalize(vViewPosition), vec3(37., 29., 41.)))), 6.) * smoothstep(26., 6., length(vViewPosition)); outgoingLight += vec3(zs * .9);\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'sniegas';
  const o = new THREE.Mesh(f, m); o.receiveShadow = true; g.add(o);
}
function kurkKalnus(g) { // tolimi kalnai aplink visą karalystę
  const W = 220, H = 14, v = [], s = [], id = [], sn = new THREE.Color(0xf2f8ff), uo = new THREE.Color(0x7fa5cf), ap = new THREE.Color(0xa9cbe8);
  for (let i = 0; i <= H; i++) for (let j = 0; j <= W; j++) { const u = i / H, k = (j % W) / W * 6.2832, x = Math.cos(k), z = Math.sin(k), b = 1 - Math.abs(kalvos(x * 2.4 + 9, z * 2.4 + 4, 4) * 2 - 1) * 1.5, vir = 9 + riboj(b, 0, 1) ** 1.6 * 36, r = 92 + u * 40, y = -3 + Math.sin(u * 1.5708) ** 1.4 * vir * (.82 + .36 * kalvos(x * r * .12 + 20, z * r * .12 + 20, 4)); v.push(x * r, y, z * r); SP.copy(ap).lerp(uo, sklandu(u * 2)).lerp(sn, sklandu((y - 7 + (kalvos(x * r * .2, z * r * .2 + y * .1) - .5) * 20) / 9)); s.push(SP.r, SP.g, SP.b); if (i < H && j < W) { const c = i * (W + 1) + j; id.push(c, c + W + 1, c + 1, c + 1, c + W + 1, c + W + 2); } }
  const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); f.setAttribute('color', new THREE.Float32BufferAttribute(s, 3)); f.setIndex(id); f.computeVertexNormals(); const n = f.attributes.normal, sp = f.attributes.color, se = new THREE.Color(0x6f9fd8), sv = new THREE.Color(0xfff6ea);
  for (let i = 0; i < n.count; i++) { const w = Math.sign(n.getY(i)) || 1, q = sklandu((n.getX(i) * .75 + n.getY(i) * .35 - n.getZ(i) * .55) * w * .75 + .5); SP.fromBufferAttribute(sp, i); SP2.copy(se).lerp(sv, q); SP.multiply(SP2); sp.setXYZ(i, SP.r, SP.g, SP.b); } // saulėta ir šešėlinė kalnų pusė
  g.add(new THREE.Mesh(f, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })));
}
function kurkSnaiges(g, kiek) { // krintantis sniegas visada aplink mus
  const v = new Float32Array(kiek * 3).map(() => Math.random()), f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.BufferAttribute(v, 3));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, c: { value: new THREE.Vector3() }, d: { value: 1 } }, vertexShader: 'uniform float t, d; uniform vec3 c; varying float a; void main(){ vec3 B = vec3(44., 26., 44.); vec3 q = position * B; q.y -= t * (1.1 + position.x * 1.1); q.x += sin(t * .6 + position.z * 40.) * 1.2 + t * .5; q.z += cos(t * .5 + position.x * 40.) * .9; q = mod(q - c, B) - B * .5 + c; vec4 e = viewMatrix * vec4(q, 1.); a = smoothstep(22., 15., length(e.xyz)) * smoothstep(1.2, 3., -e.z); gl_PointSize = d * (26. + position.y * 34.) / max(1., -e.z); gl_Position = projectionMatrix * e; }', fragmentShader: 'varying float a; void main(){ float r = length(gl_PointCoord - .5); gl_FragColor = vec4(1., 1., 1., smoothstep(.5, .15, r) * a * .9); }' });
  const o = new THREE.Points(f, m); o.frustumCulled = false; o.renderOrder = 4; const dy = new THREE.Vector2(); o.onBeforeRender = (r, s, k) => { m.uniforms.t.value = performance.now() / 1000 % 3600; m.uniforms.c.value.copy(k.position); m.uniforms.d.value = r.getDrawingBufferSize(dy).y / 700; m.uniformsNeedUpdate = true; }; g.add(o);
}

function kurkGraziaAplinka(g, vietos) { // ledo karalystė
  scena.background = new THREE.Color(LEDO_ORAS.apacia); scena.fog = new THREE.Fog(0xd3e6f8, 38, 185);
  g.add(kurkDangu(LEDO_ORAS)); kurkKalnus(g); kurkSniegoZeme(g); kurkSnaiges(g, 1100);
  const jura = new THREE.Mesh(new THREE.CircleGeometry(230, 64), svelni(0x3f97d6, { roughness: .16, envMapIntensity: 1.1, ks: .5 })); jura.rotation.x = -Math.PI / 2; jura.position.y = -.9; g.add(jura); pasaulis.jura = jura;
  const m = vietos(78, .7), kr = vietos(30, .8), pu = vietos(46, 0), eg = svelni(0xffffff, { vertexColors: true, roughness: .85, side: THREE.DoubleSide, ks: .3, envMapIntensity: .4 });
  m.forEach((t, i) => t.h = .95 + (i * 7 % 5) * .08); [3, 77, 191].forEach((s, n) => daug(m.filter((_, i) => i % 3 === n), nulipdyk('egle' + n, () => eglesForma(s, 5 + n % 2)), eg, 0, false));
  const nem = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); daug(m, nulipdyk('egleSes', () => { const f = new THREE.ConeGeometry(1.95, 5.6, 14, 1); f.translate(0, 3.8, 0); return f; }), nem); // paprasta nematoma forma meta medžio šešėlį
  daug(kr, nulipdyk('kristalai', () => suliek([[kristaloForma, [0, -.2, 0], [.95, 3.5, .95], [.06, 0, .05]], [kristaloForma, [.55, -.2, .2], [.62, 2.2, .62], [.15, .5, -.42]], [kristaloForma, [-.5, -.2, .25], [.55, 1.8, .55], [.3, 1, .45]], [kristaloForma, [.1, -.2, -.55], [.5, 1.5, .5], [-.5, 0, -.1]], [kristaloForma, [-.1, -.2, .7], [.36, 1, .36], [.6, .3, 0]]])), ledoMedziaga());
  const S = 0xf6faff, U = 0x8296b5, kup = (s, ak) => lipdyk([elips(0, 0, -.35, 0, 1.6, .75 + s * .1, 1.15, S, .35), elips(0, 1, -.35, .35, .95, .6, .8, S, .35), elips(0, -.9, -.35, -.3, 1, .64, .75, S, .35), ...(ak ? [elips(0, .1, .25, .1, .75, .55, .6, U, .06), elips(0, .08, .68, .08, .7, .26, .58, S, .05), elips(0, -.75, .15, .35, .42, .34, .4, U, .06), elips(0, -.75, .4, .33, .4, .16, .37, S, .05)] : [])], [0], .16), sn = svelni(0xffffff, { vertexColors: true, roughness: .9, ks: .3, envMapIntensity: .45 });
  daug(pu.filter((_, i) => i % 3), nulipdyk('pusnis', () => kup(0)), sn, 0, false); daug(pu.filter((_, i) => !(i % 3)), nulipdyk('akmuo', () => kup(1, true)), sn);
  const ly = Array.from({ length: 26 }, (_, i) => ({ x: Math.cos(i * .2417 + Math.sin(i * 5) * .1) * (69 + i * 7 % 11), z: Math.sin(i * .2417 + Math.sin(i * 5) * .1) * (69 + i * 7 % 11), d: 1.5 + i * 3 % 4 * .7, r: i })); const lt = daug(ly, nulipdyk('lytis', () => lipdyk([elips(0, 0, 0, 0, 1.5, .28, 1.1, 0xd4ecfc, .2), elips(0, .2, .16, 0, 1.2, .2, .9, S, .1)], [0], .12)), sn, 0, false); const d = new THREE.Object3D(); ly.forEach((v, i) => { d.position.set(v.x, -.85, v.z); d.scale.setScalar(v.d); d.rotation.set(0, v.r, 0); d.updateMatrix(); lt.setMatrixAt(i, d.matrix); }); // ledo lytys jūroje
}
function kurkGrazuRata(r, spalva) { // kovos ratas: ledo žiedas ir švytintys kristalai
  const A = SKAICIAI.arenosDydis, led = new THREE.Mesh(new THREE.CircleGeometry(A, 72), svelni(0xbfe3fb, { roughness: .2, envMapIntensity: .9, transparent: true, opacity: .55, ks: .4 })); led.rotation.x = -1.5708; led.position.y = .14; led.receiveShadow = true; r.add(led);
  const ziedas = new THREE.Mesh(new THREE.TorusGeometry(A, .2, 12, 96), svelni(spalva, { emissive: spalva, emissiveIntensity: .45, roughness: .3 })); ziedas.rotation.x = 1.5708; ziedas.position.y = .12; r.add(ziedas); const L = ledoMedziaga(), B = svelni(spalva, { emissive: spalva, emissiveIntensity: .7, roughness: .15, flatShading: true });
  for (let i = 0; i < 8; i++) { const k = i * .785, x = Math.cos(k) * A, z = Math.sin(k) * A; kristalas(r, L, x, -.2, z, 1, 2.9, 0, 0, i); kristalas(r, L, x + .45, -.2, z + .2, .6, 1.5, .1, -.35, i); kristalas(r, L, x - .4, -.2, z + .3, .5, 1.2, .3, .35, i); const d = new THREE.Mesh(FORMOS.kri, B); d.position.set(x, 3.4, z); d.scale.set(.3, .5, .3); r.add(d); }
}
function kurkGrazuMaista(v) { const L = ledoMedziaga(); L.emissive.setHex(0x1f9be8); L.emissiveIntensity = .6; for (const [x, y, r, h, z] of [[0, -.5, .5, 1.15, 0], [.1, -.38, .34, .75, -.75], [-.1, -.38, .32, .7, .75]]) kristalas(v, L, x, y, 0, r, h, 0, z); }
function sviesk(kar) { // šviesa: šiltesnė saulė ir mėlyni šešėliai
  const n = grazu(kar); paruoskAtspindzius(); dangausSviesa.color.setHex(n ? 0xdcecff : 0xffffff); dangausSviesa.groundColor.setHex(n ? 0x7fa2d6 : 0x8899aa); saule.shadow.radius = n ? 3 : 1; if (!n) return; dangausSviesa.intensity = .95; saule.intensity = 2.3; saule.color.setHex(0xffe9c8);
}
