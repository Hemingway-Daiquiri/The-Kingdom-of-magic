// Iš anksto nulipdo visas figūras ir sudeda į „assets/formos“, kad žaidimas greitai užsikrautų.
// Žaidimui šio failo nereikia. Paleisti pakeitus ar pridėjus figūrų:
//   npm i --no-save playwright meshoptimizer && node irankiai/iskepk.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const SAKNIS = path.join(__dirname, '..'), KUR = path.join(SAKNIS, 'assets/formos');
const SUPAPRASTINTI = 1; // 0 – nesupaprastinti
const KLAIDA = .22; // kiek supaprastinta figūra gali skirtis nuo tikrosios (ląstelės dalimis)

async function surink(telefonas) { // atidaro žaidimą ir užrašo, kokių figūrų kur prireikia
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), c = await b.newContext({ viewport: { width: 320, height: 200 }, hasTouch: telefonas, isMobile: telefonas }), p = await c.newPage(); p.setDefaultTimeout(600000);
  p.on('pageerror', e => { console.error(e); process.exit(1); });
  await p.addInitScript(() => { window.requestAnimationFrame = () => 0; window.DecompressionStream = undefined; window.VIETOS = {}; window.VIETA = 'ledas'; window.LIPDOMA = (r, k, l) => { window.RAKTAS = [r, k, l]; }; });
  await p.goto('file://' + path.join(SAKNIS, 'index.html')); await p.waitForFunction(() => window.ZAIDIMAS_PARUOSTAS, null, { polling: 100 });
  const formos = await p.evaluate(() => {
    const F = {}, tikras = nulipdyk, isvalyk = () => { for (const k in LIPDINIAI) if (LIPDINIAI[k].isBufferGeometry) delete LIPDINIAI[k]; };
    const uzrasyk = THREE.BufferGeometry.prototype.setIndex; let laukia = null; window.LIPDOMA = (r, k, l) => { laukia = [r, k, l]; (VIETOS[VIETA] = VIETOS[VIETA] || []).push(r); };
    THREE.BufferGeometry.prototype.setIndex = function (x) { const g = uzrasyk.call(this, x); if (laukia && this.attributes.skinIndex) { const [r, k, l] = laukia; laukia = null; if (!F[r]) { const T = a => { const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let t = ''; for (let i = 0; i < b.length; i += 32768) t += String.fromCharCode.apply(0, b.subarray(i, i + 32768)); return btoa(t); }, A = n => T(this.attributes[n].array); F[r] = { k, l, poz: A('position'), nor: A('normal'), spa: A('color'), ks: k > 1 ? A('skinWeight') : '', ki: k > 1 ? A('skinIndex') : '', id: T(new Uint32Array(this.index.array)) }; } } return g; };
    const daryk = (v, f) => { VIETA = v; isvalyk(); f(); }, visos = Object.keys(KARALYSTES);
    daryk('meniu', () => { kurkPasauli('ledas'); kurkLyderi('ledas'); kurkDrakona('ledas'); }); // ko reikia pirmam vaizdui
    for (const k of [...visos, 'geris', 'blogis']) daryk(k, () => { const senas = gauk(k).taika; pastatykKaralyste(k); if (k === 'blogis') { gauk(k).taika = 1; pastatykKaralyste(k); gauk(k).taika = senas; } if (k === 'ledas') kurkVarle(); });
    for (const k of visos) daryk('v-' + k, () => { kurkLyderi(k); kurkDrakona(k); });
    daryk('priesai', () => { for (const k of visos) { kurkLyderi(k, true); kurkDrakona(k, true); } });
    window.FORMOS2 = F; return { F: {}, VIETOS, raktai: Object.keys(F) };
  });
  const T = (t, K) => { const q = Buffer.from(t, 'base64'); return new K(q.buffer.slice(q.byteOffset, q.byteOffset + q.length)); };
  for (let i = 0; i < formos.raktai.length; i += 20) Object.assign(formos.F, await p.evaluate(r => Object.fromEntries(r.map(k => [k, FORMOS2[k]])), formos.raktai.slice(i, i + 20))); // dalimis, kad naršyklei užtektų atminties
  for (const f of Object.values(formos.F)) { for (const n of ['poz', 'nor', 'spa', 'ks']) f[n] = T(f[n], Float32Array); f.ki = T(f.ki, Uint16Array); f.id = T(f.id, Uint32Array); }
  await b.close(); return formos;
}

