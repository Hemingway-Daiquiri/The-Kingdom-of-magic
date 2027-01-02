// Gėrio karalystė: čia prasideda žaidimas. Karalius papasakoja pasaką, o gerosios burtininkės atidaro vartus.
let geris = null; // issaugota.geris: 0 – dar nekalbėjome su karaliumi, 1 – einame pas burtininkes, 2 – vartai atidaryti
const GERIO_SIENA = -14, GERIO_KARALIUS = { x: 0, z: 36 }, BURTININKIU_VIETA = { x: 0, z: -7 };
const GERIO_VARTAI = [{ x: -31, z: -27, r: 4 }, { x: -17, z: -39, r: 4 }, { x: 0, z: -45, r: 4 }, { x: 17, z: -39, r: 4 }, { x: 31, z: -27, r: 4 }];
const arKaralyste = k => Object.keys(KARALYSTES).includes(k); // ar tai viena iš lyderių karalysčių

function kurkGerioKaraliu() { // toks pat kaip tamsos karalius, tik šviesus
  if (SKAICIAI.naujaGrafika) return kurkKaraliu(1, 'gerasKaralius');
  const o = kurkKaraliu(1), S = { 0x6a58a8: 0xffffff, 0x4a3d80: 0xf0e6d2, 0xc2487e: 0x3f86e0, 0xb9a8d8: 0xffdcc2, 0x6df0ff: 0x3a6fb0 };
  o.traverse(d => { if (!d.material || d.material.sviesi) return; const s = S[d.material.color.getHex()]; d.material.sviesi = true; if (s !== undefined) { d.material.color.setHex(s); d.material.emissive.setHex(0); } }); return o;
}
function kurkBurtininke(i) {
  if (SKAICIAI.naujaGrafika) return kurkTikraBurtininke(i);
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), rub = medziaga([0xffc2dd, 0xbfe3ff, 0xd9f2c0][i % 3]), b = medziaga(0xffffff), auk = medziaga(0xffd34d, { emissive: 0x5a3a00 }), oda = medziaga(0xffdcc2), pl = medziaga([0xf2d08a, 0xe9e4f2, 0xa8623a][i % 3]), ak = medziaga(0x2b4a8a), roz = medziaga(0xff9fb5);
  dalis(k, 'kug', rub, 0, 1.15, 0, .85, 2.3, .8); dalis(k, 'cil', b, 0, .12, 0, .84, .18, .8); dalis(k, 'rut', rub, 0, 1.9, 0, .36, .4, .3); dalis(k, 'cil', auk, 0, 1.55, 0, .33, .12, .31); for (let n = 0; n < 6; n++) dalis(k, 'kri', auk, Math.sin(n * 1.047) * .62, .55 + n % 2 * .3, Math.cos(n * 1.047) * .58, .08, .1, .05);
  const galva = sanaris(k, 0, 2.5, 0); dalis(galva, 'rut', oda, 0, 0, 0, .36); dalis(galva, 'rut', pl, 0, .06, -.11, .39, .38, .34); for (const p of [-1, 1]) { dalis(galva, 'rut', ak, .13 * p, .03, .33, .055, .07, .04); dalis(galva, 'rut', roz, .21 * p, -.1, .28, .06); dalis(galva, 'kug', pl, .3 * p, -.5, -.06, .15, 1.2, .17, Math.PI); } dalis(galva, 'rut', roz, 0, -.14, .33, .08, .03, .03);
  dalis(galva, 'cil', b, 0, .26, 0, .56, .06, .56); dalis(galva, 'kug', rub, 0, .78, -.03, .34, 1.1, .34, -.06); dalis(galva, 'cil', auk, 0, .34, 0, .35, .1, .35); dalis(galva, 'kri', auk, 0, 1.4, -.07, .16, .2, .08);
  const rankos = [-1, 1].map(p => { const r = sanaris(k, .36 * p, 2, .05); dalis(r, 'cil', rub, .08 * p, -.25, .15, .11, .6, .11, -.5, 0, .2 * p); dalis(r, 'rut', oda, .13 * p, -.5, .3, .11); return r; });
  dalis(rankos[0], 'cil', b, -.13, -.25, .5, .035, .9, .035, .5); dalis(rankos[0], 'kri', auk, -.13, .2, .74, .2, .24, .09); dalis(rankos[0], 'kri', auk, -.13, .2, .74, .24, .2, .09, 0, 0, .785); // lazdelė su žvaigžde
  g.userData = { k, galva, rankos }; return g;
}

