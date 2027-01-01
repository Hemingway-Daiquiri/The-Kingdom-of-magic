// Užduotėlės: kai pasaka baigta, kiekvienoje karalystėje prie lentos laukia trys nuotykiai.
const LENTA = { x: -7.5, z: 5 };
const PAMESTI = { ledas: ['varpelius', '🔔'], ugnis: ['žibintus', '🏮'], vanduo: ['kriaukles', '🐚'], augalai: ['grybus', '🍄'], vejas: ['aitvarus', '🪁'] };
let lenta = null, uzdavinys = null;
const arPoPabaigos = () => arPabaiga() || gauk('blogis').ratas > 0;
const visosZvaigzdes = () => Object.keys(KARALYSTES).reduce((n, k) => n + Math.min(3, gauk(k).uzd), 0), ZVAIGZDZIU = Object.keys(KARALYSTES).length * 3;
const arPrieLentos = () => !!lenta && atstumas(zaidejas.kas, LENTA) < 4.5;

function kurkLenta(k) {
  lenta = uzdavinys = null; if (!arKaralyste(k) || !arPoPabaigos()) return; const g = new THREE.Group(), med = medziaga(0x7a5232), pop = medziaga(0xf6ecd2), zn = zenklas('📜', 1.8);
  for (const p of [-1, 1]) dalis(g, 'cil', med, .95 * p, 1.1, 0, .11, 2.2, .11); dalis(g, 'kub', med, 0, 1.75, 0, 2.3, 1.3, .12); for (const [x, y, r] of [[-.6, 1.85, .06], [.05, 1.7, -.05], [.65, 1.82, .08]]) dalis(g, 'kub', pop, x, y, .08, .5, .7, .03, 0, 0, r);
  zn.position.y = 3.6; g.add(zn); g.position.set(LENTA.x, aukstis(LENTA.x, LENTA.z), LENTA.z); g.rotation.y = Math.PI - .9; pasaulis.grupe.add(g); pasaulis.kliutys.push({ ...LENTA, r: 1 }); lenta = { o: g, zn };
}
function laisvaVieta(nuo, iki) { for (let i = 0; i < 80; i++) { const a = Math.random() * 6.283, r = nuo + Math.random() * (iki - nuo), v = { x: Math.sin(a) * r, z: Math.cos(a) * r }; if (arLaisva(v.x, v.z) || i === 79) { stumk(v, 1.5); return v; } } }

function skaitykLenta() {
  if (!arPrieLentos()) return; const veliau = ['Vėliau', baikKaraliausPokalbi], V = '📜 Užduočių lenta'; garsas('gerai');
  if (uzdavinys) return rodykPokalbi(V, `Dar nebaigėte šios užduotėlės: ${uzdavinioTekstas()}`, [['Tęsiame! 💪', baikKaraliausPokalbi, 1], ['Nebenorime šios', () => { baikUzdavini(); baikKaraliausPokalbi(); }]]);
  const t = pas.uzd % 3, [ko, e] = PAMESTI[pasaulis.kar], T = [`Vėjas išbarstė ${ko}! Ar surinksite visus ${SKAICIAI.pamestuDaiktu}? ${e}`, `Pasiklydo mažylis ${pasaulis.kar === 'vejas' ? 'paukštelis' : 'drakoniukas'}! Suraskite jį ir parveskite prie lentos. 🐣`, `Stebuklingi žiedai! Pralėkite ar prabėkite pro ${SKAICIAI.ziedu} žiedus, kol nesibaigė laikas. ⭕`][t];
  rodykPokalbi(V, kn(T), [['Padarysime! 🌟', () => { baikKaraliausPokalbi(); pradekUzdavini(t); }, 1], veliau], `🌟 ${visosZvaigzdes()} iš ${ZVAIGZDZIU}`);
}
function pradekUzdavini(t) {
  const u = uzdavinys = { t, daiktai: [], n: 0, laikas: SKAICIAI.zieduLaikas }, g = pasaulis.grupe;
  if (t === 0) for (let i = 0; i < SKAICIAI.pamestuDaiktu; i++) { const o = zenklas(PAMESTI[pasaulis.kar][1], 1.7); g.add(o); u.daiktai.push({ o, ...laisvaVieta(13, 46) }); }
  if (t === 1) { const o = kurkDrakona(pasaulis.kar), zn = zenklas('❓', 1.5); o.scale.setScalar(.45); g.add(o, zn); u.daiktai.push(u.mazylis = { o, zn, ...laisvaVieta(38, 50), r: Math.random() * 6, eina: 0, rastas: false }); }
  if (t === 2) { const a0 = Math.random() * 6.283, s = Math.random() < .5 ? -1 : 1; for (let i = 0; i < SKAICIAI.ziedu; i++) { const a = a0 + i * .95 * s, r = 20 + i % 2 * 7, v = { x: Math.sin(a) * r, z: Math.cos(a) * r }; stumk(v, 2.5); const o = new THREE.Mesh(new THREE.TorusGeometry(2.5, .22, 10, 36), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); o.rotation.y = a + 1.571; g.add(o); u.daiktai.push({ o, ...v }); } }
  saugok(); perpiesk();
}
function baikUzdavini() { if (!uzdavinys) return; for (const d of uzdavinys.daiktai) { d.o.removeFromParent(); if (d.zn) d.zn.removeFromParent(); } uzdavinys = null; perpiesk(); }
function uzdavinysPadarytas() {
  baikUzdavini(); const buvo = visosZvaigzdes(), b = gauk('blogis'), n = SKAICIAI.uzduotelesMaistas + KARALYSTES[pasaulis.kar].sunkumas; pas.uzd++; issaugota.maistas += n; issaugota.dziaugsmas = 100; const dabar = visosZvaigzdes();
  if (dabar === ZVAIGZDZIU && buvo < dabar && !b.premija) { b.premija = SKAICIAI.zvaigzdziuSirdys; try { localStorage.setItem('karalyste-blogis', JSON.stringify(b)); } catch (e) { /* naršyklė neleidžia saugoti */ } lyderis.gyv = lyderis.maks(); rodykPokalbi('🌟 Visos žvaigždės!', `Padėjote visoms karalystėms! Dovana: ${b.premija} širdelės ❤️ visam laikui. Prie lentų visada rasite naujų užduotėlių.`, [['Valio! 🎉', baikKaraliausPokalbi, 1]]); }
  else zinute(`Padaryta! 🌟 Gavote maisto: ${n} ${KARALYSTES[kar].maistoZenklas}`, 4);
  garsas('pergale'); pabirk(zaidejas.kas.x, aukstis(zaidejas.kas.x, zaidejas.kas.z) + 2, zaidejas.kas.z, 0xffd93b, 40, 7); saugok(); perpiesk();
}

