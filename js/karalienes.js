// Karalienės ir jų sargai. Kiekvienoje karalystėje vis kitokie.
let karaliene = null, pokalbis = false;
const KARALIENES = {
  ledas: { vardas: 'Ledo karalienė', sveikina: 'Sveiki atvykę į ledo karalystę! Aš prižiūriu visus jos gyvius.' },
  ugnis: { vardas: 'Ugnies karalienė', sveikina: 'Sveiki atvykę į ugnies karalystę! Aš prižiūriu visus jos gyvius.' },
  vanduo: { vardas: 'Vandens karalienė', sveikina: 'Sveiki atplaukę! Nebijokite mano dantų, draugams aš gera.' },
  augalai: { vardas: 'Augalų karalienė', sveikina: 'Sveiki atvykę! Aš esu pati žemė. Jei manęs nebeliktų, dingtų visi augalai.' },
  vejas: { vardas: 'Debesų karalius', sveikina: 'Sveiki atskridę į vėjo karalystę! Aš visas iš debesų, todėl mane galima ir apkabinti.' }
};

function veidas(g, y, z, oda, akiu, d = 1) { dalis(g, 'rut', oda, 0, y, z, .42 * d); for (const p of [-1, 1]) dalis(g, 'rut', akiu, .15 * p * d, y + .04 * d, z + .38 * d, .065 * d, .085 * d, .05 * d); }

function kurkKaraliene(kar) {
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), ak = medziaga(0x14202c), auksas = medziaga(0xffc933, { emissive: 0x4a3000 });
  if (kar === 'vejas') return kurkDebesuValdova(); if (grazu(kar) && kar !== 'vanduo') return kurkTikraKaraliene(kar);
  if (kar === 'vanduo') { const v = kurkVandensKareivi(true); g.add(v); g.userData = { k: v.userData.k, galva: v.userData.galva, vanduo: v }; return g; }
  if (kar === 'augalai') { // visa iš žemių ir augalų
    const zem = medziaga(0x7a5232), l1 = medziaga(0x3b9440), l2 = medziaga(0x74c24a), zied = [0xff7fb8, 0xffd93b, 0xffffff, 0xff9a4a].map(c => medziaga(c));
    dalis(k, 'kug', zem, 0, 1.3, 0, 1.5, 2.9, 1.5); dalis(k, 'rut', zem, 0, 2.3, 0, .55, .7, .45);
    for (let e = 0; e < 4; e++) for (let i = 0; i < 9; i++) { const a = i * .698 + e * .35, r = 1.55 - e * .33; dalis(k, 'rut', (i + e) % 2 ? l1 : l2, Math.sin(a) * r, .3 + e * .5, Math.cos(a) * r, .42 - e * .04, .28, .42 - e * .04); if ((i + e) % 3 === 0) dalis(k, 'rut', zied[(i + e) % 4], Math.sin(a) * (r + .3), .5 + e * .5, Math.cos(a) * (r + .3), .17, .17, .17); }
    const galva = sanaris(k, 0, 3.25, 0); veidas(galva, 0, 0, zem, medziaga(0xd8ff7a, { emissive: 0x4a6a10 }), 1.1);
    for (let i = 0; i < 9; i++) { const a = .95 + i * .55; dalis(galva, 'kug', i % 2 ? l1 : l2, Math.sin(a) * .42, -.55, Math.cos(a) * .42, .17, 1.9, .15, Math.PI); } // plaukai – vijokliai
    for (let i = 0; i < 9; i++) { const a = i * .698; dalis(galva, 'rut', zied[i % 4], Math.sin(a) * .42, .38, Math.cos(a) * .42, .17, .15, .17); }
    const rankos = [-1, 1].map(p => { const r = sanaris(k, .55 * p, 2.6, .1); dalis(r, 'kug', zem, .25 * p, -.45, .2, .14, 1.2, .14, 2.8, 0, .4 * p); dalis(r, 'rut', l2, .42 * p, -.95, .35, .2); return r; });
    g.userData = { k, galva, rankos, plastaka: [.42, -.95, .35] }; return g;
  }
  const led = kar === 'ledas', [suk, det, oda, pl] = (led ? [0xe9f7ff, 0x6cc7f5, 0xdcefff, 0xf5fcff] : [0xc22618, 0xffa51f, 0xe8b08c, 0xff6a1a]).map(c => medziaga(c)), puos = medziaga(led ? 0x8fe0ff : 0xffb52e, { emissive: led ? 0x1a6a95 : 0xc24a00 });
  dalis(k, 'kug', suk, 0, 1.4, 0, 1.25, 3, 1.15); dalis(k, 'cil', det, 0, .12, 0, 1.2, .22, 1.1); dalis(k, 'rut', suk, 0, 2.35, 0, .48, .6, .4); dalis(k, 'cil', det, 0, 1.95, 0, .44, .14, .4);
  for (let i = 0; i < 8; i++) { const a = i * .785; dalis(k, led ? 'kri' : 'kug', puos, Math.sin(a) * 1.05, .55, Math.cos(a) * .97, .13, led ? .38 : .6, .1); }
  dalis(k, 'kug', det, 0, 1.55, -.55, 1.1, 2.9, .5, .12); // apsiaustas
  const galva = sanaris(k, 0, 3.15, 0); veidas(galva, 0, 0, oda, ak); dalis(galva, 'rut', pl, 0, .08, -.13, .45, .43, .4); for (const p of [-1, 1]) dalis(galva, 'kug', pl, .36 * p, -.55, -.1, .17, 1.5, .2, Math.PI);
  dalis(galva, 'cil', auksas, 0, .36, 0, .36, .12, .36); for (let i = 0; i < 7; i++) { const a = i * .9; dalis(galva, led ? 'kri' : 'kug', puos, Math.sin(a) * .33, led ? .62 : .72, Math.cos(a) * .33, .1, led ? .36 : .6, .1); }
  const rankos = [-1, 1].map(p => { const r = sanaris(k, .5 * p, 2.6, .05); dalis(r, 'cil', suk, .1 * p, -.4, .12, .13, .85, .13, -.25, 0, .2 * p); dalis(r, 'rut', oda, .18 * p, -.85, .25, .14); return r; });
  const nuo = rankos[0].children.length; dalis(rankos[0], 'cil', auksas, -.2, -.5, .4, .05, 2.3, .05); dalis(rankos[0], led ? 'kri' : 'kug', puos, -.2, .9, .4, .26, led ? .5 : .8, .26);
  g.userData = { k, galva, rankos, plastaka: [.18, -.85, .25], skeptras: skeptroSanaris(rankos[0], nuo, [-.18, -.85, .25]) }; return g;
}

