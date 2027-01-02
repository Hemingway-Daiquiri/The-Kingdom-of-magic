// Valdymas telefone: vairalazdė atsiranda po kairiu nykščiu, o mygtukai lanku apgaubia didįjį smūgio mygtuką po dešiniu.
const VALDYMAS = {
  lankas: 150,        // kiek taškų nuo didžiojo mygtuko iki lanko
  pradzia: 192,       // nuo kurio kampo prasideda lankas (180 = tiesiai į kairę)
  zingsnis: 22,       // kas kiek laipsnių stovi mygtukas
  lankeTelpa: 6,      // kiek mygtukų telpa lanke
  eilesAukstis: 284,  // kaip aukštai virš drakono judesių stovi eilutė: „Lyderis“, „Rūpintis“, draugų pagalba
  eilesTarpas: 58,    // kas kiek taškų stovi mygtukai toje eilutėje
  vairoPlotis: 0.45,  // kuri ekrano dalis kairėje skirta vairalazdei
  vairoSpindulys: 46, // kiek taškų reikia patraukti, kad bėgtų visu greičiu
  vairoTyla: 0.14     // mažo krustelėjimo vairalazdė nejaučia
};
// Visi drakono judesiai matomi iš karto, dviem lankais aplink leteną (0). Arčiau nykščio – dažniausi, toliau – tie, kurie ilgai ilsisi.
// toli – kiek taškų nuo letenos, pradzia ir zingsnis – laipsniai, dydis – mygtuko plotis, n – judesių numeriai iš JUDESIAI
const JUDESIU_LANKAI = [
  { toli: 104, pradzia: 187, zingsnis: 33, dydis: 54, n: [2, 1, 9, 3] },
  { toli: 166, pradzia: 190, zingsnis: 18.5, dydis: 50, n: [4, 8, 7, 5, 6, 10, 11] }
];
const SAUGOTIS = [2, 4, 5, 6, 7, 8]; // šie judesiai apvesti mėlynai, puolimo – oranžine spalva
const JUDESIU_LAPAS = { zenklas: '⚔️', vardas: 'Judesiai' }, RUPINTIS = { zenklas: '💛', vardas: 'Rūpintis' };
let puslapis = 0, puslapiuRaktas = '', uzrasuRaktas = '', laikomas = null;
const arLietimas = () => document.body.classList.contains('lietimas');
const mokaJudesi = n => n < Math.max(1, issaugota.moka); // letena moka kiekvienas drakonas

function spauskJudesi(n) {
  if (mokaJudesi(n)) return darykJudesi(n);
  if (!laisva()) return; garsas('ne');
  if (kova || pramoga) return zinute(`${judesioVardas(JUDESIAI[n], kar)}: šito drakonas dar nemoka. Išmokyk po kovos!`);
  const r = SKAICIAI.treniruoteiReikia; if (arLietimas() && (issaugota.sotumas < r || issaugota.dziaugsmas < r)) { puslapis = 1; perpiesk(); } // parodo, kur pamaitinti ir pažaisti
  veiksmai.treniruoti();
}
function judesioMygtukas(n, klase = '') {
  const j = JUDESIAI[n], moka = mokaJudesi(n), b = mygtukas(j.zenklas, arLietimas() ? j.trumpas : '', moka && !arLietimas() ? '1234567890-='[n] : '', () => spauskJudesi(n), klase + (moka ? '' : n === issaugota.moka ? ' uzrakintas kitas' : ' uzrakintas'));
  b.dataset.n = n; b.title = judesioVardas(j, kar) + (moka ? '' : ' (dar nemoka)'); b.setAttribute('aria-label', b.title); b.append(document.createElement('i')); return b;
}
function piesLaukima() { for (const b of document.querySelectorAll('#judesiai [data-n],#mygtukai [data-n]')) { const l = drakonas.laukia[b.dataset.n], t = l > .9 ? String(Math.ceil(l)) : ''; b.lastChild.style.setProperty('--l', l / JUDESIAI[b.dataset.n].laukia * 100 + '%'); if (b.lastChild.textContent !== t) b.lastChild.textContent = t; } }

