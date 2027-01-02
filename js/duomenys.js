// ===== SVARBŪS SKAIČIAI: keisk čia =====
const SKAICIAI = {
  naujaGrafika: true,         // true – nauja, pasakiška išvaizda; false – senoji, iš figūrėlių
  lyderioGreitis: 7,          // kaip greitai eina lyderis
  drakonoGreitis: 9,          // kaip greitai bėga drakonas
  skrydzioGreitis: 15,        // kaip greitai drakonas skrenda
  lyderioGyvybes: 8,          // kiek širdelių turi lyderis
  drakonoGyvybes: 6,          // kiek širdelių turi mažas drakonas
  drakonoGyvybesUzJudesi: 0.5,// kiek širdelių prideda kiekvienas išmoktas judesys
  smugioStiprumas: 1,         // vienas smūgis atima 1 gyvybę
  maistoPasaulyje: 14,        // kiek maisto guli karalystėje
  maistoSotumas: 25,          // kiek pasotina vienas maistas (iš 100)
  zaidimoDziaugsmas: 50,      // kiek pralinksmina vienas žaidimas (iš 100)
  treniruotesKaina: 25,       // kiek sotumo ir linksmumo kainuoja naujas judesys
  treniruoteiReikia: 40,      // kiek sotumo ir linksmumo reikia pradėti treniruotę
  treniruotesPataikymai: 3,   // kiek kartų reikia pataikyti į žalią vietą
  priesoGyvybes: 3,           // kiek gyvybių turi priešas (vėliau po truputį daugėja)
  priesuDaugiausia: 4,        // daugiausia priešų vienoje kovoje
  priesoGreitis: 3.6,         // kaip greitai juda priešas
  priesoPoilsis: 2.2,         // kiek sekundžių priešas ilsisi tarp smūgių
  zudikoPilvas: 5,            // kiek ledo suvalgo ledo žudikas, kad galėtų spjaudytis
  ledoSustingdymas: 4,        // kiek sekundžių priešas būna sustingęs
  kiskioRadinys: 3,           // kiek ledo kristalų iškasa sniego kiškis
  kiskioPoilsis: 20,          // kiek sekundžių kiškis ilsisi po paieškų
  milzinoGyvybes: 10,         // milžinas turi 10 gyvybių, reikia 10 smūgių
  ugniesMilzinoGyvybes: 14,   // ugnies milžinas labai stiprus, todėl turi daugiau gyvybių
  milzinoPirmas: 3,           // po kiek sekundžių milžinas puola pirmą kartą
  milzinoPoilsis: 2.4,        // kiek sekundžių milžinas ilsisi tarp puolimų (supykęs – trečdaliu trumpiau)
  milzinoTaikymasis: 1.6,     // kiek sekundžių turime pabėgti iš raudono ženklo
  milzinoRatas: 2.3,          // kokio didumo raudonas ratas
  milzinoTrypimas: 6,         // kokio didumo ratas, kai milžinas trepteli
  milzinoGreitis: 2,          // kaip greitai milžinas vaikšto
  milzinoZala: 2,             // kiek širdelių atima pataikęs milžinas
  milzinoSmugioBauda: 0.06,   // kiek muzikos jėgos atima pataikęs milžinas
  sukurioGreitis: 4.4,        // kaip greitai vejasi vėjo milžino sūkurys (lyderis bėga 7)
  sukurioLaikas: 3.5,         // kiek sekundžių sūkurys vejasi
  pavojausPertrauka: 1,       // kiek sekundžių po smūgio esame saugūs nuo kitų raudonų ženklų
  smugiuPerKarta: 4,          // po tiek smūgių milžinas atsipeikėja ir vėl reikia groti
  milzinasUzburtas: 8,        // kiek sekundžių milžinas būna užburtas
  derliausUogos: 12,          // kiek papildomų uogų užauga ten, kur žemė pasiėmė milžiną
  derliausDidumas: 2,         // kiek uogų gauname iš vieno krūmelio, kai derlius pagerėja
  bugnamsReikia: 3,           // kiek kiekvienos dalies reikia savo instrumentui pasidaryti
  muzikosPradzia: 0.5,        // kiek muzikos jėgos turime pradžioje (1 = laimėjome)
  natosJega: 0.1,             // kiek jėgos prideda pataikyta nata
  natosBauda: 0.05,           // kiek jėgos atima praleista nata
  natosTikslumas: 0.25,       // kiek sekundžių galima suklysti mušant būgną
  milziniukoDziaugsmas: 20,   // kiek drakoną pralinksmina milžiniuko muzika (iš 100)
  milziniukoPoilsis: 25,      // kiek sekundžių milžiniukas ilsisi po grojimo
  sokioLaikas: 4,             // kiek sekundžių visi šoka, kai jis groja
  draugelioPoilsis: 20,       // kiek sekundžių ilsisi ugnies lapiukas ir burbulų vėžliukas
  lapiukoDziaugsmas: 20,      // kiek drakoną pralinksmina lapiuko šuolis (iš 100)
  karstosKojos: 2.5,          // kiek sekundžių priešai šokinėja, kai lapiukas padega jiems kojas
  vezliukoZuvys: 3,           // kiek žuvų parneša vėžliukas
  burbuloLaikas: 6,           // kiek sekundžių saugo vėžliuko burbulas
  burbuloSirdeles: 2,         // kiek širdelių grąžina burbulas
  dovanuMaistas: 5,           // kiek maisto yra gerųjų burtininkių krepšyje
  zenkluReikia: 4,            // kiek karalysčių ženklų atrakina Blogio vartus
  skridimoAukstis: 5,         // kaip aukštai skrendame ant vėjo paukščio
  skristiReikiaJudesiu: 3,    // kiek judesių turi mokėti drakonas, kad lyderis galėtų ant jo skristi
  drakonoSkrydis: 13,         // kaip greitai skrendame ant drakono (vėjo paukštis greitesnis)
  arklioGreitis: 12,          // kaip greitai bėga mėlynas arklys ir mėlynoji lapė
  alpakosGreitis: 13.5,       // kaip greitai bėga deganti alpaka
  ryklioGreitis: 13.5,        // kaip greitai plaukia ryklys
  ryklioAukstis: 2.6,         // kaip aukštai virš dugno plaukia ryklys
  kolibrioGreitis: 14,        // kaip greitai skrenda didelis kolibris
  kolibrioAukstis: 4.5,       // kaip aukštai skrenda kolibris
  pergalesMaistas: 1,         // kiek maisto gauname už pergalę (prisideda karalystės sunkumas ir priešų stiprumas)
  boruzelesDovana: 3,         // kiek saulėgrąžų atneša boružėlė
  boruzelesDziaugsmas: 20,    // kiek boružėlė pralinksmina paukštį (iš 100)
  nematomumas: 5,             // kiek sekundžių boružėlė mus paslepia kovoje
  karalienesGyvybes: 16,      // kiek širdelių turi karalienė, kai ją ginate
  karalienesPriesai: 4,       // kiek tamsos karių puola karalienę pirmą kartą
  karalienesNera: 7,          // kiek sekundžių karalienės nėra, jei nepavyko apginti
  karalieneiMaisto: 5,        // kiek maisto prašo karalienė
  karalieneiJudesiu: 4,       // kiek judesių turi mokėti drakonas
  sargoPoilsis: 4,            // kiek sekundžių sargas ilsisi tarp smūgių
  pamestuDaiktu: 5,           // kiek pamestų daiktų reikia surinkti užduotėlėje
  ziedu: 6,                   // pro kiek žiedų reikia pralėkti
  zieduLaikas: 50,            // kiek sekundžių tam duodama nuo pirmo žiedo
  uzduotelesMaistas: 3,       // kiek maisto gauname už užduotėlę (dar prisideda karalystės sunkumas)
  zvaigzdziuSirdys: 5,        // kiek širdelių gauname, kai padarome visas užduotėles
  naujoNuotykioJega: 1,       // kiek gyvybių priešams prideda kiekvienas naujas nuotykis (raganoms – 2, karaliui – 8 kartus tiek)
  karalieneiPergaliu: 2,      // kiek kovų karalienė prašo laimėti naujame nuotykyje
  raganosGyvybes: 4,          // kiek gyvybių turi ragana (stipresniam drakonui – daugiau)
  raganosGreitis: 5,          // kaip greitai ragana skraido
  raganosPoilsis: 2.8,        // kiek sekundžių ragana ilsisi tarp burtų
  raganaPavargsta: 3.6,       // kiek sekundžių pavargusi ragana būna žemai
  varlesLaikas: 2.5,          // kiek sekundžių būname varle
  karaliausGyvybes: 42,       // kiek gyvybių turi tamsos karalius (prisideda po vieną už kiekvieną drakono judesį)
  karaliausGreitis: 2.8,      // kaip greitai eina tamsos karalius
  karaliausTrenksmas: 4.2,    // kokio dydžio raudonas ratas, kai karalius nušoka
  karaliausKircioLaikas: .95, // kiek sekundžių turime pasitraukti, kai karalius taikosi kardu
  karaliausSauksmas: 1.8,     // kiek sekundžių supykęs karalius šaukia ir yra nesužeidžiamas
  karaliusSustinges: 1.2,     // kiek daugiausia sekundžių karalius būna sušaldytas
  fazesSirdeles: 3,           // kiek širdelių sugrįžta, kai karalius netenka trečdalio gyvybių
  koncertoLaikas: 52,         // kiek sekundžių trunka milžiniukų koncertas
  koncertoMaistas: 10,        // kiek maisto gauname po pirmo koncerto
  sventesLaikas: 20,          // kiek sekundžių trunka fejerverkai
  pasaulioDydis: 62,          // karalystės spindulys
  arenosDydis: 13             // kovos rato spindulys
};