// Pusiau žuvis, pusiau drakonas, permatomas. Karalienė tokia pat, tik didesnė ir su dantimis
function kurkVandensKareivi(karaliene) { if (SKAICIAI.naujaGrafika) return kurkTikraVandeni(karaliene);
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), sk = SKAICIAI.naujaGrafika ? {} : { transparent: true, opacity: karaliene ? .85 : .6 }, kun = medziaga(0x3fb8d0, sk), pil = medziaga(0xd6fbf7, sk), pel = medziaga(0x1b7f9e, sk), ak = medziaga(0x14202c), b = medziaga(0xffffff);
  dalis(k, 'rut', kun, 0, 1.25, 0, .5, .85, .45); dalis(k, 'rut', pil, 0, 1.2, .17, .38, .68, .33); dalis(k, 'kug', kun, 0, .45, -.1, .38, 1.1, .34, Math.PI - .25);
  const uod = sanaris(k, 0, .15, -.15); for (const p of [-1, 1]) dalis(uod, 'kug', pel, .3 * p, 0, -.1, .2, .75, .07, 0, 0, 1.9 * p);
  const galva = sanaris(k, 0, 2.1, .05); dalis(galva, 'rut', kun, 0, 0, 0, .42, .38, .46); dalis(galva, 'kug', kun, 0, .03, .58, .3, .6, .24, 1.57); dalis(galva, 'rut', pil, 0, -.16, .3, .28, .15, .36);
  for (const p of [-1, 1]) { dalis(galva, 'rut', b, .27 * p, .15, .28, .11); dalis(galva, 'rut', ak, .3 * p, .15, .36, .065); dalis(galva, 'kug', pel, .25 * p, .46, -.15, .09, .5, .09, -.5, 0, -.25 * p); }
  dalis(k, 'kug', pel, 0, 1.75, -.5, .08, .95, .45, -.7);
  const rankos = [-1, 1].map(p => { const r = sanaris(k, .48 * p, 1.65, 0); dalis(r, 'kug', pel, .28 * p, -.25, .05, .25, .9, .09, 0, 0, 2.3 * p); return r; });
  if (karaliene) { for (let i = -3; i < 4; i++) dalis(galva, 'kug', b, i * .075, -.17, .74 - Math.abs(i) * .09, .05, .2, .05, Math.PI); const au = medziaga(0xffc933, { emissive: 0x4a3000 }); dalis(galva, 'cil', au, 0, .38, 0, .28, .1, .28); for (let i = 0; i < 6; i++) dalis(galva, 'kug', au, Math.sin(i * 1.047) * .25, .55, Math.cos(i * 1.047) * .25, .07, .3, .07); g.scale.setScalar(1.65); }
  g.userData = { rusis: 'v', k, galva, rankos, uod }; return sulipdyk(g, 'vandenskareivis' + (karaliene ? 'K' : ''), { rastas: 'zvynai', lastele: .045, minksta: .45, akys: ['#0f8f8a', '#d4fff0'], med: { zvynai: { roughness: .25, envMapIntensity: 1, t: 2.8 } } });
}
function kurkZuvi() { if (SKAICIAI.naujaGrafika) return kurkTikraZuvi(); // karalienės sargas: žuvis su drakono sparnais
  const g = new THREE.Group(), k = sanaris(g, 0, 1.5, 0), kun = medziaga(0xff9a3c), pil = medziaga(0xffe3b0), pel = medziaga(0xe2602d), spar = medziaga(0x1b7f9e, { side: THREE.DoubleSide }), ak = medziaga(0x14202c), b = medziaga(0xffffff);
  dalis(k, 'rut', kun, 0, 0, 0, .45, .58, .85); dalis(k, 'rut', pil, 0, -.14, .1, .36, .45, .68); dalis(k, 'kug', pel, 0, .65, -.1, .07, .55, .4, -.4);
  for (const p of [-1, 1]) { dalis(k, 'rut', b, .33 * p, .14, .52, .15); dalis(k, 'rut', ak, .39 * p, .14, .61, .085); }
  const uod = sanaris(k, 0, 0, -.8); for (const p of [-1, 1]) dalis(uod, 'kug', pel, 0, .3 * p, -.3, .07, .8, .25, -2.2 * p);
  const sparnai = [-1, 1].map(p => { const s = sanaris(k, .35 * p, .3, 0); dalis(s, sparnoForma(p), spar, 0, 0, 0, .75); return s; });
  g.userData = { rusis: 'z', k, uod, sparnai }; return sulipdyk(g, 'sargeZuvis', { rastas: 'zvynai', lastele: .045, minksta: .4, akys: ['#b87a14', '#ffe88a'] });
}

