// Telefono ekranas: kuo mažiau teksto ant vaizdo. Čia – trumpi tekstai, užrašai, kurie patys pasislepia, pokalbiai po vieną mintį ir kamera pokalbio metu.
const TELEFONAS = {
  uzduotisRodoma: 6,    // kiek sekundžių matome naują užduotį, kol ji susitraukia į ❓
  uzrasaiRodomi: 6,     // kiek sekundžių prie mygtukų matome pavadinimus
  mintis: 100,          // kiek daugiausia raidžių viename pokalbio lape
  palauk: 350,          // kiek tūkstantųjų sekundės atsakymai nespaudžiami, kad vaikas jų nepraleistų
  kalbosAtstumas: 9.5,  // iš kaip toli kamera žiūri pokalbio metu
  kalbosPolinkis: .36   // kaip iš aukštai
};
const arTelefonas = () => arLietimas() && (innerWidth <= 600 || innerHeight <= 460);

// ----- Trumpi tekstai: [ką randa, kuo pakeičia]. Nerastas tekstas lieka toks, koks buvo. -----
const TRUMPAI = [
  // užduotys
  [/^Drakono maistas auga namuose\. Keliauk pro vartus/, 'Maisto ieškok namuose'], [/^Ženklai: (\d+) iš (\d+) 👑 Keliauk/, '👑 $1/$2 Keliauk'], [/^Milžinas užbūrė kareivius! .*surink: /, 'Surink: '], [/, tada treniruokitės$/, ''],
  [/^Drakonas moka (\d+) iš (\d+) judesių\. Treniruokitės ir kovokite!/, '⭐ $1/$2 Treniruokitės!'], [/^Drakonas moka viską! .*/, 'Įveikite stipresnius priešus!'], [/^Visi penki milžiniukai susirinko! Keliauk į koncertą Gėrio karalystėje\./, 'Keliauk į koncertą!'],
  [/^Milžino aikštėje kažkas dygsta! Eik pažiūrėti\./, 'Pas milžiną kažkas dygsta!'], [/^Karalienė prašo: drakonas turi mokėti \d+ judesius \((.+)\)/, 'Išmokyk drakoną judesių $1'], [/^Karalienė prašo laimėti kovas ratuose:/, 'Laimėk kovas ratuose'],
  [/^Karalienė nori susipažinti\. Aplankyk ją!/, 'Aplankyk karalienę!'], [/^Turite keturis ženklus .*! Blogio kelias atrakintas/, 'Blogio kelias atrakintas!'], [/^Blogio vartai atviri, ten laukia tamsos karalius/, 'Eik pas tamsos karalių'], [/^Dar neaplankėte visų draugų! Keliauk pro vartus/, 'Aplankyk draugus'],
  [/^Nugalėk tamsos karalių! /, ''], [/^Nugalėkite raganas! Šauk drakono judesiais!/, 'Šauk į raganas!'], [/^Nugalėkite raganas! Smūgiuok, kai jos/, 'Smūgiuok, kai raganos'], [/^Karalius netiki draugyste\. Pasikalbėk dar kartą arba kovok!/, 'Kalbėk su karaliumi arba kovok!'],
  [/^Išėjo tamsos karalius! Prieik ir pasiūlyk draugystę/, 'Pasiūlyk karaliui draugystę'], [/^Blogio vartus saugo piktosios raganos\. Prieikite!/, 'Prieik prie raganų!'], [/^Netoliese \S+ (.+)\. Kas ten\?/, 'Kas ten? Netoli – $1'],
  [/^Sniege bėgioja didelė mėlyna lapė\. .*!/, 'Prieik prie mėlynos lapės!'], [/^Tarp ugnikalnių vaikšto deganti alpaka\. .*!/, 'Prieik prie degančios alpakos!'], [/^Tarp koralų plaukioja ryklys\. .*!/, 'Priplauk prie ryklio, nebijok!'], [/^Pievoje sparnais plazdena didelis kolibris\. .*!/, 'Prieik prie kolibrio!'], [/^Pievoje ganosi mėlynas arklys\. .*!/, 'Prieik prie mėlyno arklio!'],
  [/^Netoliese gyvena ledo žudikas\. Surask jį!/, 'Surask ledo žudiką!'], [/^Sniege slepiasi kiškis\. Surask jį!/, 'Surask kiškį sniege!'], [/^Eik prie vartų pas gerąsias burtininkes!/, 'Eik pas burtininkes!'], [/^Milžiniukai laukia scenoje! Eik į koncertą\./, 'Eik į koncertą!'], [/^(Keliauk pro vartus) į savo karalystę/, '$1'], [/^(Pasaka baigta! Spausk 🔄) ir rinkis, kas toliau\./, '$1'],
  // žinutės; tuščia – telefone nerodoma, nes tą patį sako užduotis
  [/^Kovoja (drakonai|lyderiai)!$/, ''], [/^Apgink karalienę! Sargai tau padės\./, 'Sargai tau padės!'], [/^Raganos moka paversti varle! Saugokis burtų!/, 'Saugokis raganų burtų!'], [/^Šie vartai užrakinti\. Reikia karalysčių ženklų: (.+) 👑/, 'Užrakinta! Ženklai: $1 👑'],
  [/^Koncertui dar trūksta milžiniukų: (.+) Surask juos.*/, 'Dar trūksta milžiniukų: $1'], [/^Prasideda koncertas! Šok: spausk/, 'Spausk'], [/^Grrr! Drakonas alkanas .*joti\. Pirma pamaitink!/, 'Grrr! Pirma pamaitink drakoną!'], [/^Drakonas alkanas ir suirzęs! Duok jam valgyti\./, 'Drakonas alkanas! Pamaitink jį.'], [/^(Mmm, skanu!) .*💛/, '$1 💛'],
  [/^Drakonas čia savo maisto neranda\. .* (\S+) auga namuose\./, 'Maisto ieškok namuose $1'], [/^Drakonas dar mažas\. (Išmokyk jį .+), ir galėsite skristi!/, '$1!'], [/^.+: šito drakonas dar nemoka\. .*/, 'Šito drakonas dar nemoka!'], [/^Ledo žudikas prisivalgė! Kovoje jis spjaudysis ledu\./, 'Žudikas sotus! Kovoje spjaudys ledu.'],
  [/^Radai sniego kiškį! .*/, 'Radai kiškį! Jis padės ieškoti. 🐰'], [/^Karalienė saugi! Ji padovanojo karalystės ženklą 👑 ir širdelę/, 'Karalienė saugi! Dovana: 👑 ir'], [/^Karalienės nebėra, ir dingo visi augalai! Tuoj ji sugrįš\./, 'Augalai dingo! Karalienė tuoj sugrįš.'], [/^(Karalienė pasislėpė\.) .*/, '$1 Bandysite dar!'],
  [/(milžiniukas!) Jis nori būti tavo draugas\./, '$1'], [/ Koncertui jau turi (\d) iš 5!/, ' Jau $1 iš 5!'], [/ Visi penki! Gėrio karalystėje laukia koncertas!/, ' Laukia koncertas!'], [/Milžiniukai dovanoja jums maisto:/, 'Maisto:'], [/ – naujas rekordas!/, ' – rekordas!'],
  [/^Tai ne .+, o (.+)! Dabar jis tavo draugas\./, 'Radai draugą – $1!'], [/^Kiaušinis juda… Ritasi/, 'Iš kiaušinio –'], [/^(Valio! Eikite) prie vartų pas gerąsias burtininkes\./, '$1 pas burtininkes!'], [/^(Laikas baigėsi!) Grįžk prie lentos ir bandyk dar\./, '$1 Bandyk dar.'], [/^Milžinas kelia kumštį! /, ''], [/^Milžinas užburtas! Bėk prie jo ir smūgiuok!/, 'Užburtas! Bėk ir smūgiuok!'],
  [/^(\S+ alpaka) dega, bet draugų nenudegina!/, '$1 nedegina draugų!'], [/^(.+) nori su tavimi draugauti! Galite joti\./, '$1 – tavo draugas! Galite joti.'], [/^(Milžino muzika) buvo stipresnė\./, '$1 stipresnė.'], [/^(Šį kartą nepavyko\.) .*/, '$1 Bandyk dar!']
];
function trumpink(t) { t = String(t); return arTelefonas() ? TRUMPAI.reduce((t, [r, z]) => t.replace(r, z), t) : t; }

