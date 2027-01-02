// Pagrindinis žaidimas: valdymas, drakono priežiūra, treniruotės ir ekranas.
const $ = id => document.getElementById(id);
let kar = 'ledas', vyksta = false, issaugota, pas, kameraKampas = 0, kameraPolinkis = .72, kameraToli = 15, laikas = 0;
let pramoga = null, treniruote = null, garsasOn = true;
const klavisai = {}, vairas = { x: 0, y: 0 };

// ----- Saugojimas naršyklėje -----
const nauja = () => ({ maistas: 0, sotumas: 35, dziaugsmas: 35, moka: 0, lygis: { d: 0, l: 0 }, maitinta: 0, zaista: 0, kiskis: 0, zudikas: 0, pilvas: 0, pasiruoses: false, rastai: 0, lapai: 0, bugnai: 0, milziniukas: 0, karNr: 0, karMatyta: 0, atverti: 0, atsisake: 0, taika: 0, draugelis: 0, arklys: 0, geris: 0, dovana: '', ratas: 0, sirdys: 0, pergales: 0, uzd: 0, premija: 0 });
function skaityk(k) { try { const s = JSON.parse(localStorage.getItem('karalyste-' + k)); return s ? { ...nauja(), ...s } : nauja(); } catch (e) { return nauja(); } }
const atmintis = {}, gauk = k => atmintis[k] = atmintis[k] || skaityk(k); // visų karalysčių būsena
function saugok() { try { localStorage.setItem('karalyste-' + kar, JSON.stringify(issaugota)); if (pas !== issaugota) localStorage.setItem('karalyste-' + pasaulis.kar, JSON.stringify(pas)); } catch (e) { /* naršyklė neleidžia saugoti */ } }

// ----- Veikėjai -----
const lyderis = { rusis: 'l', maks: () => SKAICIAI.lyderioGyvybes + Math.max(gauk('blogis').sirdys, karalieniuSirdys()) + gauk('blogis').premija + (issaugota.dovana === 's' ? 1 : 0) + (KARALYSTES[kar].sirdeles || 0) }, drakonas = { rusis: 'd', maks: () => Math.floor(SKAICIAI.drakonoGyvybes + issaugota.moka * SKAICIAI.drakonoGyvybesUzJudesi) + (KARALYSTES[kar].sirdeles || 0) };
const zaidejas = { joja: '', kas: lyderis, varle: 0, uzburtas: 0, ore: 0, skydas: 0, slepiasi: 0 };
const skydoO = new THREE.Mesh(FORMOS.rut, new THREE.MeshLambertMaterial({ color: 0xbfe9ff, transparent: true, opacity: .35 })); skydoO.scale.setScalar(2.3); skydoO.visible = false; scena.add(skydoO);
const rodykle = new THREE.Group(); dalis(rodykle, 'kug', new THREE.MeshBasicMaterial({ color: 0xffd93b }), 0, 0, 0, .35, 1.1, .12, 1.57).castShadow = false; rodykle.visible = false; scena.add(rodykle);

function paruosk(k, tikZeme) { // tikZeme – kol kas be gyventojų, kad pradžios ekranas pasirodytų greičiau
  zaidejas.joja = ''; kar = k; issaugota = gauk(k); document.documentElement.style.setProperty('--spalva', KARALYSTES[k].spalva);
  if (lyderis.o) scena.remove(lyderis.o, drakonas.o);
  for (const d of dulkes.splice(0)) scena.remove(d.o); // kad iš kitos karalystės neliktų žiežirbų
  if (tikZeme) { pas = gauk(k); kurkPasauli(k); sviesk(k); } else pastatykKaralyste(k);
  Object.assign(lyderis, { o: kurkLyderi(k), x: 0, z: 0, r: 0, gyv: 0, smugis: 0, zalojamas: 0, eina: 0 });
  Object.assign(drakonas, { o: kurkDrakona(k), x: k === 'vanduo' ? 3.3 : 2.6, z: .3, r: k === 'vanduo' ? -1 : -.2, gyv: 0, smugis: 0, zalojamas: 0, eina: 0, laukia: JUDESIAI.map(() => 0), suolis: 0, sukasi: 0 });
  lyderioBugnai(); lyderis.gyv = lyderis.maks(); drakonas.gyv = drakonas.maks(); scena.add(lyderis.o, drakonas.o);
  Object.assign(zaidejas, { joja: '', kas: lyderis, varle: 0, uzburtas: 0, ore: 0, skydas: 0, slepiasi: 0 });
}
function valdyk(r) { zaidejas.kas = r === 'd' ? drakonas : lyderis; if (r === 'l') zaidejas.ore = zaidejas.slepiasi = zaidejas.skydas = 0; perpiesk(); }

// ----- Garsai -----
let ga;
function garsas(k) {
  if (!garsasOn) return;
  try {
    ga = ga || new (window.AudioContext || window.webkitAudioContext)(); if (ga.state === 'suspended') ga.resume();
    const G = { paima: [[660, .07], [990, .1]], valgo: [[220, .07], [180, .07], [240, .09]], gerai: [[523, .1], [659, .1], [784, .16]], ne: [[300, .14], [220, .2]], smugis: [[170, .07]], mostas: [[420, .04]], oi: [[240, .07], [140, .13]],
      kova: [[196, .13], [262, .13], [330, .2]], pergale: [[523, .12], [659, .12], [784, .12], [1047, .32]], riaumoja: [[90, .2], [70, .3]], varle: [[140, .09], [95, .12], [150, .09], [100, .14]], burtas: [[880, .06], [660, .06], [990, .1]], vartai: [[110, .3], [98, .3], [82, .4], [262, .2], [330, .2], [392, .2], [523, .4]], kelione: [[330, .1], [440, .1], [587, .1], [784, .1], [1047, .25]], bugnas: [[130, .1], [85, .12]], gitara0: [[220, .5]], gitara1: [[262, .5]], gitara2: [[294, .5]], gitara3: [[330, .5]], gitara4: [[392, .5]] }[k];
    let t = ga.currentTime; // groja natas vieną po kitos
    for (const [f, d] of G) { const o = ga.createOscillator(), v = ga.createGain(); o.type = k === 'bugnas' ? 'sine' : f < 200 ? 'sawtooth' : 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(k === 'bugnas' ? .4 : .12, t); v.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(v).connect(ga.destination); o.start(t); o.stop(t + d); t += d * .8; }
  } catch (e) { /* be garso irgi galima žaisti */ }
}

// ----- Ekranas -----
let zinT; function zinute(t, s = 2.6) { t = kn(trumpink(t)); if (!t) return; $('zinute').textContent = t; $('zinute').classList.add('rodo'); clearTimeout(zinT); zinT = setTimeout(() => $('zinute').classList.remove('rodo'), s * 1000); }
const arPrieRato = () => geris ? undefined : blogis ? (!pas.atverti && atstumas(zaidejas.kas, RAGANU_VIETA) < SKAICIAI.arenosDydis + 1 ? 'r' : undefined) : milzinas && milzinas.yra && pas.bugnai && atstumas(zaidejas.kas, MILZINO_VIETA) < SKAICIAI.arenosDydis + 1 ? 'm' : Object.keys(ARENOS).find(t => atstumas(zaidejas.kas, ARENOS[t]) < SKAICIAI.arenosDydis + 1);

