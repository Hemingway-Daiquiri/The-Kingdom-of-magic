// Milžinai ir muzikos dvikova. Čia nulipdytas augalų milžinas su gitara; kiti milžinai ir visų instrumentai – js/milzinai.js.
let milzinas = null; // Gėrio ir Blogio karalystėse jo nėra

function kurkMilzina() {
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), zem = medziaga(0x6b4a30, { rastas: 'zieve' }), akm = medziaga(0x8b8a80, { rastas: 'uola' }), sam = medziaga(0x5c9a3c, { rastas: 'kailis' }), sak = medziaga(0xa07a4c, { rastas: 'zieve' }), pl = medziaga(0xa3b048, { rastas: 'kailis' }), med = medziaga(0xb0682a, { rastas: 'zieve', t: .5, n: .3, roughness: .3, atskirai: 1 }), tams = medziaga(0x2a1a10);
  const kojos = [-1, 1].map(p => { const j = sanaris(k, .85 * p, 1.5, 0); dalis(j, 'rut', zem, 0, -.6, 0, .62, 1.1, .65); dalis(j, 'rut', akm, .05 * p, -1.2, .25, .75, .38, .95); return j; });
  const liemuo = sanaris(k, 0, 1.6, 0);
  dalis(liemuo, 'rut', zem, 0, 1.3, 0, 1.6, 1.65, 1.2); dalis(liemuo, 'rut', akm, -.8, 1.9, .5, .62, .55, .55); dalis(liemuo, 'rut', akm, .7, .9, .65, .6, .5, .5); dalis(liemuo, 'rut', akm, .2, 2.1, .7, .4);
  for (const p of [-1, 1]) { dalis(liemuo, 'rut', akm, 1.55 * p, 2.2, 0, .75, .65, .75); dalis(liemuo, 'rut', sam, 1.5 * p, 2.7, 0, .62, .25, .62); }
  const galva = sanaris(liemuo, 0, 3.4, .15); dalis(galva, 'rut', zem, 0, 0, 0, .95, .9, .85); dalis(galva, 'rut', akm, 0, -.12, .75, .24, .28, .28); dalis(galva, 'kub', tams, 0, -.5, .7, .55, .1, .12);
  const akys = [-1, 1].map(p => dalis(galva, 'rut', new THREE.MeshBasicMaterial({ color: 0xffe27a }), .36 * p, .15, .72, .17));
  dalis(galva, 'rut', sam, 0, .68, -.1, .98, .42, .85);
  const plaukai = []; for (let i = 0; i < 17; i++) {
    const kryptis = sanaris(galva, 0, .6, 0); kryptis.rotation.y = .62 + i * .315; const s = sanaris(kryptis, 0, 0, .78);
    dalis(s, 'kug', i % 4 ? pl : sam, 0, -1.6, 0, .25, 3.3, .2, Math.PI); plaukai.push(s);
  } // ilgi plaukai
  const rankos = [-1, 1].map(p => {
    const r = sanaris(liemuo, 1.65 * p, 2, .1); dalis(r, 'rut', zem, 0, -.6, .2, .42, .85, .42); const d = sanaris(r, 0, -1.2, .45); dalis(d, 'rut', zem, -.3 * p, 0, .4, .4, .38, .65); dalis(d, 'rut', akm, -.6 * p, .05, .9, .4);
    for (let i = 0; i < 4; i++) dalis(d, 'kug', sak, (-.75 - .12 * i) * p, .25 - i * .16, 1.25, .08, .75, .08, 1.5, 0, (.3 + i * .12) * p); // pirštai iš šaknų
    return r;
  });
  const git = sanaris(liemuo, .1, .75, 1.55); git.rotation.z = -1.15; // gitara
  dalis(git, 'cil', med, 0, -.5, 0, .78, .3, .78, 1.57); dalis(git, 'cil', med, 0, .4, 0, .56, .3, .56, 1.57); dalis(git, 'cil', tams, 0, .05, .14, .25, .06, .25, 1.57);
  dalis(git, 'kub', tams, 0, 1.75, .08, .2, 2.3, .14); dalis(git, 'kub', med, 0, 3, .08, .36, .5, .16); for (const x of [-.06, 0, .06]) dalis(git, 'kub', medziaga(0xf5f0dc), x, 1.1, .2, .018, 3.5, .018);
  g.userData = { k, liemuo, galva, akys, plaukai, rankos, kojos, git }; return sulipdyk(g, 'milzinas', { rastas: 'zieve', lastele: .13, minksta: .5, kailis: { ilgis: .16, sluoksniu: 9, tankis: 26, svyra: .5, toli: 30 } });
}
function kurkBugnus() {
  const g = new THREE.Group(), med = medziaga(0x8a5a34), lap = medziaga(0x8fd05a), vir = medziaga(0xe8d9a0);
  for (const p of [-1, 1]) { dalis(g, 'cil', med, .33 * p, 0, 0, .32, .5, .32); dalis(g, 'cil', lap, .33 * p, .27, 0, .34, .07, .34); dalis(g, 'cil', vir, .33 * p, .1, 0, .335, .05, .335); } return g;
}