// ----- Užduotis ir mygtukų pavadinimai: pasirodo, kai kas nors pasikeičia, ir patys pasislepia -----
let uzduotiesLaikas, uzrasuLaikas;
function rodykUzduoti(t) { // nauja užduotis visada pasirodo visa
  const e = $('uzduotis'); if (e.textContent === t) return; e.textContent = t; isskleiskUzduoti(true);
}
function isskleiskUzduoti(ar) {
  clearTimeout(uzduotiesLaikas); $('uzduotis').classList.toggle('maza', !ar);
  if (ar) uzduotiesLaikas = setTimeout(function slepk() { if ($('zinute').classList.contains('rodo')) uzduotiesLaikas = setTimeout(slepk, 3000); else isskleiskUzduoti(false); }, TELEFONAS.uzduotisRodoma * 1000); // kol užduotį dengia žinutė, laikas nesibaigia
}
function rodykUzrasus(ar) { clearTimeout(uzrasuLaikas); $('mygtukai').classList.toggle('beuzrasu', !ar); if (ar) uzrasuLaikas = setTimeout(() => rodykUzrasus(false), TELEFONAS.uzrasaiRodomi * 1000); }
$('uzduotis').addEventListener('pointerdown', e => { e.preventDefault(); const ar = $('uzduotis').classList.contains('maza'); isskleiskUzduoti(ar); rodykUzrasus(ar); });