function uzduotis() {
  const s = KARALYSTES[kar], i = issaugota;
  if (geris && !pramoga) return gerioUzduotis();
  if (blogis && !pramoga) return blogioUzduotis();
  if (kova && kova.tipas === 'm') return milzinas.faze === 'muzika' ? `${MZ().mano.liepk} ir bėk nuo raudonų ženklų! ${MZ().mano.zenklas}` : 'Prieik ir smūgiuok milžiną! 👊';
  if (kova && kova.tipas === 'k') return 'Apgink karalienę! 👑';
  if (kova) return kova.tipas === 'd' ? 'Nugalėk tamsos drakonus!' : 'Nugalėk tamsos karius!';
  if (pramoga) return pramoga.tekstas();
  const uz = uzduoteliuUzduotis(); if (uz) return uz;
  if (!i.maitinta && !i.maistas && svecias()) return `Drakono maistas auga namuose. Keliauk pro vartus ${s.zenklas}`;
  if (!i.maitinta) return i.maistas ? 'Pamaitink drakoną!' : `Surask maisto: ${s.maistas.toLowerCase()} ${s.maistoZenklas}`;
  if (!i.zaista) return 'Pažaisk su drakonu!';
  if (draugai && !pas.zudikas) return 'Netoliese gyvena ledo žudikas. Surask jį!';
  if (draugai && !pas.kiskis) return 'Sniege slepiasi kiškis. Surask jį!';
  if (draugai && draugai.kiskis.tikslas) return 'Sek paskui kiškį! 🐰';
  if (draugelisLaukia()) return draugelis.D.uzduotis;
  if (pasaulis.kar === 'vejas' && zirgoUzduotis()) return arklys.D.uzduotis;
  if (koncertasLaukia()) return 'Visi penki milžiniukai susirinko! Keliauk į koncertą Gėrio karalystėje. ☀️';
  if (arDygsta()) return `Milžino aikštėje kažkas dygsta! Eik pažiūrėti. ${MZ().dygsta}`;
  if (milzinas && !pas.lygis.m) {
    const n = SKAICIAI.bugnamsReikia, { mano: I, dalys: D } = MZ(); if (pas.bugnai) return `Eik pas milžiną ${I.su}! ${I.zenklas}`;
    return arUztenkaBugnams() ? `${I.i} ${I.zenklas}` : `Milžinas užbūrė kareivius! ${I.surink} surink: ${D[0]} ${pas.rastai}/${n} ${D[1]} ${pas.lapai}/${n}`;
  }
  if (i.moka < 2) return galiTreniruotis() ? 'Išmokyk drakoną naujo judesio!' : 'Pamaitink ir pralinksmink drakoną, tada treniruokitės';
  if (zirgoUzduotis()) return arklys.D.uzduotis;
  if (!i.lygis.d) return 'Eik į raudoną ratą: drakonų kova! 🐉';
  if (!i.lygis.l) return 'Eik į mėlyną ratą: lyderių kova! ⚔️';
  const kp = karalienesUzduotis() || kelioniuUzduotis(); if (kp) return kp;
  if (arPabaiga()) return 'Pasaka baigta! Spausk 🔄 ir rinkis, kas toliau. 💛';
  if (i.moka < JUDESIAI.length) return `Drakonas moka ${i.moka} iš ${JUDESIAI.length} judesių. Treniruokitės ir kovokite!`;
  return 'Drakonas moka viską! Ar įveiksite stipresnius priešus?';
}
const galiTreniruotis = () => issaugota.sotumas >= SKAICIAI.treniruoteiReikia && issaugota.dziaugsmas >= SKAICIAI.treniruoteiReikia;