function kurkMilzinoPasauli(kar) { // kviečiama sukūrus karalystę
  if (milzinas) milzinas.bugnai.removeFromParent(); milzinas = null; if (!arYraMilzinas(kar)) return;
  const V = MILZINO_VIETA, A = MILZINAI[kar], o = A.kurk(), y = aukstis(V.x, V.z), kl = { x: V.x, z: V.z, r: 2.4 };
  o.position.set(V.x, y, V.z); pasaulis.grupe.add(o); pasaulis.kliutys.push(kl);
  const kareiviai = [-2.3, -.9, .9, 2.3].map((a, i) => { const s = kurkLyderi(kar, false, kar !== 'augalai'), x = V.x + Math.sin(a) * 6.3, z = V.z + Math.cos(a) * 6.3; s.scale.setScalar(.9); s.position.set(x, aukstis(x, z), z); pasaulis.grupe.add(s); return { o: s, x, z, i, a }; });
  const natos = ['🎵', '🎶', '🎵'].map(t => { const n = zenklas(t, 1.5); pasaulis.grupe.add(n); return n; });
  const zvaigzdes = zenklas('💫', 2.6); zvaigzdes.visible = false; pasaulis.grupe.add(zvaigzdes);
  const ratas = new THREE.Mesh(new THREE.TorusGeometry(SKAICIAI.arenosDydis, .25, 6, 48), medziaga(A.lankas)); ratas.rotation.x = Math.PI / 2; ratas.position.set(V.x, y, V.z); ratas.receiveShadow = true; pasaulis.grupe.add(ratas);
  const daiktai = []; // rąstai ir lapai būgnams
  for (let i = 0; i < SKAICIAI.bugnamsReikia * 4; i++) {
    const rusis = i % 2 ? 'lapai' : 'rastai', d = new THREE.Group(), v = sanaris(d, 0, .55, 0);
    if (kar !== 'augalai') d.add(kurkDali(kar, i % 2));
    else if (rusis === 'rastai') { dalis(v, 'cil', medziaga(0x7a4a26), 0, 0, 0, .3, 1.3, .3, 0, 0, 1.45); for (const p of [-1, 1]) dalis(v, 'cil', medziaga(0xf0cf94), .66 * p, .08 * p, 0, .26, .06, .26, 0, 0, 1.45); }
    else { const l = medziaga(0xb4e84a, { emissive: 0x2c4a08 }); dalis(v, 'rut', l, 0, .1, 0, .55, .07, .85, .4); dalis(v, 'cil', medziaga(0x4c8a2a), 0, .12, 0, .05, 1.7, .05, 1.97); }
    const m = { o: d, rusis }; pasaulis.grupe.add(d); padekMaista(m, 42); d.visible = !pas.bugnai; if (pas.bugnai) m.laukia = 1; daiktai.push(m);
  }
  const yra = !pas.lygis.m; if (!yra) kl.r = .01; // nugalėtas milžinas lieka žemėje
  milzinas = { x: V.x, z: V.z, r: 0, eina: 0, kelia: 0, atsitraukia: 0, o, kl, kareiviai, natos, zvaigzdes, daiktai, yra, griuva: 0, derlius: yra ? 0 : 99, akmenys: kurkAkmenis(A), augalai: kurkDerliu(kar), gyv: A.gyvybes(), zalojamas: 0, plakia: 0, nata: 0, faze: null, bugnai: A.mano.kurk() };
  if (!yra) pridekUogu();
  milzinas.bugnai.position.set(...A.mano.vieta); milzinas.bugnai.visible = false; lyderioBugnai();
}
// Milžino gabalai, kurie nukrenta ir susigeria į žemę
function kurkAkmenis(A) {
  const a = atsitiktinis(77), V = MILZINO_VIETA, m = A.gabalai.map(c => medziaga(c));
  return Array.from({ length: 20 }, (_, i) => { const k = a() * 6.283, t = a() * 3.6, d = .35 + a() * .55, o = dalis(pasaulis.grupe, 'rut', m[i % 3], V.x + Math.sin(k) * t, 0, V.z + Math.cos(k) * t, d, d * .8, d); o.visible = false; return { o, h: 1 + a() * 5, d }; });
}
// Derlius: javai, gėlės ir krūmai, kurie išdygsta milžino vietoje
function kurkDerliu(kar) {
  const a = atsitiktinis(91), V = MILZINO_VIETA, jav = medziaga(0xf2c23a), st = medziaga(0x6fae3a), lap = medziaga(0x3f9a3c), uog = medziaga(0xf0264e), zied = [0xff7fb8, 0xffd93b, 0xffffff, 0xb77bff].map(c => medziaga(c));
  return Array.from({ length: 46 }, (_, i) => {
    const k = i * 2.4, t = 3.2 + Math.sqrt(i / 46) * 8, x = V.x + Math.sin(k) * t, z = V.z + Math.cos(k) * t, r = i % 4, g = kar === 'augalai' ? new THREE.Group() : kurkDaiga(kar, r, a);
    if (kar !== 'augalai') ;
    else if (r < 2) for (let n = 0; n < 4; n++) { const jx = (a() - .5) * .9, jz = (a() - .5) * .9, h = 1.1 + a() * .5; dalis(g, 'cil', st, jx, h / 2, jz, .035, h, .035); dalis(g, 'rut', jav, jx, h + .15, jz, .1, .3, .1); }
    else if (r === 2) for (let n = 0; n < 3; n++) { const jx = (a() - .5), jz = (a() - .5), h = .6 + a() * .5; dalis(g, 'cil', st, jx, h / 2, jz, .04, h, .04); dalis(g, 'rut', zied[(i + n) % 4], jx, h, jz, .24, .13, .24); }
    else { dalis(g, 'rut', lap, 0, .4, 0, .7, .55, .7); for (let n = 0; n < 6; n++) dalis(g, 'rut', uog, Math.sin(n * 1.05) * .58, .45 + (n % 3) * .16, Math.cos(n * 1.05) * .58, .12); }
    g.position.set(x, aukstis(x, z), z); g.rotation.y = a() * 6; g.visible = false; g.traverse(n => { if (n.scale.x < .5) n.castShadow = false; }); pasaulis.grupe.add(g); return { o: g, po: 3 + t * .22 + a() * .6 };
  });
}
function pridekUogu() { for (let i = 0; i < SKAICIAI.derliausUogos; i++) { const m = { o: kurkMaista(pasaulis.kar), derlius: true }; pasaulis.grupe.add(m.o); padekMaista(m); pasaulis.maistas.push(m); } }
const uoguUzKrumeli = () => milzinas && !milzinas.yra ? SKAICIAI.derliausDidumas : 1;
const lyderioBugnai = () => { if (milzinas && lyderis.o) lyderis.o.userData.k.add(milzinas.bugnai); };
const arUztenkaBugnams = () => pas.rastai >= SKAICIAI.bugnamsReikia && pas.lapai >= SKAICIAI.bugnamsReikia;

