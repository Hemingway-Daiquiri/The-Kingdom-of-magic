// Blogio karalystė: vartai, kuriuos saugo piktosios raganos.
let blogis = null;
const VARTU_Z = 31; // čia stovi siena su vartais

function kurkRagana(i) { if (SKAICIAI.naujaGrafika) return kurkTikraRagana(i);
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), sk = [0x5b2a86, 0x1f5c3a, 0x7a1f3d][i % 3], rub = medziaga(sk), tams = medziaga(0x1d1729), oda = medziaga(0x8fc45a), med = medziaga(0x8a5a34, { rastas: 'zieve' }), sla = medziaga(0xd9b25a, { rastas: 'kailis' }), pl = medziaga([0xff7a2a, 0xd8d8e8, 0x3a2a55][i % 3], { rastas: 'kailis' }), ak = medziaga(0xffe14a, { emissive: 0x8a6a00 });
  dalis(k, 'cil', med, 0, .55, 0, .07, 3.4, .07, 1.57); dalis(k, 'kug', sla, 0, .55, -1.9, .36, 1.2, .36, 1.57); dalis(k, 'cil', tams, 0, .55, -1.35, .17, .12, .17, 1.57); // šluota
  dalis(k, 'kug', rub, 0, 1.15, -.15, .62, 1.5, .7); dalis(k, 'kug', rub, 0, .75, -.75, .55, 1.5, .25, -1.9); for (const p of [-1, 1]) { dalis(k, 'cil', tams, .3 * p, .25, .25, .09, .6, .09, .5); dalis(k, 'kug', tams, .3 * p, .02, .5, .1, .45, .1, 1.57); }
  const galva = sanaris(k, 0, 2, 0); dalis(galva, 'rut', oda, 0, 0, 0, .36, .38, .35); dalis(galva, 'kug', oda, 0, -.03, .48, .09, .5, .09, 1.75); dalis(galva, 'rut', oda, .09, .03, .44, .05); dalis(galva, 'kug', oda, 0, -.38, .12, .13, .3, .12, Math.PI - .4);
  for (const p of [-1, 1]) { dalis(galva, 'rut', ak, .15 * p, .09, .29, .075); dalis(galva, 'kub', tams, .15 * p, .2, .32, .17, .04, .05, 0, 0, .35 * p); dalis(galva, 'kug', pl, .3 * p, -.3, -.08, .16, .9, .16, Math.PI); }
  dalis(galva, 'cil', rub, 0, .26, -.02, .68, .06, .68); dalis(galva, 'kug', rub, 0, .72, -.05, .36, .95, .36, -.1); dalis(galva, 'kug', rub, 0, 1.2, -.22, .13, .5, .13, -.8); dalis(galva, 'cil', sla, 0, .34, -.02, .36, .1, .36);
  const ranka = sanaris(k, -.42, 1.45, .1); dalis(ranka, 'cil', rub, 0, -.15, .2, .1, .6, .1, -.9); dalis(ranka, 'cil', med, 0, -.2, .75, .035, .8, .035, 1.2); dalis(ranka, 'kri', medziaga(0xc77bff, { emissive: 0x7a2ad0 }), 0, -.05, 1.15, .14);
  dalis(k, 'cil', rub, .42, 1.1, .2, .1, .75, .1, -.6); g.userData = { k, galva, ranka }; return g;
}
function kurkVarle() { if (SKAICIAI.naujaGrafika) return kurkTikraVarle();
  const g = new THREE.Group(), z = medziaga(0x58b947), p2 = medziaga(0xd9f0a3), ak = medziaga(0x14202c), b = medziaga(0xffffff);
  dalis(g, 'rut', z, 0, .5, 0, .65, .48, .7); dalis(g, 'rut', p2, 0, .4, .16, .52, .36, .58); dalis(g, 'kub', ak, 0, .5, .71, .5, .04, .05);
  for (const p of [-1, 1]) { dalis(g, 'rut', z, .32 * p, .95, .28, .22); dalis(g, 'rut', b, .32 * p, .99, .38, .16); dalis(g, 'rut', ak, .32 * p, 1, .5, .08); dalis(g, 'rut', z, .6 * p, .28, -.25, .25, .27, .45); dalis(g, 'rut', z, .5 * p, .08, .5, .18, .08, .28); }
  dalis(g, 'cil', medziaga(0xffc933), 0, 1.1, -.05, .2, .16, .2); return g;
}
const varle = new THREE.Group(); varle.visible = false; scena.add(varle); // pati varlė sukuriama kartu su pirmąja karalyste