// Lyderio ir drakono ikonos – pagal pasirinktą karalystę (ledo – pagrindinės); kol ikonos neįkeltos, rodomi įprasti ženkliukai
const SAVOS_IKONOS = { ugnis: ['\ue001', '\ue011'], vanduo: ['\ue002', '\ue012'], augalai: ['\ue003', '\ue013'], vejas: ['\ue004', '🦅'] };
const savaIkona = z => { const i = ['🧍', '🐲'].indexOf(z), S = SAVOS_IKONOS[kar]; return i < 0 || !S || !ikonosYra && S[i] < '\uf000' && S[i] >= '\ue000' ? z : S[i]; };
function mygtukas(zenkl, tekstas, klav, f, klase = '') {
  const b = document.createElement('button'); b.className = klase; b.dataset.k = klav; b.innerHTML = `<span>${savaIkona(zenkl)}</span><em>${kn(tekstas)}</em><small class="klav">${klav}</small>`;
  b.addEventListener('pointerdown', e => { e.preventDefault(); f(); }); b.addEventListener('click', e => { if (e.detail === 0) f(); }); return b;
}
const keistiVardas = d => arLietimas() ? d ? 'Lyderis' : 'Drakonas' : d ? 'Būti lyderiu' : 'Būti drakonu';
let raktas = '';
function perpiesk() { raktas = ''; }
function piesMygtukus() {
  const i = issaugota, d = zaidejas.kas === drakonas, rat = !kova && !pramoga && arPrieRato(), s = KARALYSTES[kar];
  const vt = !kova && !pramoga && arPrieVartu(), r = [kar, ikonosYra, vt && vt.k, pasaulis.kar, pas.maistas > 0, d, !!kova, !!pramoga, rat, i.moka, i.maistas > 0, galiTreniruotis(), uzduotis(), pas.kiskis, pas.zudikas, pas.pilvas, pas.pasiruoses, !!draugai && !!draugai.kiskis.tikslas, pas.milziniukas, !!milziniukas && milziniukas.ilsisi > 0, !!arPrieKaralienes(), arPrieKaraliaus(), arPrieGerio(), arPrieLentos(), issaugota.geris, pas.draugelis, !!draugelis && draugelis.ilsisi > 0, pas.arklys, zaidejas.joja, arLietimas(), puslapis].join(); if (r === raktas) return; raktas = r;
  rodykUzduoti(kn(trumpink(uzduotis()))); document.body.classList.toggle('kovoja', !!kova); $('kas').textContent = d ? kn(`${s.vardas} drakonas`) : `${s.vardas} ${kar === 'vejas' ? 'lyderė' : 'lyderis'}`;
  const m = [];
  if (vt) m.push(mygtukas(KARALYSTES[vt.k].zenklas, 'Keliauti', 'Enter', veiksmai.kova, 'svarbus'));
  if (rat) m.push(mygtukas({ d: '🐉', l: '⚔️', m: milzinas && MZ().zenklas, r: '🧙‍♀️' }[rat], 'Pradėti kovą', 'Enter', veiksmai.kova, 'svarbus'));
  if (!kova && !pramoga && arPrieLentos()) m.push(mygtukas('📜', 'Užduotėlė', 'U', veiksmai.lenta, 'svarbus'));
  if (!kova && !pramoga && arPabaiga() && !zaidejas.joja && !uzdavinys) m.push(mygtukas('🔄', 'Kas toliau?', 'N', veiksmai.toliau));
  if (!kova && !pramoga && arPrieGerio()) m.push(mygtukas({ k: '☀️', b: '🌟', c: '🎶' }[arPrieGerio()], arPrieGerio() === 'c' ? 'Koncertas' : 'Kalbėti', 'K', veiksmai.karaliene, 'svarbus'));
  if (!kova && !pramoga && arPrieKaraliaus()) m.push(mygtukas('👑', 'Kalbėti', 'K', veiksmai.karaliene, 'svarbus'));
  if (!kova && !pramoga && arPrieKaralienes()) m.push(mygtukas('👑', 'Karalienė', 'K', veiksmai.karaliene, 'svarbus'));
  if (!d && milzinas && !pas.bugnai && arUztenkaBugnams()) m.push(mygtukas(MZ().mano.zenklas, MZ().mano.daryti, 'B', veiksmai.bugnai, 'svarbus'));
  const gr = kova && kova.tipas === 'm' && milzinas.faze === 'muzika';
  if (!d) m.push(mygtukas(gr ? MZ().mano.zenklas : '👊', gr ? MZ().mano.vardas : 'Smūgis', 'Tarpas', veiksmai.smugis, kova ? 'svarbus' : ''));
  if (!kova && !pramoga) {
    m.push(mygtukas(s.maistoZenklas, 'Maitinti', 'E', veiksmai.maitinti, i.maistas ? '' : 'blankus'), mygtukas(s.zaidimoZenklas, s.zaidimoVardas, 'R', veiksmai.zaisti));
    if (i.moka < JUDESIAI.length) m.push(mygtukas('⭐', 'Treniruoti', 'T', veiksmai.treniruoti, galiTreniruotis() ? '' : 'blankus'));
    m.push(mygtukas(d ? '🧍' : '🐲', keistiVardas(d), 'Q', veiksmai.keisti));
    if (draugai && !d) { // ledo karalystės draugai
      if (pas.zudikas) m.push(mygtukas('👾', `Ledas ${pas.pilvas}/${SKAICIAI.zudikoPilvas}`, 'F', veiksmai.zudikas, pas.maistas && pas.pilvas < SKAICIAI.zudikoPilvas ? '' : 'blankus'));
      if (pas.kiskis && !draugai.kiskis.tikslas) m.push(mygtukas('🐰', 'Ieškok!', 'G', veiksmai.kiskis));
    }
    if (!d && galiSkristi() && zaidejas.joja !== 'a') m.push(mygtukas(zaidejas.joja ? '🛬' : '🪽', zaidejas.joja ? 'Nusileisti' : 'Skristi', 'V', () => jok('p'), zaidejas.joja ? 'svarbus' : ''));
    if (!d && arklys && pas.arklys && zaidejas.joja !== 'p') m.push(mygtukas(arklys.D.zenklas, zaidejas.joja ? 'Nulipti' : arklys.D.plaukia ? 'Plaukti' : arklys.D.skrenda ? 'Pakilti' : 'Joti', 'J', () => jok('a'), zaidejas.joja ? 'svarbus' : ''));
    if (draugelis && pas.draugelis && !d) m.push(mygtukas(draugelis.D.zenklas, draugelis.D.taikoje, 'F', veiksmai.zudikas, draugelis.ilsisi > 0 ? 'blankus' : ''));
    if (milziniukas && pas.milziniukas && !d) m.push(mygtukas('🎶', 'Pagrok!', 'M', veiksmai.pagrok, milziniukas.ilsisi > 0 ? 'blankus' : ''));
  } else m.push(...(kova && 'rt'.includes(kova.tipas) ? [mygtukas(d ? '🧍' : '🐲', keistiVardas(d), 'Q', veiksmai.keisti)] : []), ...(kova && milziniukas && pas.milziniukas ? [mygtukas('🎶', 'Pagrok!', 'M', veiksmai.pagrok, milziniukas.ilsisi > 0 ? 'blankus' : 'svarbus')] : []), ...(kova && kova.tipas !== 'm' && draugelis && pas.draugelis ? [mygtukas(draugelis.D.zenklas, draugelis.D.kovoje, 'F', veiksmai.zudikas, draugelis.ilsisi > 0 ? 'blankus' : 'svarbus')] : []), ...(kova && draugai && pas.pasiruoses ? [mygtukas('👾', `Spjauti ledu ${pas.pilvas}`, 'F', veiksmai.zudikas, 'svarbus')] : []), mygtukas('🚪', 'Baigti', 'Esc', veiksmai.baigti));
  if (koncertas) m.length = 0; // per koncertą lieka tik šokio mygtukai
  if (arLietimas()) { $('judesiai').replaceChildren(); return $('mygtukai').replaceChildren(...delioja(m, d)); }
  $('mygtukai').replaceChildren(...m);
  $('judesiai').replaceChildren(...(d ? JUDESIAI.map((j, n) => judesioMygtukas(n)) : []));
}
function piesBusena() {
  const i = issaugota, v = zaidejas.kas, s = KARALYSTES[kar], g = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  for (const [e, o] of [[$('gLyderis'), lyderis], [$('gDrakonas'), drakonas]]) { g(e.firstElementChild, savaIkona(o === lyderis ? '🧍' : '🐲')); const m = o.maks(), n = Math.max(0, Math.min(m, o.gyv)), f = n / m, B = e.lastElementChild; B.firstElementChild.style.width = f * 100 + '%'; const kl = 'gyv' + (o === v ? ' mano' : '') + (f <= .3 ? ' mazai' : f <= .6 ? ' puse' : ''); if (e.className !== kl) e.className = kl; g(B.lastElementChild, `${n}/${m}`); }
  g($('maistas'), `${s.maistoZenklas}${i.maistas}` + (svecias() && !blogis && !geris ? ` ${KARALYSTES[pasaulis.kar].maistoZenklas}${pas.maistas}` : '')); g($('moka'), `⭐${i.moka}/${JUDESIAI.length}`);
  for (const [e, k] of [['jSotumas', i.sotumas], ['jDziaugsmas', i.dziaugsmas]]) { $(e).style.width = k + '%'; $(e).className = k < SKAICIAI.treniruoteiReikia ? 'mazai' : ''; }
  g($('priesai'), kova && kova.tipas === 't' ? `👑 ❤️ ${Math.max(0, kova.priesai[0].gyv)}/${kova.priesai[0].maks}` : kova && kova.tipas === 'k' ? `👑 ${Math.max(0, karaliene.gyv)}   👿 ${gyviPriesai().length}` : kova && kova.tipas === 'm' ? `${MZ().zenklas} ❤️ ${milzinas.gyv}/${MZ().gyvybes()}` : uzdavinys && uzdavinys.t === 2 ? `⏱️ ${Math.ceil(uzdavinys.laikas)}` : '');
  piesLaukima();
}

