# The Kingdom of magic

Naršyklinis šeimos žaidimas. Vaikai yra dizaineriai, suaugęs rašo žinutes.

## Prieš pradedant

- Perskaityk `IDEJOS.md`. Ten pasaka, veikėjai, klausimai ir planas.
- ✅ idėjų nekeisk. 🔎 ir ❓ pirma patikslink su vaikais. 💡 yra tik pasiūlymai.
- Gavęs atsakymą, įrašyk jį į `IDEJOS.md` ir pataisyk ženklą.
- Skyriaus „Įrašai“ netaisyk, tik papildyk naujais įrašais.

## Bendravimas

- Lietuviškai, trumpai, draugiškai: atsakymai skaitomi vaikams balsu.
- Be techninių žodžių ir be kodo, nebent paprašo suaugęs.

## Technika

- Tik HTML, CSS ir JavaScript. Be karkasų, build žingsnio ir serverio.
- Išimtis (suaugusiojo sprendimas): `kurejas/` – atskira kūrėjo programėlė balso idėjoms su mažu „Cloudflare“ serveriu (`src/serveris.js`) ir duomenų baze. Jungiasi tik suaugęs. Žaidime nuorodos į ją nėra ir neturi būti. Slapti raktai – tik „Cloudflare“ nustatymuose, idėjų tekstai – tik duomenų bazėje, ne repozitorijoje.
- Išimtis: 3D vaizdui naudojama viena biblioteka, `assets/three.min.js` (Three.js 0.159, paskutinė versija, veikianti be modulių, todėl `index.html` galima atidaryti tiesiog iš aplanko).
- Failai: `index.html`, `style.css`, `game.js` (valdymas, priežiūra, treniruotės), `js/duomenys.js` (visi skaičiai, karalystės, judesiai), `js/modeliai.js` (figūros), `js/eisena.js` (kaip eina ir bėga visi veikėjai), `js/veidai.js` (žmonių veidai), `js/tikra.js` (tikroviški paviršiai, kailis, veidas, akys), `js/ledas.js` (ledo karalystės tikroviški veikėjai), `js/grafika.js` ir `js/aplinka.js` (nauja išvaizda: lipdomi veikėjai, dangus, kalnai, sniegas, povandeninė karalystė; perpieštos visos karalystės; šeima nori tikroviško stiliaus), `js/tikri.js` (visų kitų karalysčių tikroviški veikėjai; `sulipdyk` seną figūrą iš kamuoliukų paverčia vientisu kūnu), `js/jurosrubas.js` (vandens lyderio šarvai, laisvos kelnės ir trišakis; skydo nėra), `js/ugniesrubas.js` (ugnies lyderio batai ir kelnės), `js/vandensdrakonas.js` (ilgas vandens drakonas be sparnų), `js/debesys.js` (vėjo karalystės dangus: debesų žemė, kalnai, medžiai, lietus, žaibai, griaustinis), `js/zemes.js` (karalysčių gamta, orai, maistas ir ratai), `js/vejas.js` (vėjo karalystės veikėjai, skridimas, jojimas, žodžių pritaikymas), `js/jojimas.js` (lapė, alpaka, ryklys, kolibris, skridimas ant drakono), `js/pasaulis.js` (žemė, maistas, ratai), `js/kova.js` (kovos), `js/puolimai.js` (raudoni pavojaus ženklai ant žemės ir milžinų puolimai; karaliaus judesiai – `js/karalius.js`, jo fazės – `KARALIAUS_FAZES` faile `js/duomenys.js`), `js/draugai.js` (sniego kiškis ir ledo žudikas), `js/milzinai.js` (ugnies, ledo, vandens ir vėjo milžinai, visų instrumentai, garsai ir žodžiai), `js/milzinas.js` (augalų milžinas, muzikos dvikova visiems milžinams, derlius), `js/milziniukas.js` (visų karalysčių milžiniukai draugai), `js/draugeliai.js` (ugnies lapiukas ir burbulų vėžliukas), `js/pilaite.js` (karalienių pilaitės), `js/karalienes.js` (karalienės, sargai, prašymai), `js/blogis.js` (Blogio vartai, raganos), `js/karalius.js` (tamsos karalius, pokalbis, taika), `js/geris.js` (Gėrio karalystė, žaidimo pradžia), `js/koncertas.js` (milžiniukų scena ir koncertas), `js/sokam.js` (šokis per koncertą spaudžiant rodykles į ritmą), `js/keliones.js` (vartai tarp karalysčių), `js/isnaujo.js` (žaidimas iš naujo ir naujas nuotykis po pabaigos), `js/uzduoteles.js` (užduočių lentos po pabaigos), `js/ikonos.js` (savos ikonos: šriftas, kuris pakeičia visus ženkliukus; naujas ženkliukas be piešinio bus įprastas), `js/jausmai.js` (karalienės baimė ir džiaugsmas), `js/veiklos.js` (ką veikia gyvūnai, kai stovime), `js/sokis.js` (drakono šokis, kai groja muzika), `js/suirzes.js` (alkanas drakonas suirzta), `js/smugiai.js` (kovos judesiai: kertinės pozos, smūgių deriniai, svirduliavimas, kritimas, kardo pėdsakas), `js/zemelapis.js` (mažas ir didelis žemėlapis), `js/plaukimas.js` (vandens karalystėje visi plaukia; skaičiai – `PLAUKIMAS`), `js/palyda.js` (kaip paskui mus juda drakonas ir gyvūnai: inercija, kliūčių apėjimas), `js/pagalba.js` (gyvūnai ir drakonas kovoja patys, drakono nasrai, gyvybių juostos), `js/valdymas.js` (mygtukai ir vairalazdė telefone), `js/telefonas.js` (telefono ekranas: trumpi tekstai `TRUMPAI`, užduotis ir mygtukų pavadinimai susitraukia į ❓, meniu po ☰, pokalbiai po vieną mintį, pokalbio kamera; išvaizda – `style.css` gale; naujas ilgesnis nei 62 raidžių užrašas turi turėti trumpą variantą), `js/ekranas.js` ir `zaidimas.webmanifest` (per visą ekraną, atsidarymas iš pradžios ekrano, ikonos `assets/ikona-*.png`), `js/formos.js` (iš anksto nulipdytų figūrų skaitymas iš `assets/formos`), `js/greitis.js` (vaizdo lygiai, nematomų dalykų nepiešimas, atminties paleidimas), `js/taupyk.js` (kad telefonas nekaistų: kiek kartų per sekundę piešiame, tylos metu išjungtas garsas, lengvesni telefono debesys, kalnai, šešėliai ir atspindžiai), `js/sujunk.js` (telefone smulkias vienodas veikėjo dalis sujungia į vieną kūną; dalis juda kaip įprastai, o pakeitus jos spalvą ar formą grupė pati išsiskiria).
- Greitis: `lipdyk` figūros paruošiamos iš anksto. Pakeitus ar pridėjus figūrų, paleisk `irankiai/iskepk.js` (kaip – parašyta jo viršuje) ir įkelk `assets/formos`. Nepaleidus viskas veikia, tik naujos figūros lipdomos žaidžiant, todėl kraunasi ilgiau. Daug vienodų dalykų sodink per `daug` – jis pats nepiešia to, ko nesimato. Prieš kuriant karalystę palauk `gaukPaketa(k)`. Pirmas krovimas dviem dalimis (`pradekKrauti`, `game.js`): pirma žemė, lyderis ir drakonas (`assets/formos/meniu.js`), tada gyventojai (`apgyvendink`, `js/keliones.js`); „Pradėti“ veikia jau po pirmos dalies.
- Telefono baterija: telefone piešiame iki 60 kartų per sekundę (rečiau einant atrodo trūkčiojančiai), ramiai – 30, o jei telefonas nespėja – lygiai 30 (`GREITIS`, `js/greitis.js`). Kamera vejasi per `sek`, šešėliai – per `sekSaule` (`game.js`), kitaip vaizdas dreba. Piešimo viduryje nieko nesiųsk vaizdo plokštei: kaulus prieš piešimą nusiunčia `paruoskKaulus` (`js/sujunk.js`). Naujos žemės medžiagai duok `zeme: 1`. Brangų nejudantį raštą (triukšmą kiekvienam taškeliui) nupiešk vieną kartą į paveikslėlį, kaip `js/taupyk.js`. Nepalik nuolat veikiančių laikmačių ir nutildyto, bet įjungto garso.
- Būsena: `issaugota` – pasirinkto lyderio ir drakono, `pas` – karalystės, kurioje dabar esame (namuose tai tas pats objektas).
- Turi veikti kompiuteryje (klaviatūra, pelė) ir telefone (lietimas).
- Svarbūs skaičiai – `js/duomenys.js` viršuje, su lietuviškais komentarais.
- Rekordai – tik `localStorage`.
- Be serverio galima žaisti tik prie vieno įrenginio, ne per internetą.

