// Tamsos karalius: pirma siūlome draugauti, o jei jis nesutinka – kova. Abu keliai veda į taiką.
const KARALIAUS_VIETA = { x: 0, z: 24.5 };
let tamsosKaralius = null, klausiame = null;

// Kiekvienas klausimas: pirmas atsakymas – draugiškas (ekrane jie sumaišomi)
const KARALIAUS_KLAUSIMAI = [
  { k: 'Mano raganos mėgsta visus paversti varlėmis. Ką darysite su jomis?', a: ['Pakviesime jas į šventę', 'Išvysime jas visam laikui', 'Pačias paversime varlėmis'], gerai: 'Į šventę? Jų dar niekas nebuvo pakvietęs…', blogai: 'Vargšės mano raganos!' },
  { k: 'Jei karalystės vėl susijungs, kam jos priklausys?', a: ['Visiems kartu', 'Tik mums', 'Tam, kas stipriausias'], gerai: 'Visiems kartu… Net ir man?', blogai: 'Taip ir maniau!' },
  { k: 'O jeigu aš vėl supyksiu? Ką tada darysite?', a: ['Pasikalbėsime ir padėsime', 'Užrakinsime tave pilyje', 'Pabėgsime kuo toliau'], gerai: 'Su manimi dar niekas taip gražiai nekalbėjo.', blogai: 'Ir vėl liksiu vienas!' }
];

function kurkKaraliu(geras, veidas = geras ? 'sutaikytas' : 'tamsusKaralius') { if (SKAICIAI.naujaGrafika) return kurkTikraKaraliu(veidas);
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), sar = medziaga(geras ? 0x6a58a8 : 0x2a2140), tams = medziaga(geras ? 0x4a3d80 : 0x171122), aps = medziaga(geras ? 0xc2487e : 0x6b1230), oda = medziaga(geras ? 0xb9a8d8 : 0x8a7fa0), auk = medziaga(0xffc933, { emissive: 0x4a3000 }), ak = medziaga(geras ? 0x6df0ff : 0xff3344, { emissive: geras ? 0x1a8aa0 : 0xd01020 }), met = medziaga(geras ? 0xe8eef5 : 0x7a5cb0, { emissive: geras ? 0 : 0x3a1470 });
  dalis(k, 'kug', sar, 0, 1.25, 0, .8, 1.9, .65); dalis(k, 'rut', sar, 0, 1.75, 0, .62, .6, .46); dalis(k, 'cil', auk, 0, 1.15, 0, .55, .16, .48); dalis(k, 'kri', ak, 0, 1.75, .46, .14, .2, .08);
  dalis(k, 'kug', aps, 0, 1.15, -.42, 1, 2.3, .35, .16); dalis(k, 'rut', aps, 0, 2.15, -.1, .6, .2, .42);
  for (const p of [-1, 1]) { dalis(k, 'rut', tams, .66 * p, 2.02, 0, .32, .26, .34); dalis(k, 'kug', auk, .78 * p, 2.35, 0, .1, .5, .1, 0, 0, -.5 * p); }
  const galva = sanaris(k, 0, 2.55, 0); dalis(galva, 'rut', oda, 0, 0, 0, .4, .42, .38); dalis(galva, 'kug', tams, 0, -.45, .18, .26, .75, .18, Math.PI - .15); // barzda
  for (const p of [-1, 1]) { dalis(galva, 'rut', ak, .15 * p, .06, .34, .075); dalis(galva, 'kub', tams, .16 * p, .2, .36, .2, .06, .06, 0, 0, (geras ? -.15 : .4) * p); dalis(galva, 'kug', tams, .16 * p, -.13, .38, .07, .28, .07, 0, 0, 1.3 * p); }
  dalis(galva, 'cil', auk, 0, .34, 0, .42, .16, .42); for (let i = 0; i < 7; i++) { const a = i * .8976; dalis(galva, 'kug', auk, Math.sin(a) * .38, .62, Math.cos(a) * .38, .1, .5, .1); }
  const kojos = [-1, 1].map(p => { const j = sanaris(k, .28 * p, .75, 0); dalis(j, 'cil', tams, 0, -.35, 0, .18, .7, .18); dalis(j, 'rut', tams, 0, -.64, .1, .21, .12, .32); return j; });
  const rankos = [-1, 1].map(p => { const j = sanaris(k, .68 * p, 1.95, 0); dalis(j, 'cil', sar, 0, -.35, 0, .16, .75, .16); dalis(j, 'rut', oda, 0, -.78, 0, .16); return j; });
  const d = sanaris(rankos[0], 0, -.78, .1); if (geras) { for (let i = 0; i < 5; i++) { const a = i * 1.257; dalis(d, 'rut', medziaga([0xff7fb8, 0xffd93b, 0xffffff][i % 3]), Math.cos(a) * .16, .3 + Math.sin(a) * .16, .4, .13); } dalis(d, 'cil', medziaga(0x3b9440), 0, 0, .25, .05, .7, .05, .9); } // gėlės vietoj kardo
  else { dalis(d, 'cil', auk, 0, 0, .1, .07, .5, .07, 1.57); dalis(d, 'kub', auk, 0, 0, .38, .6, .1, .1); dalis(d, 'kug', met, 0, 0, 1.3, .17, 1.9, .07, 1.57); }
  g.userData = { rusis: 'l', k, galva, kojos, rankos, kardas: d }; return g;
}