function kurkSosta(kar, g) { if (kar === 'ledas' && grazu(kar)) return kurkLedoSosta(g); if (!g.sulipdyta) { g.sulipdyta = 1; kurkSosta(kar, g); return void sulipdyk(g, 'sostas' + kar, { rastas: { ugnis: 'uola', vanduo: 'oda', augalai: 'zieve', vejas: 'debesis' }[kar], lastele: .1, minksta: .35 }); }
  const sp = { ledas: [0xbfe9ff, 0x6cc7f5], ugnis: [0x3a2830, 0xff6a1a], vanduo: [0xf3dca0, 0xff7f8e], augalai: [0x7a5232, 0x3b9440], vejas: [0xe3dcff, 0xffffff] }[kar], pg = medziaga(sp[0]), pu = medziaga(sp[1], { ...(kar === 'augalai' && SKAICIAI.naujaGrafika && { rastas: 'kailis' }), emissive: kar === 'ugnis' ? 0xb23000 : kar === 'ledas' ? 0x124a70 : 0 });
  dalis(g, 'cil', pg, 0, .15, 0, 3, .3, 3); dalis(g, 'cil', pg, 0, .4, 0, 2.3, .3, 2.3);
  for (let i = -3; i < 4; i++) { const h = 4.6 - Math.abs(i) * .75, x = i * .62, z = -1.5 + Math.abs(i) * .22;
    if (kar === 'ledas') dalis(g, 'kri', pu, x, h / 2, z, .42, h / 1.7, .42, 0, i, -i * .1);
    else if (kar === 'vejas') { dalis(g, 'rut', i % 2 ? pg : pu, x * 1.25, h * .35, z, .75, h * .42, .6); dalis(g, 'rut', pu, x * 1.3, h * .8, z, .62, .55, .55); }
    else if (kar === 'vanduo') { dalis(g, 'cil', pu, x, h / 2, z, .2, h, .2, 0, 0, -i * .1); dalis(g, 'rut', pu, x * 1.35, h, z, .36); }
    else if (kar === 'ugnis') dalis(g, 'kug', i % 2 ? pu : pg, x, h / 2, z, .45, h, .4, 0, 0, -i * .1);
    else { dalis(g, 'cil', pg, x, h / 2, z, .16, h, .16, 0, 0, -i * .12); dalis(g, 'rut', pu, x * 1.3, h, z, .7, .6, .6); } }
}

