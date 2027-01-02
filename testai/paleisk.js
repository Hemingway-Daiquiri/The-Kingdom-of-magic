// Automatiniai žaidimo testai. Žaidimui šio failo nereikia.
//   npm i --no-save playwright && node testai/paleisk.js            – visi testai
//   node testai/paleisk.js kelias telefonas                         – tik pasirinkti
// Nuotraukos po „atsidarymas“ testo – aplanke „testai/nuotraukos“.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const SAKNIS = path.join(__dirname, '..'), NUOTRAUKOS = path.join(__dirname, 'nuotraukos'), RIBOS = require('./ribos'), PAZANGOS = require('./pazangos');
const VIETOS = ['ledas', 'ugnis', 'vanduo', 'augalai', 'vejas', 'geris', 'blogis'];
const KLAUSIMAI = [0, 1, 2]; // kiek klausimų turi tamsos karalius
const turi = (salyga, kas) => { if (!salyga) throw Error(kas); };
const MB = n => (n / 1048576).toFixed(2) + ' MB';

let narsykle, dabartinis;
// Atidaro žaidimą taip, kaip jį atidarytų žaidėjas: tiesiai iš aplanko. Bet kokia klaida puslapyje – testas nepraeina.
// laikrodis: false – laiką sukame patys (greita ir visada vienodai), vaizdo nepiešiame.
async function atidaryk({ pazanga = {}, telefonas = false, ekranas = { width: 640, height: 360 }, laikrodis = true, lauk: lauktiPasiruosimo = true, paruosk } = {}) {
  const c = await narsykle.newContext({ viewport: ekranas, hasTouch: telefonas, isMobile: telefonas }), p = await c.newPage(); p.setDefaultTimeout(40000); p.klaidos = []; dabartinis = p;
  const lauk = p.waitForFunction.bind(p); p.waitForFunction = (f, a) => lauk(f, a, { polling: 50 }); // kai laiką sukame patys, naršyklė kadrų neskaičiuoja
  p.on('pageerror', e => p.klaidos.push('klaida: ' + e.message)); p.on('console', m => { if (m.type() === 'error') p.klaidos.push('pranešimas: ' + m.text()); }); p.on('requestfailed', r => p.klaidos.push('nerastas failas: ' + r.url().replace('file://' + SAKNIS, '')));
  await p.addInitScript(([pz, lk]) => {
    try { if (!sessionStorage.testas) { sessionStorage.testas = 1; for (const k in pz) localStorage.setItem(k, typeof pz[k] === 'string' ? pz[k] : JSON.stringify(pz[k])); } } catch (e) { /* tuščias puslapis */ }
    window.NEISKEPTOS = 0; window.LIPDOMA = () => { window.NEISKEPTOS++; };
    if (!lk) { window.requestAnimationFrame = () => 0; window.suk = s => { window.piesk = () => {}; window.LAIKAS = window.LAIKAS || 1000; for (let i = 0; i < s * 30; i++) kadras(window.LAIKAS += 1000 / 30); }; }
  }, [pazanga, laikrodis]);
  if (paruosk) await paruosk(p); await p.goto('file://' + path.join(SAKNIS, 'index.html')); if (lauktiPasiruosimo) await pasiruoses(p); return p;
}
const pasiruoses = p => p.waitForFunction(() => window.ZAIDIMAS_PARUOSTAS && !document.getElementById('zaisti').disabled);
const atvykom = p => p.waitForFunction(() => vyksta && !keliauja);
async function baik(p) { const k = p.klaidos; await p.context().close(); turi(!k.length, [...new Set(k)].slice(0, 5).join('\n    ')); }
// Spaudžia tikrą klavišą ir pasuka laiką
async function spausk(p, k, s = .2) { await p.keyboard.press(k); await p.evaluate(x => suk(x), s); }

