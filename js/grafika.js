// Nauja, pasakiška išvaizda. Figūros lipdomos iš minkštų formų, kurios susilieja į vientisą kūną (kaip plastilinas).
const grazu = kar => SKAICIAI.naujaGrafika && !!kar; // perpieštos visos karalystės

// ----- Lipdymas: kiekviena forma turi kaulą, spalvą ir minkštumą -----
const riboj = (x, a, b) => x < a ? a : x > b ? b : x;
const elips = (kaulas, x, y, z, rx, ry, rz, sp, k = .12) => ({ t: 0, kaulas, x, y, z, rx, ry, rz, sp, k, R: Math.max(rx, ry, rz) });
const kaps = (kaulas, a, b, r1, r2, sp, k = .12) => ({ t: 1, kaulas, x: a[0], y: a[1], z: a[2], dx: b[0] - a[0], dy: b[1] - a[1], dz: b[2] - a[2], r1, r2, sp, k, R: Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) + Math.max(r1, r2), ll: (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 + (b[2] - a[2]) ** 2 || 1e-6 });
const ziedas = (kaulas, x, y, z, r, rz, storis, sp, k = .03, gauruota = 0) => ({ t: 2, kaulas, x, y, z, r, rz: rz / r, storis, sp, k, R: Math.max(r, rz) + storis, g: gauruota });
function atst(f, x, y, z) {
  const px = x - f.x, py = y - f.y, pz = z - f.z;
  if (f.t === 0) { const a = px * px * f.ia, b = py * py * f.ib, c = pz * pz * f.ic, k0 = Math.sqrt(a + b + c), k1 = Math.sqrt(a * f.ia + b * f.ib + c * f.ic); return k1 < 1e-6 ? -Math.min(f.rx, f.ry, f.rz) : k0 * (k0 - 1) / k1; }
  if (f.t > 2) { const e = f.e, a = e[0] * px + e[1] * py + e[2] * pz, b = e[4] * px + e[5] * py + e[6] * pz, c = e[8] * px + e[9] * py + e[10] * pz; if (f.t === 3) { const A = a / f.rx, B = b / f.ry, C = c / f.rz, k0 = Math.sqrt(A * A + B * B + C * C), k1 = Math.sqrt((A / f.rx) ** 2 + (B / f.ry) ** 2 + (C / f.rz) ** 2); return k1 < 1e-6 ? -Math.min(f.rx, f.ry, f.rz) : k0 * (k0 - 1) / k1; } // pasuktas elipsoidas
    const m = Math.min(f.rx, f.rz), h = f.ry / 2, rd = Math.min(m, h) * .22, ny = riboj(b / f.ry + .5, 0, 1), R = f.kug ? m * (1 - ny * .96) : m, sl = f.kug ? f.ry / Math.hypot(f.ry, m) : 1, q = (Math.hypot(a / f.rx, c / f.rz) * m - R) * sl + rd, w = Math.abs(b) - h + rd; return Math.min(Math.max(q, w), 0) + Math.hypot(Math.max(q, 0), Math.max(w, 0)) - rd; } // ritinys arba kūgis
  if (f.t === 1) { const h = riboj((px * f.dx + py * f.dy + pz * f.dz) / f.ll, 0, 1), a = px - f.dx * h, b = py - f.dy * h, c = pz - f.dz * h; return Math.sqrt(a * a + b * b + c * c) - (f.r1 + (f.r2 - f.r1) * h); }
  const q = Math.hypot(px, pz / f.rz) - f.r, d = Math.hypot(q, py) - f.storis; return f.g ? d + (Math.sin(x * 23 + z * 9) * Math.sin(y * 25 + x * 7) * Math.sin(z * 24 + y * 8)) * f.g : d;
}
// Visas formas paverčiame vienodais įrašais – tada lipdoma kelis kartus greičiau. cR – apgaubiantis rutulys: toli esančių formų neskaičiuojame
const ruosk = f => { const t = f.t, D = v => v === undefined ? 0 : v, k1 = t === 1, dx = D(f.dx), dy = D(f.dy), dz = D(f.dz); SP.set(f.sp); return { t, neg: !!f.neg, kaulas: f.kaulas, k: f.k + 1e-12, x: f.x + 1e-12, y: f.y + 1e-12, z: f.z + 1e-12, cx: f.x + dx / 2 + 1e-12, cy: f.y + dy / 2 + 1e-12, cz: f.z + dz / 2 + 1e-12, cR: t === 0 ? Math.max(f.rx, f.ry, f.rz) + .04 : k1 ? Math.sqrt(f.ll) / 2 + Math.max(f.r1, f.r2) + .04 : t > 2 ? 1.25 * f.R + .1 : 99.5, dx: dx + 1e-12, dy: dy + 1e-12, dz: dz + 1e-12, ll: D(f.ll) + 1e-12, r1: D(f.r1) + 1e-12, r2: D(f.r2) + 1e-12, rx: D(f.rx) + 1e-12, ry: D(f.ry) + 1e-12, rz: D(f.rz) + 1e-12, ia: t === 0 ? 1 / (f.rx * f.rx) : .5, ib: t === 0 ? 1 / (f.ry * f.ry) : .5, ic: t === 0 ? 1 / (f.rz * f.rz) : .5, r: D(f.r), storis: D(f.storis), g: D(f.g), kug: D(f.kug), e: f.e || null, R: f.R, rgb: [SP.r, SP.g, SP.b], sp: f.sp }; };
function laukas(formos, x, y, z) { let d = 9; for (let i = 0; i < formos.length; i++) { const f = formos[i], q = f.neg ? f.k - d + f.cR : d + f.k + f.cR; if (q < 0) { if (f.neg) continue; } else { const a = x - f.cx, b = y - f.cy, c = z - f.cz; if (a * a + b * b + c * c > q * q) continue; } if (f.neg) { const e = -atst(f, x, y, z), h = riboj(.5 - .5 * (d - e) / f.k, 0, 1); d = d + (e - d) * h + f.k * h * (1 - h); continue; } const e = atst(f, x, y, z); if (d === 9) { d = e; continue; } const h = riboj(.5 + .5 * (d - e) / f.k, 0, 1); d = d + (e - d) * h - f.k * h * (1 - h); } return d; }
const SP = new THREE.Color(), SP3 = new THREE.Color();
// Paverčia formas į lygų paviršių. dazai: [x, y, z, spindulys, spalva, stiprumas]
function lipdyk(formos, kaulu, lastele = .06, dazai = [], juostos) {
  const raktas = formosRaktas(formos, kaulu.length, lastele, dazai, juostos), paruosta = paruostaForma(raktas); if (paruosta) return paruosta; if (window.LIPDOMA) LIPDOMA(raktas, kaulu.length, lastele); // iš anksto nulipdyta figūra
  formos = formos.map(ruosk);
  const m = [9, 9, 9], M = [-9, -9, -9]; for (const f of formos) { if (f.neg) continue; const e = [f.x + (f.dx || 0) / 2, f.y + (f.dy || 0) / 2, f.z + (f.dz || 0) / 2], R = f.t > 2 ? [f.R, f.R, f.R] : f.t === 0 ? [f.rx, f.ry, f.rz] : f.t === 1 ? [Math.abs(f.dx) / 2 + Math.max(f.r1, f.r2), Math.abs(f.dy) / 2 + Math.max(f.r1, f.r2), Math.abs(f.dz) / 2 + Math.max(f.r1, f.r2)] : [f.r + f.storis, f.storis, f.r * f.rz + f.storis]; for (let i = 0; i < 3; i++) { m[i] = Math.min(m[i], e[i] - R[i] - .12); M[i] = Math.max(M[i], e[i] + R[i] + .12); } }
  const n = m.map((v, i) => Math.ceil((M[i] - v) / lastele) + 1), [nx, ny, nz] = n, V = new Float32Array(nx * ny * nz), I = (i, j, k) => i + nx * (j + ny * k);
  const visos = formos, Q = 5, bx = Math.ceil(nx / Q), by = Math.ceil(ny / Q), bl = [], br = lastele * Q * .9; // erdvę dalijame į kubelius, kad lipdytų greičiau
  for (let c = 0; c * Q < nz; c++) for (let b = 0; b < by; b++) for (let a = 0; a < bx; a++) { const x = m[0] + (a + .5) * Q * lastele, y = m[1] + (b + .5) * Q * lastele, z = m[2] + (c + .5) * Q * lastele, es = visos.map(f => atst(f, x, y, z)); let mn = 9; visos.forEach((f, i) => { if (!f.neg && es[i] < mn) mn = es[i]; }); const toli = mn > br * 1.8 + .12, L = toli ? null : visos.filter((f, i) => f.neg ? es[i] < br * 1.6 + f.k * 1.5 : es[i] < mn + br * 2.6 + f.k * 1.5); bl.push(L); for (let k = c * Q; k < Math.min(nz, c * Q + Q); k++) for (let j = b * Q; j < Math.min(ny, b * Q + Q); j++) for (let i = a * Q; i < Math.min(nx, a * Q + Q); i++) V[I(i, j, k)] = toli ? mn : laukas(L, m[0] + i * lastele, m[1] + j * lastele, m[2] + k * lastele); }
  const vid = new Int32Array(nx * ny * nz).fill(-1), poz = [], nor = [], spa = [], ki = [], ks = [], tri = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  const at = new Float32Array(visos.length), vienas = kaulu.length < 2;
  const gr = (x, y, z) => { const e = .009, p = laukas(formos, x + e, y - e, z - e), q = laukas(formos, x - e, y - e, z + e), r = laukas(formos, x - e, y + e, z - e), s = laukas(formos, x + e, y + e, z + e), a = p - q - r + s, b = -p - q + r + s, c = -p + q - r + s, l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = []; let viduj = 0; for (let q = 0; q < 8; q++) { const v = V[I(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; c.push(v); if (v < 0) viduj++; } if (!viduj || viduj === 8) continue;
    formos = bl[(i / Q | 0) + bx * ((j / Q | 0) + by * (k / Q | 0))] || visos; let x = 0, y = 0, z = 0, s = 0; for (const [a, b] of E) if (c[a] < 0 !== c[b] < 0) { const t = c[a] / (c[a] - c[b]); x += (a & 1) + ((b & 1) - (a & 1)) * t; y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; s++; }
    x = m[0] + (i + x / s) * lastele; y = m[1] + (j + y / s) * lastele; z = m[2] + (k + z / s) * lastele; let g = gr(x, y, z); const d = riboj(laukas(formos, x, y, z), -lastele * .5, lastele * .5); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; g = gr(x, y, z);
    vid[I(i, j, k)] = poz.length / 3; poz.push(x, y, z); nor.push(...g);
    const ds = vienas ? null : kaulu.map(() => 9); let mn = 9, r = 0, gg = 0, bb = 0, W = 0; for (let h = 0; h < formos.length; h++) { const f = formos[h]; if (f.neg) continue; const e = at[h] = atst(f, x, y, z); if (ds && e < ds[f.kaulas]) ds[f.kaulas] = e; if (e < mn) mn = e; }
    for (let h = 0; h < formos.length; h++) { const f = formos[h]; if (f.neg || at[h] - mn > .25) continue; const w = Math.exp(-(at[h] - mn) * 28), q = f.rgb; r += q[0] * w; gg += q[1] * w; bb += q[2] * w; W += w; } r /= W; gg /= W; bb /= W; if (juostos) { SP.set(0xf4f8ff).lerp(SP3.set(formos[0].sp), juostos(x, y, z)); r = SP.r; gg = SP.g; bb = SP.b; }
    for (const [dx, dy, dz, R, sp, st] of dazai) { const w = st * Math.exp(-((x - dx) ** 2 + (y - dy) ** 2 + (z - dz) ** 2) / (R * R)); SP.set(sp); r += (SP.r - r) * w; gg += (SP.g - gg) * w; bb += (SP.b - bb) * w; } spa.push(r, gg, bb);
    if (vienas) { ki.push(0, 0, 0, 0); ks.push(1, 0, 0, 0); continue; }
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

// ----- Medžiagos: švelni šviesa ir spindintis kraštelis -----
function svelni(spalva = 0xffffff, { kr = 0x9fd4ff, ks = .35, ...kita } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: spalva, roughness: .62, metalness: 0, envMapIntensity: .55, ...kita });
  m.onBeforeCompile = s => { s.uniforms.krS = { value: new THREE.Color(kr).multiplyScalar(ks) }; s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 krS;\nvoid main() {').replace('#include <opaque_fragment>', 'outgoingLight += krS * pow(1. - saturate(dot(normalize(vViewPosition), normal)), 2.6) * (.55 + .45 * normal.y);\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'svelni'; m.userData.zenklas = `svelni${kr},${ks}`; m.userData.zenkloF = m.onBeforeCompile; return m;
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
function apvilk(g, kaulai, dalys) { g.updateMatrixWorld(true); const sk = new THREE.Skeleton(kaulai); for (const [geo, med] of dalys) { const o = new THREE.SkinnedMesh(geo, med); o.castShadow = o.receiveShadow = true; ribok(o); g.add(o); o.updateMatrixWorld(true); o.bind(sk, o.matrixWorld); } }