function kurkBlogi(kar) {
  if (!varle.children.length) { const v = kurkVarle(); Object.assign(varle.userData, v.userData); varle.add(v); }
  blogis = null; const yra = kar === 'blogis', tamsu = yra && !pas.taika; dangausSviesa.intensity = tamsu ? 1.25 : 1.5; saule.intensity = tamsu ? 1.5 : 2.1; saule.color.setHex(tamsu ? 0xc9b0ff : 0xfff3dc); if (!yra) return;
  const g = pasaulis.grupe, akm = medziaga(tamsu ? 0x5a5066 : 0xd9cdea, { rastas: 'plyta' }), akm2 = medziaga(tamsu ? 0x443a50 : 0xb9a8d6, { rastas: 'plyta' }), tams = medziaga(0x2a2230, { rastas: 'zieve' }), rau = tamsu ? medziaga(0xff3344, { emissive: 0xc01020 }) : medziaga(0xffe27a, { emissive: 0x8a6a10 }), vio = medziaga(0xa04cff, { emissive: 0x5a18b0 }), auk = medziaga(0x8a7340);
  const siena = []; // siena su dantimis, viduryje – vartai
  for (let x = -54; x <= 54; x += 4) { if (Math.abs(x) < 6) continue; const y = aukstis(x, VARTU_Z); dalis(g, 'kub', Math.abs(x) % 8 ? akm : akm2, x, y + 2.3, VARTU_Z, 4.05, 7.6, 2.4); for (const d of [-1, 1]) dalis(g, 'kub', akm2, x + d, y + 6.6, VARTU_Z, 1.1, 1.2, 2.4); }
  for (let x = -54; x <= 54; x += 2) if (Math.abs(x) > 4) pasaulis.kliutys.push({ x, z: VARTU_Z, r: 1.5 });
  for (const v of [{ x: 0, r: 2 }, { x: -2.6, r: 1.8 }, { x: 2.6, r: 1.8 }]) { const k = { x: v.x, z: VARTU_Z, r: v.r }; siena.push(k); pasaulis.kliutys.push(k); }
  const y = aukstis(0, VARTU_Z);
  for (const p of [-1, 1]) { dalis(g, 'cil', akm, 6.3 * p, y + 4.8, VARTU_Z, 2.3, 12, 2.3); dalis(g, 'cil', akm2, 6.3 * p, y + 10.9, VARTU_Z, 2.8, 1, 2.8); dalis(g, 'kug', medziaga(0x4a2c66, { rastas: 'zvynai', t: .45, n: .9, a: .9 }), 6.3 * p, y + 13.9, VARTU_Z, 2.9, 5.2, 2.9); dalis(g, 'rut', vio, 6.3 * p, y + 7.6, VARTU_Z - 2.2, .55, .8, .3); dalis(g, 'kri', vio, 6.3 * p, y + 17, VARTU_Z, .4, .9, .4); }
  dalis(g, 'kub', akm2, 0, y + 9.3, VARTU_Z, 9, 1.8, 2.6); for (let i = -3; i < 4; i++) dalis(g, 'kug', tams, i * 1.2, y + 10.9, VARTU_Z, .35, 1.6, .35); for (const p of [-1, 1]) dalis(g, 'kri', rau, 1.3 * p, y + 9.35, VARTU_Z - 1.4, .7, .32, .2, 0, 0, .35 * p);
  const durys = [-1, 1].map(p => { const d = sanaris(g, 4.2 * p, y, VARTU_Z); dalis(d, 'kub', tams, -2.1 * p, 4.2, 0, 4.15, 8.4, .7); for (let i = 0; i < 4; i++) { dalis(d, 'kub', auk, -2.1 * p, 1.1 + i * 2.1, -.4, 4, .28, .12); for (let n = 0; n < 3; n++) dalis(d, 'kug', auk, (-.7 - n * 1.4) * p, 1.1 + i * 2.1, -.65, .16, .5, .16, -1.57); } dalis(d, 'cil', auk, -3.6 * p, 3.8, -.55, .38, .12, .38, 1.57); return d; });
  // Tamsos karaliaus pilis už vartų
  const pz = 53, py = aukstis(0, pz - 4); dalis(g, 'kub', akm2, 0, py + 4, pz, 13, 9, 7); pasaulis.kliutys.push({ x: 0, z: pz, r: 6.5 }, { x: -6, z: pz, r: 4 }, { x: 6, z: pz, r: 4 });
  for (const [x, z, h, r] of [[-7, -2, 14, 2], [7, -2, 14, 2], [-3.3, 2, 19, 1.9], [3.3, 2, 17, 1.8], [0, 1, 24, 2.2]]) { dalis(g, 'cil', akm, x, py + h / 2, pz + z, r, h, r); dalis(g, 'kug', medziaga(0x4a2c66, { rastas: 'zvynai', t: .45, n: .9, a: .9 }), x, py + h + 2.4, pz + z, r * 1.4, 5.2, r * 1.4); dalis(g, 'rut', rau, x, py + h * .8, pz + z - r, .35, .6, .2); }
  dalis(g, 'kub', tams, 0, py + 2.2, pz - 3.6, 3, 4.6, .4); const akys = [-1, 1].map(p => dalis(g, 'kri', rau, 1.6 * p, py + 7, pz - 3.6, .9, .42, .2, 0, 0, .35 * p));
  const raganos = [0, 1, 2].map(i => { const o = kurkRagana(i); g.add(o); return o; }), zn = zenklas('🧙‍♀️', 2.6); g.add(zn);
  blogis = { durys, siena, akys, raganos, zn, atdara: pas.atverti ? 1 : 0 }; if (pas.atverti) for (const k of siena) k.r = .01;
}