const TESTAI = {
  async paslaptys() { // ar saugykloje nėra raktų, slaptažodžių ir ar visi failai sveiki
    const failai = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: SAKNIS, encoding: 'utf8' }).split('\n').filter(f => f && fs.existsSync(path.join(SAKNIS, f)));
    const RAKTAI = { '„Google“ raktas': /AIza[\w-]{35}/, '„GitHub“ raktas': /gh[pousr]_\w{30,}|github_pat_\w{30,}/, 'AI paslaugos raktas': /\bsk-[\w-]{20,}/, 'privatus raktas': /-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'įrašyta paslaptis': /(SLAPTAZODIS|GEMINI_RAKTAS|API_KEY|TOKEN|PASSWORD)["']?\s*[:=]\s*["'][^"'\s]{8,}["']/i };
    for (const f of failai) {
      turi(!/(^|\/)(\.env|\.dev\.vars)(\.|$)/.test(f), `paslapčių failas saugykloje: ${f}`);
      if (/\.(png|jpg|webp|mp3|woff2?)$/.test(f) || /three\.min\.js$|^assets\/formos\//.test(f)) continue; /* supakuotose figūrose atsitiktinai pasitaiko į raktą panašių raidžių */ const t = fs.readFileSync(path.join(SAKNIS, f), 'utf8');
      for (const [v, r] of Object.entries(RAKTAI)) turi(!r.test(t), `${v} faile ${f}`);
      if (f.endsWith('.json') || f.endsWith('.webmanifest')) JSON.parse(t);
    }
    const html = fs.readFileSync(path.join(SAKNIS, 'index.html'), 'utf8'), yra = new Set([...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]));
    for (const f of failai.filter(f => /^js\/.*\.js$/.test(f))) turi(yra.has(f), `${f} nėra įtrauktas į index.html`);
    return `patikrinta failų: ${failai.length}`;
  },

  async atsidarymas() { // visos karalystės atsidaro, piešiamos ir telpa į greičio ribas
    fs.rmSync(NUOTRAUKOS, { recursive: true, force: true }); fs.mkdirSync(NUOTRAUKOS, { recursive: true });
    const zenklai = Object.fromEntries(VIETOS.slice(0, 4).map(k => ['karalyste-' + k, { karNr: 3, geris: 2, maitinta: 1, zaista: 1 }])), p = await atidaryk({ pazanga: zenklai }), eil = [], blogai = [];
    await p.click('#zaisti'); await atvykom(p);
    for (const k of VIETOS) {
      if (k !== 'ledas') { await p.evaluate(k => keliauk(k), k); await p.waitForFunction(k => !keliauja && pasaulis.kar === k, k); }
      const nuo = await p.evaluate(() => kadroNr); await p.waitForFunction(n => kadroNr > n + 3, nuo);
      const m = await p.evaluate(() => { piesejas.info.autoReset = true; vaizdoLygis = 0; let t = 0, n = 0; for (let i = 0; i < 4; i++) { kameraKampas += Math.PI / 2; kameros(0, true); SODINIAI.lygis = -1; piesk(); t = Math.max(t, piesejas.info.render.triangles); n = Math.max(n, piesejas.info.render.calls); } return { t, n }; });
      await p.screenshot({ path: path.join(NUOTRAUKOS, k + '.png') }); eil.push(`${k}: ${Math.round(m.t / 1000)} tūkst. trikampių, ${m.n} kvietimų`);
      if (m.t > RIBOS.trikampiu) blogai.push(`${k}: ${m.t} trikampių, o riba ${RIBOS.trikampiu}`); if (m.n > RIBOS.piesimoKvietimu) blogai.push(`${k}: ${m.n} piešimo kvietimų, o riba ${RIBOS.piesimoKvietimu}`);
    }
    const nei = await p.evaluate(() => NEISKEPTOS); if (nei) blogai.push(`${nei} figūros lipdomos žaidžiant: paleisk irankiai/iskepk.js ir įkelk assets/formos`);
    await baik(p); turi(!blogai.length, blogai.join('\n    ')); return eil.join('\n    ');
  },

  async dydis() { // kiek reikia parsisiųsti
    const d = f => fs.statSync(path.join(SAKNIS, f)).size, visi = (a) => fs.readdirSync(path.join(SAKNIS, a), { withFileTypes: true }).flatMap(f => f.isDirectory() ? visi(a + '/' + f.name) : [a + '/' + f.name]), suma = s => s.reduce((n, f) => n + d(f), 0);
    const pradziai = suma(['index.html', 'style.css', 'game.js', 'assets/three.min.js', 'assets/formos/meniu.js', 'assets/formos/pradzia.js', ...visi('js')]), viso = suma(['index.html', 'style.css', 'game.js', ...visi('js'), ...visi('assets')]);
    turi(pradziai < RIBOS.pirmasKrovimasMB * 1048576, `pradžiai reikia ${MB(pradziai)}, o riba ${RIBOS.pirmasKrovimasMB} MB`); turi(viso < RIBOS.visasZaidimasMB * 1048576, `žaidimas sveria ${MB(viso)}, o riba ${RIBOS.visasZaidimasMB} MB`);
    return `pradžiai ${MB(pradziai)}, iš viso ${MB(viso)} (nesuspausta)`;
  },

  async kelias() { // žaidžiame nuo pradžių: karalius, maistas, žaidimas, treniruotė, kovos, kelionė
    const p = await atidaryk({ laikrodis: false }), yra = f => p.evaluate(f);
    await p.click('#korteles [data-k=ugnis]'); await p.waitForFunction(() => kar === 'ugnis'); await pasiruoses(p); await p.click('#zaisti'); await atvykom(p);
    turi(await yra(() => !!geris), 'naujas žaidimas neprasideda Gėrio karalystėje');
    await yra(() => { Object.assign(lyderis, { x: GERIO_KARALIUS.x, z: GERIO_KARALIUS.z - 4 }); suk(.2); }); await spausk(p, 'KeyK'); for (let i = 0; i < 3; i++) { await p.waitForTimeout(400); await spausk(p, 'Enter'); } // pokalbio mygtukai tyčia truputį palaukia, kad vaikas jų nepraleistų
    turi(await yra(() => issaugota.geris === 1), 'pokalbis su Gėrio karaliumi nesibaigia');
    await yra(() => { Object.assign(lyderis, { x: BURTININKIU_VIETA.x, z: BURTININKIU_VIETA.z + 3 }); suk(.2); }); await spausk(p, 'KeyK'); await p.waitForTimeout(400); await spausk(p, 'Digit1'); await yra(() => suk(3));
    turi(await yra(() => issaugota.dovana === 's' && issaugota.geris === 2), 'burtininkės neduoda dovanos');
    const vartai1 = k => p.evaluate(k => { const v = vartai.find(v => v.k === k); Object.assign(lyderis, { x: v.x + Math.sin(v.r) * 3, z: v.z + Math.cos(v.r) * 3 }); suk(.1); }, k);
    await vartai1('ugnis'); await spausk(p, 'Enter', 0); await p.waitForFunction(() => !keliauja && pasaulis.kar === 'ugnis');

    const nuo = await yra(() => [lyderis.x, lyderis.z]); await p.keyboard.down('KeyW'); await yra(() => suk(1)); await p.keyboard.up('KeyW');
    turi(await p.evaluate(([x, z]) => Math.hypot(lyderis.x - x, lyderis.z - z) > 3, nuo), 'lyderis neina paspaudus W');
    for (let i = 0; i < 4; i++) await yra(() => { const m = pasaulis.maistas.find(m => m.laukia <= 0); Object.assign(lyderis, { x: m.x, z: m.z }); suk(.2); });
    turi(await yra(() => issaugota.maistas >= 4), 'maistas nesusirenka'); const s0 = await yra(() => issaugota.sotumas); for (let i = 0; i < 3; i++) await spausk(p, 'KeyE');
    turi(await yra(() => issaugota.sotumas) > s0 + 30, 'pamaitintas drakonas netampa sotesnis');
    await spausk(p, 'KeyR'); turi(await yra(() => !!pramoga), 'žaidimas su drakonu neprasideda');
    await yra(() => { for (let i = 0; i < 300 && pramoga; i++) { Object.assign(lyderis, { x: drakonas.x, z: drakonas.z + 1 }); suk(.2); } }); turi(await yra(() => !pramoga && issaugota.zaista === 1), 'žaidimas su drakonu nesibaigia');

    for (let n = 1; n <= 2; n++) {
      await yra(() => { issaugota.sotumas = issaugota.dziaugsmas = 90; }); await spausk(p, 'KeyT'); turi(await yra(() => !!treniruote), 'treniruotė neprasideda');
      for (let i = 0; i < 3; i++) { await yra(() => { for (let q = 0; q < 900; q++) { const z = zyma(), t = treniruote; if (z > t.zalia + .03 && z < t.zalia + t.plotis - .03) break; suk(1 / 30); } }); await p.keyboard.press('Space'); }
      turi(await p.evaluate(n => issaugota.moka === n && !treniruote, n), 'drakonas neišmoksta judesio');
    }
    for (const t of ['d', 'l']) {
      await p.evaluate(t => { Object.assign(zaidejas.kas, { x: ARENOS[t].x, z: ARENOS[t].z }); suk(.1); }, t); await spausk(p, 'Enter'); turi(await p.evaluate(t => kova && kova.tipas === t, t), `kova „${t}“ neprasideda`);
      for (let i = 0; i < 120 && await yra(() => !!kova); i++) { await yra(() => { const v = zaidejas.kas, q = gyviPriesai()[0]; v.gyv = v.maks(); if (q) Object.assign(v, { x: q.x, z: q.z - 2 }); }); await spausk(p, 'Space', .7); }
      turi(await p.evaluate(t => !kova && issaugota.lygis[t] === 1, t), `kovos „${t}“ neįmanoma laimėti`); await yra(() => suk(1)); if (await yra(() => zaidejas.kas === drakonas)) await spausk(p, 'KeyQ');
    }
    await vartai1('ledas'); await spausk(p, 'Enter', 0); await p.waitForFunction(() => !keliauja && pasaulis.kar === 'ledas');
    await yra(() => saugok()); await p.reload(); await pasiruoses(p); await p.click('#korteles [data-k=ugnis]'); await p.waitForFunction(() => kar === 'ugnis'); await pasiruoses(p);
    turi(await yra(() => issaugota.moka === 2 && issaugota.lygis.d === 1 && $('zaisti').textContent === 'Tęsti'), 'uždarius ir vėl atidarius pažanga dingsta'); await baik(p); return 'nuo karaliaus iki kelionės, pažanga išliko';
  },

  async orai() { // vėjo karalystė: audroje žaibuoja ir sutemsta, išėjus vėl šviesu
    const p = await atidaryk({ laikrodis: false, pazanga: { 'karalyste-vejas': { karNr: 3, geris: 2, maitinta: 1, zaista: 1 } } }); await p.click('#korteles [data-k=vejas]'); await p.waitForFunction(() => kar === 'vejas'); await pasiruoses(p); await p.click('#zaisti'); await atvykom(p);
    const r = await p.evaluate(() => { suk(1); const giedra = saule.intensity; let z = 0, b = false; for (let i = 0; i < 100; i++) { Object.assign(lyderis, { x: ORU_VIETOS.audra.x, z: ORU_VIETOS.audra.z }); suk(.2); const d = orai.zaibas.visible; if (d && !b) z++; b = d; } const audra = saule.intensity; for (let i = 0; i < 40; i++) { Object.assign(lyderis, { x: 0, z: 10 }); suk(.2); } return { giedra, audra, po: saule.intensity, z }; });
    turi(r.z >= 2, `per 20 sekundžių trenkė tik ${r.z} žaibai`); turi(r.audra < r.giedra * .7, 'audroje nesutemsta'); turi(Math.abs(r.po - r.giedra) < .1, 'išėjus iš audros lieka tamsu'); await baik(p); return `žaibų per 20 s: ${r.z}`;
  },

  async kovos() { // milžinai patys puola, juos ir karalių galima nugalėti, karalius turi tris fazes
    const KETURI = Object.fromEntries(['ugnis', 'ledas', 'vanduo', 'augalai', 'vejas'].map(k => ['karalyste-' + k, { karNr: 3, geris: 2, maitinta: 1, zaista: 1, bugnai: 1, moka: 5, lygis: { d: 1, l: 1 } }])); const laikai = [];
    const p = await atidaryk({ laikrodis: false, pazanga: KETURI }); await p.click('#korteles [data-k=ugnis]'); await p.waitForFunction(() => kar === 'ugnis'); await pasiruoses(p); await p.click('#zaisti'); await atvykom(p);
    for (const k of ['ugnis', 'ledas', 'vanduo', 'augalai', 'vejas']) {
      const r = await p.evaluate(async k => {
        await gaukPaketa(k); if (pasaulis.kar !== k) pastatykKaralyste(k); suk(.1); pradekMilzina(); let kelias = 0, sena = { x: milzinas.x, z: milzinas.z }, f = new Set(); const pradzia = lyderis.gyv; // stovime vietoje ir negrojame – milžinas turi pataikyti
        for (let i = 0; i < 150 && kova; i++) { milzinas.jega = .5; for (const q of pavojai) f.add(q.f + (q.daiktas || '')); suk(.1); kelias += atstumas(milzinas, sena); sena = { x: milzinas.x, z: milzinas.z }; if (kova) { const V = MILZINO_VIETA; if (atstumas(milzinas, V) > SKAICIAI.arenosDydis) kelias = -999; } }
        const neteko = kova ? pradzia - lyderis.gyv : pradzia; if (kova) baikKova(); lyderis.gyv = lyderis.maks();
        pradekMilzina(); let t = 0; while (kova && t < 120) { if (milzinas.faze === 'muzika') milzinas.jega = 1; else { Object.assign(lyderis, { x: milzinas.x, z: milzinas.z + 3 }); veiksmai.smugis(); } suk(.1); t += .1; }
        return { kelias, neteko, rusys: f.size, yra: milzinas.yra, t, liko: pavojai.length };
      }, k);
      turi(r.kelias > 3, `${k}: milžinas nejuda arba išeina iš rato`); turi(r.neteko >= 2, `${k}: milžinas nepuola`); turi(r.rusys >= 2, `${k}: milžinas moka per mažai judesių`); turi(!r.yra && r.t < 120, `${k}: milžino neįmanoma nugalėti`); turi(!r.liko, `${k}: po kovos lieka raudonų ženklų`);
    }
    const r = await p.evaluate(async () => {
      await gaukPaketa('blogis'); pastatykKaralyste('blogis'); pas.atverti = 1; suk(.1); pradekKaraliu(); const K = kova.priesai[0], fazes = [K.faze], jud = {}; let saugus = true, t = 0, buvo = 1;
      while (kova && K.gyv > 0 && t < 200) { lyderis.gyv = lyderis.maks(); if (K.daro) (jud[K.faze] = jud[K.faze] || new Set()).add(K.daro); if (t > buvo * 12 && !(K.sauksmas > 0)) { if (K.faze === buvo) zeiskPriesa(K, 99); } if (K.faze !== buvo) { buvo = K.faze; fazes.push(buvo); const g = K.gyv; zeiskPriesa(K, 5); if (K.gyv !== g) saugus = false; } suk(.1); t += .1; }
      suk(1); return { fazes, saugus, jud: Object.fromEntries(Object.entries(jud).map(([k, v]) => [k, [...v]])), pokalbis: !!pokalbis, gyv: K.gyv };
    });
    turi(r.fazes.join() === '1,2,3', `karaliaus fazės: ${r.fazes}`); turi(r.saugus, 'šaukiantį karalių galima sužeisti'); turi(r.gyv <= 0 && r.pokalbis, 'nugalėtas karalius nebekalba apie draugystę'); turi(r.jud[3] && r.jud[3].includes('dingsta') && !(r.jud[1] || []).includes('dingsta'), 'trečioje fazėje karalius nesielgia kitaip');
    await baik(p); return 'penki milžinai juda ir puola; karalius – trys fazės';
  },

  async plaukimas() { // vandens karalystėje visi plaukia, o sausumoje vaikšto kaip anksčiau
    const P = { karNr: 3, geris: 2, maitinta: 1, zaista: 1, moka: 5, lygis: { d: 1, l: 1 }, arklys: 1, draugelis: 1, milziniukas: 1 }, p = await atidaryk({ laikrodis: false, pazanga: { 'karalyste-vanduo': P, 'karalyste-ugnis': P } });
    await p.click('#korteles [data-k=vanduo]'); await p.waitForFunction(() => kar === 'vanduo'); await pasiruoses(p); await p.click('#zaisti'); await atvykom(p);
    const matuok = () => p.evaluate(() => { const virs = v => v.o.position.y - aukstis(v.x, v.z), M = { lyderis, drakonas, draugelis, milziniukas }, r = {}; pasaulis.kliutys = []; Object.assign(lyderis, { x: -25, z: -5 }); suk(1); const stovi = virs(lyderis); klavisai.KeyW = true; suk(2); for (const k in M) r[k] = virs(M[k]); const o = { stovi, r, guli: lyderis.o.userData.k.rotation.x }; klavisai.KeyW = false; suk(2); o.po = lyderis.o.userData.k.rotation.x; return o; });
    const v = await matuok(); turi(v.stovi > .3, 'sustojęs lyderis stovi ant dugno'); turi(v.guli > .9, 'plaukdamas lyderis neatsigula'); turi(v.po < .2, 'sustojęs lyderis lieka gulsčias'); for (const k in v.r) turi(v.r[k] > .6, `${k} neplaukia: pakilęs tik ${v.r[k].toFixed(2)}`);
    const kovoje = await p.evaluate(() => { const r = {}; for (const t of ['l', 'd']) { Object.assign(zaidejas.kas, ARENOS[t]); suk(.1); pradekKova(t); suk(1.5); const q = gyviPriesai()[0]; r[t] = q.o.position.y - aukstis(q.x, q.z); baikKova(); suk(.5); } jok('a'); suk(1); r.joja = zaidejas.joja === 'a' && lyderis.o.userData.k.rotation.x; nulipk(); suk(.5); return r; });
    turi(kovoje.l > .2 && kovoje.d > .2, 'priešai neplaukia'); turi(kovoje.joja !== false && kovoje.joja < .3, 'ant ryklio lyderis guli, o ne sėdi');
    await p.evaluate(() => keliauk('ugnis')); await p.waitForFunction(() => !keliauja && pasaulis.kar === 'ugnis'); const s = await matuok(); turi(Math.abs(s.stovi) < .05 && Math.abs(s.r.lyderis) < .05 && Math.abs(s.r.drakonas) < .05 && s.guli < .4, 'sausumoje veikėjai irgi plaukia'); await baik(p); return 'lyderis, drakonas, draugai ir priešai';
  },

  async pazanga() { // seni ir sugadinti įrašai
    for (const [v, pz] of Object.entries(PAZANGOS)) {
      const p = await atidaryk({ pazanga: pz, laikrodis: false });
      for (const [raktas, buvo] of Object.entries(pz)) {
        const k = raktas.replace('karalyste-', ''); if (k !== 'ledas') { await p.click(`#korteles [data-k=${k}]`); await p.waitForFunction(k => kar === k, k); await pasiruoses(p); }
        const yra = await p.evaluate(() => JSON.parse(JSON.stringify(issaugota))); for (const l in buvo) turi(JSON.stringify(yra[l]) === JSON.stringify(buvo[l]), `${v} pažangoje (${k}) pasikeitė „${l}“: buvo ${JSON.stringify(buvo[l])}, dabar ${JSON.stringify(yra[l])}`);
        turi(await p.textContent('#zaisti') === 'Tęsti', `${v} pažanga (${k}) neatpažinta`);
      }
      await p.click('#zaisti'); await atvykom(p); await p.evaluate(() => suk(2)); await baik(p);
    }
    const p = await atidaryk({ pazanga: { 'karalyste-ledas': '{sugadinta' }, laikrodis: false }); await p.click('#zaisti'); await atvykom(p); await p.evaluate(() => suk(1)); await baik(p); return `${Object.keys(PAZANGOS).length} senos pažangos ir viena sugadinta`;
  },

  async telefonas() { // mygtukai telpa, nesidengia ir veikia pirštu, vairalazdė veda lyderį
    for (const e of [{ width: 375, height: 667 }, { width: 844, height: 390 }, { width: 320, height: 568 }, { width: 568, height: 320 }]) {
      const kur = `${e.width}×${e.height}`, p = await atidaryk({ telefonas: true, ekranas: e, laikrodis: false, pazanga: { 'karalyste-ledas': PAZANGOS['2027 m. sausio']['karalyste-ledas'] } });
      await p.tap('#zaisti'); await atvykom(p); await p.evaluate(() => suk(.5));
      for (const kas of ['lyderis', 'drakonas', 'drakono kova', 'kova']) {
        if (kas === 'drakonas') await p.evaluate(() => { valdyk('d'); suk(.3); }); if (kas === 'drakono kova') await p.evaluate(() => { Object.assign(drakonas, ARENOS.d); suk(.1); veiksmai.kova(); suk(.3); });
        if (kas === 'kova') await p.evaluate(() => { veiksmai.baigti(); suk(.5); valdyk('l'); Object.assign(lyderis, ARENOS.l); suk(.1); veiksmai.kova(); suk(.3); });
        const blogai = await p.evaluate(maz => {
          const M = [...document.querySelectorAll('#mygtukai button, #meniu button')].map(b => ({ v: (b.getAttribute('aria-label') || b.textContent).trim(), r: b.getBoundingClientRect(), a: getComputedStyle(b).borderRadius === '50%' })).filter(m => m.r.width && m.r.height), B = []; if (!M.length) B.push('nėra mygtukų');
          for (const { v, r } of M) { if (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1) B.push(`„${v}“ netelpa ekrane`); if (Math.min(r.width, r.height) < maz) B.push(`„${v}“ per mažas: ${Math.round(r.width)}×${Math.round(r.height)}`); }
          for (let i = 0; i < M.length; i++) for (let j = 0; j < i; j++) { const a = M[i].r, b = M[j].r, x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); const skr = M[i].a && M[j].a; if (skr ? Math.hypot(a.left + a.right - b.left - b.right, a.top + a.bottom - b.top - b.bottom) / 2 < (a.width + b.width) / 2 - 6 : x > 8 && y > 8) B.push(`„${M[i].v}“ dengia „${M[j].v}“`); } return B;
        }, RIBOS.mygtukoDydis); turi(!blogai.length, `${kur}, ${kas}: ${blogai.join('; ')}`);
        if (kas.startsWith('drakon')) for (let n = 0; n < 12; n++) { // visi 12 judesių matomi iš karto ir kiekvienas veikia pirštu
          const m = `#mygtukai [data-n="${n}"]`; turi(await p.locator(m).count() === 1, `${kur}, ${kas}: nesimato ${n + 1}-o judesio`);
          await p.evaluate(() => { drakonas.laukia.fill(0); drakonas.gyv = drakonas.maks(); piesLaukima(); }); await p.tap(m); turi(await p.evaluate(n => drakonas.laukia[n] > 0, n), `${kur}, ${kas}: ${n + 1}-as judesys neveikia`);
        }
      }
      await p.evaluate(() => { veiksmai.baigti(); suk(.5); }); const c = await p.context().newCDPSession(p), x = e.width * .2, y = e.height * .7, nuo = await p.evaluate(() => [lyderis.x, lyderis.z]);
      await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - 40 }] }); await p.evaluate(() => suk(1)); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      turi(await p.evaluate(([x, z]) => Math.hypot(lyderis.x - x, lyderis.z - z) > 2, nuo), `${kur}: vairalazdė neveda lyderio`);
      await p.evaluate(() => suk(1)); await p.tap('#mygtukai .pagr'); await p.evaluate(() => suk(1 / 30)); turi(await p.evaluate(() => lyderis.smugis > 0), `${kur}: smūgio mygtukas neveikia`); await baik(p);
    }
    return 'stačias ir gulsčias telefonas';
  },

  async taupymas() { // telefonas neturi kaisti: nepiešiame dažniau, negu reikia, o lengvesni telefono vaizdai tikrai nusipiešia
    const p = await atidaryk({ telefonas: true, ekranas: { width: 390, height: 700 }, laikrodis: false, pazanga: { 'karalyste-vejas': { karNr: 3, geris: 2, maitinta: 1, zaista: 1 } } });
    const kiek = () => p.evaluate(() => { const tikras = kadras; let n = 0; kadras = t => { n++; pries = t; }; const nuo = pries; for (let i = 1; i <= 1200; i++) ciklas(nuo + i * 1000 / 120); kadras = tikras; return n / 10; }); // 120 kartų per sekundę atsinaujinantis ekranas
    const pradzia = await kiek(); await p.click('#korteles [data-k=vejas]'); await p.waitForFunction(() => kar === 'vejas'); await pasiruoses(p); await p.tap('#zaisti'); await atvykom(p);
    await p.evaluate(() => { paskutinisLietimas = performance.now(); }); const zaidziant = await kiek(); await p.evaluate(() => { paskutinisLietimas = -1e9; }); const ramiai = await kiek();
    turi(pradzia <= 31, `pradžios ekrane piešiama ${pradzia} k./s`); turi(zaidziant >= 57 && zaidziant <= 61, `žaidžiant piešiama ${zaidziant} k./s`); turi(ramiai <= 31, `kai niekas nespaudžia, piešiama ${ramiai} k./s`);
    turi(await p.evaluate(() => ryskumas() <= GREITIS.ryskumasTel), 'telefone per ryškus vaizdas'); const blogos = await p.evaluate(() => { piesk(); piesk(); const gl = piesejas.getContext(); return piesejas.info.programs.filter(q => !gl.getProgramParameter(q.program, gl.LINK_STATUS)).map(q => q.cacheKey.slice(0, 60)); });
    turi(!blogos.length, `nenusipiešia: ${blogos.join('; ')}`);
    const jungtis = await p.evaluate(() => { // sujungtos smulkios veikėjų dalys turi atrodyti taip pat kaip atskiros, o pakeitus spalvą – vėl išsiskirti
      const foto = () => { const c = document.createElement('canvas'); c.width = 195; c.height = 350; const x = c.getContext('2d'); piesejas.shadowMap.needsUpdate = true; piesejas.render(scena, kamera); x.drawImage(piesejas.domElement, 0, 0, 195, 350); return x.getImageData(0, 0, 195, 350).data; };
      const G = SUJUNKTA.grupes, M = G.map(j => j.kunas.visible), sujungta = foto(), n = piesejas.info.render.calls; G.forEach(j => { j.kunas.visible = false; for (const o of j.O) o.layers.mask = 1; }); const atskirai = foto(), n0 = piesejas.info.render.calls;
      G.forEach((j, i) => { j.kunas.visible = M[i]; for (const o of j.O) o.layers.mask = 0; }); let kitokie = 0; for (let i = 0; i < sujungta.length; i += 4) if (Math.abs(sujungta[i] - atskirai[i]) + Math.abs(sujungta[i + 1] - atskirai[i + 1]) + Math.abs(sujungta[i + 2] - atskirai[i + 2]) > 90) kitokie++;
      const j = G.find(j => j.g === lyderis.o), d = j.O[0]; d.material.color.setHex(0x13579b); tikrinkJungtis(); return { n, n0, kitokie: kitokie / 68250, issiskyre: d.layers.mask === 1 && !G.includes(j) };
    });
    turi(jungtis.n < jungtis.n0 * .8, `sujungus piešimų beveik nesumažėja: ${jungtis.n0} → ${jungtis.n}`); turi(jungtis.kitokie < .01, `sujungti veikėjai atrodo kitaip: ${(jungtis.kitokie * 100).toFixed(1)} % vaizdo`); turi(jungtis.issiskyre, 'pakeitus spalvą sujungta dalis nepasikeičia');
    await baik(p); return `piešimų ${jungtis.n0} → ${jungtis.n}, pradžioje ${pradzia}, žaidžiant ${zaidziant}, ramiai ${ramiai} k./s`;
  },

  async sklandumas() { // einant vaizdas nedreba, net kai vaizdai ateina nevienodais tarpais, o kaulų vietos nesiunčiamos piešimo viduryje
    const p = await atidaryk({ telefonas: true, ekranas: { width: 390, height: 700 }, laikrodis: false }); const r = await p.evaluate(() => {
      const tikras = piesk, gl = piesejas.getContext(); $('pradzia').hidden = true; $('zaidimas').hidden = false; vyksta = true; pasaulis.kliutys = []; Object.assign(lyderis, { x: -20, z: 0 }); kameraKampas = 0; kameros(0, true); klavisai.KeyD = true; let t = pries + 20, suolis = 0, buvo = null, eilese = 0, nevietoje = 0, piesiama = false, seselis = 0;
      piesk = () => {}; for (let i = 0; i < 40; i++) { kadras(t += [33.3, 33.3, 50][i % 3]); kamera.updateMatrixWorld(); const x = new THREE.Vector3(lyderis.x, aukstis(lyderis.x, lyderis.z) + 1, lyderis.z).project(kamera).x * 195; if (i > 14) suolis = Math.max(suolis, Math.abs(x - buvo)); buvo = x; }
      const s = saule.target.position, w = 64 / 1024, K = saule.position.clone().sub(s).normalize(), X = new THREE.Vector3(0, 1, 0).cross(K).normalize(), a = s.dot(X) / w; seselis = Math.abs(a - Math.round(a));
      const siusk = gl.texSubImage2D; gl.texSubImage2D = function (...k) { eilese++; if (piesiama) nevietoje++; return siusk.apply(gl, k); }; const R = piesejas.render; piesejas.render = function (sc, k) { piesiama = sc === scena; R.call(piesejas, sc, k); piesiama = false; };
      piesk = tikras; for (let i = 0; i < 3; i++) kadras(t += 33); eilese = nevietoje = 0; for (let i = 0; i < 4; i++) kadras(t += 33); return { suolis, seselis, eilese: eilese / 4, nevietoje: nevietoje / 4 };
    });
    turi(r.suolis < .5, `einant veikėjas ekrane šokinėja po ${r.suolis.toFixed(2)} taško`); turi(r.seselis < .01, 'šešėliai juda ne sveikais taškeliais, todėl jų kraštai mirga'); turi(r.nevietoje <= 2, `piešimo viduryje siunčiama ${r.nevietoje} kartų per vaizdą`);
    await baik(p); return `šuolis ${r.suolis.toFixed(2)} taško, piešimo viduryje siunčiama ${r.nevietoje} kartų (prieš piešiant ${r.eilese})`;
  },

  async greitaPradzia() { // „Pradėti“ galima spausti dar neatsiradus visiems gyventojams: ir naujam žaidėjui, ir tęsiančiam
    const B = [], P = PAZANGOS['2027 m. sausio'];
    for (const [kas, pazanga] of [['naujas žaidėjas', {}], ['tęsiantis žaidėjas', { ...P, 'karalyste-ledas': { ...P['karalyste-ledas'], geris: 2 } }]]) {
      let leisk; const galima = new Promise(r => { leisk = r; }), p = await atidaryk({ telefonas: true, ekranas: { width: 390, height: 700 }, pazanga, lauk: false, paruosk: q => q.route('**/formos/pradzia.js', async r => { await galima; await r.continue(); }) });
      await p.waitForFunction(() => window.THREE && !document.getElementById('zaisti').disabled); turi(await p.evaluate(() => !window.ZAIDIMAS_PARUOSTAS && pasaulis.kar === 'ledas'), `${kas}: „Pradėti“ laukia visų figūrų`);
      B.push(await p.evaluate(() => piesejas.info.programs.length)); await p.evaluate(() => $('zaisti').click()); leisk(); /* gyventojų figūros atkeliauja tik paspaudus */ await p.waitForFunction(() => window.ZAIDIMAS_PARUOSTAS && vyksta && !keliauja);
      const r = await p.evaluate(() => { kadras(pries + 33); return { kar: pasaulis.kar, vartu: vartai.length, milzinas: !!milzinas, karaliene: !!karaliene, geris: !!geris, lipde: window.NEISKEPTOS, uzdanga: $('uzdanga').classList.contains('rodo') }; });
      turi(!r.uzdanga && (kas[0] === 'n' ? r.geris : r.kar === 'ledas' && r.milzinas && r.karaliene && r.vartu), `${kas}: paspaudus anksti pasaulis nebaigtas ${JSON.stringify(r)}`); turi(!r.lipde, `${kas}: ${r.lipde} figūros lipdomos vietoje`); await baik(p);
    }
    return `mygtukas veikia paruošus ${B[0]} medžiagų programas`;
  },

  async telefonoEkranai() { // tekstai neuždengia vaizdo: pradžioje matyti veikėjai, pokalbiai žemi, užduotis susitraukia
    for (const e of [{ width: 320, height: 568 }, { width: 390, height: 664 }, { width: 750, height: 342 }]) {
      const kur = `${e.width}×${e.height}`, p = await atidaryk({ telefonas: true, ekranas: e, laikrodis: false, pazanga: { 'karalyste-ledas': PAZANGOS['2027 m. sausio']['karalyste-ledas'] } });
      const telpa = (kas, sel, riba) => p.evaluate(([kas, sel, riba]) => { const B = [], L = document.querySelector(sel).getBoundingClientRect(), d = L.height / innerHeight; if (d > riba) B.push(`${kas} užima ${Math.round(d * 100)} % aukščio`); for (const el of document.querySelectorAll(`${sel}, ${sel} button, ${sel} p, ${sel} h2`)) { const r = el.getBoundingClientRect(); if (r.width && (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1)) B.push(`${kas}: „${el.textContent.trim().slice(0, 30)}“ netelpa`); if (r.width && el.scrollWidth > el.clientWidth + 2) B.push(`${kas}: nukirptas tekstas „${el.textContent.trim().slice(0, 30)}“`); } return B; }, [kas, sel, riba]).then(B => turi(!B.length, `${kur}: ${B.join('; ')}`));
      const matosi = (kas, vieta, h, langas) => p.evaluate(([vieta, h, langas]) => { const V = eval(vieta), L = document.querySelector(langas).getBoundingClientRect(); kameros(0, true); kamera.updateMatrixWorld(); const q = new THREE.Vector3(V.x, aukstis(V.x, V.z) + h, V.z).project(kamera), x = (q.x + 1) / 2 * innerWidth, y = (1 - q.y) / 2 * innerHeight; return x > 0 && y > 0 && x < innerWidth && y < innerHeight && !(x > L.left && x < L.right && y > L.top - 16 && y < L.bottom); }, [vieta, h, langas]).then(ar => turi(ar, `${kur}: pokalbio metu nesimato: ${kas}`));
      const veidai = await p.evaluate(() => { kameros(0, true); kamera.updateMatrixWorld(); const r = document.getElementById('apacia').getBoundingClientRect(); return [lyderis, drakonas].map(v => { const q = new THREE.Vector3(v.x, aukstis(v.x, v.z), v.z).project(kamera); return (1 - q.y) / 2 * innerHeight < r.top; }); });
      turi(veidai.every(Boolean), `${kur}: pradžios lentelė dengia veikėjus`); await telpa('pradžios lentelė', '#apacia', .34);
      await p.tap('#isNaujo'); await telpa('klausimas pradžioje', '#karalius .langas', .75); await p.evaluate(() => baikKaraliausPokalbi());
      await p.tap('#zaisti'); await atvykom(p); await p.evaluate(() => suk(.3));
      turi(await p.evaluate(() => !$('uzduotis').classList.contains('maza')), `${kur}: nauja užduotis nepasirodo`); await p.evaluate(() => isskleiskUzduoti(false)); await p.evaluate(() => suk(.2));
      turi(await p.evaluate(() => $('uzduotis').offsetWidth <= 44), `${kur}: užduotis nesusitraukia`); await p.tap('#uzduotis'); turi(await p.evaluate(() => $('uzduotis').offsetWidth > 60), `${kur}: paspaudus ❓ užduotis neatsiveria`);
      const matomi = () => p.evaluate(() => ['uzduotis', 'zinute'].filter(i => { const s = getComputedStyle($(i)); return s.visibility === 'visible' && +s.opacity > 0; }).join());
      await p.evaluate(() => zinute('Bandymas')); await p.waitForFunction(() => +getComputedStyle($('zinute')).opacity > 0, null, { timeout: 5000 }); { const m = await matomi(); turi(m === 'zinute', `${kur}: rodant žinutę matosi „${m}“, o turi tik žinutė`); } await p.evaluate(() => $('zinute').classList.remove('rodo')); turi(await matomi() === 'uzduotis', `${kur}: žinutė dengia užduotį`);
      turi(await p.evaluate(() => !$('namo').offsetWidth), `${kur}: meniu neturi būti atviras`); await p.tap('#daugiau'); await telpa('meniu', '#meniu', .6); turi(await p.evaluate(() => $('namo').offsetWidth > 36 && $('garsas').offsetWidth > 36), `${kur}: meniu neatsiveria`); await p.tap('#daugiau');
      await p.evaluate(() => { Object.assign(lyderis, { x: KARALIENES_VIETA.x, z: KARALIENES_VIETA.z - 6 }); suk(.2); veiksmai.karaliene(); }); await telpa('karalienės pokalbis', '#karaliene .langas', .7); await matosi('karalienė', 'KARALIENES_VIETA', 4.2, '#karaliene .langas'); await p.tap('#kGerai');
      await p.evaluate(() => rodykPokalbi('Testas', 'Pirmas sakinys yra gana ilgas, kad netilptų kartu su antru. Antras sakinys irgi ilgas ir turi būti kitame lape. Ar supratai?', [['Taip', baikKaraliausPokalbi, 1]])); turi(!await p.isVisible('#tkAtsakymai button') && await p.isVisible('#karalius .tolyn'), `${kur}: ilgas pokalbis nesuskaidytas`);
      await p.waitForTimeout(400); await p.tap('#karalius .tolyn'); turi(await p.isVisible('#tkAtsakymai button') && !await p.isVisible('#karalius .tolyn'), `${kur}: po „Toliau“ nepasirodo atsakymai`); await p.waitForTimeout(400); await p.tap('#tkAtsakymai button'); turi(await p.evaluate(() => !pokalbis), `${kur}: pokalbis nesibaigia`);
      for (const K of KLAUSIMAI) { await p.evaluate(i => rodykPokalbi(KARALIAUS_VARDAS, `${i + 1}. ${KARALIAUS_KLAUSIMAI[i].k}`, KARALIAUS_KLAUSIMAI[i].a.map(t => [t, baikKaraliausPokalbi]), '🖤🖤🖤'), K); await telpa('karaliaus klausimas', '#karalius .langas', .8); } await p.evaluate(() => baikKaraliausPokalbi());
      await p.evaluate(() => { issaugota.moka = 5; issaugota.sotumas = issaugota.dziaugsmas = 90; veiksmai.treniruoti(); }); await telpa('treniruotė', '#treniruote .langas', .6); await p.tap('#tBaigti');
      turi(await p.evaluate(() => $('zaidimas').offsetWidth >= 0 && $('mygtukai').querySelector('button').offsetWidth > 0), `${kur}: po pokalbio negrįžta mygtukai`); await baik(p);
    }
    { // telefone visi užrašai trumpi: tekstai surenkami iš pačių žaidimo failų
      const p = await atidaryk({ telefonas: true, ekranas: { width: 390, height: 664 }, laikrodis: false }), T = new Set();
      for (const f of ['game.js', ...fs.readdirSync(path.join(SAKNIS, 'js')).map(f => 'js/' + f)]) for (const m of fs.readFileSync(path.join(SAKNIS, f), 'utf8').matchAll(/(?:zinute\(|(?:uzduotis|radai|derlius|pavargo|joja): )'([^'\n]+)'/g)) T.add(m[1]);
      turi(T.size > 50, 'nerandami žaidimo tekstai'); const ilgi = await p.evaluate(T => T.filter(t => trumpink(t).length > 62).map(t => trumpink(t)), [...T]); turi(!ilgi.length, `telefonui per ilgi užrašai (trumpink js/telefonas.js, TRUMPAI): ${ilgi.join(' | ')}`); await baik(p);
    }
    return 'pradžia, užduotis, meniu, pokalbiai ir treniruotė trijų dydžių ekranuose';
  }
};