// ----- Ką galima daryti -----
const laisva = () => vyksta && !treniruote && !pokalbis && !keliauja, veiksmai = {
  lenta() { if (laisva() && !kova && !pramoga) skaitykLenta(); },
  toliau() { if (laisva() && !kova && !pramoga && arPabaiga()) kasToliau(); },
  smugis() { if (!laisva()) return; if (zaidejas.kas === drakonas) darykJudesi(0); else lyderioSmugis(); },
  keisti() { if (laisva() && (!kova || 'rt'.includes(kova.tipas) && zaidejas.varle <= 0) && !pramoga) valdyk(zaidejas.kas === lyderis ? 'd' : 'l'); },
  kova() { const vt = arPrieVartu(); if (vt && laisva() && !kova && !pramoga) return keliauk(vt.k); if (arPrieGerio() || arPrieKaraliaus()) return veiksmai.karaliene(); const t = arPrieRato(); if (!laisva() || kova || pramoga || !t) return; if (t === 'm') return pradekMilzina(); if (t === 'r') return pradekRaganas(); if (t === 'd' && !issaugota.moka) return zinute('Pirma išmokyk drakoną bent vieno judesio!'); pradekKova(t); },
  zudikas() { if (!laisva() || pramoga) return; if (draugelis) return draugelioTriukas(); if (kova) spjaukLedu(); else pamaitinkZudika(); },
  skristi() { jok('p'); },
  joti() { jok('a'); },
  zemelapis() { didinkZemelapi(); },
  karaliene() { if (laisva() && !kova && !pramoga) arPrieGerio() ? kalbekGeryje() : arPrieKaraliaus() ? kalbekKaraliui() : kalbekis(); },
  pagrok() { if (laisva() && !pramoga) pagrok(); },
  bugnai() { if (laisva() && !kova && !pramoga) darykBugnus(); },
  kiskis() { if (laisva() && !kova && !pramoga) siuskKiski(); },
  baigti() { if (koncertas) return baikKoncerta(false); if (treniruote) return baikTreniruote(); if (kova) baikKova(); else if (pramoga) baikPramoga(false); },
  maitinti() {
    if (!laisva() || kova || pramoga) return; const i = issaugota, s = KARALYSTES[kar];
    if (!i.maistas && svecias()) return zinute(`Drakonas čia savo maisto neranda. ${s.maistas} ${s.maistoZenklas} auga namuose.`, 3.5);
    if (!i.maistas) return zinute(`Neturi maisto. Ieškok: ${s.maistas.toLowerCase()} ${s.maistoZenklas}`);
    if (i.sotumas >= 99) return zinute('Drakonas jau sotus!');
    i.maistas--; i.maitinta++; i.sotumas = Math.min(100, i.sotumas + SKAICIAI.maistoSotumas); drakonas.smugis = 1; drakonas.kitas = 'valgo'; garsas('valgo');
    pabirk(drakonas.x, aukstis(drakonas.x, drakonas.z) + 2, drakonas.z, 0xff6fa5, 10); zinute('Niam niam! 😋', 1.3); saugok(); perpiesk();
  },
  zaisti() {
    if (!laisva() || kova || pramoga) return; if (issaugota.dziaugsmas >= 99) return zinute('Drakonas jau labai linksmas!'); valdyk('l'); pradekPramoga(KARALYSTES[kar].zaidimas);
  },
  treniruoti() {
    if (!laisva() || kova || pramoga || issaugota.moka >= JUDESIAI.length) return; const i = issaugota, r = SKAICIAI.treniruoteiReikia;
    if (i.sotumas < r) return zinute('Drakonas alkanas. Pirma pamaitink!'); if (i.dziaugsmas < r) return zinute('Drakonui liūdna. Pirma pažaiskite!');
    const j = JUDESIAI[i.moka]; treniruote = { taskai: 0, t: 0, zalia: .4, plotis: .26 };
    $('tPavadinimas').textContent = `${j.zenklas} ${judesioVardas(j, kar)}`; $('tAprasymas').textContent = `${kar === 'vejas' ? j.kas.replace('letena', 'nagais') : j.kas} Spausk, kai brūkšnys yra žalioje vietoje!`; $('treniruote').hidden = false; rodykTreniruote();
  }
};

// ----- Treniruotė -----
function rodykTreniruote() { const t = treniruote; $('tZalia').style.left = t.zalia * 100 + '%'; $('tZalia').style.width = t.plotis * 100 + '%'; $('tTaskai').textContent = '⭐'.repeat(t.taskai) + '☆'.repeat(SKAICIAI.treniruotesPataikymai - t.taskai); }
const zyma = () => .5 - Math.cos(treniruote.t * (1.9 + issaugota.moka * .1)) * .5;
function spauskTreniruote() {
  if (!treniruote) return; const t = treniruote, z = zyma();
  if (z < t.zalia - .01 || z > t.zalia + t.plotis + .01) { garsas('ne'); $('tAprasymas').textContent = 'Beveik! Bandyk dar.'; return; }
  t.taskai++; t.zalia = .05 + Math.random() * .68; t.plotis = Math.max(.17, t.plotis - .02); garsas('gerai'); rodykTreniruote();
  if (t.taskai < SKAICIAI.treniruotesPataikymai) return;
  const i = issaugota, j = JUDESIAI[i.moka]; i.moka++; i.sotumas -= SKAICIAI.treniruotesKaina; i.dziaugsmas -= SKAICIAI.treniruotesKaina;
  drakonas.gyv = drakonas.maks(); baikTreniruote(); garsas('pergale'); pabirk(drakonas.x, aukstis(drakonas.x, drakonas.z) + 2, drakonas.z, 0xffd93b, 36, 7);
  zinute(i.moka === JUDESIAI.length ? 'Drakonas išmoko visus 12 judesių! 🏆' : i.moka === SKAICIAI.skristiReikiaJudesiu && kar !== 'vejas' ? 'Drakonas paaugo! Dabar gali ant jo skristi! 🪽' : `Išmoko: ${judesioVardas(j, kar)}! Tapk drakonu ir išbandyk.`, 4); saugok();
}
function baikTreniruote() { treniruote = null; $('treniruote').hidden = true; perpiesk(); }

// ----- Žaidimai su drakonu: kiekvienam kitoks -----
function pradekPramoga(k) {
  const p = pramoga = { k, n: 0, t: 0, daiktai: [] }, reikia = { gniuzte: 3, gaudynes: 3, burbulai: 6, slepynes: 1 }[k];
  p.reikia = reikia; p.tekstas = () => ({ gniuzte: 'Drakonas gaudo gniūžtes!', gaudynes: 'Pagauk drakoną!', burbulai: kar === 'vejas' ? 'Išsklaidyk debesėlius!' : 'Sprogdink burbulus!', slepynes: 'Drakonas pasislėpė. Surask jį!' }[k] + (reikia > 1 ? ` ${p.n} iš ${reikia}` : ''));
  if (k === 'burbulai') for (let i = 0; i < reikia; i++) { const a = i / reikia * 6.283, o = new THREE.Mesh(FORMOS.rut, new THREE.MeshLambertMaterial({ color: kar === 'vejas' ? 0xffffff : 0xbdf3ff, transparent: true, opacity: kar === 'vejas' ? .9 : .6, emissive: kar === 'vejas' ? 0x5a5a80 : 0x2a7f95 })), v = { o, x: lyderis.x + Math.cos(a) * (6 + i), z: lyderis.z + Math.sin(a) * (6 + i) }; stumk(v, 1); laikykPuseje(v); o.scale.setScalar(.8); scena.add(o); p.daiktai.push(v); }
  if (k === 'slepynes') { // pasislepia už medžio netoliese
    const m = pasaulis.kliutys.filter(t => { const d = atstumas(t, lyderis); return d > 14 && d < 28 && (!geris || t.z > GERIO_SIENA + 4 === lyderis.z > GERIO_SIENA && t.z < 44) && (!blogis || t.z < VARTU_Z - 4); }), t = m[Math.floor(Math.random() * m.length)] || { x: 12, z: -12, r: 1 }, a = Math.atan2(t.x - lyderis.x, t.z - lyderis.z);
    drakonas.x = t.x + Math.sin(a) * (t.r + 1.3); drakonas.z = t.z + Math.cos(a) * (t.r + 1.3); stumk(drakonas, .9); pabirk(lyderis.x, aukstis(lyderis.x, lyderis.z) + 1, lyderis.z, 0x5fb748, 20);
  }
  if (k === 'gniuzte') meskGniuzte(); perpiesk();
}
function meskGniuzte() {
  const a = kameraKampas + (Math.random() - .5) * 1.4, v = { x: lyderis.x + Math.sin(a) * 11, z: lyderis.z + Math.cos(a) * 11, nx: lyderis.x, nz: lyderis.z, t: 0 }; stumk(v, 1); laikykPuseje(v);
  v.o = new THREE.Mesh(FORMOS.rut, medziaga(0xffffff)); v.o.scale.setScalar(.4); v.o.castShadow = true; scena.add(v.o); pramoga.daiktai = [v]; lyderis.smugis = 1; lyderis.kitas = 'meta'; lyderis.r = a; garsas('mostas');
}
function baikPramoga(pavyko) {
  for (const d of pramoga.daiktai) scena.remove(d.o); pramoga = null;
  if (pavyko) { issaugota.zaista++; issaugota.dziaugsmas = Math.min(100, issaugota.dziaugsmas + SKAICIAI.zaidimoDziaugsmas); zinute('Drakonas laimingas! 💛'); garsas('gerai'); pabirk(drakonas.x, aukstis(drakonas.x, drakonas.z) + 2, drakonas.z, 0xff6fa5, 24, 6); saugok(); }
  perpiesk();
}
function plius() { pramoga.n++; garsas('paima'); perpiesk(); if (pramoga.n >= pramoga.reikia) { baikPramoga(true); return true; } }
// Grąžina, kur bėga drakonas žaidimo metu
function atnaujinkPramoga(dt) {
  const p = pramoga, d = drakonas; p.t += dt;
  if (p.k === 'gniuzte') {
    const g = p.daiktai[0]; g.t = Math.min(1, g.t + dt * 1.1); const x = g.nx + (g.x - g.nx) * g.t, z = g.nz + (g.z - g.nz) * g.t; g.o.position.set(x, aukstis(x, z) + .5 + Math.sin(g.t * Math.PI) * 4, z);
    if (g.t >= 1 && atstumas(d, g) < 1.8) { scena.remove(g.o); pabirk(g.x, aukstis(g.x, g.z) + 1, g.z, 0xffffff, 12); if (!plius()) meskGniuzte(); return null; }
    return { x: g.x, z: g.z, g: 8.5 };
  }
  if (p.k === 'gaudynes') {
    if (p.t > .8 && atstumas(d, lyderis) < 2.2) { p.t = 0; pabirk(d.x, aukstis(d.x, d.z) + 1.5, d.z, 0xffa51f, 14); d.bega = null; if (plius()) return null; }
    if (!d.bega || atstumas(d, d.bega) < 1.5 || p.t > 3 && Math.random() < dt) { const a = Math.atan2(d.x - lyderis.x, d.z - lyderis.z) + (Math.random() - .5) * 2.2; d.bega = { x: d.x + Math.sin(a) * 9, z: d.z + Math.cos(a) * 9 }; stumk(d.bega, 1.5); laikykPuseje(d.bega); }
    return { ...d.bega, g: p.t < 1 ? 10 : 5.6 }; // pavargsta, todėl įmanoma pagauti
  }
  if (p.k === 'burbulai') {
    for (const b of p.daiktai) { if (b.nera) continue; b.o.position.set(b.x, aukstis(b.x, b.z) + 1.5 + Math.sin(laikas * 2 + b.x) * .3, b.z); if (atstumas(b, lyderis) < 1.6 || atstumas(b, d) < 1.3) { b.nera = true; scena.remove(b.o); pabirk(b.x, aukstis(b.x, b.z) + 1.5, b.z, 0xbdf3ff, 10); if (plius()) return null; } }
    return undefined;
  }
  if (atstumas(d, lyderis) < 4) { plius(); return null; }
  return { x: d.x, z: d.z, g: 0 };
}

