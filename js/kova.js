// Kovos: kartais kovoja tik drakonai, kartais tik lyderiai.
let kova = null;
const suviai = [], dulkes = [];
const atstumas = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

function pabirk(x, y, z, spalva, n = 10, jega = 4) { // spalvoti trupiniai
  const med = new THREE.MeshBasicMaterial({ color: spalva });
  for (let i = 0; i < n && dulkes.length < 160; i++) {
    const o = new THREE.Mesh(FORMOS.kri, med); o.scale.setScalar(.1 + Math.random() * .16); o.position.set(x, y, z); scena.add(o);
    const k = Math.random() * 6.283; dulkes.push({ o, vx: Math.cos(k) * jega * Math.random(), vy: 2 + Math.random() * jega, vz: Math.sin(k) * jega * Math.random(), t: .9 });
  }
}
function sauk(nuo, kampas, savas, spalva, zala) {
  const o = new THREE.Mesh(FORMOS.kri, medziaga(spalva, { emissive: spalva, emissiveIntensity: .6 })); o.scale.setScalar(.38);
  const b = nuo.o && nuo.o.userData.zandas ? burnosVieta(nuo.o) : null, t = savas ? artimiausias(nuo, 7) : zaidejas.kas, toli = b ? Math.max(.6, Math.min(Math.hypot(b.x - nuo.x, b.z - nuo.z), t ? atstumas(t, nuo) - .9 : 9)) : 1.2; // drakonas šauna iš burnos
  const x = nuo.x + Math.sin(kampas) * toli, z = nuo.z + Math.cos(kampas) * toli, kyla = b ? b.y - aukstis(x, z) - 1.3 : 0;
  o.position.set(x, aukstis(x, z) + 1.3 + kyla, z); scena.add(o);
  const g = savas ? 21 : 9; suviai.push({ o, x, z, kyla, vx: Math.sin(kampas) * g, vz: Math.cos(kampas) * g, savas, zala, t: savas ? .95 : 1.8, spalva });
}

function pradekKova(tipas) {
  const lygis = (tipas === 'k' ? pas : issaugota).lygis[tipas] || 0, n = tipas === 'k' ? Math.min(6, SKAICIAI.karalienesPriesai + Math.floor(lygis / 2)) : Math.min(SKAICIAI.priesuDaugiausia, 1 + Math.floor(lygis / 2)), a = kovosVieta(tipas), kiti = Object.keys(KARALYSTES);
  valdyk(tipas); zaidejas.ore = zaidejas.slepiasi = zaidejas.skydas = 0;
  for (const v of [lyderis, drakonas]) v.gyv = v.maks();
  const kas = tipas === 'd' ? drakonas : lyderis, kitas = tipas === 'd' ? lyderis : drakonas;
  Object.assign(kas, { x: a.x, z: a.z - 9 }); Object.assign(kitas, { x: a.x, z: a.z - SKAICIAI.arenosDydis - 3, r: 0 });
  const priesai = [];
  for (let i = 0; i < n; i++) {
    const o = (tipas === 'd' ? kurkDrakona : kurkLyderi)(kiti[(lygis + i) % 4], true); o.scale.setScalar(tipas === 'd' ? 1.05 : 1.1); scena.add(o);
    const gyv = sustiprink(SKAICIAI.priesoGyvybes + Math.floor(lygis / 2) + nuotykioJega() + (tipas === 'd' ? Math.floor(issaugota.moka / 2) : tipas === 'k' ? 3 : 2), tipas);
    priesai.push({ o, x: tipas === 'k' ? a.x + (i % 2 ? 1 : -1) * [11, 8, 5][i >> 1] : a.x + (i - (n - 1) / 2) * 4.5, z: tipas === 'k' ? a.z + [-2, -8, -11][i >> 1] : a.z + 7, r: Math.PI, gyv, maks: gyv, laukia: 1.5 + i * .7, ruosiasi: 0, sustinges: 0, smugis: 0, zalojamas: 0 });
  }
  for (const p of priesai) { // ledo luitas, matomas kai priešas sustingsta
    p.luitas = new THREE.Mesh(FORMOS.kub, new THREE.MeshLambertMaterial({ color: KARALYSTES[kar].suvis, transparent: true, opacity: .45 }));
    p.luitas.position.y = 1.3; p.luitas.scale.set(1.9, 2.7, tipas === 'd' ? 3 : 1.7); p.luitas.visible = false; p.o.add(p.luitas);
  }
  kova = { tipas, priesai, t: 0 }; pastatykDraugus(a); pastatykMilziniuka(a); pastatykDraugeli(a); sustatykPadejejus(); kameraKampas = 0;
  if (tipas !== 'k') zinute(tipas === 'd' ? 'Kovoja drakonai!' : 'Kovoja lyderiai!'); garsas('kova'); perpiesk();
}