function kurkKaraliausPasauli() {
  tamsosKaralius = null; if (!blogis) return;
  const g = pasaulis.grupe, V = KARALIAUS_VIETA, o = kurkKaraliu(pas.taika), zn = zenklas(pas.taika ? '💛' : '👑', 2.2), klt = { x: V.x, z: V.z, r: 1.7 };
  const burbulas = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0xb46bff, transparent: true, opacity: .28, depthWrite: false })), krm = new THREE.MeshStandardMaterial({ color: 0x3a1a6a, emissive: 0x8a2aff, emissiveIntensity: 1.1, roughness: .2 }), krf = new THREE.OctahedronGeometry(.3, 0).scale(1, 1.7, 1), kristalai = Array.from({ length: 6 }, () => new THREE.Mesh(krf, krm)); for (const q of [burbulas, ...kristalai]) { q.visible = false; g.add(q); }
  o.scale.setScalar(1.75); g.add(o, zn); pasaulis.kliutys.push(klt); tamsosKaralius = { o, zn, burbulas, kristalai, klt, x: V.x, z: V.z, r: Math.PI, svente: pas.taika ? 6 : 0, fejerverkas: 0, sveciai: [] };
  if (!pas.taika) return;
  Object.keys(KARALYSTES).forEach((k, i) => { // į šventę susirinko karalienės ir lyderiai
    const [x, z] = [[-13, 17], [-9, 22.5], [9, 22.5], [13, 17], [-14.5, 10.5]][i]; const q = kurkKaraliene(k); g.add(q); pasaulis.kliutys.push({ x, z, r: 1.4 }); tamsosKaralius.sveciai.push({ o: q, x, z, k, i });
    if (k !== kar) { const l = kurkLyderi(k), lx = x * 1.17, lz = z - 3.2; g.add(l); pasaulis.kliutys.push({ x: lx, z: lz, r: .5 }); tamsosKaralius.sveciai.push({ o: l, x: lx, z: lz, i, l: true }); }
  });
}