// Tamsos karalius keičiasi, kai netenka trečdalio ir dviejų trečdalių gyvybių.
// judesiai – eilė, kuria puola; poilsis – kiek sekundžių ilsisi tarp judesių; pavargsta – kiek sekundžių ilsisi po šuolių
// suviu – kiek burtų iš karto; suoliu – kiek šuolių iš eilės; seseliai – kiek šešėlių padeda; greitis – kiek kartų greičiau eina
const KARALIAUS_FAZES = [null,
  { judesiai: ['suviai', 'suolis', 'kirtis', 'suolis'], poilsis: 1.5, pavargsta: 2.6, suviu: 3, suoliu: 1, seseliai: 0, greitis: 1 },
  { judesiai: ['kirtis', 'suviai', 'suolis', 'ziedas'], poilsis: 1.1, pavargsta: 2.4, suviu: 5, suoliu: 2, seseliai: 2, greitis: 1.3 },
  { judesiai: ['dingsta', 'lietus', 'suolis', 'ziedas', 'dingsta', 'suviai'], poilsis: .8, pavargsta: 2.4, suviu: 5, suoliu: 3, seseliai: 2, greitis: 1.6 }
];

// Kiekvienas drakonas kitoks: kitas maistas, kitas žaidimas, kitas būdas.
// alksta, liudi: kiek sotumo ir linksmumo dingsta per minutę
// sunkumas: 1 – lengva, 3 – sunku. Kur sunkiau, ten didesnė nauda:
// suvioJega – kiek gyvybių atima šūvis, gydo – kas kiek sekundžių kovoje grįžta širdelė, sirdeles – kiek širdelių daugiau
const KARALYSTES = {
  ledas: { vardas: 'Ledo', zenklas: '❄️', spalva: '#2c8fd6', maistas: 'Ledo kristalai', maistoZenklas: '🧊',
    budas: 'Ledo drakonas ramus ir ištikimas. Mėgsta ledo kristalus ir gaudyti sniego gniūžtes.',
    sunkumas: 1, nauda: 'du pagalbininkai kovoje',
    zaidimas: 'gniuzte', zaidimoZenklas: '⚪', zaidimoVardas: 'Mesti gniūžtę', alksta: 8, liudi: 8,
    dangus: 0xa9d8f2, zeme: 0xf3f9fd, zeme2: 0xcfe6f3, jura: 0x4aa3d1,
    drakonas: { kunas: 0xf4faff, pilvas: 0xcdeafa, sparnai: 0x9fd6f5, puosmena: 0x6cc7f5 }, suvis: 0x8fe0ff },
  ugnis: { vardas: 'Ugnies', zenklas: '🔥', spalva: '#d8391f', maistas: 'Aitrieji pipirai', maistoZenklas: '🌶️',
    budas: 'Ugnies drakonas padūkęs ir greitai išalksta. Mėgsta aitriuosius pipirus ir gaudynes.',
    sunkumas: 2, nauda: 'šūviai dvigubai stipresni', suvioJega: 2,
    zaidimas: 'gaudynes', zaidimoZenklas: '🏃', zaidimoVardas: 'Gaudynės', alksta: 13, liudi: 8,
    dangus: 0xf3a76b, zeme: 0x6a4038, zeme2: 0x45292a, jura: 0xff5a1c,
    drakonas: { kunas: 0xd42a1c, pilvas: 0xffb347, sparnai: 0xff7a1f, puosmena: 0xffa51f }, suvis: 0xff7a1f },
  vanduo: { vardas: 'Vandens', zenklas: '🌊', spalva: '#0c8f9c', maistas: 'Žuvys', maistoZenklas: '🐟',
    budas: 'Vandens drakonas žaismingas ir greitai nuobodžiauja. Mėgsta žuvis ir burbulus.',
    sunkumas: 2, nauda: 'kovoje vanduo grąžina širdeles', gydo: 9,
    zaidimas: 'burbulai', zaidimoZenklas: '🫧', zaidimoVardas: 'Burbulai', alksta: 8, liudi: 13,
    dangus: 0x8fe0e6, zeme: 0xf0dca4, zeme2: 0x7fc7b4, jura: 0x18a3b4,
    drakonas: { kunas: 0x2aa7b8, pilvas: 0xc5f2ee, sparnai: 0x1b7f9e, puosmena: 0x11617f }, suvis: 0x3fd0ff },
  augalai: { vardas: 'Augalų', zenklas: '🌿', spalva: '#2f8a3c', maistas: 'Uogos', maistoZenklas: '🍓',
    budas: 'Augalų drakonas drovus ir moka slėptis. Mėgsta uogas ir slėpynes.',
    sunkumas: 3, nauda: 'dviem širdelėmis daugiau ir didelis derlius', sirdeles: 2,
    zaidimas: 'slepynes', zaidimoZenklas: '🙈', zaidimoVardas: 'Slėpynės', alksta: 6, liudi: 10,
    dangus: 0xbfe6c0, zeme: 0x7cc257, zeme2: 0x4f9a42, jura: 0x3a8fc0,
    drakonas: { kunas: 0x46a63e, pilvas: 0xd9f0a3, sparnai: 0x2f7d34, puosmena: 0xff8cc6 }, suvis: 0xa6e04a },
  vejas: { vardas: 'Vėjo', zenklas: '💨', spalva: '#7a6ff0', maistas: 'Saulėgrąžos', maistoZenklas: '🌻',
    budas: 'Vėjo paukštis didelis ir laisvas, ant jo galima skraidyti. Mėgsta saulėgrąžas ir vaikytis debesėlius.',
    sunkumas: 2, nauda: 'skrendate iš karto ir greičiausiai',
    zaidimas: 'burbulai', zaidimoZenklas: '☁️', zaidimoVardas: 'Debesėliai', alksta: 9, liudi: 9,
    dangus: 0xaecbff, zeme: 0xe6edfc, zeme2: 0xb7c8ee, jura: 0x8ab9f0,
    drakonas: { kunas: 0xcfe4ff, pilvas: 0xffffff, sparnai: 0x7fa8f5, puosmena: 0xffffff }, suvis: 0xc9dcff }
};