// ----- Kova su raganomis: galima keisti lyderį ir drakoną -----
function pradekRaganas() {
  const V = RAGANU_VIETA; zaidejas.ore = zaidejas.skydas = zaidejas.slepiasi = zaidejas.varle = 0; for (const v of [lyderis, drakonas]) v.gyv = v.maks();
  const priesai = [0, 1, 2].map(i => {
    const o = kurkRagana(i); scena.add(o); const luitas = new THREE.Mesh(FORMOS.kub, new THREE.MeshLambertMaterial({ color: KARALYSTES[kar].suvis, transparent: true, opacity: .45 })); luitas.position.y = 1.3; luitas.scale.set(1.8, 3, 3.4); luitas.visible = false; o.add(luitas);
    const gyv = sustiprink(SKAICIAI.raganosGyvybes + nuotykioJega() * 2 + Math.floor(issaugota.moka / 4), 'r'); return { o, luitas, x: V.x + (i - 1) * 6, z: V.z + 9, r: Math.PI, kampas: i * 2.1, gyv, maks: gyv, laukia: 2 + i * 1.1, ruosiasi: 0, sustinges: 0, smugis: 0, zalojamas: 0, burtu: 0, zemai: 0, aukstai: 3.2, i };
  });
  Object.assign(zaidejas.kas, { x: V.x, z: V.z - 8, r: 0 }); kova = { tipas: 'r', priesai, t: 0 }; sustatykPadejejus(); kameraKampas = 0; zinute('Raganos moka paversti varle! Saugokis burtų! 🐸', 3.5); garsas('kova'); perpiesk();
}
function paverskVarle() { if (zaidejas.varle > 0) return; zaidejas.varle = SKAICIAI.varlesLaikas; zaidejas.ore = zaidejas.slepiasi = 0; const v = zaidejas.kas; pabirk(v.x, aukstis(v.x, v.z) + 1, v.z, 0x58b947, 22, 5); zinute('Kva! Ragana tave pavertė varle! 🐸', 1.8); garsas('varle'); const p = kova && kova.tipas === 'r' && gyviPriesai()[0]; if (p) { kikenk(p.o, p.i, 1.3); kitasKikenimas = laikas + 4; } }