// ----- Pokalbis -----
const arPrieKaraliaus = () => !!tamsosKaralius && !!pas.atverti && atstumas(zaidejas.kas, KARALIAUS_VIETA) < 8;
function rodykPokalbi(vardas, tekstas, atsakymai, sirdys = '') { // atsakymai: [užrašas, ką daryti, ar geltonas]
  $('tkVardas').textContent = vardas; $('tkTekstas').textContent = tekstas; $('tkSirdys').textContent = sirdys; $('tkSirdys').hidden = !sirdys;
  $('tkAtsakymai').replaceChildren(...atsakymai.map(([t, f, g], i) => { const b = document.createElement('button'); b.className = g ? 'didelis' : ''; b.textContent = t; b.addEventListener('click', () => { if (klausiame && klausiame.at === atsakymai && performance.now() - klausiame.nuo > 350) f(); }); return b; }));
  klausiame = { at: atsakymai, nuo: performance.now() }; pokalbis = true; $('karalius').hidden = false; pokalbisPoLapa($('karalius').firstElementChild, $('tkTekstas')); for (const k in klavisai) klavisai[k] = false; vairuok(0, 0); perpiesk();
}
function baikKaraliausPokalbi() { klausiame = null; pokalbis = false; $('karalius').hidden = true; perpiesk(); }
const KARALIAUS_VARDAS = '👑 Tamsos karalius';
function kalbekKaraliui() {
  if (!arPrieKaraliaus()) return; const stok = ['Vėliau', baikKaraliausPokalbi];
  if (pas.taika) return rodykPokalbi('💛 Karalius', 'Sveiki, draugai! Dabar visos karalystės draugauja. Gal norite draugiškai pasikauti?', [['Taip, pasikaukime!', pradekKaraliu, 1], stok]);
  if (pas.atsisake === 2) return ranka(); garsas('riaumoja');
  if (pas.atsisake) return rodykPokalbi(KARALIAUS_VARDAS, 'Vėl jūs! Ar atėjote kovoti, ar dar kartą siūlote draugystę?', [['🕊️ Siūlome draugystę', () => klausk(0, 0), 1], ['⚔️ Kovosime!', pradekKaraliu], stok]);
  rodykPokalbi(KARALIAUS_VARDAS, 'Aš tamsos karalius! Kas drįso ateiti prie mano vartų?', [['🕊️ Siūlome draugauti!', () => rodykPokalbi(KARALIAUS_VARDAS, 'Draugauti?! Man to dar niekas nesiūlė. Atsakykite į tris klausimus, tada nuspręsiu.', [['Klausk!', () => klausk(0, 0), 1]], '🖤🖤🖤'), 1], stok]);
}
const sirdutes = (n, is) => '💜'.repeat(n) + '💔'.repeat(is - n) + '🖤'.repeat(KARALIAUS_KLAUSIMAI.length - is);
function klausk(nr, geri) {
  const K = KARALIAUS_KLAUSIMAI[nr]; if (!K) return nuspresk(geri);
  const at = K.a.map((t, i) => [t, () => { const g = geri + (i ? 0 : 1); garsas(i ? 'ne' : 'gerai'); rodykPokalbi(KARALIAUS_VARDAS, i ? K.blogai : K.gerai, [['Toliau', () => klausk(nr + 1, g), 1]], sirdutes(g, nr + 1)); }]);
  for (let i = at.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [at[i], at[j]] = [at[j], at[i]]; }
  rodykPokalbi(KARALIAUS_VARDAS, `${nr + 1}. ${K.k}`, at, sirdutes(geri, nr));
}
function nuspresk(geri) {
  if (geri === KARALIAUS_KLAUSIMAI.length) return rodykPokalbi(KARALIAUS_VARDAS, 'Mano širdis vėl šilta… Sutinku! Būkime draugai, ir tegul karalystės vėl susijungia!', [['Draugai! 💛', () => sudarykTaika(1), 1]], '💜💜💜');
  pas.atsisake = 1; saugok(); garsas('riaumoja');
  rodykPokalbi(KARALIAUS_VARDAS, 'Ne! Aš jumis netikiu. Draugystės nebus, ginkitės!', [['⚔️ Į kovą!', pradekKaraliu, 1], ['Dar pasiruošime', baikKaraliausPokalbi]], sirdutes(geri, KARALIAUS_KLAUSIMAI.length));
}

