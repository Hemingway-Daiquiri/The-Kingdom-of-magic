// Nauja, pasakiška išvaizda. Figūros lipdomos iš minkštų formų, kurios susilieja į vientisą kūną (kaip plastilinas).
const grazu = kar => SKAICIAI.naujaGrafika && kar === 'ledas'; // kurios karalystės jau perpieštos

// ----- Lipdymas: kiekviena forma turi kaulą, spalvą ir minkštumą -----
const riboj = (x, a, b) => x < a ? a : x > b ? b : x;
const elips = (kaulas, x, y, z, rx, ry, rz, sp, k = .12) => ({ t: 0, kaulas, x, y, z, rx, ry, rz, sp, k, R: Math.max(rx, ry, rz) });
const kaps = (kaulas, a, b, r1, r2, sp, k = .12) => ({ t: 1, kaulas, x: a[0], y: a[1], z: a[2], dx: b[0] - a[0], dy: b[1] - a[1], dz: b[2] - a[2], r1, r2, sp, k, R: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) + Math.max(r1, r2), ll: (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 + (b[2] - a[2]) ** 2 || 1e-6 });
const ziedas = (kaulas, x, y, z, r, rz, storis, sp, k = .03, gauruota = 0) => ({ t: 2, kaulas, x, y, z, r, rz: rz / r, storis, sp, k, R: Math.max(r, rz) + storis, g: gauruota });
function atst(f, x, y, z) {
  const px = x - f.x, py = y - f.y, pz = z - f.z;
  if (f.t === 0) { const a = px / f.rx, b = py / f.ry, c = pz / f.rz, k0 = Math.sqrt(a * a + b * b + c * c), k1 = Math.sqrt((a / f.rx) ** 2 + (b / f.ry) ** 2 + (c / f.rz) ** 2); return k1 < 1e-6 ? -Math.min(f.rx, f.ry, f.rz) : k0 * (k0 - 1) / k1; }
  if (f.t === 1) { const h = riboj((px * f.dx + py * f.dy + pz * f.dz) / f.ll, 0, 1), a = px - f.dx * h, b = py - f.dy * h, c = pz - f.dz * h; return Math.sqrt(a * a + b * b + c * c) - (f.r1 + (f.r2 - f.r1) * h); }
  const q = Math.hypot(px, pz / f.rz) - f.r, d = Math.hypot(q, py) - f.storis; return f.g ? d + (Math.sin(x * 23 + z * 9) * Math.sin(y * 25 + x * 7) * Math.sin(z * 24 + y * 8)) * f.g : d;
}
function laukas(formos, x, y, z) { let d = 9; for (const f of formos) { const e = atst(f, x, y, z); if (d === 9) { d = e; continue; } const h = riboj(.5 + .5 * (d - e) / f.k, 0, 1); d = d + (e - d) * h - f.k * h * (1 - h); } return d; }
const SP = new THREE.Color(), SP3 = new THREE.Color();
// Paverčia formas į lygų paviršių. dazai: [x, y, z, spindulys, spalva, stiprumas]
function lipdyk(formos, kaulu, lastele = .06, dazai = [], juostos) {
  const m = [9, 9, 9], M = [-9, -9, -9]; for (const f of formos) { const e = [f.x + (f.dx || 0) / 2, f.y + (f.dy || 0) / 2, f.z + (f.dz || 0) / 2], R = f.t === 0 ? [f.rx, f.ry, f.rz] : f.t === 1 ? [Math.abs(f.dx) / 2 + Math.max(f.r1, f.r2), Math.abs(f.dy) / 2 + Math.max(f.r1, f.r2), Math.abs(f.dz) / 2 + Math.max(f.r1, f.r2)] : [f.r + f.storis, f.storis, f.r * f.rz + f.storis]; for (let i = 0; i < 3; i++) { m[i] = Math.min(m[i], e[i] - R[i] - .12); M[i] = Math.max(M[i], e[i] + R[i] + .12); } }
  const n = m.map((v, i) => Math.ceil((M[i] - v) / lastele) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), I = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) V[I(i, j, k)] = laukas(formos, m[0] + i * lastele, m[1] + j * lastele, m[2] + k * lastele);
  const vid = new Int32Array(nx * ny * nz).fill(-1), poz = [], nor = [], spa = [], ki = [], ks = [], tri = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  const gr = (x, y, z) => { const e = .012, a = laukas(formos, x + e, y, z) - laukas(formos, x - e, y, z), b = laukas(formos, x, y + e, z) - laukas(formos, x, y - e, z), c = laukas(formos, x, y, z + e) - laukas(formos, x, y, z - e), l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = []; let viduj = 0; for (let q = 0; q < 8; q++) { const v = V[I(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; c.push(v); if (v < 0) viduj++; } if (!viduj || viduj === 8) continue;
    let x = 0, y = 0, z = 0, s = 0; for (const [a, b] of E) if (c[a] < 0 !== c[b] < 0) { const t = c[a] / (c[a] - c[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; s++; }
    x = m[0] + (i + x / s) * lastele; y = m[1] + (j + y / s) * lastele; z = m[2] + (k + z / s) * lastele; let g = gr(x, y, z); const d = riboj(laukas(formos, x, y, z), -lastele * .5, lastele * .5); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; g = gr(x, y, z);
    vid[I(i, j, k)] = poz.length / 3; poz.push(x, y, z); nor.push(...g);
    const ds = kaulu.map(() => 9); let mn = 9, r = 0, gg = 0, bb = 0, W = 0; for (const f of formos) { const e = atst(f, x, y, z); if (e < ds[f.kaulas]) ds[f.kaulas] = e; if (e < mn) mn = e; }
    for (const f of formos) { const w = Math.exp(-(atst(f, x, y, z) - mn) * 28); SP.set(f.sp); r += SP.r * w; gg += SP.g * w; bb += SP.b * w; W += w; } r /= W; gg /= W; bb /= W; if (juostos) { SP.set(0xf4f8ff).lerp(SP3.set(formos[0].sp), juostos(x, y, z)); r = SP.r; gg = SP.g; bb = SP.b; }
    for (const [dx, dy, dz, R, sp, st] of dazai) { const w = st * Math.exp(-((x - dx) ** 2 + (y - dy) ** 2 + (z - dz) ** 2) / (R * R)); SP.set(sp); r += (SP.r - r) * w; gg += (SP.g - gg) * w; bb += (SP.b - bb) * w; } spa.push(r, gg, bb);
    const sv = ds.map((e, q) => [Math.max(0, 1 - (e - mn) / .22) ** 2, q]).sort((a, b) => b[0] - a[0]).slice(0, 4); while (sv.length < 4) sv.push([0, 0]); const S = sv.reduce((a, b) => a + b[0], 0); for (const [w, q] of sv) { ks.push(w / S); ki.push(q); }
  }
  const kv = (a, b, c, d, ap) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; ap ? tri.push(a, c, b, a, d, c) : tri.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = V[I(i, j, k)] < 0;
    if (a !== V[I(i + 1, j, k)] < 0) kv(vid[I(i, j - 1, k - 1)], vid[I(i, j, k - 1)], vid[I(i, j, k)], vid[I(i, j - 1, k)], !a);
    if (a !== V[I(i, j + 1, k)] < 0) kv(vid[I(i - 1, j, k - 1)], vid[I(i - 1, j, k)], vid[I(i, j, k)], vid[I(i, j, k - 1)], !a);
    if (a !== V[I(i, j, k + 1)] < 0) kv(vid[I(i - 1, j - 1, k)], vid[I(i, j - 1, k)], vid[I(i, j, k)], vid[I(i - 1, j, k)], !a); }
  const g = new THREE.BufferGeometry(), A = (v, s, n) => g.setAttribute(n, new THREE.Float32BufferAttribute(v, s)); A(poz, 3, 'position'); A(nor, 3, 'normal'); A(spa, 3, 'color'); A(ks, 4, 'skinWeight'); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(ki, 4)); g.setIndex(tri); return g;
}
const LIPDINIAI = {}; // nulipdome vieną kartą, paskui tik kartojame
const nulipdyk = (vardas, f) => LIPDINIAI[vardas] = LIPDINIAI[vardas] || f();

const nulipdykT = nulipdyk, lipdykT = lipdyk;

// ----- Medžiagos: švelni šviesa ir spindintis kraštelis -----
function svelni(spalva = 0xffffff, { kr = 0x9fd4ff, ks = .35, ...kita } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: spalva, roughness: .62, metalness: 0, envMapIntensity: .55, ...kita });
  m.onBeforeCompile = s => { s.uniforms.krS = { value: new THREE.Color(kr).multiplyScalar(ks) }; s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 krS;\nvoid main() {').replace('#include <opaque_fragment>', 'outgoingLight += krS * pow(1. - saturate(dot(normalize(vViewPosition), normal)), 2.6) * (.55 + .45 * normal.y);\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'svelni'; return m;
}
function paveikslas(w, h, f, kart) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (kart) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(kart, kart); } else t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const rutulys = new THREE.SphereGeometry(1, 28, 20);
const akiesPav = (c1, c2) => paveikslas(256, 128, (t, w, h) => { // akis: rainelė, vyzdys ir blizgesys
  t.fillStyle = '#fdfeff'; t.fillRect(0, 0, w, h); const x = w * .25, y = h * .5, e = (rx, s, dx = 0, dy = 0) => { t.fillStyle = s; t.beginPath(); t.ellipse(x + dx, y + dy, rx, rx, 0, 0, 7); t.fill(); }; const g = t.createRadialGradient(x, y + 8, 4, x, y, 34); g.addColorStop(0, c2); g.addColorStop(1, c1); e(35, '#15243c'); e(32, g); e(18, '#0b1424'); e(9, '#fff', -12, -13); e(4.5, 'rgba(255,255,255,.85)', 11, 12);
});
function akis(tevas, pav, x, y, z, r, p) { const o = new THREE.Mesh(rutulys, new THREE.MeshStandardMaterial({ map: pav, roughness: .12, envMapIntensity: .9 })); o.position.set(x, y, z); o.scale.set(r, r * 1.12, r * .8); o.rotation.y = .16 * p; tevas.add(o); return o; }