function atnaujinkRaganas(dt) {
  const mes = zaidejas.kas;
  for (const p of gyviPriesai()) {
    p.zalojamas = Math.max(0, p.zalojamas - dt); p.smugis = Math.max(0, p.smugis - dt * 2); let auk = 3.2;
    if (p.sustinges > 0) { p.sustinges -= dt; auk = 0; }
    else if (p.zemai > 0) { p.zemai -= dt; auk = .1; p.ruosiasi = 0; if (p.zemai <= 0) p.laukia = 1.2; } // pavargo ir nusileido
    else {
      p.kampas += dt * (.55 + p.i * .08); const tx = mes.x + Math.sin(p.kampas) * 7.5, tz = mes.z + Math.cos(p.kampas) * 7.5, dx = tx - p.x, dz = tz - p.z, d = Math.hypot(dx, dz) || 1, g = Math.min(SKAICIAI.raganosGreitis * dt, d);
      if (p.ruosiasi <= 0) { p.x += dx / d * g; p.z += dz / d * g; }
      const t = Math.atan2(mes.x - p.x, mes.z - p.z); p.r += Math.atan2(Math.sin(t - p.r), Math.cos(t - p.r)) * Math.min(1, dt * 7);
      if (p.ruosiasi > 0) { p.ruosiasi -= dt; if (p.ruosiasi <= 0) { sauk(p, Math.atan2(mes.x - p.x, mes.z - p.z), false, 0x7dff5a, 1); suviai[suviai.length - 1].burtas = true; p.smugis = 1; p.laukia = SKAICIAI.raganosPoilsis; garsas('burtas'); if (++p.burtu >= 2) { p.burtu = 0; p.zemai = SKAICIAI.raganaPavargsta; } } }
      else if (zaidejas.slepiasi <= 0 && zaidejas.varle <= 0) { p.laukia -= dt; if (p.laukia <= 0) p.ruosiasi = .9; }
    }
    p.aukstai += (auk - p.aukstai) * Math.min(1, dt * 3.5); for (const q of gyviPriesai()) if (q !== p && atstumas(p, q) < 2.6) nustumk(p, q, dt * 3); laikykRate(p);
  }
  if (mes.gyv <= 0) { zaidejas.varle = 0; baikKova(false); }
  else if (!gyviPriesai().length) { zaidejas.varle = 0; baikKova(true); pas.atverti = 1; for (const k of blogis.siena) k.r = .01; zinute('Raganų nebėra! Blogio vartai atsiveria! 🏆', 5); garsas('vartai'); saugok(); perpiesk(); }
}
const zemosRaganos = () => gyviPriesai().filter(p => p.aukstai < 1.3);