function darykBugnus() {
  if (!milzinas || pas.bugnai || !arUztenkaBugnams()) return;
  pas.bugnai = 1; for (const d of milzinas.daiktai) { d.o.visible = false; d.laukia = 1; }
  const I = MZ().mano; zinute(`${I.padare} ${I.zenklas} Eik pas milžiną.`, 3.5); garsas('pergale'); pabirk(lyderis.x, aukstis(lyderis.x, lyderis.z) + 1.5, lyderis.z, MZ().dulkes, 30, 6); saugok(); perpiesk();
}

// ----- Dvikova: pirma muzika, tada smūgiai -----
function pradekMilzina() {
  const V = MILZINO_VIETA; valdyk('l'); zaidejas.ore = zaidejas.skydas = zaidejas.slepiasi = 0;
  Object.assign(lyderis, { x: V.x, z: V.z + 9.5, r: Math.PI, gyv: lyderis.maks() }); Object.assign(drakonas, { x: V.x + 7.5, z: V.z + 4.5, r: -2.1 }); // drakonas šoka šalia, kad jį matytume
  kova = { tipas: 'm', priesai: [], t: 0 }; milzinas.gyv = MZ().gyvybes(); Object.assign(milzinas, { x: V.x, z: V.z }); milzinoPradzia(); kameraKampas = Math.PI; pradekMuzika(); zinute(MZ().mano.liepk + ', kai nata pasiekia ratą!', 3);
}
function pradekMuzika() { Object.assign(milzinas, { faze: 'muzika', jega: SKAICIAI.muzikosPradzia, natosEina: [], kita: kova.t + 2.2, ritmas: 0 }); $('natos').replaceChildren(); $('muzika').hidden = false; $('zMano').textContent = MZ().mano.zenklas; $('zMilzino').textContent = MZ().zenklas; perpiesk(); }
function slepkMuzika() { $('muzika').hidden = true; if (milzinas) { milzinas.faze = null; milzinas.zvaigzdes.visible = false; } }