// ----- Judėjimas -----
function eik(v, x, z, greitis, dt, r) { // pasuka ir žengia
  const d = Math.hypot(x, z); v.eina += ((d > .01 ? Math.min(1, d) : 0) - v.eina) * Math.min(1, dt * 12); if (d < .01) return;
  const t = Math.atan2(x, z); v.r += Math.atan2(Math.sin(t - v.r), Math.cos(t - v.r)) * Math.min(1, dt * 12);
  const k = Math.min(1, d) / d * greitis * dt; v.x += x * k; v.z += z * k; if (r) stumk(v, r);
}
const kvieskPaskui = (v, kur, dt, arti, greitis) => atstumas(v, kur) > arti ? juda(v, kur, greitis, dt, { ...BUDAI.drakonas, pagreitis: 30, posukis: 7 }) : juda(v, v, 0, dt, BUDAI.drakonas); // drakonas žaidžia: gaudo arba bėga

function zingsnis(dt) {
  nuimkPozas(); laikas += dt; const i = issaugota, s = KARALYSTES[kar], v = zaidejas.kas, kitas = v === lyderis ? drakonas : lyderis;
  for (const k of ['ore', 'skydas', 'slepiasi', 'uzburtas', 'varle']) zaidejas[k] = Math.max(0, zaidejas[k] - dt);
  for (const o of [lyderis, drakonas]) { o.smugis = Math.max(0, o.smugis - dt * 2.8); o.zalojamas = Math.max(0, o.zalojamas - dt); }
  drakonas.laukia.forEach((l, n) => drakonas.laukia[n] = Math.max(0, l - dt)); drakonas.sukasi = Math.max(0, drakonas.sukasi - dt * 2.2);
  if (!treniruote && !pokalbis && !keliauja) {
    i.sotumas = Math.max(0, i.sotumas - s.alksta * dt / 60); i.dziaugsmas = Math.max(0, i.dziaugsmas - s.liudi * dt / 60);
    let pirmyn = (klavisai.KeyW || klavisai.ArrowUp ? 1 : 0) - (klavisai.KeyS || klavisai.ArrowDown ? 1 : 0) - vairas.y, sonan = (klavisai.KeyD || klavisai.ArrowRight ? 1 : 0) - (klavisai.KeyA || klavisai.ArrowLeft ? 1 : 0) + vairas.x;
    const ks = Math.sin(kameraKampas), kc = Math.cos(kameraKampas); let x = ks * pirmyn - kc * sonan, z = kc * pirmyn + ks * sonan;
    if (zaidejas.uzburtas > 0) { x = Math.sin(laikas * 5); z = .9; } // užburtas šokdamas nueina nuo milžino
    const il = Math.hypot(x, z), sk = arOre(); if (il > 1) { x /= il; z /= il; }
    eik(v, x, z, zaidejas.varle > 0 ? SKAICIAI.lyderioGreitis * .65 : zaidejas.ore > 0 ? SKAICIAI.skrydzioGreitis : zaidejas.joja ? jojimoGreitis() : v === drakonas ? SKAICIAI.drakonoGreitis : SKAICIAI.lyderioGreitis, dt, zaidejas.ore > 0 || sk ? 0 : .7);
    if (drakonas.suolis > 0) { drakonas.suolis -= dt; drakonas.x += Math.sin(drakonas.r) * 24 * dt; drakonas.z += Math.cos(drakonas.r) * 24 * dt; }
    stumk(v, zaidejas.ore > 0 || sk ? -9 : .7);
    if (il > .1 && !kova && !tempia) kameraKampas += Math.sin(v.r - kameraKampas) * dt * .7;
    zymekTaka(v, dt); atnaujinkSpjuvi(dt);
    const bega = pramoga ? atnaujinkPramoga(dt) : undefined;
    if (bega) kvieskPaskui(drakonas, bega, dt, .6, bega.g); else if (zaidejas.joja === 'p') { /* skrendame ant drakono */ } else if (kova && kitas === drakonas) kovokDrakonu(dt); else if (!kova || 'rt'.includes(kova.tipas)) palydi(kitas, kitas === drakonas ? 'drakonas' : 'lyderis', dt, kitas === drakonas ? (kar === 'vejas' ? 1.1 : .9) + drakonoDydis() * .25 : 1);
    else eik(kitas, 0, 0, 0, dt);
    for (const m of pasaulis.maistas) {
      if (m.laukia > 0) { m.laukia -= dt; if (m.laukia <= 0) padekMaista(m); continue; }
      m.o.userData.v.rotation.y = laikas * 1.6; m.o.userData.v.position.y = .8 + Math.sin(laikas * 2.5 + m.x) * .15;
      if (atstumas(m, v) < 1.8 && !kova) { m.o.visible = false; m.laukia = 12; pas.maistas += uoguUzKrumeli(); garsas('paima'); pabirk(m.x, aukstis(m.x, m.z) + 1, m.z, KARALYSTES[pasaulis.kar].suvis, 8); saugok(); perpiesk(); }
    }
    atnaujinkDraugus(dt); atnaujinkMilzina(dt); atnaujinkMilziniuka(dt); atnaujinkDraugeli(dt); atnaujinkVeja(dt); atnaujinkGeri(dt); atnaujinkKoncerta(dt); atnaujinkSoki(dt); atnaujinkSuirzima(dt); atnaujinkKaraliene(dt); atnaujinkBlogi(dt); atnaujinkKaraliu(dt); atnaujinkUzduoteles(dt); atnaujinkKova(dt, laikas);
  } else if (treniruote) treniruote.t += dt; else if (pokalbis) atnaujinkDulkes(dt);
}