function atnaujinkBlogi(dt) {
  if (!blogis) return; if (pas.atverti) blogis.atdara = Math.min(1, blogis.atdara + dt * .45);
  else for (const v of [lyderis, drakonas]) v.z = Math.min(v.z, VARTU_Z - 3); // per vartus neperskrisi
}
// ----- Piktas kikenimas -----
const KIKENIMAS = {
  kasKiek: [3.5, 7], // kas kiek sekundžių kuri nors ragana kikena (nuo, iki)
  garsumas: .5,      // kaip garsiai (1 – labai garsiai)
  girdisi: 45,       // iš kaip toli girdisi
  balsai: [{ f: 470, greitis: 1, kiek: 7 }, { f: 590, greitis: 1.18, kiek: 9 }, { f: 360, greitis: .84, kiek: 6 }] // kiekvienos raganos balsas: aukštis, greitis, kiek kartų „hi“
};
const kikenimoSkiemenys = B => Array.from({ length: B.kiek }, (_, n) => { const g = n === B.kiek - 1, q = n / (B.kiek - 1); return { t: n * .145 / B.greitis, ilgis: (g ? .42 : .105) / B.greitis, f: B.f * (1 + .35 * Math.sin(Math.min(1, q * 1.5) * Math.PI) - q * .22) * (n % 2 ? .95 : 1.04) }; }); // „hi-hi-hi-hiiii“: pakyla ir nusileidžia
function kikenimoGarsas(ga, B, garsumas = 1, puse = 0) {
  const t0 = ga.currentTime + .02, isejimas = ga.createGain(); isejimas.gain.value = garsumas; if (ga.createStereoPanner) { const p = ga.createStereoPanner(); p.pan.value = puse; isejimas.connect(p).connect(ga.destination); } else isejimas.connect(ga.destination);
  const sk = kikenimoSkiemenys(B), viso = sk[sk.length - 1].t + sk[sk.length - 1].ilgis + .1, balsas = ga.createGain(); for (const [f, q, g] of [[520, 4, 1], [1950, 7, 1.5], [2900, 8, 1.1], [3900, 6, .5]]) { const b = ga.createBiquadFilter(), v = ga.createGain(); b.type = 'bandpass'; b.frequency.value = f * (.85 + B.f / 3100); b.Q.value = q; v.gain.value = g; balsas.connect(b).connect(v).connect(isejimas); } // burnos garsas „i“
  const o = ga.createOscillator(), o2 = ga.createOscillator(), v = ga.createGain(), gergzd = ga.createOscillator(), gg = ga.createGain(), rup = ga.createGain(); o.type = 'sawtooth'; o2.type = 'square'; o2.detune.value = 18; gergzd.type = 'sawtooth'; gergzd.frequency.value = 58; gg.gain.value = .38; rup.gain.value = .62; gergzd.connect(gg).connect(rup.gain); // gergždžia
  const buf = ga.createBuffer(1, Math.ceil(ga.sampleRate * viso), ga.sampleRate), D = buf.getChannelData(0); for (let i = 0; i < D.length; i++) D[i] = Math.random() * 2 - 1; const kv = ga.createBufferSource(), kg = ga.createGain(); kv.buffer = buf; kg.gain.value = 0; v.gain.value = 0; // kvėpavimas – „h“
  for (const { t, ilgis, f } of sk) { const a = t0 + t; for (const q of [o, o2]) { q.frequency.setValueAtTime(f * 1.12, a); q.frequency.exponentialRampToValueAtTime(f * (ilgis > .2 ? .62 : .84), a + ilgis); } kg.gain.setValueAtTime(0, a); kg.gain.linearRampToValueAtTime(.5, a + .012); kg.gain.linearRampToValueAtTime(.06, a + .045); kg.gain.linearRampToValueAtTime(0, a + ilgis); v.gain.setValueAtTime(0, a + .018); v.gain.linearRampToValueAtTime(.55, a + .04); v.gain.linearRampToValueAtTime(0, a + ilgis); }
  o.connect(rup); o2.connect(rup); rup.connect(v).connect(balsas); kv.connect(kg).connect(balsas); for (const q of [o, o2, gergzd, kv]) { q.start(t0); q.stop(t0 + viso); } return viso;
}
let kitasKikenimas = 2, kikeno = -1;
function kikenk(o, i, garsiau = 1) { // ragana ima kikenti: girdisi garsas ir matosi judesys
  const B = KIKENIMAS.balsai[i % 3], d = o.userData.d; if (!d) return; d.juokas = laikas; const v = zaidejas.kas, a = Math.hypot(o.position.x - v.x, o.position.z - v.z); if (!garsasOn || a > KIKENIMAS.girdisi) return;
  try { ga = ga || new (window.AudioContext || window.webkitAudioContext)(); if (ga.state === 'suspended') ga.resume(); const k = Math.atan2(o.position.x - kamera.position.x, o.position.z - kamera.position.z) - kameraKampas; kikenimoGarsas(ga, B, KIKENIMAS.garsumas * garsiau * Math.min(1, 9 / Math.max(6, a)), -Math.sin(k) * .6); } catch (e) { /* be garso irgi galima žaisti */ }
}
function raganuKikenimas() { // kikena po vieną, kad nesusimaišytų
  if (!vyksta || pokalbis || laikas < kitasKikenimas) { if (kitasKikenimas > laikas + 20) kitasKikenimas = laikas + 2; return; } const K = kova && kova.tipas === 'r', R = K ? gyviPriesai().filter(p => p.sustinges <= 0 && p.zemai <= 0) : kova || pas.atverti ? [] : blogis.raganos.map((o, i) => ({ o, i }));
  kitasKikenimas = laikas + KIKENIMAS.kasKiek[0] + Math.random() * (KIKENIMAS.kasKiek[1] - KIKENIMAS.kasKiek[0]); if (R.length) { const k = R.length > 1 ? R.filter(p => p.i !== kikeno) : R, p = k[Math.random() * k.length | 0]; kikeno = p.i; kikenk(p.o, p.i); } // ne ta pati du kartus iš eilės
}
const RAGANOS_SKRYDIS = { kilpaKas: 11, kilpa: 1.5, kilposAukstis: 1.7, vejas: 1 }; // kas kiek sekundžių verčiasi per galvą; kiek sekundžių trunka kilpa; kokio didumo; kaip smarkiai plevėsuoja drabužiai
function animuokRagana(o, i, x, y, z, r, smugis, kaip) {
  const u = o.userData, f = laikas * 2 + i * 2, R = RAGANOS_SKRYDIS, d = u.d || (u.d = { t: laikas, x, z, r, gr: 0, sonu: 0, suka: 0 }), dt = Math.min(.1, Math.max(0, laikas - d.t)); d.t = laikas;
  if (dt > 0) { const vx = (x - d.x) / dt, vz = (z - d.z) / dt, s = Math.sin(r), c = Math.cos(r), g = Math.min(1, dt * 5), ne = Math.hypot(vx, vz) > 25 ? 0 : 1; d.gr += ((vx * s + vz * c) * ne - d.gr) * g; d.sonu += ((vx * c - vz * s) * ne - d.sonu) * g; d.suka += (Math.max(-3, Math.min(3, kampu(r - d.r) / dt)) - d.suka) * g; d.x = x; d.z = z; d.r = r; }
  const pav = kaip === 'zemai', ruos = kaip === 'ruosiasi', stingsta = kaip === 'stingsta', gyva = stingsta ? 0 : 1, greit = Math.min(1, Math.hypot(d.gr, d.sonu) / 5), v = (.45 + greit * .55) * R.vejas * gyva * (pav ? .4 : 1);
  o.rotation.order = 'YXZ'; o.position.set(x, y + Math.sin(f) * .18 * gyva, z); o.rotation.y = r;
  // Pasvyra į posūkį, palinksta į priekį lėkdama, o kartais apsiverčia ratu
  let px = ruos ? -.3 : pav ? .12 : d.gr * .035 + Math.sin(f * .7) * .07, kz = pav ? Math.sin(laikas * 9) * .22 : -d.suka * .28 - d.sonu * .06 + Math.sin(f * .8) * .1; const q = (laikas + i * R.kilpaKas / 3) % R.kilpaKas / R.kilpa, kilpa = !kova && q < 1 ? -sklandu(q) * 6.2832 : 0, cy = 1 + R.kilposAukstis;
  const svelniai = (n, t) => d[n] = d[n] === undefined ? t : d[n] + (t - d[n]) * Math.min(1, dt * 9); px = svelniai('px', px); kz = svelniai('kz', kz);
  u.k.rotation.set((px + kilpa) * gyva, 0, kz * gyva); u.k.position.set(0, kilpa ? cy * (1 - Math.cos(kilpa)) : 0, kilpa ? -cy * Math.sin(kilpa) : 0);
  // Galva dairosi ir žiūri į mus
  const M = zaidejas.kas, t = atstumas(M, { x, z }) < 20 ? Math.max(-1, Math.min(1, kampu(Math.atan2(M.x - x, M.z - z) - r))) : Math.sin(f * .45) * .6; d.zi = (d.zi || 0) + (t - (d.zi || 0)) * Math.min(1, dt * 4);
  const jt = laikas - (d.juokas ?? -9), sk = jt >= 0 && jt < 2.4 && !stingsta ? kikenimoSkiemenys(KIKENIMAS.balsai[i % 3]).find(s => jt >= s.t && jt < s.t + s.ilgis) : null; d.jk = (d.jk || 0) + ((sk ? 1 : 0) - (d.jk || 0)) * Math.min(1, dt * 30); const juok = d.jk * -.2; u.k.position.y += d.jk * .07; // kikenant krato pečius ir atlošia galvą u.galva.rotation.set((pav ? .35 : -px * .6) + juok, d.zi * gyva, pav ? Math.sin(laikas * 7) * .3 : Math.sin(f * .9) * .08 * gyva);
  const moja = Math.max(0, Math.sin(laikas * .9 + i * 2.4)); u.ranka.rotation.set(svelniai('rx', ruos ? -1.3 : -(kaip ? 0 : moja * .75) + Math.sin(f * 1.3) * .08 * gyva) - Math.sin(smugis * Math.PI) * .9 + (ruos ? Math.sin(laikas * 18) * .12 : 0), kaip ? 0 : moja * Math.sin(laikas * 6) * .35, ruos ? 0 : -moja * .2 * gyva); // sukioja lazdelę
  if (!u.kojos) return; const w = laikas * (7 + greit * 5) + i * 2;
  u.kojos.forEach((n, e) => n.rotation.set((pav ? .25 : .25 * greit) + Math.sin(laikas * (ruos ? 13 : 4.5) + e * 3.1416 + i) * (pav ? .1 : .3) * gyva, 0, (e ? 1 : -1) * .08 * Math.sin(f) * gyva));
  const kyla = v * .22; u.skvernai.forEach((n, e) => n.rotation.set(-kyla * (e ? .5 : 1) + Math.sin(w - e * 1.3) * (.16 + e * .16) * v, Math.sin(w * .6 - e) * .16 * v - d.suka * .1 * gyva, Math.sin(w * .8 - e * 1.1) * .12 * v));
  u.plaukai.forEach((n, e) => n.rotation.set((.28 + e * .22) * v + Math.sin(w * 1.1 - e * 1.2) * .16 * v, 0, Math.sin(w * .8 - e) * .16 * v + d.suka * .08 * gyva));
  u.kepure.forEach((n, e) => n.rotation.set(-.12 * v + Math.sin(w * .9 - e * 1.4) * (.1 + e * .2) * v, 0, Math.sin(w * .7 - e) * (.1 + e * .18) * v));
  u.razas.rotation.set(Math.sin(w * 1.5) * .07 * v, Math.sin(w * 1.2 + 1) * .1 * v, Math.sin(w) * .1 * v);
  if (gyva && !pav && o.visible && Math.random() < dt * (1.5 + greit * 4)) { o.updateMatrixWorld(true); const b = u.razas.localToWorld(new THREE.Vector3(0, 0, -.9)); pabirk(b.x, b.y, b.z, [0xb26bff, 0x7dff5a, 0xff6aa8][i % 3], 1, .7); } // kibirkštys iš šluotos
}
function rodykBlogi() {
  const v = zaidejas.kas, f = zaidejas.varle > 0; varle.visible = f; if (f) { const s = Math.abs(Math.sin(laikas * 7)) * (.15 + v.eina * .8); varle.position.set(v.x, aukstis(v.x, v.z) + s, v.z); varle.rotation.y = v.r; varle.scale.set(1.15, 1.15 + s * .2, 1.15); v.o.visible = false; }
  if (!blogis) return; const a = sklandu(blogis.atdara); blogis.durys[0].rotation.y = -a * 1.9; blogis.durys[1].rotation.y = a * 1.9;
  blogis.akys.forEach(k => k.scale.y = Math.sin(laikas * .7) > .97 ? .05 : .42);
  const ramu = !pas.atverti && !(kova && kova.tipas === 'r'); blogis.zn.visible = ramu; const svencia = !!pas.taika && !kova; blogis.zn.position.set(0, 9 + Math.sin(laikas * 2) * .3, RAGANU_VIETA.z + 7);
  blogis.raganos.forEach((o, i) => { o.visible = ramu || svencia; const k = laikas * .6 + i * 2.1; if (ramu) animuokRagana(o, i, Math.sin(k) * 7, 4 + i * .7 + Math.sin(k * 1.7 + i) * .7, RAGANU_VIETA.z + 7 + Math.cos(k) * 3.5, k + 1.57, 0, ''); else if (svencia) animuokRagana(o, i, Math.sin(k) * 9, 9 + i * .8 + Math.sin(k * 1.7 + i) * .9, RAGANU_VIETA.z + 9 + Math.cos(k) * 5, k + 1.57, 0, ''); });
  raganuKikenimas();
  if (kova && kova.tipas === 'r') for (const p of gyviPriesai()) { p.luitas.visible = p.sustinges > 0 && !p.soka; animuokRagana(p.o, p.i, p.x, aukstis(p.x, p.z) + p.aukstai, p.z, p.r, p.smugis, p.sustinges > 0 && !p.soka ? 'stingsta' : p.zemai > 0 ? 'zemai' : p.ruosiasi > 0 ? 'ruosiasi' : ''); p.o.scale.setScalar(1.1 * (1 + p.zalojamas * .15 + (p.ruosiasi > 0 ? Math.sin(laikas * 28) * .05 : 0))); }
}
function blogioUzduotis() {
  if (kova && kova.tipas === 't') return pas.taika ? 'Draugiška kova su karaliumi! 💛' : 'Nugalėk tamsos karalių! Saugokis raudono rato!';
  if (kova) return zaidejas.varle > 0 ? 'Kva kva! Bėk nuo burtų! 🐸' : zaidejas.kas === drakonas ? 'Nugalėkite raganas! Šauk drakono judesiais!' : 'Nugalėkite raganas! Smūgiuok, kai jos nusileidžia!';
  return pas.atverti ? (pas.taika ? 'Visos karalystės draugauja! 💛🎉' : pas.atsisake ? 'Karalius netiki draugyste. Pasikalbėk dar kartą arba kovok! 👑' : 'Išėjo tamsos karalius! Prieik ir pasiūlyk draugystę 🕊️') : 'Blogio vartus saugo piktosios raganos. Prieikite! 🧙‍♀️';
}