// Blogio karalystė atskirai: jos negalima pasirinkti pradžioje, todėl ji nematoma karalysčių sąraše (enumerable: false)
Object.defineProperty(KARALYSTES, 'blogis', { enumerable: false, value: { vardas: 'Blogio', zenklas: '🌑', spalva: '#5b2a86', suvis: 0xb05cff,
  // sudarius taiką Blogio karalystė nušvinta
  get dangus() { return gauk('blogis').taika ? 0xffc9dc : 0x3a2a5c; }, get zeme() { return gauk('blogis').taika ? 0x9fd67a : 0x574a70; }, get zeme2() { return gauk('blogis').taika ? 0x6fb86a : 0x40355a; }, get jura() { return gauk('blogis').taika ? 0x4aa8e0 : 0x6a2aa8; } } });

// Gėrio karalystė, nuo kurios prasideda žaidimas: jos lyderio irgi nėra, todėl ji taip pat nematoma sąraše
Object.defineProperty(KARALYSTES, 'geris', { enumerable: false, value: { vardas: 'Gėrio', zenklas: '☀️', spalva: '#e0a21c', dangus: 0xbfe6ff, zeme: 0xa9dc7c, zeme2: 0x7fc267, jura: 0x5ab8ea, suvis: 0xffe27a } });

