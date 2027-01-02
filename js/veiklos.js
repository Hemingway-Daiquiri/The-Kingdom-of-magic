// Ką veikia gyvūnai, drakonas ir lyderis, kai mes stovime: kiekvienas turi savo pomėgių ir nusibodus imasi vis kito.
const VEIKLOS = {
  pertrauka: [.5, 2.2], // kiek sekundžių pailsi tarp užsiėmimų (nuo, iki)
  toli: 7.5,            // kaip toli nuo mūsų nueina
  // ko kas mėgsta imtis (jei parašyta kelis kartus – daro dažniau)
  drakonas: ['uosto', 'sparnai', 'purtosi', 'kvepia', 'eina', 'dairosi', 'sedi'],
  lyderis: ['dairosi', 'mojuoja', 'mankstinasi', 'eina', 'prie'],
  kiskis: ['kasa', 'prausiasi', 'begioja', 'soka', 'slepiasi', 'uosto', 'prie', 'eina'],
  zudikas: ['valgo', 'pilvas', 'soka', 'eina', 'purtosi', 'dairosi', 'prie'],
  arklys: ['uosto', 'sukasi', 'kasa', 'sedi', 'eina', 'purtosi', 'begioja', 'prie'],
  draugelis: ['uosto', 'sukasi', 'soka', 'kasa', 'begioja', 'prie', 'sedi'],
  milziniukas: ['soka', 'dairosi', 'eina', 'mojuoja', 'prie', 'sukasi'],
  mazylis: ['soka', 'sukasi', 'eina', 'prie']
};
const VEIKLU_LAIKAS = { uosto: 3, kasa: 2.8, dairosi: 2.6, sedi: 5, purtosi: 1.1, sukasi: 1.8, soka: 1.9, sparnai: 2.6, kvepia: 1.8, prausiasi: 3.2, slepiasi: 4, valgo: 3, pilvas: 2.4, mojuoja: 2.4, mankstinasi: 3.4, eina: 5, begioja: 4.5, prie: 5 };
const ZEMES_SPALVA = { ledas: 0xffffff, ugnis: 0x6a4a3c, vanduo: 0xf3dca0, augalai: 0x7a5232, vejas: 0xffffff }, NARIAI = new Map();
const tarpo = (a, b) => a + Math.random() * (b - a);