// Kristalas: šešiakampis, smailus, tamsesnis apačioje
const kristaloForma = (() => { const P = [[.34, 0], [.5, .22], [.44, .68], [0, 1]], v = [], s = [], a = new THREE.Color(0x3a9be8), b = new THREE.Color(0xf4fdff), T = (r, h, i) => [Math.cos(i * 1.0472) * r, h, Math.sin(i * 1.0472) * r]; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const q = [T(...P[j], i), T(...P[j], i + 1), T(...P[j + 1], i + 1), T(...P[j + 1], i)]; for (const n of j < 2 ? [0, 2, 1, 0, 3, 2] : [0, 2, 1]) { v.push(...q[n]); SP.copy(a).lerp(b, q[n][1] ** .8 * .9 + (i % 2) * .1); s.push(SP.r, SP.g, SP.b); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(s, 3)); g.computeVertexNormals(); return g; })();
const ledoMedziaga = () => svelni(0xffffff, { kr: 0xd6f4ff, ks: .7, vertexColors: true, roughness: .12, envMapIntensity: 1.3, emissive: 0x0f5a96, emissiveIntensity: .35, flatShading: true });
function kristalas(tevas, med, x, y, z, r, h, rx = 0, rz = 0, ry = 0) { const o = new THREE.Mesh(kristaloForma, med); o.position.set(x, y, z); o.scale.set(r, h, r); o.rotation.set(rx, ry, rz); o.castShadow = true; tevas.add(o); return o; }