// ----- Taika ir šventė -----
function sudarykTaika(kaip) {
  baikKaraliausPokalbi(); pas.taika = kaip; saugok(); keliauja = true; garsas('kelione');
  const u = $('uzdanga'); u.style.background = '#ffb3d1'; u.firstElementChild.textContent = '🕊️'; u.classList.add('rodo');
  setTimeout(() => {
    for (const s of suviai.splice(0)) scena.remove(s.o); pastatykKaralyste('blogis'); Object.assign(lyderis, { x: 0, z: 12, r: 0, eina: 0 }); Object.assign(drakonas, { x: -3.2, z: 12, r: 0, eina: 0 }); valdyk('l'); kameraKampas = 0; kameros(0, true);
    tamsosKaralius.svente = SKAICIAI.sventesLaikas; u.classList.remove('rodo'); keliauja = false; garsas('pergale');
    zinute('Karalystės vėl kartu! Visi švenčia taiką! 🎉', 5); setTimeout(() => { if (vyksta && blogis && !kova && !pokalbis && !keliauja) rodykPokalbi('💛 Pasakos pabaiga', `${kaip === 1 ? 'Gražiais žodžiais' : 'Drąsa ir gerumu'} sutaikėte visas karalystes. Jos vėl susijungė, ir visi gyviai draugauja. Jūs – tikri didvyriai!`, [['Kas toliau? 💛', kasToliau, 1], ['Švęsti! 🎉', baikKaraliausPokalbi]]); }, 5500);
  }, 800);
}