function kurkKaralienesPasauli(kar) {
  karaliene = pilaite = null; if (!arKaralyste(kar)) return; kurkPilaite(kar);
  const V = KARALIENES_VIETA, y = aukstis(V.x, V.z), sostas = new THREE.Group(); sostas.position.set(V.x, y, V.z); sostas.rotation.y = Math.PI; kurkSosta(kar, sostas); pasaulis.grupe.add(sostas);
  const o = kurkKaraliene(kar); o.position.set(V.x, y + .55, V.z); pasaulis.grupe.add(o); pasaulis.kliutys.push({ x: V.x, z: V.z, r: 2.6 });
  const sargai = [-1.25, -.55, .55, 1.25].map((a, i) => {
    const s = kar === 'vanduo' ? (i % 3 ? kurkZuvi() : kurkVandensKareivi()) : kar === 'vejas' ? kurkZioga() : kurkLyderi(kar, false, true), x = V.x + Math.sin(a) * 5, z = V.z - Math.cos(a) * 5;
    if (kar === 'ledas' || kar === 'ugnis') s.scale.set(1.08, 1.5, 1.08); // jie labai aukšti
    pasaulis.grupe.add(s); pasaulis.kliutys.push({ x, z, r: .5 }); return { o: s, x, z, r: Math.PI, nx: x, nz: z, smugis: 0, eina: 0, laukia: i };
  });
  const zn = zenklas('👑', 2.2); pasaulis.grupe.add(zn); karaliene = { o, zn, sargai, x: V.x, z: V.z, r: Math.PI, gyv: SKAICIAI.karalienesGyvybes, zalojamas: 0, nera: 0, ...jausmuPradzia() };
}

