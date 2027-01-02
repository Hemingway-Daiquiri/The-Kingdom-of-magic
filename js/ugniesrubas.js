// Ugnies lyderio šarvai pagal vaikų piešinį: raudonas šarvas su oranžinėmis smailėmis, oranžinės kelnės,
// batai iki kelių su smailėmis ir liepsnų nosimis, šalmas su ilga oranžine plunksna.
const LIEPSNOS = { raudona: '#c8201c', tamsi: '#a31614', oranzine: '#f28a1a', sviesi: '#ffab3a', gili: '#d96e10' };
const LIEPSNU_Y = .5, LIEPSNU_H = 1.5; // kokį aukštį dengia šarvo ir kelnių piešinys
const liepsnuUv = (x, y) => [x + .5, (y - LIEPSNU_Y) / LIEPSNU_H];

function liepsnuSarvas(K, lastele) { // be rankovių, pečių galai smailūs
  return jurosUv(lipdyk([kaps(0, [0, 1.72, 0], [0, 1.4, 0], .162, .134, 0xffffff, .08), elips(0, 0, 1.69, .005, .228, .18, .14, 0xffffff, .08), elips(0, 0, 1.825, -.012, .205, .07, .098, 0xffffff, .08), kaps(0, [0, 1.38, 0], [0, 1.27, 0], .135, .155, 0xffffff, .05),
    ...DPI.flatMap((p, i) => [elips(0, .09 * p, 1.69, .09, .1, .08, .058, 0xffffff, .045), elips(0, .155 * p, 1.6, -.02, .072, .15, .092, 0xffffff, .07), kaps(0, [.04 * p, 1.92, -.02], [.19 * p, 1.84, -.015], .04, .055, 0xffffff, .06), elips(4 + i, .262 * p, 1.8, 0, .1, .095, .112, 0xffffff, .05), kaps(4 + i, [.29 * p, 1.84, 0], [.425 * p, 1.885, -.01], .068, .012, 0xffffff, .05)])], K, lastele), liepsnuUv);
}
function liepsnuKelnes(K, lastele) {
  return jurosUv(lipdyk([kaps(0, [0, 1.33, 0], [0, 1.1, 0], .128, .148, 0xffffff, .08), ...DPI.flatMap((p, i) => [kaps(2 + i, [.095 * p, 1.07, 0], [.114 * p, .62, 0], .114, .09, 0xffffff, .05), elips(2 + i, .112 * p, .87, .022, .104, .16, .108, 0xffffff, .06), kaps(6 + i, [.114 * p, .6, 0], [.116 * p, .45, -.01], .088, .08, 0xffffff, .05)])], K, lastele), liepsnuUv);
}
function liepsnuRastas() { // raudonos smailės oranžiniame fone; po apatine smaile – oranžinės kelnės
  return paveikslas(1024, 1536, (t, w, h) => {
    const S = LIEPSNOS, P = (x, y) => [(x + .5) * w, h - (y - LIEPSNU_Y) / LIEPSNU_H * h], a = atsitiktinis(77); t.lineJoin = 'miter'; t.lineCap = 'round';
    t.fillStyle = S.oranzine; t.fillRect(0, 0, w, h); for (let i = 0; i < 520; i++) { const x = a() * w, y = a() * h; t.strokeStyle = i % 2 ? S.sviesi : S.gili; t.globalAlpha = .16; t.lineWidth = 7 + a() * 9; t.beginPath(); t.moveTo(x, y); t.lineTo(x + (a() - .5) * 14, y + 90 + a() * 130); t.stroke(); } t.globalAlpha = 1; // flomasterio brūkšniai
    const smaile = (y, st) => { const V = x => y + Math.abs(x) * .78 + Math.max(0, Math.abs(x) - .2) * -.35; t.beginPath(); const X = [-.5, -.34, -.2, 0, .2, .34, .5]; X.forEach((x, i) => t[i ? 'lineTo' : 'moveTo'](...P(x, V(x) + st))); [...X].reverse().forEach(x => t.lineTo(...P(x, V(x)))); t.closePath(); t.fillStyle = S.raudona; t.fill(); t.strokeStyle = S.tamsi; t.lineWidth = 5; t.stroke(); };
    for (const y of [1.085, 1.225, 1.36, 1.495, 1.63, 1.765]) smaile(y, .092);
    t.strokeStyle = S.raudona; t.lineWidth = 22; for (const p of DPI) { t.beginPath(); t.moveTo(...P(.15 * p, 1.24)); t.lineTo(...P(.165 * p, 1.45)); t.lineTo(...P(.222 * p, 1.68)); t.stroke(); } // šonų linijos
  });
}
function liepsnuBatai(K, lastele) { // aukšti batai; priekyje – liepsnos liežuvėliai
  return jurosUv(lipdyk(DPI.flatMap((p, i) => { const X = .118 * p, b = 6 + i; return [kaps(b, [X - .002 * p, .565, 0], [X, .34, -.016], .104, .094, 0xffffff, .03), kaps(b, [X, .34, -.016], [X, .1, -.01], .094, .078, 0xffffff, .03), elips(b, X, .078, .07, .075, .072, .165, 0xffffff, .05), elips(b, X, .018, .062, .08, .022, .176, 0xffffff, .01),
    kaps(b, [X, .075, .19], [X, .135, .325], .042, .007, 0xffffff, .02), ...[-1, 1].map(q => kaps(b, [X + q * .035, .06, .18], [X + q * .062, .095, .285], .034, .006, 0xffffff, .02))]; }), K, lastele), (x, y, z) => z > .215 ? [.5, .004] : [(x - Math.sign(x) * .118) / .25 + .5, riboj(y / .7, .004, 1)]);
}
function liepsnuBatuRastas() { // smailės nuo kelio iki kulkšnies, pėda raudona oranžiniais kraštais
  return paveikslas(384, 1024, (t, w, h) => {
    const S = LIEPSNOS, P = (x, y) => [(x + .5) * w, h - y / .7 * h]; t.fillStyle = S.oranzine; t.fillRect(0, 0, w, h); t.fillStyle = S.raudona; t.strokeStyle = S.tamsi; t.lineWidth = 5; t.fillRect(0, P(0, .135)[1], w, P(0, .035)[1] - P(0, .135)[1]);
    for (let i = 0; i < 5; i++) { const y = .165 + i * .088; t.beginPath(); [[-.36, .062], [0, 0], [.36, .062], [.36, .117], [0, .055], [-.36, .117]].forEach(([x, d], n) => t[n ? 'lineTo' : 'moveTo'](...P(x, y + d))); t.closePath(); t.fill(); t.stroke(); }
  });
}
function liepsnuSalmas(GY, K, lastele) { // kupolas, smailė virš kaktos ir smailūs skruostų galai
  return jurosUv(lipdyk([elips(1, 0, GY + .262, -.022, .168, .165, .185, 0xffffff, .03), ziedas(1, 0, GY + .258, -.018, .158, .174, .02, 0xffffff, .03), kaps(1, [0, GY + .29, .142], [0, GY + .222, .168], .03, .01, 0xffffff, .03), kaps(1, [0, GY + .385, -.02], [0, GY + .44, -.03], .035, .022, 0xffffff, .03),
    ...DPI.flatMap(p => [kaps(1, [.142 * p, GY + .25, .02], [.15 * p, GY + .13, .05], .04, .03, 0xffffff, .03), kaps(1, [.15 * p, GY + .13, .05], [.138 * p, GY + .015, .105], .03, .007, 0xffffff, .02)])], K, lastele), (x, y) => [x / .42 + .5, (y - GY) / .46]);
}
function liepsnuSalmoRastas() {
  return paveikslas(512, 560, (t, w, h) => {
    const S = LIEPSNOS, P = (x, y) => [(x + .5) * w, h - y * h]; t.fillStyle = S.raudona; t.fillRect(0, 0, w, h); t.strokeStyle = S.oranzine; t.lineJoin = 'miter';
    for (const [y, st] of [[.5, 30], [.66, 24], [.8, 20]]) { t.lineWidth = st; t.beginPath(); t.moveTo(...P(-.5, y + .02)); t.quadraticCurveTo(...P(-.2, y + .1), ...P(0, y)); t.quadraticCurveTo(...P(.2, y + .1), ...P(.5, y + .02)); t.stroke(); }
    t.lineWidth = 16; for (const p of DPI) { t.beginPath(); t.moveTo(...P(.3 * p, .46)); t.lineTo(...P(.28 * p, 0)); t.stroke(); } t.fillStyle = S.oranzine; t.fillRect(0, h * .94, w, h * .06); t.fillRect(0, 0, w, h * .05);
  });
}
function liepsnuPlunksna(galva, y, tamsus, toli) { // ilga oranžinė plunksna, vėjyje juda
  const j = sanaris(galva, 0, y, -.03), C = [0xf28a1a, 0xffab3a, 0xe0740f], geo = nulipdyk('lPlunksna' + (toli ? 'T' : ''), () => { const F = [kaps(0, [0, -.03, 0], [.015, .1, -.02], .018, .026, C[0], .02)];
    for (let i = 0; i < 9; i++) { const q = (i - 4) / 4, e = i % 3, T = [[.015, .09, -.02], [.06 + q * .012, .2 + q * .02, -.07 - q * .02], [.16 + q * .02, .285 + q * .05, -.16 - q * .035], [.3 + q * .015 + e * .02, .3 + q * .09, -.27 - q * .05], [.4 + e * .035, .25 + q * .12 - e * .015, -.36 - q * .05 - e * .02]], R = [.022, .03, .032, .027, .006]; for (let n = 0; n < 4; n++) F.push(kaps(0, T[n], T[n + 1], R[n], R[n + 1], C[e], .014)); } return lipdyk(F, [0], toli ? .026 : .016); });
  const o = new THREE.Mesh(geo, tikra('kailis', { vertexColors: true, spalva: atspalvis(tamsus), t: 2.4, n: .9, a: .8, roughness: .7, emissive: 0x5a1c00, emissiveIntensity: tamsus ? 0 : .35 })); o.castShadow = true; const f = Math.random() * 6; o.onBeforeRender = () => { const s = BANGOS.value * 2.1 + f; j.rotation.set(Math.sin(s * .8) * .07, Math.sin(s * .6) * .12, Math.sin(s) * .08); }; j.add(o);
}