// ----- Kova: trys fazės, šeši judesiai -----
function kovosPriesas(o, x, z, gyv, aukstis) {
  const luitas = new THREE.Mesh(FORMOS.kub, new THREE.MeshLambertMaterial({ color: KARALYSTES[kar].suvis, transparent: true, opacity: .45 })); luitas.position.y = aukstis / 2; luitas.scale.set(1.9, aukstis, 1.8); luitas.visible = false; o.add(luitas); scena.add(o);
  return { o, luitas, x, z, r: Math.PI, gyv, maks: gyv, laukia: 2, ruosiasi: 0, sustinges: 0, smugis: 0, zalojamas: 0 };
}
function pradekKaraliu() {
  if (kova || !tamsosKaralius) return; baikKaraliausPokalbi(); const V = RAGANU_VIETA; Object.assign(zaidejas, { ore: 0, skydas: 0, slepiasi: 0, varle: 0 }); for (const v of [lyderis, drakonas]) v.gyv = v.maks();
  const p = Object.assign(kovosPriesas(kurkKaraliu(pas.taika), V.x, V.z + 7, sustiprink(SKAICIAI.karaliausGyvybes + nuotykioJega() * 8 + issaugota.moka, 't'), 3.6), { karalius: true, suolis: 0, pavarges: 0, eina: 0, aukstai: 0, faze: 1, nr: 0, daro: null, sauksmas: 0, puola: 0, dingo: 0, atsparus: 0 });
  Object.assign(zaidejas.kas, { x: V.x, z: V.z - 8, r: 0 }); kova = { tipas: 't', priesai: [p], t: 0 }; sustatykPadejejus(); tamsosKaralius.klt.r = .01; tamsosKaralius.svente = 0; kameraKampas = 0;
  zinute(pas.taika ? 'Draugiška kova! 💛' : 'Bėk nuo raudonų ženklų! Karalius turi tris jėgas!', 3.5); garsas('kova'); perpiesk();
}
// Trys fazės (skaičiai – KARALIAUS_FAZES): kuo mažiau gyvybių, tuo daugiau judesių ir trumpesnis poilsis.
const karaliausRiba = p => p.faze < 3 ? Math.ceil(p.maks * (3 - p.faze) / 3) : 0; // vienu smūgiu fazės praleisti negalima
const karaliusSaugus = p => { if (!(p.sauksmas > 0 || p.dingo > 0)) return false; pabirk(p.x, aukstis(p.x, p.z) + 2.4, p.z, 0xc77bff, 4, 3); return true; };
function karaliausFaze(p) { // supyksta: nustumia mus ir pasikviečia šešėlius
  const mes = zaidejas.kas; p.faze++; p.nr = 0; Object.assign(p, { sauksmas: SKAICIAI.karaliausSauksmas, pavarges: 0, ruosiasi: 0, daro: null, soka: false, sustinges: 0, laukia: .5 }); drebulys = .5; garsas('riaumoja'); dulkiuRatas(p, 2.4);
  for (let i = gyviPriesai().length - 1; i < KARALIAUS_FAZES[p.faze].seseliai; i++) { const s = i % 2 ? 1 : -1, q = kovosPriesas(kurkLyderi(kar, true), p.x + 5 * s, p.z, SKAICIAI.priesoGyvybes, 2.6); laikykRate(q); kova.priesai.push(q); pabirk(q.x, aukstis(q.x, q.z) + 1, q.z, 0x8a4bd0, 16, 5); }
  zinute(pas.taika ? 'Karalius įsismagino! Dabar bus sunkiau! 💛' : p.faze === 2 ? 'Karalius supyko ir pasikvietė šešėlius!' : 'Karalius įsiuto! Jis dingsta ir vėl atsiranda!', 3); if (mes.gyv < mes.maks()) mes.gyv = Math.min(mes.maks(), mes.gyv + SKAICIAI.fazesSirdeles);
}
function karaliausSuolis(p) { const mes = zaidejas.kas; p.suolis = p.suolioLaikas = p.faze > 1 ? 1.25 : 1.5; p.nuo = { x: p.x, z: p.z }; p.tikslas = { x: mes.x, z: mes.z }; garsas('mostas'); pavojus({ f: 'ratas', x: mes.x, z: mes.z, r: SKAICIAI.karaliausTrenksmas, t: p.suolis, spalva: 0xff6a8a }); }
const KARALIAUS_JUDESIAI = { // ruosiasi – kiek sekundžių rodo, kad tuoj puls; daro() – pats judesys
  suviai: { ruosiasi: .9, daro(p, F) { const a = Math.atan2(zaidejas.kas.x - p.x, zaidejas.kas.z - p.z), n = F.suviu; for (let i = 0; i < n; i++) sauk(p, a + (i - (n - 1) / 2) * .35, false, 0xff4a6a, 1); garsas('burtas'); } },
  suolis: { ruosiasi: .35, daro(p, F) { p.liko = F.suoliu; karaliausSuolis(p); } },
  kirtis: { ruosiasi: SKAICIAI.karaliausKircioLaikas, pradek(p) { const mes = zaidejas.kas, L = Math.min(13, atstumas(p, mes) + 3.5); p.kelias = { a: Math.atan2(mes.x - p.x, mes.z - p.z), L }; pavojus({ f: 'juosta', x: p.x, z: p.z, kampas: p.kelias.a, ilgis: L, r: 1.7, t: SKAICIAI.karaliausKircioLaikas }); garsas('ne'); }, daro(p) { p.puola = .28; garsas('mostas'); } },
  ziedas: { ruosiasi: 1, daro(p) { const n = 12, k = Math.random(); for (let i = 0; i < n; i++) sauk(p, (i + k) / n * 6.283, false, 0xc04bff, 1); garsas('burtas'); dulkiuRatas(p, 1.6); } },
  lietus: { ruosiasi: .5, daro(p) { const mes = zaidejas.kas, k = Math.random() * 6.283; for (let i = 0; i < 6; i++) { const a = k + i * 1.2566, d = i ? 4.6 : 0; pavojus({ f: 'ratas', x: mes.x + Math.sin(a) * d, z: mes.z + Math.cos(a) * d, r: 2.2, t: 1.5, delsa: i * .16, daiktas: 'tamsa', spalva: 0xa24bff }); } garsas('burtas'); } },
  dingsta: { ruosiasi: .3, daro(p) { p.dingo = 1; pabirk(p.x, aukstis(p.x, p.z) + 2, p.z, 0x6a2ab0, 20, 5); garsas('burtas'); } }
};
function karaliausZingsnis(p, dt) {
  const mes = zaidejas.kas, F = KARALIAUS_FAZES[p.faze]; p.zalojamas = Math.max(0, p.zalojamas - dt); p.smugis = Math.max(0, p.smugis - dt * 2); let eina = 0;
  const J = p.daro && KARALIAUS_JUDESIAI[p.daro], suk = g => { p.r += kampu(Math.atan2(mes.x - p.x, mes.z - p.z) - p.r) * Math.min(1, dt * g); };
  p.atsparus = Math.max(0, p.atsparus - dt); if (p.sustinges > 0) { if (p.atsparus > 0) p.sustinges = 0; else if (!p.ledas) { p.ledas = true; p.sustinges = Math.min(p.sustinges, SKAICIAI.karaliusSustinges); } } else if (p.ledas) { p.ledas = false; p.atsparus = 8; } // karaliaus ilgai nesušaldysi
  if (p.sauksmas > 0) { p.sauksmas -= dt; suk(6); if (p.sauksmas > SKAICIAI.karaliausSauksmas - .5 && atstumas(mes, p) < 9) nustumk(mes, p, 11 * dt); }
  else if (p.suolis > 0) { // skrenda į raudoną ratą
    p.suolis -= dt; const f = 1 - Math.max(0, p.suolis) / p.suolioLaikas; p.aukstai = Math.sin(f * Math.PI) * 7; p.x = p.nuo.x + (p.tikslas.x - p.nuo.x) * f; p.z = p.nuo.z + (p.tikslas.z - p.nuo.z) * f;
    if (p.suolis <= 0) { p.aukstai = 0; dulkiuRatas(p, 2.6); if (--p.liko > 0) karaliausSuolis(p); else { p.pavarges = F.pavargsta; p.laukia = .6; } }
  }
  else if (p.puola > 0) { p.puola -= dt; const g = p.kelias.L / .28 * dt; p.x += Math.sin(p.kelias.a) * g; p.z += Math.cos(p.kelias.a) * g; p.smugis = Math.max(p.smugis, .6); eina = 1; if (p.puola <= 0) p.laukia = Math.max(p.laukia, .9); }
  else if (p.dingo > 0) { p.dingo -= dt; if (p.dingo <= 0) { const a = mes.r + Math.PI + (Math.random() - .5) * 1.6; p.x = mes.x + Math.sin(a) * 6; p.z = mes.z + Math.cos(a) * 6; laikykRate(p); p.r = Math.atan2(mes.x - p.x, mes.z - p.z); pabirk(p.x, aukstis(p.x, p.z) + 2, p.z, 0xa24bff, 20, 5); garsas('kova'); karaliusRuosiasi(p, 'kirtis'); } }
  else if (p.gyv <= karaliausRiba(p) && p.faze < 3) karaliausFaze(p);
  else if (p.sustinges > 0) p.sustinges -= dt;
  else if (p.pavarges > 0) { p.pavarges -= dt; p.ruosiasi = 0; }
  else if (p.ruosiasi > 0) { if (p.daro !== 'kirtis') suk(6); else p.r = p.kelias.a; p.ruosiasi -= dt; if (p.ruosiasi <= 0) { p.daro = null; p.smugis = 1; p.laukia = F.poilsis; J.daro(p, F); } }
  else if (zaidejas.slepiasi > 0) p.r += dt;
  else {
    suk(6); p.laukia -= dt; if (atstumas(p, mes) > 4) { eina = 1; const g = SKAICIAI.karaliausGreitis * F.greitis * dt; p.x += Math.sin(p.r) * g; p.z += Math.cos(p.r) * g; }
    if (p.laukia <= 0) karaliusRuosiasi(p, F.judesiai[p.nr++ % F.judesiai.length]);
  }
  p.eina += (eina - p.eina) * Math.min(1, dt * 8); if (p.suolis <= 0) laikykRate(p);
  p.o.visible = !(p.dingo > 0); p.o.position.set(p.x, aukstis(p.x, p.z) + p.aukstai, p.z); p.o.rotation.y = p.r; p.luitas.visible = p.sustinges > 0 && !p.soka;
  p.o.scale.setScalar(1.75 * (1 + p.zalojamas * .08 + (p.sauksmas > 0 ? .1 : 0) + (p.ruosiasi > 0 ? Math.sin(laikas * 30) * .04 + .04 : 0))); if (p.sustinges <= 0) judink(p.o, laikas, p.eina, p.smugis, false);
  const u = p.o.userData; u.k.rotation.x = p.pavarges > 0 ? .3 : p.puola > 0 ? .35 : 0; u.galva.rotation.z = p.pavarges > 0 ? Math.sin(laikas * 7) * .3 : 0; if (p.ruosiasi > 0 || p.suolis > 0 || p.sauksmas > 0) u.rankos[0].rotation.x = -2.6; if (p.sauksmas > 0) u.rankos[1].rotation.x = -2.4;
  rodykKaraliausJega(p);
}
function karaliusRuosiasi(p, kas) { const J = KARALIAUS_JUDESIAI[kas]; p.daro = kas; p.ruosiasi = J.ruosiasi; if (J.pradek) J.pradek(p); }
function rodykKaraliausJega(p) { // aplink supykusį karalių sukasi tamsos kristalai, o šaukiantį saugo burbulas
  const k = tamsosKaralius, n = (p.faze - 1) * 3, y = aukstis(p.x, p.z) + p.aukstai; k.burbulas.visible = p.sauksmas > 0; if (p.sauksmas > 0) { k.burbulas.position.set(p.x, y + 2.9, p.z); k.burbulas.scale.setScalar(3.6 + Math.sin(laikas * 16) * .12); }
  k.kristalai.forEach((o, i) => { o.visible = i < n && !(p.dingo > 0); const a = laikas * (p.faze > 2 ? 3 : 1.8) + i * 6.283 / Math.max(1, n); o.position.set(p.x + Math.sin(a) * 2.5, y + 2.6 + Math.sin(laikas * 2 + i * 2) * .5, p.z + Math.cos(a) * 2.5); o.rotation.y = a * 2; });
}
function karaliusNugaletas() {
  if (pas.taika) return zinute('Šaunu! Karalius spaudžia jums ranką! 💛', 3.5);
  Object.assign(lyderis, { x: 0, z: 16, r: 0 }); Object.assign(drakonas, { x: -3.2, z: 16, r: 0 }); valdyk('l'); kameraKampas = 0; pas.atsisake = 2; saugok(); ranka();
}
function ranka() { // nugalėtam karaliui ištiesiame ranką
  rodykPokalbi(KARALIAUS_VARDAS, 'Jūs mane nugalėjote… Kodėl ištiesėte man ranką? Ar vis dar norite draugauti?', [['Taip! Būkime draugai 🕊️', () => sudarykTaika(2), 1]], '💜💜💜');
}