function kurkGeri(kar) {
  geris = null; kurkScena(kar); if (kar !== 'geris') return; if (arPoPabaigos()) issaugota.geris = 2; /* pasaka jau žinoma, vartai visada atviri */ const g = pasaulis.grupe, W = GERIO_SIENA, sien = medziaga(0xf4ead4, { rastas: 'plyta' }), sien2 = medziaga(0xe0c9a0, { rastas: 'plyta' }), st = medziaga(0x3f74c0, { rastas: 'zvynai', t: .45, n: .9, a: .9 }), auk = medziaga(0xffc933, { emissive: 0x5a3a00 }), med = medziaga(0xb98348, { rastas: 'zieve' }), lang = medziaga(0xfff2a0, { emissive: 0x9a7a20 });
  for (let x = -58; x <= 58; x += 4) { if (Math.abs(x) < 6) continue; const y = aukstis(x, W); dalis(g, 'kub', Math.abs(x) % 8 ? sien : sien2, x, y + 1.4, W, 4.05, 5.6, 2); for (const d of [-1, 1]) dalis(g, 'kub', sien2, x + d, y + 4.6, W, 1, .9, 2); }
  for (let x = -58; x <= 58; x += 2) if (Math.abs(x) > 4) pasaulis.kliutys.push({ x, z: W, r: 1.4 });
  const siena = [0, -2.6, 2.6].map(x => ({ x, z: W, r: 1.8 })), y = aukstis(0, W); pasaulis.kliutys.push(...siena);
  for (const p of [-1, 1]) { dalis(g, 'cil', sien, 6.2 * p, y + 4, W, 2, 9, 2); dalis(g, 'cil', sien2, 6.2 * p, y + 8.6, W, 2.4, .8, 2.4); dalis(g, 'kug', st, 6.2 * p, y + 11, W, 2.5, 4.2, 2.5); dalis(g, 'kri', auk, 6.2 * p, y + 13.6, W, .4, .7, .4); dalis(g, 'rut', lang, 6.2 * p, y + 6, W + 1.9, .5, .75, .3); }
  dalis(g, 'kub', sien2, 0, y + 8, W, 9, 1.2, 2); const saul = sanaris(g, 0, y + 9.7, W); dalis(saul, 'rut', auk, 0, 0, 0, .8); for (let i = 0; i < 10; i++) { const a = i * .628; dalis(saul, 'kug', auk, Math.sin(a) * 1.25, Math.cos(a) * 1.25, 0, .2, .7, .15, 0, 0, -a); }
  const durys = [-1, 1].map(p => { const d = sanaris(g, 4.2 * p, y, W); dalis(d, 'kub', med, -2.1 * p, 3.6, 0, 4.15, 7.2, .5); for (const h of [1.3, 3.6, 5.9]) for (const q of [-1, 1]) dalis(d, 'kub', auk, -2.1 * p, h, .32 * q, 4, .25, .1); for (const q of [-1, 1]) dalis(d, 'rut', auk, -3.7 * p, 3.2, .45 * q, .22); return d; });
  // Šviesi pilis už karaliaus
  const pz = 49, py = aukstis(0, 45); dalis(g, 'kub', sien, 0, py + 4, pz, 15, 9, 7); pasaulis.kliutys.push({ x: 0, z: pz, r: 6 }, { x: -6, z: pz, r: 4 }, { x: 6, z: pz, r: 4 });
  for (const [x, z, h, r] of [[-7.5, -2, 13, 2], [7.5, -2, 13, 2], [-3.6, 2, 18, 1.8], [3.6, 2, 18, 1.8], [0, 1, 23, 2.2]]) { dalis(g, 'cil', sien, x, py + h / 2, pz + z, r, h, r); dalis(g, 'kug', st, x, py + h + 2.2, pz + z, r * 1.35, 4.8, r * 1.35); dalis(g, 'rut', lang, x, py + h * .78, pz + z - r, .4, .65, .2); dalis(g, 'kub', auk, x + .6, py + h + 5, pz + z, 1.2, .6, .06); dalis(g, 'cil', auk, x, py + h + 4.9, pz + z, .05, 1.6, .05); }
  dalis(g, 'kub', med, 0, py + 2, pz - 3.6, 3, 4.4, .3); for (const p of [-1, 1]) dalis(g, 'rut', lang, 3.4 * p, py + 5, pz - 3.5, .6, .9, .2);
  for (let i = 0; i < 6; i++) { const r = 34 - i * 1.3, v = new THREE.Mesh(new THREE.TorusGeometry(r, .66, 5, 40, Math.PI), new THREE.MeshBasicMaterial({ color: [0xff6b6b, 0xffb04d, 0xffe45a, 0x7fdc7a, 0x6bb8ff, 0xb78bff][i], transparent: true, opacity: .55 })); v.position.set(0, -3, 66); g.add(v); } // vaivorykštė
  const fontanas = { x: -11, z: 14 }, fy = aukstis(fontanas.x, fontanas.z); dalis(g, 'cil', sien2, fontanas.x, fy + .4, fontanas.z, 2.2, .9, 2.2); dalis(g, 'cil', medziaga(0x6fc8ff, { emissive: 0x1a4a7a }), fontanas.x, fy + .82, fontanas.z, 1.9, .12, 1.9); dalis(g, 'cil', sien, fontanas.x, fy + 1.3, fontanas.z, .3, 1.6, .3); dalis(g, 'cil', sien2, fontanas.x, fy + 2.1, fontanas.z, .9, .2, .9); pasaulis.kliutys.push({ ...fontanas, r: 2.4 }); const lasai = Array.from({ length: 12 }, () => dalis(g, 'rut', medziaga(0xbfeaff), 0, 0, 0, .13));
  const gyviai = [['ugnis', 13, 16, -2.1], ['ledas', 15, 24, -2.4], ['augalai', -15, 24, 2.3]].map(([k, x, z, r]) => { const o = kurkDrakona(k); o.scale.setScalar(.75); o.position.set(x, aukstis(x, z), z); o.rotation.y = r; g.add(o); pasaulis.kliutys.push({ x, z, r: 1.2 }); return o; }); // čia visi gyviai draugauja
  const karalius = kurkGerioKaraliu(); karalius.scale.setScalar(1.45); g.add(karalius); pasaulis.kliutys.push({ ...GERIO_KARALIUS, r: 1.4 });
  const burtininkes = [[-3.4, -8.5], [0, -10], [3.4, -8.5]].map(([x, z], i) => { const o = kurkBurtininke(i); g.add(o); return { o, x, z, n: x, kl: { x, z, r: .6 } }; }); pasaulis.kliutys.push(...burtininkes.map(q => q.kl));
  const zn = zenklas('❗', 1.8); g.add(zn); geris = { durys, siena, saul, fontanas, fy, lasai, gyviai, karalius, burtininkes, zn, atdara: issaugota.geris > 1 ? 1 : 0 }; if (geris.atdara) for (const k of siena) k.r = .01;
}

