// Milžiniukas: išauga iš derliaus nugalėto milžino vietoje ir tampa draugu.
let milziniukas = null; // Gėrio ir Blogio karalystėse jo nėra

function milziniukoFigura(kar) { // tas pats milžinas, tik mažas, su didele galva
  const o = MILZINAI[kar].kurk(), u = o.userData; o.scale.setScalar(.27); u.galva.scale.setScalar(kar === 'augalai' ? 1.5 : 1.35); // maža figūrėlė su didele galva
  if (kar === 'augalai') {
    const daigas = sanaris(u.galva, 0, 1, 0), lap = medziaga(0x8fe04a); dalis(daigas, 'cil', lap, 0, .35, 0, .07, .8, .07); for (const p of [-1, 1]) dalis(daigas, 'rut', lap, .38 * p, .85, 0, .42, .1, .22, 0, 0, .5 * p);
    u.akys.forEach(a => { a.material.color.setHex(0x14202c); a.scale.setScalar(.17); dalis(u.galva, 'rut', medziaga(0xffffff), a.position.x, a.position.y, a.position.z - .16, .27); });
    u.plaukai.forEach((p, i) => { p.scale.set(.8, .72, .8); if (i < 2 || i > 14) p.scale.setScalar(.01); }); // kad matytųsi veidelis
  } else { u.akys.forEach(a => { a.material.color.setHex(MILZINAI[kar].akys[0]); a.scale.multiplyScalar(1.3); }); if (kar === 'ugnis') { u.git.position.y -= .2; u.git.position.z += .42; } } // didelės akys; trimitas prie didesnės burnos
  return o;
}
function kurkMilziniuka(kar) {
  milziniukas = null; if (!arYraMilzinas(kar)) return; const o = milziniukoFigura(kar), V = MILZINO_VIETA, rastas = pas.milziniukas;
  const zenklelis = zenklas(MILZINAI[kar].dygsta, 1.8); pasaulis.grupe.add(zenklelis);
  pasaulis.grupe.add(o); milziniukas = { zenklelis, o, x: rastas ? -2.4 : V.x, z: rastas ? -1.5 : V.z, r: 0, eina: 0, ilsisi: 0, groja: 0, nata: 0, islindo: rastas ? 1 : 0 };
}
const arDygsta = () => milziniukas && !milzinas.yra && milzinas.derlius > 6 && !pas.milziniukas;
function pastatykMilziniuka(a) { if (milziniukas && pas.milziniukas) Object.assign(milziniukas, { x: a.x - 4, z: a.z - SKAICIAI.arenosDydis - 2.5, r: 0 }); }

function pagrok() {
  const m = milziniukas; if (!m || !pas.milziniukas || kova && kova.tipas === 'm') return;
  if (m.ilsisi > 0) return zinute('Milžiniukas ilsina pirštukus. Palauk truputį!', 1.6);
  m.groja = SKAICIAI.sokioLaikas; m.ilsisi = SKAICIAI.milziniukoPoilsis; m.nata = 0;
  if (kova) { for (const p of gyviPriesai()) Object.assign(p, { sustinges: SKAICIAI.sokioLaikas, soka: true, ruosiasi: 0 }); zinute('Priešai užburti! Jie šoka! 💃'); }
  else { issaugota.dziaugsmas = Math.min(100, issaugota.dziaugsmas + SKAICIAI.milziniukoDziaugsmas); zinute('Milžiniukas groja, o drakonas šoka! 🎶'); saugok(); }
  perpiesk();
}