// ----- Pokalbis ir prašymai -----
const arPrieKaralienes = () => karaliene && karaliene.nera <= 0 && atstumas(zaidejas.kas, KARALIENES_VIETA) < 9;
const KARALIENES_PRASYMAI = [
  { gali: i => i.maistas >= SKAICIAI.karalieneiMaisto, kiek: i => `${Math.min(i.maistas, SKAICIAI.karalieneiMaisto)}/${SKAICIAI.karalieneiMaisto}`, prasymas: s => `Mano sargai išalko. Atneškite ${SKAICIAI.karalieneiMaisto} ${s.maistoZenklas}!`, uzduotis: (s, i) => `Atnešk karalienei ${s.maistoZenklas} ${Math.min(i.maistas, SKAICIAI.karalieneiMaisto)}/${SKAICIAI.karalieneiMaisto}`, aciu: 'Ačiū, sargai sotūs!' },
  { gali: i => issaugota.moka >= SKAICIAI.karalieneiJudesiu, prasymas: () => `Tamsos kariai jau netoli. Išmokykite drakoną bent ${SKAICIAI.karalieneiJudesiu} judesių!`, uzduotis: (s, i) => `Karalienė prašo: drakonas turi mokėti ${SKAICIAI.karalieneiJudesiu} judesius (${issaugota.moka}/${SKAICIAI.karalieneiJudesiu})`, aciu: 'Koks šaunus drakonas!' }
];
// Naujame nuotykyje drakonas judesius jau moka, todėl karalienė prašo laimėti kovas
const PERGALIU_PRASYMAS = { gali: i => i.pergales >= SKAICIAI.karalieneiPergaliu, prasymas: () => `Tamsos kariai sugrįžo stipresni! Laimėkite kovų: ${SKAICIAI.karalieneiPergaliu}. Kovos ratai laukia!`, uzduotis: (s, i) => `Karalienė prašo laimėti kovas ratuose: ${i.pergales}/${SKAICIAI.karalieneiPergaliu} ⚔️`, aciu: 'Kokie stiprūs kovotojai!' };
const prasymasDabar = i => i.karNr === 1 && gauk('blogis').ratas ? PERGALIU_PRASYMAS : KARALIENES_PRASYMAI[i.karNr];
function karalienesUzduotis() {
  const i = pas; if (!karaliene || i.karNr > 2) return '';
  if (!i.karMatyta) return 'Karalienė nori susipažinti. Aplankyk ją! 👑'; if (i.karNr === 2) return 'Karalienei reikia apsaugos! Eik pas ją 👑';
  const p = prasymasDabar(i); return p.gali(i) ? 'Padaryta! Grįžk pas karalienę 👑' : p.uzduotis(KARALYSTES[pasaulis.kar], i);
}
const karalieneLaukia = () => { const i = pas; return karaliene && i.karNr < 3 && (!i.karMatyta || i.karNr === 2 || prasymasDabar(i).gali(i)); };
function kalbekis() {
  if (!arPrieKaralienes()) return; const i = pas, s = KARALYSTES[pasaulis.kar], K = KARALIENES[pasaulis.kar]; let t = '', dovana = '', ginti = false;
  if (!i.karMatyta) { i.karMatyta = 1; t = K.sveikina + ' '; }
  if (i.karNr < 2 && prasymasDabar(i).gali(i)) { if (!i.karNr) i.maistas -= SKAICIAI.karalieneiMaisto; t += prasymasDabar(i).aciu + ' '; i.karNr++; lyderis.gyv = lyderis.maks(); dovana = 'Dovana: viena širdelė daugiau! ❤️'; garsas('pergale'); pabirk(lyderis.x, aukstis(lyderis.x, lyderis.z) + 2, lyderis.z, 0xff6fa5, 24, 6); }
  if (i.karNr < 2) t += prasymasDabar(i).prasymas(s); else if (i.karNr === 2) { t += 'Artėja tamsos kariai! Ar padėsite sargams mane apginti?'; ginti = true; } else { t += 'Jūs tikri karalystės draugai! Ar dar kartą pasitreniruosite su mano sargais?'; ginti = true; }
  $('kVardas').textContent = `👑 ${K.vardas}`; $('kTekstas').textContent = kn(t); $('kGinti').textContent = kn('Ginti karalienę!'); $('kDovana').textContent = dovana; $('kDovana').hidden = !dovana; $('kGinti').hidden = !ginti; $('kGerai').textContent = ginti ? 'Vėliau' : 'Gerai!'; $('kGerai').className = ginti ? 'tylus' : 'didelis';
  $('karaliene').hidden = false; pokalbis = true; pokalbisPoLapa($('karaliene').firstElementChild, $('kTekstas')); for (const k in klavisai) klavisai[k] = false; garsas('gerai'); saugok(); perpiesk();
}
function baikPokalbi() { pokalbis = false; $('karaliene').hidden = true; perpiesk(); }
function ginkKaraliene() { baikPokalbi(); pradekKova('k'); karaliene.gyv = SKAICIAI.karalienesGyvybes; zinute('Apgink karalienę! Sargai tau padės.', 3); }

function zeiskKaraliene() { karaliene.krupteli = 1; if (Math.random() < .5) karalieneSako('Ai! Padėkite!'); karaliene.gyv--; karaliene.zalojamas = .3; garsas('oi'); pabirk(karaliene.x, aukstis(karaliene.x, karaliene.z) + 3, karaliene.z, 0xff6fa5, 8); }
function karalieneApginta() {
  karaliene.dziaugiasi = JAUSMAI.dziaugiasi; karalieneSako('Ačiū! Jūs mane išgelbėjote!', JAUSMAI.dziaugiasi);
  if (pas.karNr === 2) { pas.karNr = 3; lyderis.gyv = lyderis.maks(); zinute('Karalienė saugi! Ji padovanojo karalystės ženklą 👑 ir širdelę ❤️', 5); } else zinute('Karalienė saugi! 👑', 3); saugok();
}
function karalieneDingo() { karaliene.nera = SKAICIAI.karalienesNera; zinute(pasaulis.kar === 'augalai' ? 'Karalienės nebėra, ir dingo visi augalai! Tuoj ji sugrįš.' : 'Karalienė pasislėpė. Tuoj ji sugrįš, ir bandysite dar!', 4.5); perpiesk(); }