function muskBugna() {
  const m = milzinas; lyderis.smugis = 1; lyderis.kitas = MZ().mano.poza; grok(MZ().mano.garsas);
  const n = m.natosEina.find(n => !n.baigta && Math.abs(n.t - kova.t) < SKAICIAI.natosTikslumas);
  if (n) { n.baigta = true; n.e.className = 'gerai'; m.jega += SKAICIAI.natosJega; $('taikinys').className = 'gerai'; pabirk(lyderis.x, aukstis(lyderis.x, lyderis.z) + 1.8, lyderis.z, 0xffd93b, 5, 3); }
  else { m.jega -= .02; $('taikinys').className = 'blogai'; }
  m.blyksnis = .15;
}
function smukMilzinui() {
  const m = milzinas, V = m; if (m.faze === 'muzika') return muskBugna();
  if (lyderis.smugis > 0) return; lyderis.smugis = 1; garsas('mostas');
  if (m.faze !== 'uzburtas' || atstumas(lyderis, V) > 5) return;
  lyderis.r = Math.atan2(V.x - lyderis.x, V.z - lyderis.z); m.gyv -= SKAICIAI.smugioStiprumas; m.smugiai++; m.zalojamas = .25; garsas('smugis'); pabirk(V.x + (lyderis.x - V.x) * .5, aukstis(V.x, V.z) + 2.5, V.z + (lyderis.z - V.z) * .5, MZ().gabalai[1], 14, 5);
  if (m.gyv <= 0) { // subyra į žemes ir akmenis
    slepkMuzika(); m.yra = false; m.griuva = .5; m.derlius = 0; for (const a of m.akmenys) { a.o.position.x += m.x - MILZINO_VIETA.x; a.o.position.z += m.z - MILZINO_VIETA.z; } m.kl.r = .01; baikKova(true); zinute(MZ().krito + ' Kareiviai laisvi! 🏆', 2.8);
    for (let i = 0; i < 5; i++) pabirk(V.x + Math.sin(i * 1.3) * 1.5, aukstis(V.x, V.z) + 1 + i, V.z + Math.cos(i * 1.3) * 1.5, MZ().gabalai[i % 2], 16, 7);
  } else if (m.smugiai >= SKAICIAI.smugiuPerKarta) { milzinasAtsipeikejo(); }
}
function milzinasAtsipeikejo() { const m = milzinas; zinute('Milžinas atsipeikėjo! ' + MZ().mano.vel); pradekMuzika(); m.nr = 1; m.ilsisi = .7; } // iš karto trepteli, todėl reikia atbėgti atgal
function atnaujinkMuzika(dt) { // vyksta dvikovos metu
  const m = milzinas, V = MILZINO_VIETA; if (lyderis.gyv <= 0) { slepkMuzika(); baikKova(false); zinute('Milžinas šį kartą stipresnis. Bandyk dar!', 3.5); return; } milzinasPuola(dt);
  if (m.faze === 'uzburtas') { m.liko -= dt; if (m.liko <= 0) milzinasAtsipeikejo(); }
  else {
    const eina = 1.9; // kiek sekundžių nata plaukia iki rato
    while (m.kita < kova.t + eina) { const e = document.createElement('i'); e.textContent = '♪'; $('natos').append(e); m.natosEina.push({ t: m.kita, e }); m.kita += [.85, .85, .6, .6, 1.1][m.ritmas++ % 5]; }
    for (const n of m.natosEina) {
      n.e.style.left = 14 + (n.t - kova.t) / eina * 86 + '%';
      if (!n.grojo && kova.t >= n.t) { n.grojo = true; instrumentoGarsas(MZ().garsas); m.plakia = 1; m.puse = 1 - (m.puse || 0); }
      if (!n.baigta && kova.t > n.t + SKAICIAI.natosTikslumas) { n.baigta = true; n.e.className = 'blogai'; m.jega -= SKAICIAI.natosBauda; }
    }
    m.natosEina = m.natosEina.filter(n => { const yra = kova.t < n.t + .45; if (!yra) n.e.remove(); return yra; });
    m.blyksnis -= dt; if (!(m.blyksnis > 0)) $('taikinys').className = '';
    m.jega = Math.min(1, m.jega); $('jMuzika').style.width = Math.max(0, m.jega) * 100 + '%';
    if (m.jega >= 1) { Object.assign(m, { faze: 'uzburtas', liko: SKAICIAI.milzinasUzburtas, smugiai: 0, sprintas: null, sokis: null, kelia: 0 }); pavojai.length = 0; if (lyderis.gyv < lyderis.maks()) { lyderis.gyv++; pabirk(lyderis.x, aukstis(lyderis.x, lyderis.z) + 2, lyderis.z, 0x4fe07a, 12); } $('muzika').hidden = true; zinute('Milžinas užburtas! Bėk prie jo ir smūgiuok!', 3); garsas('gerai'); perpiesk(); }
    else if (m.jega <= 0) { slepkMuzika(); baikKova(false); zinute('Milžino muzika buvo stipresnė. Bandyk dar!', 3.5); return; }
  }
  const d = atstumas(lyderis, V); if (d > SKAICIAI.arenosDydis - 1) { lyderis.x = V.x + (lyderis.x - V.x) / d * (SKAICIAI.arenosDydis - 1); lyderis.z = V.z + (lyderis.z - V.z) / d * (SKAICIAI.arenosDydis - 1); }
}