function baikKova(laimeta) {
  pavojai.length = 0;
  for (const p of kova.priesai) if (!p.krenta) scena.remove(p.o);
  for (const s of suviai.splice(0)) scena.remove(s.o);
  const tipas = kova.tipas; kova = null; slepkMuzika();
  for (const v of [lyderis, drakonas]) v.gyv = v.maks();
  if (tipas === 'k' && laimeta === false && karaliene.gyv <= 0) { Object.assign(lyderis, { x: 0, z: 22, r: 0 }); Object.assign(drakonas, { x: 3, z: 21 }); kameraKampas = 0; garsas('ne'); karalieneDingo(); }
  else if (laimeta) { const kur = 'mkrt'.includes(tipas) ? pas : issaugota; const buvo = kur.lygis[tipas] || 0, S = KARALYSTES[kar]; kur.lygis[tipas] = buvo + 1;
    if ('dl'.includes(tipas)) { pas.pergales++; const n = SKAICIAI.pergalesMaistas + S.sunkumas + Math.min(3, Math.floor(buvo / 2)); issaugota.maistas += n; zinute(`Pergalė! 🏆 Laimėjote maisto: ${n} ${S.maistoZenklas}`, 3.2); } else zinute('Pergalė! 🏆'); garsas('pergale'); const v = tipas === 'd' ? drakonas : lyderis; pabirk(v.x, aukstis(v.x, v.z) + 2, v.z, 0xffd93b, 40, 7); }
  else if (laimeta === false) { zinute('Šį kartą nepavyko. Pailsėk ir bandyk dar!'); garsas('ne'); Object.assign(lyderis, { x: 0, z: 0 }); Object.assign(drakonas, { x: 2, z: 1 }); }
  saugok(); perpiesk();
}

function zeiskPriesa(p, zala) {
  if (p.gyv <= 0 || p.karalius && karaliusSaugus(p)) return;
  p.gyv -= zala; if (p.karalius) p.gyv = Math.max(p.gyv, karaliausRiba(p)); p.zalojamas = .25; suduzgina(p); pabirk(p.x, aukstis(p.x, p.z) + 1.4, p.z, KARALYSTES[kar].suvis, 8); garsas('smugis');
  if (p.gyv <= 0) { pabirk(p.x, aukstis(p.x, p.z) + 1, p.z, 0x8a4bd0, 14, 5); p.karalius ? scena.remove(p.o) : krisk(p); }
}
function zeiskMus() {
  const v = zaidejas.kas;
  if (zaidejas.skydas > 0) { pabirk(v.x, aukstis(v.x, v.z) + 1.5, v.z, 0xffffff, 6); return; }
  v.gyv -= 1; v.zalojamas = .3; atsitrenke(v, artimiausias(v, 30)); garsas('oi');
}
const gyviPriesai = () => kova ? kova.priesai.filter(p => p.gyv > 0) : [];
function artimiausias(nuo, riba) { return gyviPriesai().filter(p => atstumas(p, nuo) < riba).sort((a, b) => atstumas(a, nuo) - atstumas(b, nuo))[0]; }

function lyderioSmugis() {
  if (kova && kova.tipas === 'm') return smukMilzinui();
  if (lyderis.smugis > 0 || zaidejas.varle > 0) return;
  lyderis.smugis = 1; const r = kova && kova.tipas === 'r', p = r ? zemosRaganos().find(p => atstumas(p, lyderis) < 3.6) : artimiausias(lyderis, 3.3) || gyviPriesai().find(p => p.karalius && p.suolis <= 0 && atstumas(p, lyderis) < 4.4); garsas('mostas'); if (r && !p && artimiausias(lyderis, 4)) zinute('Ragana per aukštai! Palauk, kol nusileis.', 1.5);
  if (p) { lyderis.r = Math.atan2(p.x - lyderis.x, p.z - lyderis.z); veliau(SMUGIAI.kliudo, () => { if (p.gyv > 0) { zeiskPriesa(p, SKAICIAI.smugioStiprumas); nustumk(p, lyderis, .9); } }); }
}
function nustumk(p, nuo, kiek) { const d = atstumas(p, nuo) || 1; p.x += (p.x - nuo.x) / d * kiek; p.z += (p.z - nuo.z) / d * kiek; if (kova) laikykRate(p); }
function laikykRate(v) { const a = kovosVieta(kova.tipas), d = atstumas(v, a), R = SKAICIAI.arenosDydis - 1.2; if (d > R) { v.x = a.x + (v.x - a.x) / d * R; v.z = a.z + (v.z - a.z) / d * R; } }