const zz = d => { d = d << 16 >> 16; return (d << 1 ^ d >> 15) & 65535; };
function koduok(g, S) { // supaprastina, surikiuoja ir supakuoja vieną figūrą
  const n0 = g.poz.length / 3, K = g.k > 1 ? g.k : 0; let id = new Uint32Array(g.id);
  if (SUPAPRASTINTI && id.length > 600) {
    const kn = Math.min(K, 20), at = 6 + kn, A = new Float32Array(n0 * at); for (let i = 0; i < n0; i++) { for (let c = 0; c < 3; c++) { A[i * at + c] = g.nor[i * 3 + c]; A[i * at + 3 + c] = Math.sqrt(Math.max(0, g.spa[i * 3 + c])); } for (let q = 0; q < 4; q++) if (g.ki[i * 4 + q] < kn) A[i * at + 6 + g.ki[i * 4 + q]] += g.ks[i * 4 + q]; }
    const P = new Float32Array(g.poz), mast = S.getScale(P, 3), sv = [.35, .35, .35, 1, 1, 1, ...Array(kn).fill(.7)].map(w => w * g.l / mast * 1.0);
    const [r] = S.simplifyWithAttributes(id, P, 3, A, at, sv, null, 300, g.l * KLAIDA / mast, []); if (r.length) id = r;
  }
  const [nr, n] = S.reorder(id.length ? (id = new Uint32Array(id)) : id, true, true), sen = new Uint32Array(n); nr.forEach((q, i) => { if (q !== 0xffffffff) sen[q] = i; }); // meshoptimizer pertvarko „id“ vietoje
  const ma = [9e9, 9e9, 9e9], M = [-9e9, -9e9, -9e9]; for (const i of sen) for (let c = 0; c < 3; c++) { ma[c] = Math.min(ma[c], g.poz[i * 3 + c]); M[c] = Math.max(M[c], g.poz[i * 3 + c]); } const m = Math.max(...M.map((v, c) => v - ma[c])) / 16383 || 1, out = [];
  for (let c = 0; c < 3; c++) { let p = 0; const a = [], b = []; for (const i of sen) { const v = Math.round((g.poz[i * 3 + c] - ma[c]) / m), z = zz(v - p); p = v; a.push(z & 255); b.push(z >> 8); } out.push(...a, ...b); }
  const baitai = (kiek, f) => { for (let c = 0; c < kiek; c++) { let p = 0; for (const i of sen) { const v = f(i, c) & 255; out.push(v - p & 255); p = v; } } };
  baitai(3, (i, c) => Math.round(g.nor[i * 3 + c] * 127)); baitai(3, (i, c) => Math.round(Math.sqrt(Math.min(1, Math.max(0, g.spa[i * 3 + c]))) * 255));
  if (K) { const W = {}; for (const i of sen) { const w = [0, 1, 2, 3].map(q => Math.round(g.ks[i * 4 + q] * 255)); w[0] += 255 - w[0] - w[1] - w[2] - w[3]; W[i] = w; } baitai(4, (i, c) => W[i][c]); baitai(4, (i, c) => W[i][c] ? g.ki[i * 4 + c] : 0); }
  let did = 0; for (const q of id) { let v = did - q; if (v < 0) throw Error('indeksai'); if (!v) did++; do { out.push(v > 127 ? v & 127 | 128 : v); v >>>= 7; } while (v); }
  const f = v => +v.toPrecision(7); return { d: [n, id.length, out.length, g.k, ...ma.map(f), +m.toPrecision(8)], out, buvo: g.id.length / 3, liko: id.length / 3 };
}

(async () => {
  const { MeshoptSimplifier: S, MeshoptEncoder: E } = await import(require.resolve('meshoptimizer')); await S.ready; await E.ready; S.useExperimentalFeatures = true;
  const S2 = { simplifyWithAttributes: S.simplifyWithAttributes.bind(S), getScale: S.getScale.bind(S), reorder: (id, t, o) => E.reorderMesh(id, t, o) };
  const [A, T] = await Promise.all([surink(false), surink(true)]), F = { ...T.F, ...A.F }, kur = {};
  for (const V of [A.VIETOS, T.VIETOS]) for (const [v, r] of Object.entries(V)) for (const k of r) (kur[k] = kur[k] || new Set()).add(v);
  const pak = {}; for (const [k, v] of Object.entries(kur)) { const kar = [...v].filter(q => !/^v-|priesai|meniu/.test(q)); let p = v.has('meniu') ? 'meniu' : v.has('ledas') || v.has('v-ledas') || kar.length > 1 ? 'pradzia' : kar.length ? kar[0] : v.size > 1 ? 'priesai' : [...v][0].replace('v-', ''); (pak[p] = pak[p] || []).push(k); }
  fs.rmSync(KUR, { recursive: true, force: true }); fs.mkdirSync(KUR, { recursive: true });
  for (const [p, r] of Object.entries(pak)) {
    const sar = [], d = []; let buvo = 0, liko = 0; for (const k of r.sort()) { const q = koduok(F[k], S2); sar.push([k, ...q.d]); d.push(Buffer.from(q.out)); buvo += q.buvo; liko += q.liko; }
    const J = Buffer.from(JSON.stringify(sar)), N = Buffer.alloc(4); N.writeUInt32LE(J.length); const z = zlib.gzipSync(Buffer.concat([N, J, ...d]), { level: 9 });
    fs.writeFileSync(path.join(KUR, p + '.js'), `formuPaketas('${p}','${z.toString('base64')}');\n`); console.log(p, r.length, 'figūrų,', Math.round(buvo), '→', Math.round(liko), 'trikampių,', (z.length / 1024).toFixed(0), 'KB');
  }
})();