function atnaujinkMilzina(dt) { // vyksta visada, kai karalystėje yra milžinas
  const m = milzinas; if (!m) return; const V = MILZINO_VIETA, v = zaidejas.kas, i = pas, d = atstumas(v, V);
  if (!kova || kova.tipas !== 'm') milzinasNamo(dt); m.plakia = Math.max(0, m.plakia - dt * 2.5); m.zalojamas = Math.max(0, m.zalojamas - dt); m.griuva = Math.max(0, m.griuva - dt);
  if (!m.yra) { // žemė pasiima milžiną, ir užauga derlius
    const pries = m.derlius; m.derlius += dt;
    if (pries < 3.2 && m.derlius >= 3.2) { zinute(MZ().derlius, 4.5); garsas('pergale'); }
    if (pries < 5 && m.derlius >= 5) { pridekUogu(); perpiesk(); }
  }
  else if (!kova) {
    m.nata -= dt; if (m.nata <= 0) { m.nata = .55; m.plakia = 1; m.puse = 1 - (m.puse || 0); if (d < 20) instrumentoGarsas(MZ().garsas); }
    if (!i.bugnai && !pramoga && d < SKAICIAI.arenosDydis - 3 && zaidejas.uzburtas <= 0) { zaidejas.uzburtas = 2.6; zaidejas.ore = 0; zinute(`Milžino muzika tave užbūrė! Reikia ${MZ().mano.savo}. ${MZ().mano.zenklas}`, 4); garsas('ne'); perpiesk(); }
  }
  if (!i.bugnai) for (const t of m.daiktai) {
    if (t.laukia > 0) { t.laukia -= dt; if (t.laukia <= 0) padekMaista(t, 42); continue; }
    t.o.userData.r = t.o.rotation.y = laikas; if (kova || i[t.rusis] >= SKAICIAI.bugnamsReikia || atstumas(t, v) > 1.8) continue;
    t.o.visible = false; t.laukia = 15; i[t.rusis]++; garsas('paima'); pabirk(t.x, aukstis(t.x, t.z) + 1, t.z, MZ().dulkes, 8); saugok(); perpiesk();
  }
}