function atnaujinkMilziniuka(dt) {
  const m = milziniukas; if (!m) return; const v = zaidejas.kas;
  if (!pas.milziniukas) {
    if (!arDygsta()) return;
    if (!kova && !pramoga && atstumas(m, v) < 3.5) { pas.milziniukas = 1; { const n = kiekMilziniuku(); zinute(MZ().isaugo + (n < 5 ? ` Koncertui jau turi ${n} iš 5! 🎶` : ' Visi penki! Gėrio karalystėje laukia koncertas! 🎶'), 5.5); }; garsas('pergale'); pabirk(m.x, aukstis(m.x, m.z) + 1, m.z, MZ().dulkes, 34, 6); saugok(); perpiesk(); }
    return;
  }
  m.islindo = Math.min(1, m.islindo + dt * 1.4); m.groja = Math.max(0, m.groja - dt); const ilsejosi = m.ilsisi > 0; m.ilsisi = Math.max(0, m.ilsisi - dt); if (ilsejosi && !m.ilsisi) perpiesk();
  if (m.groja > 0) { m.nata -= dt; if (m.nata <= 0) { m.nata = .28; instrumentoGarsas(MZ().garsas); m.puse = 1 - (m.puse || 0); } if (!kova && !pramoga && drakonas.sukasi <= 0) drakonas.sukasi = 1; }
  if (m.islindo < 1) return;
  if (kova) { if (m.ilsisi <= 0 && kova.tipas !== 'm' && kova.t > 3 && gyviPriesai().length) pagrok(); if (m.groja > 0) eik(m, 0, 0, 0, dt); else kovok(m, 'milziniukas', dt); return; }
  palydi(m, 'milziniukas', dt);
  if (v.eina < .05 && m.eina < .05) { const t = kameraKampas + Math.PI - m.r; m.r += Math.atan2(Math.sin(t), Math.cos(t)) * dt * 3; } // sustojęs pasisuka į mus
}

function judinkMilziniuka(u, plakia, puse, eina) { // kaip groja: plakia – ką tik sugrota nata (1 → 0)
  if (u.juda) return u.juda(u, { plakia, puse: 0 | puse }, false);
  u.rankos[0].rotation.x = -.15 + Math.sin(plakia * Math.PI) * .4; u.rankos[1].rotation.x = -.35; u.plaukai.forEach((p, i) => { p.rotation.x = -.42 + Math.sin(laikas * 3 + i) * .07 - eina * .15; });
}
function rodykMilziniuka() {
  const m = milziniukas; if (!m) return; const u = m.o.userData, dygsta = arDygsta(), f = Math.sin(laikas * 11), g = m.groja > 0;
  m.zenklelis.visible = dygsta; m.zenklelis.position.set(m.x, aukstis(m.x, m.z) + 2.9 + Math.sin(laikas * 3) * .2, m.z);
  m.o.visible = dygsta || !!pas.milziniukas; if (!m.o.visible) return;
  m.o.position.set(m.x, aukstis(m.x, m.z) - (1 - sklandu(m.islindo)) * 1.3 + (m.islindo < 1 ? Math.sin(m.islindo * Math.PI) * 1.2 : 0) + Math.abs(f) * (m.eina * .12 + (g ? .22 : 0)), m.z); // iš pradžių matosi tik daigelis ir plaukai
  m.o.rotation.y = dygsta ? Math.sin(laikas * 2) * .4 : m.r; u.k.rotation.z = f * (m.eina * .12 + (g ? .12 : 0)); u.galva.rotation.z = Math.sin(laikas * (g ? 11 : 2)) * (g ? .2 : .08);
  u.kojos.forEach((q, n) => { q.rotation.x = Math.sin(laikas * 11 + n * 3.1416) * (m.eina * .65 + (g ? .12 : 0)); });
  judinkMilziniuka(u, g ? Math.max(0, 1 - m.nata / .28) : 0, m.puse, m.eina);
  if (g) milzinas.natos.forEach((n, i) => { const t = (laikas * .7 + i / 3) % 1; n.visible = true; n.position.set(m.x + Math.sin(i * 2.1 + laikas) * (.6 + t), aukstis(m.x, m.z) + 2 + t * 2.4, m.z + Math.cos(i * 2.1 + laikas) * (.6 + t)); n.material.opacity = Math.sin(t * Math.PI); });
}
