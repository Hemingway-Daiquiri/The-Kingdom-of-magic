// Vandens lyderio rūbas pagal vaikų piešinį: violetiniai marškiniai su mėlyna smaile ir rombais, rausvos žvynuotos kelnės
// su mėlynais pelekais, mėlyni batai su baltomis smailėmis, trikampis skydas ir lazda su rombu.
const JUROS_SPALVOS = { melyna: '#1238d0', tamsi: '#122684', violetine: '#a53cba', rausva: '#e23cae', balta: '#f4f1ff' };
const JMEL = 0x1a36b4, JRAU = 0xe23cae;

function jurosUv(g, f) { const p = g.attributes.position, v = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { const [a, b] = f(p.getX(i), p.getY(i), p.getZ(i)); v[i * 2] = a; v[i * 2 + 1] = b; } g.setAttribute('uv', new THREE.BufferAttribute(v, 2)); return g; }
function jurosMarskiniai(K, lastele) { // liekna, atletiška figūra: tiesūs pečiai, siauras liemuo
  return jurosUv(lipdyk([kaps(0, [0, 1.72, 0], [0, 1.4, 0], .158, .128, 0xffffff, .08), elips(0, 0, 1.69, .005, .225, .18, .135, 0xffffff, .08), elips(0, 0, 1.825, -.012, .205, .07, .095, 0xffffff, .08), kaps(0, [0, 1.38, 0], [0, 1.31, 0], .128, .142, 0xffffff, .05),
    ...DPI.flatMap((p, i) => [elips(0, .09 * p, 1.69, .09, .095, .075, .055, 0xffffff, .045), elips(0, .155 * p, 1.6, -.02, .07, .15, .09, 0xffffff, .07), kaps(0, [.04 * p, 1.92, -.02], [.19 * p, 1.84, -.015], .04, .055, 0xffffff, .06), elips(4 + i, .275 * p, 1.785, 0, .102, .108, .105, 0xffffff, .05), kaps(4 + i, [.285 * p, 1.76, 0], [.325 * p, 1.62, -.01], .092, .084, 0xffffff, .05)])], K, lastele), (x, y) => [x * 1.02 + .5, (y - 1.15) / .8]);
}
function jurosRastas() { // marškinių raštas: trikampiukai, mėlyna smailė, rombai, rankovių juostelės
  return paveikslas(1280, 1024, (t, w, h) => {
    const S = JUROS_SPALVOS, P = ([x, y]) => [(x + .5) * w, h - (y - 1.15) / .8 * h], kelias = L => { t.beginPath(); L.forEach((q, i) => t[i ? 'lineTo' : 'moveTo'](...P(q))); t.closePath(); }, dek = (L, c, kr, st = 9) => { kelias(L); t.fillStyle = c; t.fill(); if (kr) { t.strokeStyle = kr; t.lineWidth = st; t.stroke(); } }; t.lineJoin = 'round';
    t.fillStyle = S.violetine; t.fillRect(0, 0, w, h);
    const V = x => 1.685 - (.2 - Math.min(.2, Math.abs(x))) * .72; // viršutinis smailės kraštas
    for (const [x, d] of [[-.2, .075], [-.14, .085], [-.073, .1], [0, .125], [.073, .1], [.14, .085], [.2, .075]]) dek([[x - .037, V(x) + d], [x + .037, V(x) + d], [x, V(x) - .01]], S.rausva, S.melyna, 10);
    dek([[-.3, 1.71], [-.2, V(.2)], [0, V(0)], [.2, V(.2)], [.3, 1.71], [.3, 1.62], [.2, 1.6], [0, 1.425], [-.2, 1.6], [-.3, 1.62]], S.melyna);
    const R = [[-.175, 1.555], [-.07, 1.47], [0, 1.41], [.07, 1.47], [.175, 1.555], [.125, 1.45], [.17, 1.335], [-.17, 1.335], [-.125, 1.45]]; t.save(); kelias(R); t.clip(); t.fillStyle = S.rausva; t.fillRect(0, 0, w, h); t.strokeStyle = S.melyna; t.lineWidth = 11; for (let i = -14; i < 14; i++) for (const e of [-1, 1]) { t.beginPath(); t.moveTo(...P([i * .062 - .3 * e, 1.25])); t.lineTo(...P([i * .062 + .3 * e, 1.75])); t.stroke(); } t.restore(); kelias(R); t.strokeStyle = S.melyna; t.lineWidth = 12; t.stroke();
    t.strokeStyle = S.tamsi; t.lineWidth = 12; for (const p of DPI) for (const y of [1.84, 1.75, 1.66]) { t.beginPath(); t.moveTo(...P([.265 * p, y + .03])); t.lineTo(...P([.46 * p, y - .045])); t.stroke(); } // rankovės
    t.strokeStyle = S.melyna; t.lineWidth = 34; for (const p of DPI) { t.beginPath(); t.moveTo(...P([.17 * p, 1.53])); t.lineTo(...P([.48 * p, 1.5])); t.stroke(); } t.lineWidth = 40; t.beginPath(); t.moveTo(...P([-.25, 1.145])); t.lineTo(...P([.25, 1.145])); t.stroke();
  });
}
function jurosKelnes(K, lastele) { // lieknos, bet tvirtos kojos
  return jurosUv(lipdyk([kaps(0, [0, 1.33, 0], [0, 1.1, 0], .125, .145, 0xffffff, .08), ...DPI.flatMap((p, i) => [kaps(2 + i, [.095 * p, 1.07, 0], [.114 * p, .62, 0], .112, .084, 0xffffff, .05), elips(2 + i, .112 * p, .87, .022, .1, .16, .104, 0xffffff, .06), kaps(6 + i, [.114 * p, .58, 0], [.118 * p, .2, -.012], .083, .072, 0xffffff, .05), elips(6 + i, .12 * p, .44, -.025, .083, .12, .084, 0xffffff, .05)])], K, lastele), (x, y, z) => { const c = Math.sign(x) * .114 * riboj((.95 - y) / .22, 0, 1); return [Math.abs(Math.atan2(x - c, z + .002)) * .125 / .058, y / .1]; });
}
function jurosZvynai() { // rausvi žvynai mėlynais krašteliais
  const r = paveikslas(128, 220, (t, w, h) => {
    const S = JUROS_SPALVOS, zv = (x, y) => { t.beginPath(); t.moveTo(x - w / 2, y - h * .32); t.lineTo(x - w / 2, y + h * .12); t.quadraticCurveTo(x - w * .46, y + h * .5, x, y + h * .52); t.quadraticCurveTo(x + w * .46, y + h * .5, x + w / 2, y + h * .12); t.lineTo(x + w / 2, y - h * .32); t.closePath(); const g = t.createLinearGradient(0, y - h * .2, 0, y + h * .52); g.addColorStop(0, '#7a1c78'); g.addColorStop(.55, S.rausva); g.addColorStop(1, '#e258bd'); t.fillStyle = g; t.fill(); t.strokeStyle = S.melyna; t.lineWidth = 15; t.stroke(); };
    for (const k of [2, 1, 0, -1, -2]) { const y = h * .5 * k + h * .2; for (let i = -1; i < 3; i++) zv(i * w + (k & 1 ? w / 2 : 0), y); }
  }); r.wrapS = r.wrapT = THREE.RepeatWrapping; r.anisotropy = 4; return r;
}
function jurosBatai(K, lastele) {
  return jurosUv(lipdyk(DPI.flatMap((p, i) => { const X = .119 * p, b = 6 + i; return [kaps(b, [X, .24, -.014], [X, .1, -.01], .088, .078, 0xffffff, .03), elips(b, X, .078, .07, .075, .072, .165, 0xffffff, .05), elips(b, X, .018, .062, .08, .022, .176, 0xffffff, .01)]; }), K, lastele), (x, y, z) => [(x - Math.sign(x) * .119) / .24 + .5, riboj((z + .36 - y) / .6, 0, 1)]);
}
function jurosBatuRastas() { // mėlyni batai su dviem baltomis smailėmis
  return paveikslas(256, 512, (t, w, h) => { const S = JUROS_SPALVOS; t.fillStyle = S.melyna; t.fillRect(0, 0, w, h); t.strokeStyle = S.balta; t.lineWidth = 30; t.lineJoin = 'miter'; for (const v of [.4, .56]) { t.beginPath(); t.moveTo(w * .1, h * (1 - v)); t.lineTo(w * .5, h * (1 - v - .13)); t.lineTo(w * .9, h * (1 - v)); t.stroke(); } });
}
function jurosOda(K, lastele) { // lieknos, tvirtos rankos, plaštakos ir kaklas
  return lipdyk([kaps(0, [0, 1.86, -.01], [0, 2.07, 0], .076, .07, 0xffffff, .04), ...DPI.flatMap((p, i) => [kaps(4 + i, [.305 * p, 1.72, 0], [.36 * p, 1.5, -.02], .066, .053, 0xffffff, .04), elips(4 + i, .338 * p, 1.6, .02, .054, .09, .056, 0xffffff, .035), kaps(8 + i, [.36 * p, 1.5, -.02], [.418 * p, 1.2, .085], .056, .04, 0xffffff, .04), elips(8 + i, .378 * p, 1.42, .005, .061, .09, .057, 0xffffff, .04), elips(8 + i, .43 * p, 1.1, .12, .046, .066, .061, 0xffffff, .03), ...[0, 1, 2, 3].map(q => kaps(8 + i, [(.457 - q * .004) * p, 1.07 - q * .012, .168 - q * .037], [.413 * p, 1.02, .157 - q * .032], .019, .0155, 0xffffff, .012)), kaps(8 + i, [.398 * p, 1.12, .153], [.383 * p, 1.055, .193], .019, .0155, 0xffffff, .015)])], K, lastele);
}
const jurosPlokste = (vardas, taskai, gylis, lenkta) => nulipdyk('jPl' + vardas, () => { const s = new THREE.Shape(); taskai.forEach((q, i) => i ? q.length > 2 ? s.quadraticCurveTo(...q) : s.lineTo(...q) : s.moveTo(...q)); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: gylis, bevelEnabled: true, bevelSize: lenkta, bevelThickness: lenkta, bevelSegments: 3, curveSegments: 14 }); });
function jurosDaiktai(d, sk, keliai, tamsus) { // lazda, skydas ir kojų pelekai
  const sp = new THREE.Color(atspalvis(tamsus)), M = (c, r = .3) => tikra('odine', { spalva: new THREE.Color(c).multiply(sp), t: 2, n: .15, a: .35, roughness: r, envMapIntensity: 1 }), mel = M(JMEL), rau = M(JRAU), dek = (t, f, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(f, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; t.add(o); return o; };
  // Lazda: mėlyna, su rausva juosta, viršuje rombas, apačioje smaigalys
  const kotas = nulipdyk('jKotas', () => new THREE.CylinderGeometry(.03, .034, 1.5, 14)), juosta = nulipdyk('jJuosta', () => new THREE.BoxGeometry(.022, 1.44, .012)), rombas = nulipdyk('jRombas', () => new THREE.OctahedronGeometry(1)); dek(d, kotas, mel, 0, 0, .3, 1.5708); for (let i = 0; i < 4; i++) { const a = i * 1.5708; dek(d, juosta, rau, Math.sin(a) * .0275, Math.cos(a) * .0275, .3, 1.5708, a); }
  dek(d, rombas, mel, 0, 0, 1.17).scale.set(.1, .1, .15); dek(d, nulipdyk('jZiedas', () => new THREE.CylinderGeometry(.052, .052, .05, 14)), mel, 0, 0, -.44, 1.5708); dek(d, rombas, mel, 0, 0, -.5).scale.set(.055, .055, .11); dek(d, nulipdyk('jZiedas2', () => new THREE.CylinderGeometry(.045, .045, .02, 14)), rau, 0, 0, -.4, 1.5708);
  // Skydas: mėlynas, su rausvu trikampiu ir mėlynu rombu
  dek(sk, jurosPlokste('skydas', [[-.33, .34], [.33, .34], [.34, -.02, 0, -.46], [-.34, -.02, -.33, .34]], .03, .018), mel, 0, 0, .05); dek(sk, jurosPlokste('trikampis', [[-.185, .215], [.185, .215], [0, -.15]], .012, .006), rau, 0, 0, .096); dek(sk, jurosPlokste('rombas', [[0, .185], [.066, .1], [0, .0], [-.066, .1]], .012, .008), mel, 0, 0, .112);
  // Po du pelekus kiekvienos blauzdos išorėje
  const pel = jurosPlokste('pelekas', [[0, -.05], [.07, -.01, .2, .15], [.14, .15, .125, .19], [.05, .1, 0, .05]], .012, .008); keliai.forEach((q, i) => { const p = i ? 1 : -1; for (const y of [-.02, -.19]) { const o = dek(q, pel, mel, .072 * p, y, -.008); o.scale.x = p; } });
}