function rodykMilzina() {
  const m = milzinas; if (!m) return; const V = m, u = m.o.userData, y = aukstis(V.x, V.z), uz = m.faze === 'uzburtas', s = Math.sin(laikas * 5.7);
  m.o.visible = m.yra || m.griuva > 0; m.o.scale.set(1 + (1 - (m.yra ? 1 : m.griuva * 2)) * .6, m.yra ? 1 + m.zalojamas * .3 : Math.max(.02, m.griuva * 2), 1 + m.zalojamas * .3);
  m.o.position.set(V.x, y, V.z); m.o.rotation.y = m.r;
  u.k.rotation.z = uz ? Math.sin(laikas * 2) * .13 : s * .035; u.galva.rotation.z = uz ? Math.sin(laikas * 2.4) * .35 : s * .09; u.galva.rotation.x = uz ? .25 : Math.abs(s) * .12;
  if (u.juda) u.juda(u, m, uz); else {
  u.rankos[0].rotation.x = uz ? .35 : -.15 + m.plakia * .35; u.rankos[1].rotation.x = uz ? .35 : -.35; u.git.rotation.x = uz ? .15 : 0; u.plaukai.forEach((p, i) => { p.rotation.x = -.58 + Math.sin(laikas * 2.8 + i) * .06; p.rotation.z = Math.sin(laikas * 2.3 + i * 2) * .07; }); }
  const [as, ar] = MZ().akys; u.akys.forEach(a => { a.material.color.setHex(uz ? 0xd06bff : as); a.scale.setScalar(ar + (uz ? .03 + Math.sin(laikas * 9) * .05 : 0)); });
  judinkMilzinoKuna(u);
  for (const a of m.akmenys) { // krenta, paguli ir susigeria
    const t = m.derlius; a.o.visible = !m.yra && t < 4; if (!a.o.visible) continue;
    a.o.position.y = aukstis(a.o.position.x, a.o.position.z) + Math.max(a.d * .4, a.h - 9 * t * t) - sklandu((t - 1.6) / 2.2) * 1.6; a.o.rotation.x = Math.min(t, .8) * 4;
  }
  for (const a of m.augalai) { const t = m.yra ? 0 : sklandu((m.derlius - a.po) / 1.4); a.o.visible = t > 0; a.o.scale.setScalar(Math.max(.01, t * (1 + Math.sin(t * Math.PI) * .25))); a.o.rotation.z = Math.sin(laikas * 1.6 + a.po * 5) * .05; }
  m.natos.forEach((n, i) => { const f = (laikas * .35 + i / 3) % 1; n.visible = m.yra && !uz; n.position.set(V.x + Math.sin(i * 2.1 + laikas * .4) * (2 + f * 4), y + 3.5 + f * 4, V.z + 1.5 + Math.cos(i * 2.1 + laikas * .4) * (1 + f * 3)); n.material.opacity = Math.sin(f * Math.PI); });
  m.zvaigzdes.visible = uz; m.zvaigzdes.position.set(V.x + Math.sin(laikas * 4) * .8, y + 6.8, V.z + Math.cos(laikas * 4) * .8);
  const toli = !!(kova && kova.tipas === 'm'); m.atsitraukia += ((toli ? 1 : 0) - m.atsitraukia) * .05; for (const k of m.kareiviai) { const R = 6.3 + m.atsitraukia * 5.6; k.x = MILZINO_VIETA.x + Math.sin(k.a) * R; k.z = MILZINO_VIETA.z + Math.cos(k.a) * R; k.o.position.x = k.x; k.o.position.z = k.z; // kovojant pasitraukia į kraštą; užburti šoka pagal milžino muziką, laisvi džiūgauja
    k.o.rotation.y = m.yra ? Math.sin(laikas * 2.8 + k.i) * .9 + (k.i - 1.5) * .4 : Math.atan2(zaidejas.kas.x - k.x, zaidejas.kas.z - k.z); judink(k.o, laikas + (m.yra ? 0 : k.i * .3), m.yra ? .6 : 0, m.yra ? 0 : .5 + Math.sin(laikas * 7 + k.i) * .2, false);
    k.o.position.y = aukstis(k.x, k.z) + (m.yra ? 0 : Math.abs(Math.sin(laikas * 6 + k.i)) * .7); k.o.userData.k.rotation.z = m.yra ? s * .22 : 0;
  }
  m.bugnai.visible = !!(kova && kova.tipas === 'm' && m.faze === 'muzika'); if (lyderis.o && pasaulis.kar !== 'augalai') for (const d of ['kardas', 'skydas']) { const e = lyderis.o.userData[d]; if (e) e.visible = !m.bugnai.visible; } // grojant kardas ir skydas padedami į šalį
}