(async () => {
  const kurie = process.argv.slice(2), nezinomi = kurie.filter(k => !TESTAI[k]); if (nezinomi.length) { console.error('Nėra tokio testo:', nezinomi.join(', ')); process.exit(2); }
  narsykle = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); let blogi = 0; const eil = [];
  for (const k of kurie.length ? kurie : Object.keys(TESTAI)) {
    const t = Date.now(); let ok = true, zodis; try { zodis = await TESTAI[k](); } catch (e) { ok = false; blogi++; zodis = [e.message.split('\n')[0], ...new Set(dabartinis ? dabartinis.klaidos : [])].slice(0, 6).join('\n    '); dabartinis = null; for (const c of narsykle.contexts()) await c.close(); }
    console.log(`${ok ? '✓' : '✗'} ${k} (${((Date.now() - t) / 1000).toFixed(0)} s)\n    ${zodis}`); eil.push(`| ${ok ? '✅' : '❌'} | ${k} | ${String(zodis).replace(/\n\s*/g, '<br>').replace(/\|/g, '/')} |`);
  }
  await narsykle.close(); if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Žaidimo testai\n\n| | Testas | Rezultatas |\n|---|---|---|\n${eil.join('\n')}\n`);
  console.log(blogi ? `\nNepraėjo: ${blogi}` : '\nVisi testai praėjo'); process.exit(blogi ? 1 : 0);
})();