const drakonoDydis = () => kar === 'vejas' ? .95 + .45 * issaugota.moka / JUDESIAI.length : .6 + .8 * issaugota.moka / JUDESIAI.length; // drakonas auga mokydamasis
function rodykVeikejus(dt) {
  const dyd = drakonoDydis(); nuimkPozas();
  drakonas.aukstai = (drakonas.aukstai || 0) + ((zaidejas.joja === 'p' ? SKAICIAI.skridimoAukstis : zaidejas.ore > 0 && zaidejas.kas === drakonas || kova && drakonas.pakiles > 0 ? 3.4 : drakonoPlaukimas()) - (drakonas.aukstai || 0)) * Math.min(1, dt * 4);
  for (const v of [lyderis, drakonas]) {
    const d = v === drakonas, ore = d && (zaidejas.ore > 0 && zaidejas.kas === drakonas || kova && drakonas.pakiles > 0 || zaidejas.joja === 'p'); v.o.position.set(v.x, aukstis(v.x, v.z) + (d ? drakonas.aukstai : 0), v.z); v.o.rotation.y = v.r + (d ? drakonas.sukasi * 6.283 : 0);
    v.o.scale.setScalar((d ? dyd : 1) * (1 + v.zalojamas * .12)); judink(v.o, laikas, v.eina, v.smugis, ore);
    v.o.visible = !(v === zaidejas.kas && zaidejas.slepiasi > 0 && Math.sin(laikas * 14) > -.3);
  }
  rodykDraugus(); rodykMilzina(); rodykMilziniuka(); rodykDraugeli(); rodykGeri(); rodykKoncerta(); rodykVeja(); rodykKaraliene(dt); rodykVartus(); rodykBlogi(); rodykKaraliu(dt); rodykUzduoteles(); skydoO.visible = zaidejas.skydas > 0; skydoO.position.set(zaidejas.kas.x, aukstis(zaidejas.kas.x, zaidejas.kas.z) + 1.4 + plaukimoAukstis(zaidejas.kas), zaidejas.kas.z);
  rodykVeiklas(); rodykSoki(); rodykSuirzima(); rodykPlaukima(dt); rodykSmugius(); rodykPavojus(); rodykSokam(); for (const r of Object.values(pasaulis.ratai)) r.zn.position.y = 6.5 + Math.sin(laikas * 2) * .4;
  pasaulis.jura.position.y += Math.sin(laikas) * .0006;
}
function rodykKelia() { // geltona rodyklė veda ten, kur reikia
  const i = issaugota, v = zaidejas.kas; let t = null;
  if (vyksta && !kova && !pramoga && !(pokalbis && arTelefonas())) {
    if (geris) t = gerioTikslas();
    else if (blogis) t = pas.atverti ? (pas.taika ? null : KARALIAUS_VIETA) : RAGANU_VIETA;
    else if (uzduoteliuTikslas()) t = uzduoteliuTikslas();
    else if (draugai && draugai.kiskis.tikslas) t = draugai.kiskis;
    else if (draugai && i.zaista && !pas.zudikas) t = draugai.zudikas; else if (draugai && i.zaista && !pas.kiskis) t = draugai.kiskis;
    else if (i.zaista && draugelisLaukia()) t = draugelis;
    else if (i.zaista && zirgoUzduotis()) t = arklys;
    else if (koncertasLaukia()) t = vartai.find(v => v.k === 'geris');
    else if (arDygsta()) t = milziniukas;
    else if (milzinas && i.zaista && !pas.lygis.m) t = pas.bugnai ? MILZINO_VIETA : milzinas.daiktai.filter(m => m.laukia <= 0 && pas[m.rusis] < SKAICIAI.bugnamsReikia).sort((a, b) => atstumas(a, v) - atstumas(b, v))[0];
    else if (i.lygis.d && i.lygis.l && karalieneLaukia()) t = karaliene;
    else if (i.lygis.d && i.lygis.l && keliones()) t = keliones();
    else if (!i.maistas && i.sotumas < 75 && svecias()) t = vartai.find(v => v.k === kar);
    else if (!i.maistas && i.sotumas < 75) t = pasaulis.maistas.filter(m => m.laukia <= 0).sort((a, b) => atstumas(a, v) - atstumas(b, v))[0];
    else if (i.moka >= 2 && !i.lygis.d) t = ARENOS.d; else if (i.moka >= 2 && !i.lygis.l) t = ARENOS.l;
  }
  if (t && t === karaliene && uzSienos(v)) t = pilaitesVartai(); // pirma veda prie pilaitės vartų
  zemTikslas = t; rodykle.visible = !!t && atstumas(t, v) > 3; if (!rodykle.visible) return;
  const a = Math.atan2(t.x - v.x, t.z - v.z), x = v.x + Math.sin(a) * 2.4, z = v.z + Math.cos(a) * 2.4; rodykle.position.set(x, aukstis(x, z) + .5, z); rodykle.rotation.y = a;
}
const SEKA = { greitis: 9, suolis: 4, zi: new THREE.Vector3(), nuo: new THREE.Vector3() }; // greitis – kaip greitai kamera vejasi; suolis – toliau nei tiek metrų per vaizdą reiškia, kad persikėlėme
function sek(kas, tikslas, buves, dt) { // vejasi vienodai švelniai, nors vaizdai ateina nevienodais tarpais – kitaip vaizdas dreba
  const e = Math.exp(-dt * SEKA.greitis); if (dt <= 0) return; for (const a of ['x', 'y', 'z']) { const v = (tikslas[a] - buves[a]) / dt / SEKA.greitis, l = Math.abs(tikslas[a] - buves[a]) > SEKA.suolis ? 0 : v; kas[a] = tikslas[a] - l + (kas[a] - (l ? buves[a] : tikslas[a]) + l) * e; } buves.copy(tikslas);
}
const SV = [0, 1, 2].map(() => new THREE.Vector3());
function sekSaule(x, z, dx, dy, dz) { // šešėliai juda tik sveikais savo taškeliais, todėl jų kraštai einant nemirga
  const [X, Y, K] = SV, c = saule.shadow.camera, w = (c.right - c.left) / saule.shadow.mapSize.x; K.set(dx, dy, dz).normalize(); X.set(0, 1, 0).cross(K).normalize(); Y.copy(K).cross(X); const a = x * X.x + z * X.z, b = x * Y.x + z * Y.z;
  saule.target.position.set(x, 0, z).addScaledVector(X, Math.round(a / w) * w - a).addScaledVector(Y, Math.round(b / w) * w - b); saule.position.copy(saule.target.position).add(K.set(dx, dy, dz));
}
function kameros(dt, is) {
  const v = zaidejas.kas, siauras = innerWidth < innerHeight; let x = v.x, z = v.z, y = aukstis(x, z) + 1.5 + (v === drakonas ? drakonas.aukstai * .6 : zaidejas.joja === 'p' ? drakonas.aukstai : zaidejas.joja === 'a' && arklys ? arklys.aukstai : plaukimoAukstis(v) * .7), k = kameraKampas, p = kameraPolinkis, t = kameraToli * (siauras ? 1.45 : 1) * (kova ? 1.2 : 1);
  if (kova && kova.tipas === 'm') { x = (x + milzinas.x) / 2; z = (z + milzinas.z) / 2; y += 1; p = Math.min(p, .55); t *= siauras ? 1.15 : 1; if (innerHeight < 480) { y -= 2; t *= 1.22; } } // matome ir save, ir milžiną
  if (koncertas) { x = x * .35 + SCENA.x * .65; z = z * .35 + SCENA.z * .65; y += .9; p = Math.min(p, .34); t *= siauras ? 1.5 : 1.15; } // koncerte matome visą sceną
  if (tamsosKaralius && tamsosKaralius.svente > 0 && !kova) { p = Math.min(p, .36); t *= 1.25; } // šventėje matome visus svečius
  if (!vyksta) { x = 1.3; z = 0; y = siauras ? 1.6 : 1.9; y += .3; k = Math.PI + Math.sin(laikas * .3) * .22; p = .14; t = (siauras ? 11.5 : 8.5) * (.75 + drakonoDydis() * .4); }
  const KB = arTelefonas() && kalbetojas();
  if (KB) { k = atstumas(v, KB) > 1 ? Math.atan2(KB.x - x, KB.z - z) : k; const ky = aukstis(KB.x, KB.z) + KB.h; x = (x + KB.x) / 2; z = (z + KB.z) / 2; y = (aukstis(v.x, v.z) + 1.2 + ky) / 2; p = TELEFONAS.kalbosPolinkis; t = TELEFONAS.kalbosAtstumas * (siauras ? 1.45 : 1.15); kameraKampas = k; }
  const T = new THREE.Vector3(x - Math.sin(k) * Math.cos(p) * t, y + Math.sin(p) * t, z - Math.cos(k) * Math.cos(p) * t), Z = new THREE.Vector3(x, y - (vyksta ? 0 : siauras ? .2 : .9), z);
  T.y = Math.max(T.y, aukstis(T.x, T.z) + 1); if (is || !kameros.zi) { kamera.position.copy(T); kameros.zi = (kameros.zi || new THREE.Vector3()).copy(Z); SEKA.nuo.copy(T); SEKA.zi.copy(Z); } else { kamera.position.y -= SEKA.dreba || 0; sek(kamera.position, T, SEKA.nuo, dt); sek(kameros.zi, Z, SEKA.zi, dt); } SEKA.dreba = 0; if (drebulys > 0) { drebulys -= dt; kamera.position.y += SEKA.dreba = Math.sin(laikas * 90) * drebulys * .4; } kamera.lookAt(kameros.zi);
  if (arTelefonas()) pastumkVaizda(KB);
  if (grazu(pasaulis.kar)) sekSaule(x, z, 26, 34, -22); else sekSaule(x, z, 22, 42, -16);
}