// Visi 12 drakono judesių
function darykJudesi(i, pats) { // pats – drakonas kovoja savarankiškai ir padeda mums
  const j = JUDESIAI[i], d = drakonas, s = SKAICIAI.smugioStiprumas, sp = KARALYSTES[kar].suvis, jega = KARALYSTES[kar].suvioJega || 1, y = aukstis(d.x, d.z) + 1.3;
  if (!pats && (zaidejas.kas !== d || zaidejas.varle > 0) || !mokaJudesi(i) || d.laukia[i] > 0) return;
  d.laukia[i] = j.laukia; d.smugis = 1; d.kitas = ikiJudesio[j.id];
  const taikinys = artimiausias(d, 20); if (taikinys && j.id !== 'suolis') d.r = Math.atan2(taikinys.x - d.x, taikinys.z - d.z);
  const aplink = (r, f) => gyviPriesai().filter(p => atstumas(p, d) < r).forEach(f);
  garsas('mostas');
  switch (j.id) {
    case 'letena': { const p = artimiausias(d, 3.8); if (p) veliau(SMUGIAI.kliudo, () => { if (p.gyv > 0) { zeiskPriesa(p, s); nustumk(p, d, .8); } }); break; }
    case 'suvis': spjauk(d, [0], sp, s * jega); break;
    case 'trigubas': spjauk(d, [-.25, 0, .25], sp, s * jega); break;
    case 'suolis': d.kitas = 'suolis'; d.suolis = .28; pabirk(d.x, y, d.z, 0xffffff, 8); break;
    case 'uodega': d.sukasi = 1; aplink(5, p => { zeiskPriesa(p, s); nustumk(p, d, 1.5); }); break;
    case 'skydas': zaidejas.skydas = 4; break;
    case 'skrydis': if (pats) d.pakiles = 4; else zaidejas.ore = 6; break;
    case 'stabdymas': aplink(10, p => { p.sustinges = 4; p.soka = false; p.ruosiasi = 0; }); pabirk(d.x, y, d.z, sp, 30, 9); break;
    case 'slepimasis': zaidejas.slepiasi = 5; break;
    case 'gydymas': { const g = zaidejas.kas; g.gyv = Math.min(g.maks(), g.gyv + 2); pabirk(g.x, aukstis(g.x, g.z) + 1.3, g.z, 0x4fe07a, 18); break; }
    case 'riaumojimas': ziokis(d.o, 1); aplink(11, p => { nustumk(p, d, 6); p.ruosiasi = 0; p.laukia = 1.5; }); garsas('riaumoja'); break;
    case 'audra': ziokis(d.o, 1.2); aplink(30, p => zeiskPriesa(p, s * 3)); for (let k = 0; k < 6; k++) pabirk(d.x + Math.cos(k) * 6, y + 3, d.z + Math.sin(k) * 6, sp, 12, 7); garsas('riaumoja'); break;
  }
}

function atnaujinkDulkes(dt) {
  for (let i = dulkes.length - 1; i >= 0; i--) {
    const d = dulkes[i]; d.t -= dt; if (!d.kyla) d.vy -= 12 * dt; d.o.position.x += d.vx * dt; d.o.position.y += d.vy * dt; d.o.position.z += d.vz * dt;
    if (d.t <= 0) { scena.remove(d.o); dulkes.splice(i, 1); }
  }
}