const arPrieGerio = () => !geris ? '' : atstumas(zaidejas.kas, GERIO_KARALIUS) < 8 ? 'k' : issaugota.geris < 2 && atstumas(zaidejas.kas, BURTININKIU_VIETA) < 8 ? 'b' : arPrieScenos() ? 'c' : '';
function pradekGeryje() { // kiekvieno lyderio žaidimas pirmą kartą prasideda čia
  pastatykKaralyste('geris'); lyderioBugnai(); Object.assign(lyderis, { x: 0, z: 17, r: 0, eina: 0 }); Object.assign(drakonas, { x: -3, z: 16.5, r: 0, eina: 0 }); kameraKampas = 0; kameraPolinkis = .5; zinute('Sveiki atvykę į Gėrio karalystę! ☀️', 3.5); perpiesk();
}
function kalbekGeryje() {
  const kur = arPrieGerio(), K = '☀️ Gėrio karalius', B = '🌟 Gerosios burtininkės', toliau = (t, f) => [[t, f, 1]], sakyk = (v, t, at) => rodykPokalbi(v, kn(t), at); if (!kur) return; if (kur === 'c') return kvieskKoncerta(); garsas('gerai');
  if (kur === 'b') {
    if (!issaugota.geris) return sakyk(B, 'Labas! Mes saugome Gėrio vartus. Pirma pasikalbėkite su karaliumi, jis laukia prie pilies!', toliau('Gerai!', baikKaraliausPokalbi));
    return sakyk(B, 'Karalius mums viską pasakė! Prieš kelionę pasirinkite vieną stebuklingą dovaną:', [['❤️ Drąsos širdelė', () => gaukDovana('s')], ['🎒 Maisto krepšys', () => gaukDovana('m')], ['✨ Juoko dulkės', () => gaukDovana('j')]]);
  }
  if (gauk('blogis').taika) return sakyk(K, 'Jūs sutaikėte Gėrį ir Blogį! Visos karalystės vėl draugauja. Mūsų vartai atviri, o karalystėse prie lentų 📜 laukia užduotėlės!', toliau('Prašom! 💛', baikKaraliausPokalbi));
  if (issaugota.geris) return sakyk(K, issaugota.geris > 1 ? 'Mūsų vartai jums visada atviri. Sėkmės kelionėje!' : 'Eikite prie vartų. Gerosios burtininkės jums padės!', toliau('Gerai!', baikKaraliausPokalbi));
  sakyk(K, 'Sveiki! Seniai seniai visos karalystės gyveno kartu. Bet tamsos karalius panoro daugiau valdžios, ir visi išsiskyrė.', toliau('Kas buvo toliau?', () =>
    sakyk(K, 'Dabar jis vėl nori mus užpulti! Užauginkite drakoną, surinkite keturis ženklus 👑 ir atverkite Blogio vartus.', toliau('O tada?', () =>
      sakyk(K, 'Tada pabandykite su juo susitaikyti, kad visi vėl draugautų. Ar padėsite?', toliau('Taip, padėsime! 💪', () => { issaugota.geris = 1; baikKaraliausPokalbi(); saugok(); garsas('pergale'); zinute('Valio! Eikite prie vartų pas gerąsias burtininkes. 🌟', 4); }))))));
}
function gaukDovana(d) {
  const i = issaugota; i.geris = 2; i.dovana = d; baikKaraliausPokalbi();
  if (d === 's') lyderis.gyv = lyderis.maks(); if (d === 'm') i.maistas += SKAICIAI.dovanuMaistas; if (d === 'j') i.dziaugsmas = 100;
  for (const k of geris.siena) k.r = .01; for (const b of geris.burtininkes) pabirk(b.x, aukstis(b.x, b.z) + 3, b.z, 0xffd93b, 22, 6); pabirk(zaidejas.kas.x, aukstis(zaidejas.kas.x, zaidejas.kas.z) + 2, zaidejas.kas.z, 0xff9fd0, 30, 6);
  garsas('vartai'); zinute({ s: 'Gavote drąsos širdelę! ❤️ Vartai atsiveria!', m: `Gavote maisto: ${SKAICIAI.dovanuMaistas} ${KARALYSTES[kar].maistoZenklas}! Vartai atsiveria!`, j: 'Drakonas juokiasi! ✨ Vartai atsiveria!' }[d], 4.5); saugok(); perpiesk();
}
function gerioUzduotis() {
  const g = issaugota.geris; if (!g) return 'Pasikalbėk su Gėrio karaliumi! ☀️'; if (g < 2) return 'Eik prie vartų pas gerąsias burtininkes! 🌟';
  if (koncertas) return 'Didysis milžiniukų koncertas! 🎶'; if (koncertasLaukia()) return 'Milžiniukai laukia scenoje! Eik į koncertą. 🎶';
  return `Keliauk pro vartus į savo karalystę ${KARALYSTES[kar].zenklas}`;
}
const gerioTikslas = () => !issaugota.geris ? GERIO_KARALIUS : issaugota.geris < 2 ? BURTININKIU_VIETA : koncertas ? null : koncertasLaukia() ? (zaidejas.kas.z < GERIO_SIENA + 3 ? { x: 0, z: GERIO_SIENA + 6 } : SCENA) : zaidejas.kas.z > GERIO_SIENA ? { x: 0, z: GERIO_SIENA - 3 } : vartai.find(v => v.k === kar);
// Žaidžiant daiktai ir drakonas lieka toje pačioje sienos pusėje kaip mes
function laikykPuseje(v) {
  if (geris) { if (lyderis.z > GERIO_SIENA) v.z = Math.max(v.z, GERIO_SIENA + 3); else v.z = Math.min(v.z, GERIO_SIENA - 3); }
  if (blogis) { if (lyderis.z < VARTU_Z) v.z = Math.min(v.z, VARTU_Z - 3); else v.z = Math.max(v.z, VARTU_Z + 3); }
}

