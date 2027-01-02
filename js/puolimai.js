// Pavojai ant žemės (raudonos žymės, iš kurių reikia pabėgti) ir milžinų puolimai. Karaliaus judesiai – js/karalius.js.
// Ratas: pilnėja iš vidurio, o kai prisipildo – trenkia. Juosta: pro ją tuoj pralėks milžinas arba karalius.
const pavojai = [], PAVOJU_VAIZDAI = [];

// q: { f: 'ratas' | 'juosta', x, z, r – pusė pločio, t – kiek sekundžių liko, delsa – kada pasirodys, iMus – atsiras ten, kur tada stovėsime,
//      kampas ir ilgis – juostai, seka – kaip greitai vejasi, kiek – kiek sekundžių vejasi, daiktas – kas nukrenta, spalva – trupinių, pabaiga() }
function pavojus(q) { Object.assign(q, { T: q.t, delsa: q.delsa || 0 }); pavojai.push(q); return q; }
function arPavojuje(q, v, p = 0) {
  if (q.delsa > 0 && q.iMus) return false; const dx = v.x - q.x, dz = v.z - q.z; if (q.f !== 'juosta') return Math.hypot(dx, dz) < q.r + p;
  const s = Math.sin(q.kampas), c = Math.cos(q.kampas), i = dx * s + dz * c; return i > -q.r - p && i < q.ilgis + p && Math.abs(dx * c - dz * s) < q.r + p;
}
function pataikyk(q) { // žymė trenkė: jei stovime joje, netenkame širdelės
  const v = zaidejas.kas; if (zaidejas.ore > 0 || !arPavojuje(q, v) || v.saugus > laikas) return false; v.saugus = laikas + SKAICIAI.pavojausPertrauka;
  for (let i = 0; i < (kova.tipas === 'm' ? SKAICIAI.milzinoZala : 1); i++) zeiskMus(); nustumk(v, q.f === 'juosta' ? { x: v.x - Math.sin(q.kampas), z: v.z - Math.cos(q.kampas) } : atstumas(v, q) > .1 ? q : { x: v.x, z: v.z + 1 }, 1.4);
  if (kova.tipas === 'm' && milzinas.faze === 'muzika') milzinas.jega -= SKAICIAI.milzinoSmugioBauda; return true;
}
function atnaujinkPavojus(dt) {
  if (!kova) { pavojai.length = 0; return; }
  for (const q of pavojai.slice()) {
    if (q.delsa > 0) { q.delsa -= dt; if (q.delsa <= 0 && q.iMus) { q.x = zaidejas.kas.x; q.z = zaidejas.kas.z; } continue; }
    q.t -= dt; if (q.t > 0) continue;
    if (q.seka && q.t > -q.kiek) { // sūkurys vejasi, bet yra lėtesnis už mus
      const v = zaidejas.kas, d = atstumas(v, q) || 1; if (zaidejas.slepiasi <= 0) { q.x += (v.x - q.x) / d * q.seka * dt; q.z += (v.z - q.z) / d * q.seka * dt; } if (!pataikyk(q)) continue;
    } else if (!q.seka) { pataikyk(q); drebulys = Math.max(drebulys, .25); garsas('smugis'); }
    if (q.f === 'ratas' && q.spalva) for (let i = 0; i < 2; i++) pabirk(q.x, aukstis(q.x, q.z) + .4 + i * .6, q.z, q.spalva, q.r > 4 ? 12 : 7, q.r > 4 ? 9 : 5);
    pavojai.splice(pavojai.indexOf(q), 1); if (q.pabaiga) q.pabaiga();
  }
}