// Sudeda mygtukus telefonui: didysis, lankai, veiksmas šalia, keitimas ir puslapiai. Drakonui kovoje puslapių nėra – viskas matoma iš karto.
function delioja(m, drak) {
  const K = { Tarpas: [], Q: [], Esc: [], veiksmas: [], lankas: [] };
  for (const b of m) (K[b.dataset.k] || (/^(Enter|U|K|B)$/.test(b.dataset.k) ? K.veiksmas : K.lankas)).push(b);
  const ps = drak ? [{ ...JUDESIU_LAPAS, b: [] }, ...(!kova && K.lankas.length ? [{ ...RUPINTIS, b: K.lankas }] : [])] : [];
  if (drak) K.Tarpas = [judesioMygtukas(0)]; else for (let i = 0; i < K.lankas.length; i += VALDYMAS.lankeTelpa) ps.push({ zenklas: '➕', vardas: 'Daugiau', b: K.lankas.slice(i, i + VALDYMAS.lankeTelpa) });
  const r = [drak, !!kova].join(); if (r !== puslapiuRaktas) { puslapiuRaktas = r; puslapis = 0; } if (puslapis >= ps.length) puslapis = 0;
  const u = r + puslapis; if (u !== uzrasuRaktas) { uzrasuRaktas = u; rodykUzrasus(true); }
  const visi = [], dek = (b, klase, x, y) => { b.classList.add(klase); b.style.setProperty('--x', x); b.style.setProperty('--y', y); visi.push(b); };
  K.Tarpas.forEach(b => { dek(b, 'pagr', 62, 66); b.addEventListener('pointerdown', e => { laikomas = e.pointerId; }); });
  const lenk = (b, toli, laipsniai) => { const a = laipsniai * Math.PI / 180; dek(b, 'lanke', 62 - Math.cos(a) * toli, 66 + Math.sin(a) * toli); };
  if (ps[puslapis]) ps[puslapis].b.forEach((b, i) => lenk(b, VALDYMAS.lankas, VALDYMAS.pradzia - i * VALDYMAS.zingsnis));
  if (drak) {
    if (!puslapis) for (const L of JUDESIU_LANKAI) L.n.forEach((n, i) => { const b = judesioMygtukas(n, SAUGOTIS.includes(n) ? 'saugo' : 'puola'); b.style.setProperty('--w', L.dydis + 'px'); lenk(b, L.toli, L.pradzia - i * L.zingsnis); });
    const eile = [...K.Q]; if (ps.length > 1) { const p = ps[1 - puslapis]; eile.push(mygtukas(p.zenklas, p.vardas, '', () => { puslapis = 1 - puslapis; garsas('mostas'); perpiesk(); })); } if (kova) eile.push(...K.lankas);
    eile.forEach((b, i) => dek(b, 'keisti', 40 + i * VALDYMAS.eilesTarpas, VALDYMAS.eilesAukstis)); K.Q = [];
  } else if (ps.length > 1) { const k = (puslapis + 1) % ps.length, p = ps[k]; dek(mygtukas(p.zenklas, p.vardas, '', () => { puslapis = k; garsas('mostas'); perpiesk(); }), 'puslapis', 40, 277); }
  K.Q.forEach(b => dek(b, 'keisti', ps.length > 1 ? 106 : 40, ps.length > 1 ? 270 : 277));
  K.Esc.forEach(b => { b.classList.add('iseiti'); visi.push(b); });
  if (K.veiksmas.length) { const d = document.createElement('div'); d.className = 'veiksmai'; d.append(...K.veiksmas); visi.push(d); }
  return visi;
}
// Laikant pirštą ant didžiojo mygtuko, smūgiuojama vis iš naujo (tik ne mušant būgną į ritmą)
function laikykSmugi() { if (laikomas !== null && !(kova && kova.tipas === 'm')) { if (!laisva()) laikomas = null; else veiksmai.smugis(); } }
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => { if (e.pointerId === laikomas) laikomas = null; }, true);

// ----- Vairalazdė -----
function vairuok(x, y) { vairas.x = x; vairas.y = y; $('vairas').firstElementChild.style.transform = `translate(${x * 40}px,${y * 40}px)`; }
const vairoZona = e => e.clientX < innerWidth * VALDYMAS.vairoPlotis && e.clientY > innerHeight * .3;
function dekVaira(x, y) { const v = $('vairas'); v.classList.add('laiko'); v.style.left = x - v.offsetWidth / 2 + 'px'; v.style.top = y - v.offsetHeight / 2 + 'px'; v.style.bottom = 'auto'; }
function vairoPradzia(p) { p.cx = p.x; p.cy = p.y; dekVaira(p.cx, p.cy); vairuok(0, 0); }
function vairoJudesys(p, e) {
  const R = VALDYMAS.vairoSpindulys; let x = e.clientX - p.cx, y = e.clientY - p.cy, d = Math.hypot(x, y);
  if (d > R) { p.cx += x / d * (d - R); p.cy += y / d * (d - R); dekVaira(p.cx, p.cy); x *= R / d; y *= R / d; d = R; } // vairalazdė seka paskui pirštą
  d / R < VALDYMAS.vairoTyla ? vairuok(0, 0) : vairuok(x / R, y / R);
}
function paleiskVaira() { const v = $('vairas'); v.classList.remove('laiko'); v.removeAttribute('style'); vairuok(0, 0); }