function uzdavinioTekstas() {
  const u = uzdavinys; return u.t === 0 ? `Surink ${PAMESTI[pasaulis.kar].join(' ')} ${u.n}/${u.daiktai.length}` : u.t === 1 ? (u.mazylis.rastas ? 'Parvesk mažylį prie lentos! 📜' : 'Surask pasiklydusį mažylį! 🐣') : `Pralėk pro žiedus! ⭕ ${u.n}/${u.daiktai.length}`;
}
const kitaLenta = () => vartai.find(v => arKaralyste(v.k) && gauk(v.k).uzd < 3);
function uzduoteliuUzduotis() { // ką rodo užrašas viršuje
  if (!lenta) return ''; if (uzdavinys) return uzdavinioTekstas(); if (!arPabaiga()) return '';
  if (pas.uzd < 3) return 'Prie lentos laukia užduotėlė! 📜'; const v = kitaLenta(); return v ? `🌟 ${visosZvaigzdes()} iš ${ZVAIGZDZIU}. Keliauk pro vartus ${KARALYSTES[v.k].zenklas}` : '';
}
function uzduoteliuTikslas() { // kur veda geltona rodyklė
  const u = uzdavinys, v = zaidejas.kas; if (!lenta) return null; if (!u) return !arPabaiga() ? null : pas.uzd < 3 ? LENTA : kitaLenta() || null;
  return u.t === 0 ? u.daiktai.filter(d => !d.yra).sort((a, b) => atstumas(a, v) - atstumas(b, v))[0] : u.t === 1 ? (u.mazylis.rastas ? LENTA : u.mazylis) : u.daiktai[u.n];
}
function atnaujinkUzduoteles(dt) {
  const u = uzdavinys, v = zaidejas.kas; if (!u || kova || pramoga) return;
  if (u.t === 0) { for (const d of u.daiktai) if (!d.yra && atstumas(d, v) < 2.2) { d.yra = true; d.o.visible = false; u.n++; garsas('paima'); pabirk(d.x, aukstis(d.x, d.z) + 1.4, d.z, 0xffd93b, 12); perpiesk(); } if (u.n === u.daiktai.length) uzdavinysPadarytas(); return; }
  if (u.t === 1) {
    const m = u.mazylis; if (!m.rastas) { if (atstumas(m, v) < 3.2) { m.rastas = true; m.zn.visible = false; garsas('gerai'); zinute('Radote mažylį! Jis seka paskui. 💛', 3); pabirk(m.x, aukstis(m.x, m.z) + 1.5, m.z, 0xff9fd0, 18); perpiesk(); } return; }
    kvieskPaskui(m, { x: v.x - Math.sin(v.r) * 2.6, z: v.z - Math.cos(v.r) * 2.6 }, dt, 1, 8.5); if (atstumas(v, LENTA) < 5.5 && atstumas(m, LENTA) < 9) uzdavinysPadarytas(); return;
  }
  const d = u.daiktai[u.n]; if (atstumas(d, v) < 3) { u.n++; d.o.visible = false; garsas('paima'); pabirk(d.x, aukstis(d.x, d.z) + 2.5, d.z, 0xffd93b, 20, 6); perpiesk(); if (u.n === u.daiktai.length) return uzdavinysPadarytas(); }
  if (u.n) u.laikas -= dt; if (u.laikas <= 0) { baikUzdavini(); garsas('ne'); zinute('Laikas baigėsi! Grįžk prie lentos ir bandyk dar. ⭕', 4); } // laikas skaičiuojamas nuo pirmo žiedo
}
function rodykUzduoteles() {
  if (lenta) { lenta.zn.visible = vyksta && !uzdavinys; lenta.zn.position.y = 3.6 + Math.sin(laikas * 2.5) * .15; } const u = uzdavinys; if (!u) return;
  u.daiktai.forEach((d, i) => { const y = aukstis(d.x, d.z);
    if (u.t === 0) d.o.position.set(d.x, y + 1.3 + Math.sin(laikas * 2.5 + i) * .2, d.z);
    else if (u.t === 1) { d.o.position.set(d.x, y, d.z); d.o.rotation.y = d.r; judink(d.o, laikas + 2, d.eina, 0, false); d.zn.position.set(d.x, y + 2.6 + Math.sin(laikas * 3) * .15, d.z); }
    else { const s = i === u.n; d.o.position.set(d.x, y + (zaidejas.joja === 'p' ? Math.max(2.6, drakonas.aukstai + 1) : 2.6), d.z); d.o.material.color.setHex(s ? 0xffc21a : 0xffffff); d.o.material.opacity = s ? 1 : .35; d.o.scale.setScalar(s ? 1 + Math.sin(laikas * 5) * .06 : .9); } });
}