function galiVeikti(v, n) { // žuvis nesikasa, o paukštis nesisėda
  const u = v.o.userData, ketur = u.kojos && u.kojos.length === 4 && !u.plaukia && !(u.sparnai && u.rusis !== 'd');
  if (n === 'sparnai') return !!u.sparnai && u.sparnai.length > 0; if (n === 'sedi') return ketur && !!u.keliai; if (n === 'kasa') return ketur; if (n === 'mojuoja') return !!u.rankos; return true;
}
function baikVeikla(v) { v.veikla = null; v.pertrauka = tarpo(...VEIKLOS.pertrauka); }
function pradekVeikla(v, kas) {
  const dabar = [...palyda].map(q => q !== v && q.veikla && q.veikla.kas), vd = zaidejas.kas, geri = (v === drakonas && arSuirzes() ? SUIRZES.veiklos : VEIKLOS[kas]).filter(n => n !== v.ankstesne && !dabar.includes(n) && galiVeikti(v, n)), n = geri[Math.random() * geri.length | 0]; if (!n) return baikVeikla(v);
  const w = v.veikla = { kas: n, t: 0, iki: VEIKLU_LAIKAS[n] * tarpo(.85, 1.25), a: Math.atan2(v.x - vd.x, v.z - vd.z), p: Math.random() < .5 ? -1 : 1 }; v.ankstesne = n;
  if (n === 'eina') { const a = w.a + w.p * tarpo(.5, 1.8), R = tarpo(3.5, VEIKLOS.toli - 1); w.tikslas = { x: vd.x + Math.sin(a) * R, z: vd.z + Math.cos(a) * R }; }
  if (n === 'prie') { const d = [...palyda].filter(q => q !== v && atstumas(q, vd) < 9); if (!d.length) return baikVeikla(v); w.draugas = d[Math.random() * d.length | 0]; }
}
// Kai stovime: grąžina true, jei gyvūnas pats turi ką veikti
function uzsiima(v, kas, dt) {
  const B = BUDAI[kas], vd = zaidejas.kas, w = v.veikla; if (kova || atstumas(v, vd) > VEIKLOS.toli + 3) { v.veikla = null; return false; }
  if (v === drakonas) { const M = drakonuiGroja(); if (M) { v.veikla = null; juda(v, v, 0, dt, B); ziurekIMuzika(M, dt); return true; } } // groja muzika – šoka (js/sokis.js)
  if (!w) { v.pertrauka = (v.pertrauka ?? tarpo(.6, 2.4)) - dt; juda(v, v, 0, dt, B); if (v.pertrauka <= 0) pradekVeikla(v, kas); return true; }
  w.t += dt; if (w.t > w.iki) { baikVeikla(v); juda(v, v, 0, dt, B); return true; }
  if (w.kas === 'eina') { if (atstumas(v, w.tikslas) < .7) baikVeikla(v); juda(v, w.tikslas || v, 2.4, dt, B); }
  else if (w.kas === 'begioja') { const a = w.a + w.p * w.t * 1.1, R = Math.min(VEIKLOS.toli - 1.5, 4.5 + B.storis); juda(v, { x: vd.x + Math.sin(a + w.p * .5) * R, z: vd.z + Math.cos(a + w.p * .5) * R }, 5.5, dt, B); }
  else if (w.kas === 'prie') { const q = w.draugas, r = B.storis + (q.storis || .5) + .7; if (atstumas(v, q) > r + .3) juda(v, q, 3.6, dt, B); else { w.kas = 'soka'; w.t = 0; w.iki = 2; if (q.veikla || q === vd || !q.pertrauka) { /* draugas užsiėmęs */ } else q.veikla = { kas: 'soka', t: 0, iki: 1.8 }; juda(v, v, 0, dt, B); } }
  else {
    juda(v, v, 0, dt, B);
    if (w.kas === 'sukasi') { v.r += w.p * dt * 5.5; v.eina = .45; }
    if (w.kas === 'nusisuka') nusisuk(v, dt); if (w.kas === 'urzgia' && !w.buvo) { w.buvo = 1; suurzk(); suirzimas.kitas = laikas + SUIRZES.urzgia[0]; }
    if (w.kas === 'kasa' && Math.random() < dt * 9) pabirk(v.x - Math.sin(v.r) * .4, aukstis(v.x, v.z) + .25, v.z - Math.cos(v.r) * .4, ZEMES_SPALVA[pasaulis.kar] || 0xd8c8a0, 2, 2.5);
    if (w.kas === 'valgo' && Math.random() < dt * 4) pabirk(v.x + Math.sin(v.r) * .9, aukstis(v.x, v.z) + 1, v.z + Math.cos(v.r) * .9, 0xffffff, 2, 1.5);
    if (w.kas === 'kvepia' && w.t > .5 && w.t < 1.3) { ziokis(v.o, .3); if (Math.random() < dt * 14) { v.o.updateMatrixWorld(true); const b = burnosVieta(v.o); pabirk(b.x, b.y, b.z, KARALYSTES[kar].suvis || 0xffffff, 2, 1.6); } }
  }
  return true;
}