// ----- Kaip žymės atrodo: krantas, pilnėjantis vidus ir iš viršaus krentantis daiktas -----
const PAVOJU_DAIKTAI = { // forma, spalva, šviesa, permatomumas
  kamuolys: [() => new THREE.IcosahedronGeometry(.95, 1), 0xff7a1f, 0xff4a00], varveklis: [() => new THREE.ConeGeometry(.55, 2.8, 7).rotateX(Math.PI), 0xcdefff, 0x2f7fc0, .9], lasas: [() => new THREE.SphereGeometry(.95, 14, 10), 0x7fd8ff, 0x1c78c0, .75],
  akmuo: [() => new THREE.DodecahedronGeometry(1.05, 0), 0x8b8a80, 0x000000], tamsa: [() => new THREE.OctahedronGeometry(.95, 0), 0x5a2a9a, 0x6a1ad0],
  sukurys: [() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const t = i / 39, a = t * 25, r = .25 + t * 1.25; return new THREE.Vector3(Math.cos(a) * r, t * 3.6, Math.sin(a) * r); })), 150, .11, 5), 0xffffff, 0x8f9ff0, .8]
};
function pavojausVaizdas(i) {
  if (PAVOJU_VAIZDAI[i]) return PAVOJU_VAIZDAI[i];
  const med = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, fog: false }), g = new THREE.Group(), zym = new THREE.Group(), m = med(0xff2a1a, .45), k = med(0xffe06a, .95);
  const F = [['pavKrastas', () => new THREE.RingGeometry(.93, 1, 44).rotateX(-1.5708), k], ['pavVidus', () => new THREE.CircleGeometry(1, 36).rotateX(-1.5708), m], ['pavJuosta', () => new THREE.PlaneGeometry(2, 1).rotateX(-1.5708).translate(0, 0, .5), m], ['pavRemas', () => { const s = new THREE.Shape([[-1, 0], [1, 0], [1, 1], [-1, 1]].map(p => new THREE.Vector2(...p))); s.holes.push(new THREE.Path([[-.9, .015], [.9, .015], [.9, .985], [-.9, .985]].map(p => new THREE.Vector2(...p)))); return new THREE.ShapeGeometry(s).rotateX(1.5708); }, k]];
  const o = F.map(([v, f, md], n) => { const q = new THREE.Mesh(nulipdyk(v, f), md); q.renderOrder = 2 + n; zym.add(q); return q; }), krenta = new THREE.Mesh(FORMOS.kri, new THREE.MeshStandardMaterial({ roughness: .5 })); krenta.castShadow = false; g.add(zym, krenta); scena.add(g);
  return PAVOJU_VAIZDAI[i] = { g, zym, krastas: o[0], vidus: o[1], juosta: o[2], remas: o[3], krenta, yra: null };
}
function rodykPavojus() {
  let n = 0; for (const q of pavojai) { if (q.delsa > 0) continue;
    const w = pavojausVaizdas(n++), f = Math.max(0, Math.min(1, 1 - q.t / q.T)), J = q.f === 'juosta', y = aukstis(q.x, q.z), mirga = .32 + f * .2 + (f > .6 ? Math.sin(laikas * 24) * .12 : 0); w.g.visible = true; w.zym.position.set(q.x, y + .2, q.z); w.zym.rotation.y = J ? q.kampas : 0;
    w.krastas.visible = w.vidus.visible = !J; w.juosta.visible = w.remas.visible = J; w.vidus.material.opacity = mirga;
    if (J) { w.remas.scale.set(q.r, 1, q.ilgis); w.juosta.scale.set(q.r, 1, q.ilgis * Math.max(.02, f)); } else { w.krastas.scale.setScalar(q.r); w.vidus.scale.setScalar(q.r * Math.max(.02, f)); }
    const D = PAVOJU_DAIKTAI[q.daiktas]; w.krenta.visible = !!D && (q.seka ? true : q.t < .55);
    if (w.krenta.visible) { if (w.yra !== q.daiktas) { w.yra = q.daiktas; w.krenta.geometry = nulipdyk('pav-' + q.daiktas, D[0]); const m = w.krenta.material; m.color.setHex(D[1]); m.emissive.setHex(D[2]); m.opacity = D[3] || 1; m.transparent = !!D[3]; m.needsUpdate = true; }
      if (q.seka) { w.krenta.position.set(q.x, y, q.z); w.krenta.rotation.set(0, -laikas * 9, 0); w.krenta.scale.setScalar(.15 + .85 * f); } else { w.krenta.position.set(q.x, y + .6 + Math.max(0, q.t) * 26, q.z); w.krenta.rotation.set(0, laikas * 5, 0); w.krenta.scale.setScalar(Math.min(1.5, q.r / 2.1)); } }
  }
  for (; n < PAVOJU_VAIZDAI.length; n++) PAVOJU_VAIZDAI[n].g.visible = false;
}