let pries = 0;
function kadras(t) {
  const tikras = (t - pries) / 1000 || 0, dt0 = Math.min(.05, tikras); pries = t; let dt = dt0; if (sustojo > 0) { sustojo -= dt0; dt *= .12; }
  if (vyksta) { laikykSmugi(); zingsnis(dt); piesMygtukus(); piesBusena(); if (treniruote) $('tZyma').style.left = zyma() * 100 + '%'; } else { laikas += dt; atnaujinkDulkes(dt); }
  rodykVeikejus(dt); rodykKelia(); kameros(dt); rodykPilaite(); rodykZemelapi(dt); rodykGyvybes(); rodykKailius(); piesk(); saugokGreiti(tikras);
}

// ----- Klaviatūra, pelė ir lietimas -----
addEventListener('keydown', e => {
  if (!vyksta || e.ctrlKey || e.metaKey) return; if (koncertas && SOKIO_KLAVISAI.includes(e.code)) { e.preventDefault(); if (!e.repeat) spauskSoki(SOKIO_KLAVISAI.indexOf(e.code)); return; } klavisai[e.code] = true;
  if (/^(Arrow|Space|Enter)/.test(e.code)) e.preventDefault(); if (e.repeat) return;
  if (klausiame) { const b = $('tkAtsakymai').children, n = +e.code.slice(-1) - 1; if (e.code === 'Escape') { if (pas.taika || !$('tkSirdys').textContent.includes('💜💜💜')) baikKaraliausPokalbi(); } else if (e.code.startsWith('Digit') && b[n]) b[n].click(); else if (/^(Enter|Space)$/.test(e.code) && (b.length === 1 || b[0].className)) b[0].click(); return; }
  if (pokalbis) { if (e.code === 'Escape') baikPokalbi(); if (e.code === 'Enter' || e.code === 'Space') $('kGinti').hidden ? baikPokalbi() : ginkKaraliene(); return; }
  if (treniruote) { if (e.code === 'Space' || e.code === 'Enter') spauskTreniruote(); if (e.code === 'Escape') veiksmai.baigti(); return; }
  const f = { Space: 'smugis', KeyE: 'maitinti', KeyR: 'zaisti', KeyT: 'treniruoti', KeyF: 'zudikas', KeyG: 'kiskis', KeyB: 'bugnai', KeyM: 'pagrok', KeyK: 'karaliene', KeyV: 'skristi', KeyJ: 'joti', KeyQ: 'keisti', KeyN: 'toliau', KeyU: 'lenta', KeyZ: 'zemelapis', Enter: 'kova', Escape: 'baigti' }[e.code]; if (f) return veiksmai[f]();
  const n = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal'].indexOf(e.code); if (n >= 0 && zaidejas.kas === drakonas) spauskJudesi(n);
});
addEventListener('keyup', e => { klavisai[e.code] = false; });
function atleisk() { for (const k in klavisai) klavisai[k] = false; pirstai.clear(); paleiskVaira(); laikomas = null; tempia = false; }
addEventListener('blur', () => { atleisk(); if (issaugota && vyksta) saugok(); });
addEventListener('pagehide', () => { if (vyksta) saugok(); });

const pirstai = new Map(), ekr = $('ekranas'); let tempia = false, tarpas = 0;
addEventListener('pointerdown', e => { if (e.pointerType === 'touch') document.body.classList.add('lietimas'); }, true);
ekr.addEventListener('pointerdown', e => {
  if (!vyksta) return; ekr.setPointerCapture(e.pointerId); let ar = false;
  if (e.pointerType === 'touch') ar = vairoZona(e) && ![...pirstai.values()].some(p => p.ar);
  const p = { x: e.clientX, y: e.clientY, ar }; pirstai.set(e.pointerId, p); if (ar) vairoPradzia(p); tarpas = 0;
});
ekr.addEventListener('pointermove', e => {
  const p = pirstai.get(e.pointerId); if (!p) return; if (p.ar) return vairoJudesys(p, e);
  const kiti = [...pirstai.values()].filter(q => !q.ar);
  if (kiti.length > 1) { p.x = e.clientX; p.y = e.clientY; const d = Math.hypot(kiti[0].x - kiti[1].x, kiti[0].y - kiti[1].y); if (tarpas) artink(tarpas / d); tarpas = d; return; }
  tempia = true; kameraKampas -= (e.clientX - p.x) * .006; kameraPolinkis = Math.min(1.3, Math.max(.25, kameraPolinkis + (e.clientY - p.y) * .004)); p.x = e.clientX; p.y = e.clientY;
});
for (const k of ['pointerup', 'pointercancel']) ekr.addEventListener(k, e => { const p = pirstai.get(e.pointerId); if (!p) return; pirstai.delete(e.pointerId); tarpas = 0; if (p.ar) paleiskVaira(); else tempia = false; });
const artink = k => { kameraToli = Math.min(28, Math.max(7, kameraToli * k)); };
ekr.addEventListener('wheel', e => { e.preventDefault(); artink(e.deltaY > 0 ? 1.1 : .9); }, { passive: false });
addEventListener('contextmenu', e => e.preventDefault());