function atnaujinkKaraliu(dt) {
  const k = tamsosKaralius; if (!k) return;
  if (kova && kova.tipas === 't') { if (kova.priesai[0].gyv <= 0) for (const p of gyviPriesai()) { p.gyv = 0; scena.remove(p.o); } return; } // be karaliaus dingsta ir šešėliai
  k.klt.r = pas.atverti ? 1.7 : .01; if (k.svente <= 0) return;
  k.svente -= dt; k.fejerverkas -= dt; if (k.fejerverkas > 0) return; k.fejerverkas = .45; const x = (Math.random() - .5) * 22;
  pabirk(x, aukstis(0, 20) + 6 + Math.random() * 4, 16 + Math.random() * 6, [0xff5a8a, 0xffd93b, 0x5ad1ff, 0x7dff8a, 0xc77bff][Math.floor(Math.random() * 5)], 22, 8);
}
function rodykKaraliu(dt) {
  const k = tamsosKaralius; if (!k) return; const kovoja = !!kova && kova.tipas === 't', y = aukstis(k.x, k.z); if (!kovoja) for (const q of [k.burbulas, ...k.kristalai]) q.visible = false;
  k.o.visible = !!pas.atverti && !kovoja; k.zn.visible = k.o.visible && vyksta && !pokalbis; k.zn.position.set(k.x, y + 7 + Math.sin(laikas * 3) * .25, k.z);
  k.r = Math.PI; k.o.position.set(k.x, y, k.z); k.o.rotation.y = k.r; judink(k.o, laikas, 0, 0, false);
  const linksma = k.svente > 0 ? 1 : .25; if (pas.taika) k.o.position.y += Math.abs(Math.sin(laikas * 4)) * .5 * linksma;
  for (const s of k.sveciai) { const f = laikas * 5 + s.i * 1.3; s.o.position.set(s.x, aukstis(s.x, s.z) + Math.abs(Math.sin(f)) * .55 * linksma, s.z); s.o.rotation.y = Math.atan2(-s.x, 12 - s.z) + Math.sin(f * .5) * .3 * linksma; if (s.l) judink(s.o, laikas + s.i, 0, 0, false); else if (s.o.userData.vanduo) judinkVandeni(s.o.userData.vanduo, 0, 0, 0); }
}