// Uždeda nulipdytą odą ant kaulų
function apvilk(g, kaulai, dalys) { g.updateMatrixWorld(true); const sk = new THREE.Skeleton(kaulai); for (const [geo, med] of dalys) { const o = new THREE.SkinnedMesh(geo, med); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); o.updateMatrixWorld(true); o.bind(sk, o.matrixWorld); } }

// ----- Ledo lyderis: žieminis paltas, aukšti batai, keista kepurė, skydas su snaige -----
function kurkGrazuLyderi(toli) { // toli – paprastesnė figūra sargams, kad telefonas nelėtėtų
  const nulipdyk = (v, f) => nulipdykT(v + (toli ? 'T' : ''), f), lipdyk = (f, k, l, ...kita) => lipdykT(f, k, l * (toli ? 1.6 : 1), ...kita);
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), galva = sanaris(k, 0, 1.92, 0), kojos = [-1, 1].map(p => sanaris(k, .18 * p, .72, 0)), rankos = [-1, 1].map(p => sanaris(k, .34 * p, 1.52, 0)), K = [k, galva, ...kojos, ...rankos];
  const PA = 0x2f7fd6, PT = 0x1d56a8, OD = 0xffd3b4, KA = 0xffffff, PL = 0x6b4226, B = 0x2c3f6b;
  const paltas = nulipdyk('lPaltas', () => lipdyk([kaps(0, [0, 1.5, 0], [0, 1.12, 0], .25, .27, PA), kaps(0, [0, 1.15, 0], [0, .72, 0], .27, .42, PA, .1), elips(0, 0, 1.45, .06, .28, .24, .22, PA), ...[-1, 1].flatMap((p, i) => [elips(4 + i, .31 * p, 1.5, 0, .16, .16, .16, PA, .1), kaps(4 + i, [.35 * p, 1.48, 0], [.5 * p, 1.08, .03], .125, .16, PA, .08)])], K, .05, [[0, .55, 0, .45, PT, .7]]));
  const kailis = nulipdyk('lKailis', () => lipdyk([ziedas(0, 0, .66, 0, .4, .38, .085, KA, .03, .035), ziedas(0, 0, 1.68, .02, .2, .19, .12, KA, .03, .04), kaps(0, [0, 1.6, .24], [0, 1.15, .29], .06, .055, KA, .05), kaps(0, [0, 1.15, .29], [0, .68, .42], .055, .07, KA, .05), ...[-1, 1].flatMap((p, i) => [elips(4 + i, .51 * p, 1.05, .03, .185, .085, .185, KA, .04), elips(2 + i, .185 * p, .56, .01, .185, .085, .195, KA, .04)])], K, .045));
  const veidas = nulipdyk('lVeidas', () => lipdyk([elips(1, 0, 2.08, 0, .37, .37, .345, OD), elips(1, 0, 1.93, .08, .29, .22, .25, OD, .14), elips(1, -.19, 1.97, .17, .13, .12, .12, OD, .1), elips(1, .19, 1.97, .17, .13, .12, .12, OD, .1), elips(1, 0, 2.02, .36, .062, .055, .07, OD, .06), elips(1, -.37, 2.04, 0, .06, .1, .075, OD, .04), elips(1, .37, 2.04, 0, .06, .1, .075, OD, .04), kaps(0, [0, 1.6, 0], [0, 1.85, 0], .12, .12, OD, .08)], K, .04, [[-.22, 1.96, .3, .1, 0xff8f86, .65], [.22, 1.96, .3, .1, 0xff8f86, .65], [0, 2.02, .44, .06, 0xff9f8a, .5]]));
  const plaukai = nulipdyk('lPlaukai', () => lipdyk([elips(1, 0, 2.13, -.08, .4, .36, .33, PL), ...[-.27, -.14, 0, .14, .27].map((x, i) => kaps(1, [x * .8, 2.34, .24], [x + .05, 2.2 - Math.abs(x) * .25, .335 - Math.abs(x) * .28], .085, .035, PL, .05)), ...[-1, 1].map(p => kaps(1, [.34 * p, 2.2, .05], [.37 * p, 1.9, .06], .09, .03, PL, .06)), ...[-.24, -.08, .08, .24].map(x => kaps(1, [x, 2, -.28], [x * 1.25, 1.76, -.3], .12, .035, PL, .08))], K, .042, [[0, 2.3, .2, .25, 0x94613a, .5]]));
  const kepure = nulipdyk('lKepure', () => lipdyk([kaps(1, [0, 2.38, -.02], [.02, 2.62, -.04], .36, .31, PA, .08), kaps(1, [.02, 2.62, -.04], [.06, 2.85, -.07], .3, .25, KA, .04), kaps(1, [.06, 2.85, -.07], [.15, 3.06, -.09], .245, .19, PA, .04), kaps(1, [.15, 3.06, -.09], [.3, 3.2, -.09], .185, .13, KA, .04), kaps(1, [.3, 3.2, -.09], [.45, 3.2, -.08], .125, .08, PA, .04)], K, .04, [], (x, y) => riboj(Math.sin((x > .2 ? 3.02 + x * .8 : y + x * .5) * 15.5) * 1.8 + .6, 0, 1)));
  const kepKailis = nulipdyk('lKepKailis', () => lipdyk([ziedas(1, 0, 2.34, -.02, .35, .335, .105, KA, .03, .04), elips(1, .55, 3.14, -.07, .13, .13, .13, KA, .03)], K, .045));
  const batai = nulipdyk('lBatai', () => lipdyk([-1, 1].flatMap((p, i) => [kaps(2 + i, [.18 * p, .7, 0], [.18 * p, .2, 0], .135, .125, B), elips(2 + i, .19 * p, .11, .1, .15, .115, .24, B, .09), elips(4 + i, .53 * p, .93, .05, .12, .14, .125, B, .05), kaps(4 + i, [.46 * p, .97, .12], [.44 * p, .9, .17], .05, .045, B, .05)]), K, .045));
  const gaur = svelni(0xffffff, { vertexColors: true, roughness: .95, ks: .5 }), aud = svelni(0xffffff, { vertexColors: true, roughness: .8 }), oda = svelni(0xffffff, { vertexColors: true, roughness: .55, kr: 0xffb59a, ks: .4 });
  apvilk(g, K, [[paltas, aud], [kailis, gaur], [veidas, oda], [plaukai, svelni(0xffffff, { vertexColors: true, roughness: .5, kr: 0xffc48a, ks: .3 })], [kepure, aud], [kepKailis, gaur], [batai, svelni(0xffffff, { vertexColors: true, roughness: .45 })]]);
  const pav = nulipdyk('akysL', () => akiesPav('#1d62c4', '#7fd0ff')), ruda = svelni(PL), burna = svelni(0x8c2f35), auk = svelni(0xffc94a, { metalness: .75, roughness: .28, envMapIntensity: 1.2 });
  for (const p of [-1, 1]) { akis(galva, pav, .135 * p, .145, .27, .092, p); const a = new THREE.Mesh(nulipdyk('antakis', () => new THREE.CapsuleGeometry(.021, .1, 4, 10)), ruda); a.position.set(.145 * p, .285, .335); a.rotation.set(.2, 0, 1.57 - .18 * p); galva.add(a); }
  const sy = new THREE.Mesh(nulipdyk('sypsena', () => new THREE.TorusGeometry(.14, .02, 8, 20, 1.7)), burna); sy.position.set(0, .05, .335); sy.rotation.set(.12, 0, -2.42); galva.add(sy);
  const dirzas = new THREE.Mesh(nulipdyk('dirzas', () => new THREE.TorusGeometry(.275, .045, 10, 30)), svelni(0x23386b)); dirzas.position.y = 1.12; dirzas.rotation.x = 1.57; dirzas.scale.set(1, 1, 1.5); k.add(dirzas); const sagtis = new THREE.Mesh(nulipdyk('sagtis', () => new THREE.TorusGeometry(.062, .02, 8, 20)), auk); sagtis.position.set(0, 1.12, .345); k.add(sagtis);
  // Ledo kardas
  const d = sanaris(rankos[0], -.19, -.58, .08), kot = new THREE.Mesh(nulipdyk('kotas', () => new THREE.CapsuleGeometry(.034, .24, 4, 10)), svelni(0x7a4a2c)); kot.rotation.x = 1.57; d.add(kot); const gar = new THREE.Mesh(nulipdyk('garda', () => new THREE.CapsuleGeometry(.04, .26, 4, 12)), auk); gar.position.z = .17; gar.rotation.z = 1.57; d.add(gar); kristalas(d, ledoMedziaga(), 0, 0, .17, .17, 1.05, 1.57).scale.z = .07;
  // Skydas su snaige
  const sk = sanaris(rankos[1], .33, -.42, .12); sk.rotation.y = 1; const snaige = nulipdyk('snaige', () => paveikslas(256, 256, (t, w) => { const r = t.createRadialGradient(128, 100, 10, 128, 128, 130); r.addColorStop(0, '#7cc6ff'); r.addColorStop(1, '#1f63bd'); t.fillStyle = r; t.fillRect(0, 0, w, w); t.strokeStyle = '#fff'; t.lineWidth = 11; t.lineCap = 'round'; t.translate(128, 128); for (let i = 0; i < 6; i++) { t.rotate(Math.PI / 3); t.beginPath(); t.moveTo(0, 0); t.lineTo(0, -88); for (const [a, b] of [[-38, 20], [-62, 22]]) { t.moveTo(-b, a - b * .8); t.lineTo(0, a); t.lineTo(b, a - b * .8); } t.stroke(); } }));
  const disk = new THREE.Mesh(nulipdyk('skydas', () => { const c = new THREE.SphereGeometry(.95, 36, 10, 0, 6.2832, 0, .5); const q = c.attributes.position, u = c.attributes.uv; for (let i = 0; i < q.count; i++) u.setXY(i, .5 + q.getX(i) * 1.05, .5 - q.getZ(i) * 1.05); return c; }), svelni(0xffffff, { map: snaige, roughness: .35, side: THREE.DoubleSide })); disk.rotation.x = 1.57; disk.position.z = -.78; disk.castShadow = true; sk.add(disk); const krs = new THREE.Mesh(nulipdyk('skKr', () => new THREE.TorusGeometry(.455, .05, 10, 36)), auk); krs.position.z = .055; krs.castShadow = true; sk.add(krs);
  g.userData = { rusis: 'l', k, galva, kojos, rankos }; return g;
}