function atnaujinkKova(dt, laikas) {
  for (let i = suviai.length - 1; i >= 0; i--) {
    const s = suviai[i]; s.t -= dt;
    if (s.ledas) { const k = Math.atan2(s.ledas.x - s.x, s.ledas.z - s.z); s.vx = Math.sin(k) * 21; s.vz = Math.cos(k) * 21; } // ledo žudikas visada pataiko
    s.x += s.vx * dt; s.z += s.vz * dt; s.kyla *= Math.max(0, 1 - dt * 3.5); s.o.position.set(s.x, aukstis(s.x, s.z) + 1.3 + s.kyla, s.z); s.o.rotation.y += dt * 12;
    let baigta = s.t <= 0;
    if (s.savas) { const p = gyviPriesai().find(p => atstumas(p, s) < 1.4); if (p) { baigta = true; if (s.ledas) { p.sustinges = s.stabdo || SKAICIAI.ledoSustingdymas; p.soka = false; p.ruosiasi = 0; garsas('smugis'); pabirk(p.x, aukstis(p.x, p.z) + 1.4, p.z, s.spalva, 14); } else zeiskPriesa(p, s.zala); } }
    else if (kova && atstumas(zaidejas.kas, s) < 1.1 && zaidejas.ore <= 0) { zeiskMus(); if (s.burtas && zaidejas.skydas <= 0) paverskVarle(); baigta = true; }
    if (baigta) { scena.remove(s.o); suviai.splice(i, 1); }
  }
  atnaujinkDulkes(dt); atnaujinkPavojus(dt);
  atnaujinkVelesnius(); if (!kova) return;
  const mes = zaidejas.kas, gydo = KARALYSTES[kar].gydo; kova.t += dt;
  if (gydo && Math.floor(kova.t / gydo) > Math.floor((kova.t - dt) / gydo) && mes.gyv > 0 && mes.gyv < mes.maks()) { mes.gyv++; pabirk(mes.x, aukstis(mes.x, mes.z) + 2, mes.z, 0x8fe6ff, 14); } // vanduo gydo
  if (kova.tipas === 'm') return atnaujinkMuzika(dt); if (kova.tipas === 'r') { laikykRate(mes); return atnaujinkRaganas(dt); }
  laikykRate(mes);
  for (const p of gyviPriesai()) {
    if (p.karalius) { karaliausZingsnis(p, dt); continue; }
    const auka = kova.tipas === 'k' && atstumas(p, mes) > 4 ? karaliene : mes; // puola karalienę arba arti esantį žaidėją
    let eina = 0; const d = atstumas(p, auka), toli = auka === mes ? 2.3 : 3.4;
    p.zalojamas = Math.max(0, p.zalojamas - dt); p.smugis = Math.max(0, p.smugis - dt * 2.6);
    if (p.sustinges > 0) p.sustinges -= dt;
    else if (zaidejas.slepiasi > 0) { p.r += dt; p.ruosiasi = 0; }
    else if (p.ruosiasi > 0) { // pasiruošia, kad spėtum pabėgti
      p.ruosiasi -= dt; if (p.toli) ziokis(p.o, .25);
      if (p.ruosiasi <= 0) { p.smugis = 1; p.laukia = SKAICIAI.priesoPoilsis; if (p.toli) sauk(p, p.r, false, 0xb05cff, 1); else if (auka !== mes) { if (d < 4) zeiskKaraliene(); } else if (d < 3.2 && zaidejas.ore <= 0) zeiskMus(); }
    } else {
      p.r = Math.atan2(auka.x - p.x, auka.z - p.z); p.laukia -= dt;
      if (d > toli) { eina = 1; p.x += Math.sin(p.r) * SKAICIAI.priesoGreitis * dt; p.z += Math.cos(p.r) * SKAICIAI.priesoGreitis * dt; }
      else if (auka === mes && p.laukia > .2) { if (!p.sonas || Math.random() < dt * .5) p.sonas = Math.random() < .5 ? -1 : 1; eina = .4; const g = SMUGIAI.ratuGreitis * dt, at = d < 1.9 ? .8 : 0; p.x += (Math.cos(p.r) * p.sonas - Math.sin(p.r) * at) * g; p.z += (-Math.sin(p.r) * p.sonas - Math.cos(p.r) * at) * g; } // tarp smūgių eina ratu aplink mus
      if (p.laukia <= 0) { if (d < toli + .5) { p.ruosiasi = .6; p.toli = false; } else if (kova.tipas === 'd' && d < 15) { p.ruosiasi = .8; p.toli = true; } }
    }
    for (const q of gyviPriesai()) if (q !== p && atstumas(p, q) < 2.2) nustumk(p, q, dt * 3);
    laikykRate(p);
    p.o.position.set(p.x, aukstis(p.x, p.z), p.z); const soka = p.soka && p.sustinges > 0; p.o.rotation.y = p.r + (soka ? Math.sin(laikas * 6) * 1.4 : 0); p.luitas.visible = p.sustinges > 0 && !soka;
    const dyd = (kova.tipas === 'd' ? 1.05 : 1.1) * (1 + (p.ruosiasi > 0 ? Math.sin(laikas * 30) * .03 + .03 : 0) + p.zalojamas * .12); p.o.scale.setScalar(dyd);
    if (p.sustinges <= 0 || soka) judink(p.o, laikas + p.maks, soka ? .8 : eina, p.smugis, false); p.ejo = eina;
  }
  const ginam = kova.tipas === 'k', karalius = kova.tipas === 't'; if (mes.gyv <= 0 || ginam && karaliene.gyv <= 0) baikKova(false); else if (!gyviPriesai().length) { baikKova(true); if (ginam) karalieneApginta(); if (karalius) karaliusNugaletas(); }
}