// ----- Pradžia -----
function rinkis(k, tikZeme) {
  paruosk(k, tikZeme); const S = KARALYSTES[k]; $('aprasymas').innerHTML = `<span class="ilgas">${S.budas} </span><span class="zodis">Sunkumas: </span>${'⭐'.repeat(S.sunkumas)} <span class="zodis">Nauda: </span>${S.nauda}<span class="zodis">.</span>`; $('aprasymas').classList.remove('atviras'); $('zaisti').textContent = issaugota.maitinta || issaugota.maistas ? 'Tęsti' : 'Pradėti'; $('isNaujo').hidden = !arYraZaidimas();
  for (const b of $('korteles').children) b.lastChild.lastChild.textContent = gauk(b.dataset.k).karNr > 2 ? ' 👑' : '';
  for (const b of $('korteles').children) b.setAttribute('aria-pressed', b.dataset.k === k);
}
async function iGeri() { // pirmoji kelionė į Gėrio karalystę – už uždangos, kol viskas pasiruošia
  const u = $('uzdanga'); keliauja = true; u.style.background = KARALYSTES[kar].spalva; u.firstElementChild.textContent = '☀️'; u.classList.add('rodo');
  await Promise.all([gaukPaketa('geris'), gaukPaketa('pradzia'), new Promise(r => setTimeout(r, 450))]); try { if (vyksta) { pradekGeryje(); kameros(0, true); await paruoskVaizda(); } } finally { u.classList.remove('rodo'); keliauja = false; }
}
async function palaukGyventoju() { // paspausta labai greitai: uždanga, kol baigs krautis
  const u = $('uzdanga'); keliauja = true; u.style.background = KARALYSTES[kar].spalva; u.firstElementChild.textContent = KARALYSTES[kar].zenklas; u.classList.add('rodo'); await baigiaKrauti; u.classList.remove('rodo'); keliauja = false;
}
let norima = 'ledas'; // paskutinė paspausta karalystė
async function rinkisKrauk(k) { // pirma parsisiunčia paruoštas figūras, tada parodo karalystę
  norima = k; for (const b of $('korteles').children) b.setAttribute('aria-pressed', b.dataset.k === k); $('zaisti').disabled = true; $('zaisti').textContent = 'Kraunama…';
  await Promise.all([gaukPaketa('pradzia'), gaukPaketa(k)]); if (norima !== k) return; rinkis(k); await paruoskVaizda(); if (norima === k) $('zaisti').disabled = false;
}
const praleiskGyventojus = () => vyksta && issaugota.geris < 2; // tuoj keliausime kitur, todėl čia jų nebereikia
let baigiaKrauti = null; // kol antra krovimo dalis nebaigta – pažadas, kad ji baigsis
async function pradekKrauti() { // pirma parodome lyderį, drakoną ir žemę – jau galima spausti „Pradėti“, o pilys ir gyventojai atsiranda tuoj po to
  await Promise.all([gaukPaketa('meniu'), new Promise(r => document.readyState === 'loading' ? addEventListener('DOMContentLoaded', r) : r())]); if (norima === 'ledas') {
    gaukPaketa('pradzia'); if (gauk('ledas').geris < 2) gaukPaketa('geris'); rinkis('ledas', true); $('isNaujo').disabled = true; $('zaisti').disabled = true; kameros(0, true); let baigta; baigiaKrauti = new Promise(r => { baigta = r; }); const zeme = pasaulis.grupe; await paruoskVaizda(true); if (norima === 'ledas') { piesk(); $('zaisti').disabled = false; }
    await new Promise(r => setTimeout(r, 60)); await gaukPaketa('pradzia'); if (pasaulis.grupe === zeme && !praleiskGyventojus()) { apgyvendink('ledas'); await paruoskVaizda(); }
    baigiaKrauti = null; baigta(); $('isNaujo').disabled = false; while (keliauja) await new Promise(r => setTimeout(r, 30)); // jei jau keliaujame į Gėrio karalystę, palaukiame jos
  } else while (!issaugota) await new Promise(r => setTimeout(r, 50));
  kameros(0, true); requestAnimationFrame(ciklas); window.ZAIDIMAS_PARUOSTAS = true;
  for (const k of ['geris', 'ugnis', 'vanduo', 'augalai', 'vejas', 'priesai', 'blogis']) { await new Promise(r => setTimeout(r, 300)); await gaukPaketa(k); } // kitas karalystes parsisiunčia, kol žaidžiame
}
for (const [k, s] of Object.entries(KARALYSTES)) { const b = document.createElement('button'); b.dataset.k = k; b.innerHTML = `<span>${s.zenklas}</span><em>${s.vardas}<small></small></em>`; b.addEventListener('click', () => { if (k !== kar) { garsas('paima'); rinkisKrauk(k); } }); $('korteles').append(b); }
$('zaisti').addEventListener('click', () => { vyksta = true; kameraKampas = 0; $('pradzia').hidden = true; $('zaidimas').hidden = false; $('zaisti').blur(); if (issaugota.geris < 2) iGeri(); else if (baigiaKrauti) palaukGyventoju(); perpiesk(); garsas('gerai'); if (arPabaiga()) kasToliau(); });
$('isNaujo').addEventListener('click', () => { $('isNaujo').blur(); klauskIsNaujo(); });
$('namo').addEventListener('click', () => { if (treniruote) baikTreniruote(); if (klausiame) baikKaraliausPokalbi(); if (pokalbis) baikPokalbi(); if (pramoga) baikPramoga(false); if (kova) baikKova(); saugok(); iPradzia(); });
$('zemelapis').addEventListener('pointerdown', e => { e.preventDefault(); didinkZemelapi(); });
$('garsas').addEventListener('click', () => { garsasOn = !garsasOn; $('garsas').textContent = garsasOn ? '🔊' : '🔇'; $('garsas').blur(); });
$('tSpausti').addEventListener('pointerdown', e => { e.preventDefault(); spauskTreniruote(); }); $('tBaigti').addEventListener('click', baikTreniruote);
$('kGerai').addEventListener('click', baikPokalbi); $('kGinti').addEventListener('click', ginkKaraliene);
function dydis() { piesejas.setPixelRatio(ryskumas()); piesejas.setSize(innerWidth, innerHeight, false); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); if (pasaulis.grupe) piesk(); } // pakeitus dydį vaizdas išsitrina, todėl iš karto nupiešiame, kad nemirktelėtų

if (piesejas) { if (matchMedia('(pointer:coarse)').matches) document.body.classList.add('lietimas'); addEventListener('resize', dydis); dydis(); pradekKrauti(); }
else $('aprasymas').textContent = 'Ši naršyklė nemoka rodyti 3D vaizdo. Pabandyk kitą naršyklę arba kitą įrenginį.';