function atnaujinkGeri(dt) {
  if (!geris) return; if (issaugota.geris > 1) geris.atdara = Math.min(1, geris.atdara + dt * .5); else for (const v of [lyderis, drakonas]) v.z = Math.max(v.z, GERIO_SIENA + 2.5);
  for (const b of geris.burtininkes) { const t = issaugota.geris > 1 && b.n ? b.n * 1.75 : issaugota.geris > 1 ? 9 : b.n; b.x += (t - b.x) * Math.min(1, dt * 1.5); b.kl.x = b.x; } // praleidžia pro vartus
}
function rodykGeri() {
  const q = geris; if (!q) return; const a = sklandu(q.atdara), v = zaidejas.kas; q.durys[0].rotation.y = a * 1.9; q.durys[1].rotation.y = -a * 1.9; q.saul.rotation.z = laikas * .3;
  const K = GERIO_KARALIUS, ky = aukstis(K.x, K.z); q.karalius.position.set(K.x, ky, K.z); q.karalius.rotation.y = atstumas(v, K) < 22 ? Math.atan2(v.x - K.x, v.z - K.z) : Math.PI; judink(q.karalius, laikas, 0, 0, false);
  q.burtininkes.forEach((b, i) => { const u = b.o.userData; b.o.position.set(b.x, aukstis(b.x, b.z) + .25 + Math.sin(laikas * 2 + i * 2) * .15, b.z); b.o.rotation.y = Math.atan2(v.x - b.x, v.z - b.z); u.rankos[0].rotation.x = -.3 + Math.sin(laikas * 2.5 + i) * .25; u.galva.rotation.z = Math.sin(laikas * 1.6 + i) * .08; });
  q.gyviai.forEach((o, i) => judink(o, laikas + i * 3, 0, 0, false)); const F = q.fontanas; q.lasai.forEach((o, i) => { const t = (laikas * .8 + i / 12) % 1, k = i * 2.4; o.position.set(F.x + Math.sin(k) * t * 1.6, q.fy + 2.3 + Math.sin(t * Math.PI) * 1.1 - t * 1.4, F.z + Math.cos(k) * t * 1.6); });
  const t = issaugota.geris > 1 ? null : issaugota.geris ? BURTININKIU_VIETA : K; q.zn.visible = !!t && vyksta && !pokalbis && !pramoga; if (t) q.zn.position.set(t.x, aukstis(t.x, t.z) + (issaugota.geris ? 6 : 6.3) + Math.sin(laikas * 3) * .25, t.z);
}