function atnaujinkKaraliene(dt) {
  const k = karaliene; if (!k) return; k.zalojamas = Math.max(0, k.zalojamas - dt);
  if (k.nera > 0) { k.nera -= dt; if (k.nera <= 0) { k.gyv = SKAICIAI.karalienesGyvybes; zinute(pasaulis.kar === 'augalai' ? 'Karalienė sugrįžo, ir augalai vėl žaliuoja! 🌿' : 'Karalienė sugrįžo! 👑'); garsas('gerai'); perpiesk(); } }
  const gina = kova && kova.tipas === 'k';
  for (const s of k.sargai) { // sargai padeda: pribėga ir smogia
    s.smugis = Math.max(0, s.smugis - dt * 2.4); s.laukia -= dt; const p = gina && gyviPriesai().filter(p => atstumas(p, { x: s.nx, z: s.nz }) < 6.5).sort((a, b) => atstumas(a, s) - atstumas(b, s))[0];
    const t = p || { x: s.nx, z: s.nz }, d = atstumas(t, s), arti = p ? 1.9 : .15;
    if (d > arti) eik(s, (t.x - s.x) / d, (t.z - s.z) / d, 5, dt, 0); else { eik(s, 0, 0, 0, dt); const a = p ? Math.atan2(t.x - s.x, t.z - s.z) : Math.PI; s.r += Math.atan2(Math.sin(a - s.r), Math.cos(a - s.r)) * Math.min(1, dt * 8); if (p && s.laukia <= 0) { s.smugis = 1; s.laukia = SKAICIAI.sargoPoilsis; zeiskPriesa(p, SKAICIAI.smugioStiprumas); } }
  }
}
function rodykKaraliene(dt) { // stovi prieš sostą ir žiūri tiesiai, paskui mus nesisuka (pasisuka tik į priešą, kurio bijo)
  const k = karaliene; if (!k) return; const u = k.o.userData, t = k.baime > .15 && k.nuo ? Math.atan2(k.nuo.x - k.x, k.nuo.z - k.z) + .55 * k.baime : Math.PI, s = Math.sin(laikas * 1.8);
  k.r += Math.atan2(Math.sin(t - k.r), Math.cos(t - k.r)) * Math.min(1, dt * 3); k.o.rotation.y = k.r; k.o.visible = k.nera <= 0; k.o.scale.setScalar(1 + k.zalojamas * .4);
  u.galva.rotation.z = s * .05; u.k.rotation.z = s * .02; u.rankos && u.rankos.forEach((r, n) => r.rotation.z = (n ? -1 : 1) * s * .07);
  if (u.vanduo) judinkVandeni(u.vanduo, 0, 0, 0); rodykJausmus(k, u, dt); k.zn.visible = vyksta && !kova && k.nera <= 0 && karalieneLaukia(); k.zn.position.set(k.x, aukstis(k.x, k.z) + 6.6 + (u.ugis || 0) * .4 + Math.sin(laikas * 3) * .25, k.z);
  k.sargai.forEach((g, n) => { g.o.position.set(g.x, aukstis(g.x, g.z), g.z); g.o.rotation.y = g.r; if (g.o.userData.rusis === 'l') judink(g.o, laikas + n * .2, g.eina, g.smugis, false); else if (g.o.userData.rusis === 'j') judinkZioga(g.o, n, g.eina, g.smugis); else judinkVandeni(g.o, n, g.eina, g.smugis); });
  const kiek = pasaulis.kar === 'augalai' && k.nera > 0 ? 0 : 1; k.augimas = (k.augimas ?? 1) + (kiek - (k.augimas ?? 1)) * Math.min(1, dt * 2.5); if (Math.abs(k.augimas - kiek) < .003) k.augimas = kiek;
  if (pasaulis.kar === 'augalai') for (const a of pasaulis.augmenija) { a.scale.y = Math.max(.01, k.augimas); a.position.y = -6 * (1 - k.augimas); a.visible = k.augimas > .01; } // be karalienės dingsta augalai
}
function judinkVandeni(o, n, eina, smugis) {
  const u = o.userData, f = ritmas(u, 'uodega', laikas, 3 + eina * 7) + n; u.uod.rotation.y = Math.sin(f) * .5; u.k.rotation.x = smugis > 0 ? Math.sin(smugis * Math.PI) * .6 : 0;
  if (u.rusis === 'z') { u.k.position.y = 1.5 + Math.sin(laikas * 2.5 + n) * .2; const p = .3 + Math.sin(laikas * 11 + n) * .6; u.sparnai[0].rotation.z = -p; u.sparnai[1].rotation.z = p; } else { u.k.position.y = .25 + Math.sin(laikas * 2 + n) * .1; u.rankos.forEach((r, i) => r.rotation.z = (i ? 1 : -1) * Math.sin(f) * .25); }
}