// ----- Milžinų puolimai: kiekvienas turi savo triuką, o sprintuoti ir trepsėti moka visi -----
const MILZINU_TRIUKAI = { // ką sako pirmą kartą, kiek žymių (ramus, piktas), kas krenta
  ugnis: { tekstas: 'Milžinas mėto ugnį! Bėk iš raudonų ratų! 🔥', kiek: [1, 3], daiktas: 'kamuolys', spalva: 0xff5a14 },
  ledas: { tekstas: 'Krenta varvekliai! Bėk iš raudonų ratų! ❄️', kiek: [3, 5], daiktas: 'varveklis', spalva: 0xbfe9ff, aplink: 4.2 },
  vanduo: { tekstas: 'Lašai krenta ten, kur stovi! Nesustok! 💧', kiek: [3, 4], daiktas: 'lasas', spalva: 0x6fd0ff, paeiliui: .55 },
  augalai: { tekstas: 'Milžinas ridena akmenis! Bėk į šoną! 🪨', kiek: [4, 5], daiktas: 'akmuo', spalva: 0x8b8a80, eile: .28 },
  vejas: { tekstas: 'Tave vejasi sūkurys! Bėk nuo jo! 🌪️', kiek: [1, 2], daiktas: 'sukurys', spalva: 0xe6dcff, vejasi: true }
};
const milzinasPiktas = () => milzinas.gyv <= MZ().gyvybes() / 2;
const milzinoPradzia = () => Object.assign(milzinas, { nr: 0, ilsisi: SKAICIAI.milzinoPirmas, ispejo: {}, sprintas: null, sokis: null, kelia: 0, buvoPiktas: false });
function ispek(k, t) { if (!milzinas.ispejo[k]) { milzinas.ispejo[k] = 1; zinute(t, 1.9); } garsas('ne'); }
function milzinoTriukas() {
  const m = milzinas, v = lyderis, T = MILZINU_TRIUKAI[pasaulis.kar], n = T.kiek[milzinasPiktas() ? 1 : 0], t = SKAICIAI.milzinoTaikymasis, r = SKAICIAI.milzinoRatas, a = Math.atan2(v.x - m.x, v.z - m.z); ispek('t', T.tekstas); m.kelia = t;
  for (let i = 0; i < n; i++) {
    const q = { f: 'ratas', x: v.x, z: v.z, r, t, daiktas: T.daiktas, spalva: T.spalva };
    if (T.vejasi) { const k = a + (i ? 2.5 : .6); Object.assign(q, { x: m.x + Math.sin(k) * 4, z: m.z + Math.cos(k) * 4, r: 1.25, seka: SKAICIAI.sukurioGreitis, kiek: SKAICIAI.sukurioLaikas }); }
    else if (T.eile) { const d = 3.4 + i * 3.1; Object.assign(q, { x: m.x + Math.sin(a) * d, z: m.z + Math.cos(a) * d, r: 1.9, delsa: i * T.eile }); }
    else if (T.paeiliui) Object.assign(q, { iMus: i > 0, delsa: i * T.paeiliui });
    else if (i) { const k = a + i * 6.283 / (n - 1) + .5, d = T.aplink || 4.6; Object.assign(q, { x: v.x + Math.sin(k) * d, z: v.z + Math.cos(k) * d, delsa: i * .12 }); }
    pavojus(q);
  }
}
function milzinoSprintas() {
  const m = milzinas, V = MILZINO_VIETA, a = Math.atan2(lyderis.x - m.x, lyderis.z - m.z); let L = Math.min(12, atstumas(lyderis, m) + 3); while (L > 3 && Math.hypot(m.x + Math.sin(a) * L - V.x, m.z + Math.cos(a) * L - V.z) > SKAICIAI.arenosDydis - 3.4) L -= .25;
  ispek('s', 'Milžinas bėgs tiesiai! Šok į šoną! 💨'); m.sprintas = { t: SKAICIAI.milzinoTaikymasis, x: m.x, z: m.z, x2: m.x + Math.sin(a) * L, z2: m.z + Math.cos(a) * L, a }; pavojus({ f: 'juosta', x: m.x, z: m.z, kampas: a, ilgis: L + 1.5, r: 1.9, t: SKAICIAI.milzinoTaikymasis });
}
function milzinoTrypimas() { const m = milzinas; ispek('r', 'Milžinas trepsi! Bėk tolyn nuo jo! 🦶'); m.sokis = pavojus({ f: 'ratas', x: m.x, z: m.z, r: SKAICIAI.milzinoTrypimas, t: SKAICIAI.milzinoTaikymasis, spalva: MZ().dulkes }); }