## Testai

- Prieš keldamas pakeitimą paleisk `testai/paleisk.js` (kaip – parašyta jo viršuje). „GitHub“ tą patį padaro kiekvienam pull request, ir kol „Visi testai“ nežali, į `main` nekeliame.
- Testo nesilpnink, neišjunk ir ribų (`testai/ribos.js`) nekelk tam, kad praeitų. Jei testas paseno, pasakyk tai atskirai.
- Naujai galimybei pridėk patikrinimą. Naujam išsaugomam laukui – naują pavyzdį `testai/pazangos.js`, o senų pavyzdžių netrink: seni žaidimai turi tęstis.

## Versijos

- `main` – tikroji versija, `bandymas` – bandomoji.
- Jei į `bandymas` kelti negalima, atskira šaka ir pull request į `main`.
- Kiekviena patikrinta `main` versija pati gauna numerį (v1.1, v1.2, ...).
- Grąžinimas: pirma suaugęs „Netlify“ paspaudžia „Publish deploy“ ant ankstesnės versijos, tada pakeitimas atšaukiamas ir `main` šakoje (`git revert -m 1 <sujungimas>` per pull request), kitaip kitas paleidimas klaidą sugrąžins.
- Vienas pakeitimas = vienas commit.
- Keisk tik tai, ko paprašyta. Veikiančių dalykų neištrink nepaklausęs.
- Repozitorija vieša: vaikų vardų ir kitų asmeninių duomenų nerašyk.