// ----- Meniu ☰ ir pradžia -----
function atverkMeniu(ar) { $('meniu').classList.toggle('atviras', ar); $('daugiau').setAttribute('aria-expanded', ar); }
$('daugiau').addEventListener('click', () => { $('daugiau').blur(); atverkMeniu(!$('meniu').classList.contains('atviras')); });
for (const k of ['namo', 'visas2']) $(k).addEventListener('click', () => atverkMeniu(false));
$('ekranas').addEventListener('pointerdown', () => atverkMeniu(false));
$('aprasymas').addEventListener('click', () => $('aprasymas').classList.toggle('atviras')); // trumpas aprašymas paspaudus parodo visą

// ----- Pokalbiai po vieną mintį: ilgas tekstas suskaidomas sakiniais, atsakymai – paskutiniame lape -----
function mintys(t) {
  const riba = TELEFONAS.mintis, S = []; let pries = 0;
  for (const m of t.matchAll(/[.!?…]+\s+(?=[\p{Lu}])/gu)) { if (/^\s*\d+$/.test(t.slice(pries, m.index))) continue; S.push(t.slice(pries, m.index + m[0].length)); pries = m.index + m[0].length; } S.push(t.slice(pries));
  return S.reduce((L, s) => { const g = L[L.length - 1]; if (g !== undefined && (g + s).trim().length <= riba) L[L.length - 1] = g + s; else L.push(s); return L; }, []).map(s => s.trim());
}
function pokalbisPoLapa(langas, kur) { // kviečiama, kai tekstas jau įrašytas
  const L = arTelefonas() ? mintys(kur.textContent) : []; let nr = 0, m = langas.querySelector('.tolyn');
  if (!m) { m = document.createElement('button'); m.type = 'button'; m.className = 'tolyn didelis'; m.textContent = 'Toliau'; langas.append(m); langas.addEventListener('click', () => { if (langas.verciau) langas.verciau(); }); }
  const rodyk = () => { kur.textContent = L[nr]; const dar = nr < L.length - 1; langas.classList.toggle('dar', dar); if (!dar) { langas.verciau = null; if (nr) { langas.classList.add('tuoj'); setTimeout(() => langas.classList.remove('tuoj'), TELEFONAS.palauk); } } };
  langas.verciau = null; langas.classList.remove('dar', 'tuoj'); if (L.length < 2) return;
  let nuo = performance.now(); langas.verciau = () => { if (performance.now() - nuo < TELEFONAS.palauk) return; nuo = performance.now(); nr++; garsas('mostas'); rodyk(); }; rodyk();
}

// ----- Kamera pokalbio metu: matome ir kalbėtoją, ir save, o lentelė jų neuždengia -----
function kalbetojas() {
  if (!vyksta || !pokalbis) return null; const v = zaidejas.kas, arti = (V, toli) => atstumas(V, v) < toli, k = (V, h) => ({ x: V.x, z: V.z, h });
  if (arPrieKaralienes()) return k(KARALIENES_VIETA, 3.4); if (arPrieKaraliaus()) return k(KARALIAUS_VIETA, 2.8); if (geris && arti(GERIO_KARALIUS, 8)) return k(GERIO_KARALIUS, 2.6); if (geris && issaugota.geris < 2 && arti(BURTININKIU_VIETA, 8)) return k(BURTININKIU_VIETA, 2.2);
  return arPrieLentos() ? k(LENTA, 1.6) : null;
}
function pastumkVaizda(kalba) { // stačiame telefone vaizdas pakyla virš lentelės, gulsčiame – pasislenka į kairę nuo jos
  const L = document.querySelector(':is(#karaliene,#karalius,#treniruote):not([hidden]) .langas'); if (!L) { if (!koncertas && kamera.view && kamera.view.enabled) kamera.clearViewOffset(); return; }
  const W = innerWidth, H = innerHeight; W < H ? kamera.setViewOffset(W, H, 0, L.offsetHeight * (kalba ? .5 : .3), W, H) : kamera.setViewOffset(W, H, L.offsetWidth * .5, 0, W, H);
  if (kalba && atstumas(drakonas, kamera.position) < 7) drakonas.o.visible = false; // drakonas neužstoja kalbėtojo
}