function milzinasPuola(dt) { // kviečiama visą dvikovą
  const m = milzinas, V = MILZINO_VIETA, v = lyderis, d = atstumas(v, m); let eina = 0; m.kelia = Math.max(0, m.kelia - dt);
  if (m.faze !== 'muzika') { m.eina += (0 - m.eina) * Math.min(1, dt * 6); return; } // užburtas stovi ir svirduliuoja
  const pyk = milzinasPiktas(); if (pyk && !m.buvoPiktas) { m.buvoPiktas = true; zinute('Milžinas supyko! Dabar jis puola greičiau! 😠', 2.6); garsas('riaumoja'); drebulys = .3; }
  const s = m.sprintas, t = Math.atan2(v.x - m.x, v.z - m.z), suk = (k, g) => { m.r += kampu(k - m.r) * Math.min(1, dt * g); };
  if (s) { s.t -= dt; suk(s.a, 7); if (s.t < .12) { const f = sklandu(Math.min(1, (.12 - s.t) / .45)); m.x = s.x + (s.x2 - s.x) * f; m.z = s.z + (s.z2 - s.z) * f; eina = 2; if (f >= 1) { m.sprintas = null; drebulys = .2; } } }
  else if (m.sokis) { if (m.sokis.t <= 0) m.sokis = null; }
  else {
    suk(t, 2.6); m.ilsisi -= dt; if (m.kelia <= 0) { // tarp puolimų eina prie mūsų arba ratu
      const g = SKAICIAI.milzinoGreitis * (pyk ? 1.4 : 1) * dt, kur = d > 7 ? 1 : d < 4.5 ? -.6 : 0, sonas = kur ? 0 : m.nr % 2 ? .6 : -.6; eina = .8; m.x += (Math.sin(t) * kur + Math.cos(t) * sonas) * g; m.z += (Math.cos(t) * kur - Math.sin(t) * sonas) * g;
      const nuo = atstumas(m, V), R = SKAICIAI.arenosDydis - 6; if (nuo > R) { const f = 1 - Math.min(1, (nuo - R) * dt); m.x = V.x + (m.x - V.x) * f; m.z = V.z + (m.z - V.z) * f; }
    }
    if (m.ilsisi <= 0) { const arti = d < 4.8, nr = m.nr++ % 3; if (arti && nr) milzinoTrypimas(); else if (nr === 1) milzinoSprintas(); else milzinoTriukas(); m.ilsisi = SKAICIAI.milzinoPoilsis * (pyk ? .65 : 1); }
  }
  m.eina += (eina - m.eina) * Math.min(1, dt * 8); m.kl.x = m.x; m.kl.z = m.z;
  for (const [q, r] of [[drakonas, 3.6], [lyderis, 2.9]]) { const a = atstumas(q, m); if (a < r && a > .01) { q.x = m.x + (q.x - m.x) / a * r; q.z = m.z + (q.z - m.z) / a * r; } } // niekas nelenda kiaurai
}
function milzinasNamo(dt) { // po dvikovos grįžta į savo vietą
  const m = milzinas, V = MILZINO_VIETA, d = atstumas(m, V); m.sprintas = m.sokis = null; m.kelia = 0; if (d < .1 || !m.yra) { m.eina = 0; if (m.yra) { m.x = V.x; m.z = V.z; m.r += kampu(-m.r) * Math.min(1, dt * 3); } return; }
  const g = Math.min(d, 3 * dt); m.r += kampu(Math.atan2(V.x - m.x, V.z - m.z) - m.r) * Math.min(1, dt * 5); m.x += (V.x - m.x) / d * g; m.z += (V.z - m.z) / d * g; m.eina = .8; m.kl.x = m.x; m.kl.z = m.z;
}
function judinkMilzinoKuna(u) { // žingsniai, pakelta ranka, šuolis
  const m = milzinas, s = m.sprintas, k = m.sokis, kelia = Math.sin(Math.min(1, m.kelia / SKAICIAI.milzinoTaikymasis) * Math.PI), ruos = s && s.t > .12 ? 1 - (s.t - .12) / SKAICIAI.milzinoTaikymasis : 0, z = laikas * (m.eina > 1.2 ? 15 : 6.5);
  u.kojos.forEach((j, i) => { j.rotation.x = Math.sin(z + i * Math.PI) * .42 * Math.min(1.3, m.eina); }); u.k.position.y = Math.abs(Math.sin(z)) * .16 * m.eina;
  u.k.rotation.x = s ? (s.t > .12 ? -.16 * ruos : .3) : 0; u.rankos[0].rotation.x -= kelia * 2; u.rankos[1].rotation.x -= kelia * .5;
  if (k) { const f = Math.max(0, 1 - k.t / .55); u.k.position.y += f > 0 ? Math.sin(f * Math.PI) * 2.4 : -.25 * (1 - k.t / k.T); u.rankos.forEach(r => { r.rotation.x -= .9 * Math.min(1, 1.3 - k.t / k.T); }); }
}