// ----- Ledo drakonas -----
function sparnoOda(p) { // plėvė tarp pirštų, su iškarpytu kraštu
  const R = [.95, .62, .12], G = [[2.55, .5, -.1], [2.35, .18, -.95], [1.65, 0, -1.4], [.85, -.08, -1.35], [0, 0, -.75]], v = [], s = [], id = [], a = new THREE.Color(0xe6f8ff), b = new THREE.Color(0x4aa3ea), N = 8; let n = 0;
  for (let q = 0; q < 4; q++) { const A = G[q], B = G[q + 1], C = q === 3 ? [0, 0, .15] : R; for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) { const t = i / N, u = j / N, sc = 1 - Math.sin(t * Math.PI) * .17 * u, E = [0, 1, 2].map(h => R[h] + (C[h] - R[h]) * (q === 3 ? t : 0)), P = [0, 1, 2].map(h => E[h] + (A[h] + (B[h] - A[h]) * t - E[h]) * u * sc); P[1] += Math.sin(t * Math.PI) * u * .16; v.push(P[0] * p, P[1], P[2]); SP.copy(b).lerp(a, 1 - u * .9 + Math.sin(t * Math.PI) * .12); s.push(SP.r, SP.g, SP.b); if (i < N && j < N) { const c = n + i * (N + 1) + j; id.push(c, c + 1, c + N + 1, c + 1, c + N + 2, c + N + 1); } } n += (N + 1) ** 2; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(s, 3)); g.setIndex(id); g.computeVertexNormals(); return g;
}
const sparnoKaulai = p => { const T = (x, y, z) => [x * p, y, z], B = 0xd5edfc; return lipdyk([kaps(0, [0, 0, 0], T(.95, .62, .12), .12, .085, B, .05), ...[[2.55, .5, -.1], [2.35, .18, -.95], [1.65, 0, -1.4], [.85, -.08, -1.35]].map(q => kaps(0, T(.95, .62, .12), T(...q), .07, .022, B, .05))], [0], .05); };
function kurkGrazuDrakona() {
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), galva = sanaris(k, 0, 2.05, 1.1), kojos = [[-.42, .5], [.42, .5], [-.42, -.5], [.42, -.5]].map(([x, z]) => sanaris(k, x, .75, z)), sparnai = [-1, 1].map(p => sanaris(k, .36 * p, 1.5, .05)), uodega = []; let t = k, u = [0, 1.02, -.85]; for (let i = 0; i < 4; i++) { t = sanaris(t, ...u); uodega.push(t); u = [0, .02, -.5]; }
  const K = [k, galva, ...kojos, ...uodega], B = 0xa9d8f7, P = 0xf3fbff, M = 0x3f9be6;
  const kunas = nulipdyk('dKunas', () => lipdyk([
    elips(0, 0, 1.08, 0, .58, .57, .85, B, .2), elips(0, 0, 1.18, .5, .47, .52, .46, B, .2), elips(0, 0, 1.05, -.5, .5, .48, .48, B, .2), elips(0, 0, .9, .15, .46, .44, .76, P, .16),
    kaps(0, [0, 1.35, .55], [0, 1.9, .98], .37, .27, B, .2), kaps(0, [0, 1.25, .78], [0, 1.78, 1.14], .22, .18, P, .12),
    elips(1, 0, 2.18, 1.12, .44, .41, .42, B, .16), elips(1, -.24, 2.02, 1.28, .2, .18, .22, B, .12), elips(1, .24, 2.02, 1.28, .2, .18, .22, B, .12), kaps(1, [0, 2.06, 1.4], [0, 2.03, 1.68], .27, .225, B, .14), kaps(1, [0, 1.93, 1.35], [0, 1.9, 1.62], .2, .165, P, .07), elips(1, -.1, 2.19, 1.82, .065, .055, .065, B, .05), elips(1, .1, 2.19, 1.82, .065, .055, .065, B, .05),
    ...[-1, 1].flatMap(p => [kaps(1, [.12 * p, 2.5, 1.38], [.34 * p, 2.45, 1.28], .065, .05, B, .07), kaps(1, [.36 * p, 2.3, .98], [.72 * p, 2.42, .78], .12, .025, M, .07), kaps(1, [.38 * p, 2.18, .95], [.64 * p, 2.16, .74], .09, .02, M, .06)]),
    ...[[-.42, .5], [.42, .5], [-.42, -.5], [.42, -.5]].flatMap(([x, z], i) => { const s = Math.sign(x), b = 2 + i; return [elips(b, x, .8, z, .23, .33, .28, B, .16), kaps(b, [x + .02 * s, .62, z], [x + .03 * s, .2, z], .17, .145, B, .1), elips(b, x + .03 * s, .12, z + .08, .19, .12, .23, B, .08), ...[-.1, 0, .1].map(q => elips(b, x + .03 * s + q, .08, z + .28, .062, .07, .08, P, .05))]; }),
    ...[0, 1, 2, 3].map(i => kaps(6 + i, [0, 1.02 + i * .02, -.82 - i * .5], [0, 1.04 + i * .02, -1.34 - i * .5], .36 - i * .08, .28 - i * .08, B, .12))], K, .07,
    [[0, 1.75, .1, .42, M, .7], [0, 1.68, -.5, .42, M, .7], [0, 2.1, .62, .3, M, .6], [0, 2.62, 1, .26, M, .55], ...[0, 1, 2, 3].map(i => [0, 1.42 - i * .07, -1.1 - i * .5, .3, M, .7]), [0, 1.05, -3, .25, 0x5fb2ef, .8], [-.33, 2.02, 1.45, .12, 0xffb3c4, .6], [.33, 2.02, 1.45, .12, 0xffb3c4, .6], [-.1, 2.21, 1.89, .035, 0x40688f, 1], [.1, 2.21, 1.89, .035, 0x40688f, 1]]));
  apvilk(g, K, [[kunas, svelni(0xffffff, { vertexColors: true, roughness: .42, ks: .45 })]]);
  const pav = nulipdyk('akysD', () => akiesPav('#1487c9', '#8ff0ff')), L = ledoMedziaga(), nag = svelni(0x7fb9e6, { roughness: .25 });
  for (const p of [-1, 1]) akis(galva, pav, .245 * p, .17, .285, .155, p * 1.9); const sy = new THREE.Mesh(nulipdyk('dSypsena', () => new THREE.TorusGeometry(.19, .014, 6, 24, 2.5)), svelni(0x47789f)); sy.position.set(0, -.06, .57); sy.rotation.set(-1.25, 0, -2.82); galva.add(sy);
  for (const p of [-1, 1]) { kristalas(galva, L, .2 * p, .36, -.12, .17, .72, -.55, -.28 * p); kristalas(galva, L, .32 * p, .24, -.2, .11, .42, -.75, -.6 * p); }
  for (const [x, y, z, r, h, a] of [[0, 1.95, .68, .2, .46, -.5], [0, 1.66, .28, .27, .66, -.3], [0, 1.6, -.12, .3, .76, -.35], [0, 1.5, -.52, .25, .6, -.5], [-.24, 1.56, .08, .15, .36, -.25], [.24, 1.56, .08, .15, .36, -.25], [-.25, 1.45, -.36, .16, .4, -.4], [.25, 1.45, -.36, .16, .4, -.4]]) kristalas(k, L, x, y - .05, z, r, h, a, -x * 1.6, x * 3);
  uodega.forEach((q, i) => kristalas(q, L, 0, .28 - i * .07, -.25, .18 - i * .03, .44 - i * .07, -.55)); const gal = uodega[3]; kristalas(gal, L, 0, .02, -.45, .24, .62, -1.5); for (const p of [-1, 1]) kristalas(gal, L, .05 * p, .02, -.42, .15, .42, -1.3, -.7 * p);
  kojos.forEach((q, i) => { for (const x of [-.1, 0, .1]) { const n = new THREE.Mesh(nulipdyk('nagas', () => new THREE.ConeGeometry(.035, .1, 10)), nag); n.position.set(.03 * (i % 2 ? 1 : -1) + x, -.69, .37); n.rotation.x = 1.75; q.add(n); } });
  sparnai.forEach((q, i) => { const p = i ? 1 : -1, o = new THREE.Mesh(nulipdyk('sOda' + i, () => sparnoOda(p)), svelni(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: .4, transparent: true, opacity: .93, emissive: 0x2a7fc4, emissiveIntensity: .18 })), z = new THREE.Mesh(nulipdyk('sKaulai' + i, () => sparnoKaulai(p)), svelni(0xffffff, { vertexColors: true, roughness: .45 })); o.castShadow = z.castShadow = true; q.add(o, z); kristalas(q, L, .95 * p, .62, .14, .1, .34, .5, -.3 * p); });
  g.userData = { rusis: 'd', k, galva, kojos, sparnai, uodega }; return g;
}