// Kūno judesiai pridedami prie įprastų, o kitą akimirką nuimami, kad niekas neužstrigtų
function nuimkPozas() { for (const [o, t] of NARIAI) { const [x, y, z, a, b, c] = t; o.rotation.x -= x; o.rotation.y -= y; o.rotation.z -= z; o.position.x -= a; o.position.y -= b; o.position.z -= c; } NARIAI.clear(); }
function pridek(o, rx = 0, ry = 0, rz = 0, py = 0, px = 0, pz = 0) { if (!o) return; const t = NARIAI.get(o) || [0, 0, 0, 0, 0, 0]; t[0] += rx; t[1] += ry; t[2] += rz; t[3] += px; t[4] += py; t[5] += pz; NARIAI.set(o, t); o.rotation.x += rx; o.rotation.y += ry; o.rotation.z += rz; o.position.x += px; o.position.y += py; o.position.z += pz; }
function rodykVeiklas() {
  for (const v of palyda) {
    const w = v.veikla; if (!w || !v.o || v === zaidejas.kas || v === arklys && zaidejas.joja === 'a') continue;
    const u = v.o.userData, t = w.t, s = sklandu(Math.min(1, t * 2.5, (w.iki - t) * 2.5)), K = u.k, G = u.galva || u.burna, L = u.kojos || [], zm = u.rusis === 'l', dr = u.rusis === 'd', uod = Array.isArray(u.uodega) ? u.uodega : u.uodega ? [u.uodega] : [];
    if (w.kas === 'uosto') { pridek(G, (dr ? .55 : .7) * s + Math.sin(t * 11) * .07 * s, Math.sin(t * 1.9) * .35 * s); if (!dr) pridek(K, .07 * s); }
    else if (w.kas === 'dairosi') pridek(G, -.1 * s, Math.sin(t * 2.3) * .75 * s);
    else if (w.kas === 'kasa') { pridek(G, .5 * s); pridek(K, .1 * s); for (const i of [0, 1]) pridek(L[i], (-.45 + Math.sin(t * 15 + i * 3.14) * .6) * s); uod.forEach(n => pridek(n, 0, Math.sin(t * 9) * .3 * s)); }
    else if (w.kas === 'sedi') { const q = s * (dr ? .8 : 1); pridek(K, -.3 * q); for (const i of [0, 1]) pridek(L[i], .3 * q); for (const i of [2, 3]) { pridek(L[i], -.95 * q); pridek(u.keliai[i], 1.5 * q); } const kl = L[2].position; pridek(K, 0, 0, 0, -kl.y * .38 * q); pridek(G, .2 * q, Math.sin(t * 1.1) * .4 * q); uod.forEach(n => pridek(n, 0, Math.sin(t * 4) * .25 * s)); }
    else if (w.kas === 'purtosi') { pridek(K, 0, 0, Math.sin(t * 34) * .09 * s); pridek(G, 0, 0, Math.sin(t * 34 + 1) * .28 * s); (u.ausys || []).forEach(n => pridek(n, 0, 0, Math.sin(t * 34) * .5 * s)); }
    else if (w.kas === 'soka') { const h = Math.abs(Math.sin(t * 7)); pridek(K, 0, 0, Math.sin(t * 7) * .07 * s, h * .42 * s); pridek(G, -.15 * s, 0, Math.sin(t * 7) * .12 * s); (u.rankos || []).forEach((n, i) => pridek(n, -h * 1.2 * s)); }
    else if (w.kas === 'sparnai') { pridek(G, -.3 * s); pridek(K, -.07 * s); (u.sparnai || []).forEach((n, i) => pridek(n, 0, 0, (i ? 1 : -1) * (.45 + Math.sin(t * 5) * .22) * s)); }
    else if (w.kas === 'kvepia') pridek(G, (t < .5 ? -.35 : .05) * s);
    else if (w.kas === 'prausiasi') { pridek(K, -.5 * s, 0, 0, .06 * s); for (const i of [0, 1]) pridek(L[i], (-1.5 + Math.sin(t * 13 + i * 3.14) * .3) * s); for (const i of [0, 1]) pridek((u.galines || L.slice(2))[i], .5 * s); pridek(G, .45 * s + Math.sin(t * 13) * .1 * s); }
    else if (w.kas === 'valgo') { pridek(K, .16 * s); (u.rankos || []).forEach((n, i) => pridek(n, (-1.15 + Math.sin(t * 7 + i * 3.14) * .75) * s)); if (u.burna) u.burna.scale.y = 1 + Math.abs(Math.sin(t * 9)) * .7 * s; }
    else if (w.kas === 'pilvas') { (u.rankos || []).forEach((n, i) => pridek(n, -.75 * s, (i ? -1 : 1) * .5 * s, Math.sin(t * 6) * .12 * s)); pridek(K, -.08 * s, 0, Math.sin(t * 3) * .05 * s); if (u.pilvas) u.pilvas.scale.multiplyScalar(1 + Math.abs(Math.sin(t * 6)) * .05 * s); }
    else if (w.kas === 'mojuoja') { const r = u.rankos[1]; pridek(r, -2.5 * s, 0, (.35 + Math.sin(t * 9) * .35) * s); pridek(G, 0, 0, .1 * s); }
    else if (w.kas === 'mankstinasi') { const q = (.5 - .5 * Math.cos(t * 3.7)) * s; u.rankos.forEach((r, i) => pridek(r, -2.7 * q, 0, (i ? 1 : -1) * .25 * q)); pridek(K, 0, Math.sin(t * 1.85) * .35 * s); }
  }
}