// 12 judesių. Eilė svarbi: drakonas mokosi po vieną.
// laukia: kiek sekundžių reikia palaukti prieš naudojant vėl
const JUDESIAI = [
  { id: 'letena', trumpas: 'Smūgis',   zenklas: '🐾', laukia: 0.6, vardas: 'Letenos smūgis', vejas: 'Nagų smūgis', kas: 'Trenkia letena priešui, kuris stovi šalia.' },
  { id: 'suvis', trumpas: 'Šūvis',    zenklas: '💫', laukia: 1.2, vardas: { ledas: 'Ledo spjūvis', ugnis: 'Ugnies kamuolys', vanduo: 'Vandens srovė', augalai: 'Sėklų šūvis', vejas: 'Vėjo gūsis' }, kas: 'Pataiko į priešą iš toli.' },
  { id: 'suolis', trumpas: 'Šuolis',   zenklas: '💨', laukia: 2,   vardas: 'Greitas šuolis', kas: 'Staigiai šoka į priekį.' },
  { id: 'uodega', trumpas: 'Uodega',   zenklas: '🌀', laukia: 3,   vardas: 'Uodegos kirtis', kas: 'Apsisuka ir kliudo visus aplink.' },
  { id: 'skydas', trumpas: 'Skydas',   zenklas: '🛡️', laukia: 9,   vardas: 'Skydas', kas: 'Kelias sekundes niekas negali sužeisti.' },
  { id: 'skrydis', trumpas: 'Skristi',  zenklas: '🪽', laukia: 10,  vardas: 'Skrydis', kas: 'Pakyla į orą ir lekia labai greitai.' },
  { id: 'stabdymas', trumpas: 'Stabdyti',zenklas: '✋', laukia: 8,   vardas: { ledas: 'Sustingdymas', ugnis: 'Dūmų debesis', vanduo: 'Burbulo spąstai', augalai: 'Šaknų spąstai', vejas: 'Sūkurio spąstai' }, kas: 'Priešai aplink kurį laiką negali pajudėti.' },
  { id: 'slepimasis', trumpas: 'Slėptis',zenklas:'👻', laukia: 11,  vardas: 'Slėpimasis', kas: 'Susilieja su aplinka, ir priešai nemato.' },
  { id: 'gydymas', trumpas: 'Gydytis',  zenklas: '💚', laukia: 14,  vardas: 'Gydymas', kas: 'Susigrąžina dvi širdeles.' },
  { id: 'trigubas', trumpas: 'Trigubas', zenklas: '🎆', laukia: 4,   vardas: 'Trigubas šūvis', kas: 'Šauna tris kartus iš karto.' },
  { id: 'riaumojimas', trumpas: 'Riaumoti',zenklas:'📢',laukia: 7,   vardas: 'Riaumojimas', vejas: 'Klyksmas', kas: 'Nubloškia priešus tolyn.' },
  { id: 'audra', trumpas: 'Audra',    zenklas: '🌟', laukia: 16,  vardas: { ledas: 'Didžioji pūga', ugnis: 'Ugnies lietus', vanduo: 'Milžiniška banga', augalai: 'Gamtos audra', vejas: 'Didysis viesulas' }, kas: 'Stipriausias judesys: kliudo visus priešus.' }
];
const judesioVardas = (j, kar) => kar === 'vejas' && j.vejas ? j.vejas : typeof j.vardas === 'string' ? j.vardas : j.vardas[kar];
