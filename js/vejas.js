// Vėjo karalystė: lyderė, vėjo paukštis, debesų karalius, žiogai, boružėlė ir mėlynas arklys.
let arklys = null, laukiniai = [], malunai = [];
const debesis = (g, m, t) => t.forEach(([x, y, z, r]) => dalis(g, 'rut', m, x, y, z, r, r * .82, r * .9));

// Mergaitė su balta dailininko kepure, debesų šarvais ir labai ilgais plaukais
function kurkVejoLydere() {
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), deb = medziaga(0xffffff), mel = medziaga(0xa9c8f7), rub = medziaga(0x6f86e0), oda = medziaga(0xffdcc2), pl = medziaga(0xb5622e), ak = medziaga(0x14202c), roz = medziaga(0xff9fb5);
  dalis(k, 'kug', rub, 0, 1.15, 0, .5, 1.25, .45); debesis(k, deb, [[0, 1.45, .12, .3], [-.2, 1.3, .16, .22], [.2, 1.3, .16, .22], [0, 1.15, .22, .22], [0, 1.4, -.14, .3]]); // šarvai
  for (let i = 0; i < 8; i++) { const a = i * .785; dalis(k, 'rut', i % 2 ? deb : mel, Math.sin(a) * .42, .72, Math.cos(a) * .4, .2, .15, .2); }
  const galva = sanaris(k, 0, 1.98, 0); dalis(galva, 'rut', oda, 0, 0, 0, .34); dalis(galva, 'rut', pl, 0, .07, -.1, .37, .35, .33); for (const p of [-1, 1]) { dalis(galva, 'rut', ak, .12 * p, .02, .32, .055); dalis(galva, 'rut', roz, .2 * p, -.09, .27, .05); dalis(galva, 'rut', pl, .3 * p, -.12, .04, .1, .32, .14); }
  const kep = sanaris(galva, .07, .3, -.03); kep.rotation.z = -.22; dalis(kep, 'cil', deb, 0, -.03, 0, .33, .08, .33); dalis(kep, 'rut', deb, .07, .08, 0, .5, .15, .47); dalis(kep, 'cil', deb, .07, .25, 0, .035, .14, .035); // balta beretė
  const plaukai = []; let t = sanaris(galva, 0, -.1, -.3); for (let i = 0; i < 5; i++) { dalis(t, 'rut', pl, 0, -.16, 0, .31 - i * .035, .27, .15); dalis(t, 'rut', pl, .12 * (i % 2 ? 1 : -1), -.2, -.03, .16, .24, .12); plaukai.push(t); t = sanaris(t, 0, -.34, -.02); } dalis(t, 'rut', mel, 0, .02, 0, .15, .07, .13);
  const kojos = [-1, 1].map(p => { const j = sanaris(k, .18 * p, .7, 0); dalis(j, 'cil', oda, 0, -.15, 0, .105, .32, .105); dalis(j, 'rut', oda, 0, -.31, 0, .105); dalis(j, 'cil', oda, 0, -.46, 0, .095, .28, .095); dalis(j, 'rut', deb, 0, -.6, .06, .17, .13, .22); return j; });
  const rankos = [-1, 1].map(p => { const j = sanaris(k, .4 * p, 1.55, 0); dalis(j, 'rut', deb, .02 * p, .03, 0, .2, .17, .2); dalis(j, 'cil', rub, 0, -.28, 0, .1, .56, .1); dalis(j, 'rut', oda, 0, -.6, 0, .11); return j; });
  const d = sanaris(rankos[0], 0, -.6, .1); dalis(d, 'cil', medziaga(0xc98a4a), 0, 0, .4, .05, 1.5, .05, 1.5); dalis(d, 'cil', medziaga(0xffd34d), 0, .05, 1.15, .08, .16, .08, 1.5); dalis(d, 'kug', medziaga(0x7fb4ff, { emissive: 0x1a4a9a }), 0, .07, 1.45, .12, .5, .12, 1.5); // didelis teptukas
  g.userData = { rusis: 'l', k, galva, kojos, rankos, plaukai, kardas: d, keliai: sulenk(kojos, -.32) }; return g;
}

// Didelis paukštis, padarytas iš vėjo
function kurkVejoPauksti() {
  const g = new THREE.Group(), v = sanaris(g, 0, 0, 0), k = sanaris(v, 0, 0, 0), vej = medziaga(0xcfe4ff, { transparent: true, opacity: .82, emissive: 0x2a4a80 }), sv = medziaga(0xffffff, { transparent: true, opacity: .9 }), mel = medziaga(0x7fa8f5, { transparent: true, opacity: .8, side: THREE.DoubleSide, emissive: 0x16306a }), sn = medziaga(0xffb840), ak = medziaga(0x14202c), b = medziaga(0xffffff);
  v.scale.setScalar(1.15); dalis(k, 'rut', vej, 0, 1.15, 0, .68, .62, 1.05); dalis(k, 'rut', sv, 0, 1, .2, .55, .5, .8); dalis(k, 'cil', vej, 0, 1.65, .85, .28, .8, .28, .5);
  const suk = new THREE.TorusGeometry(1, .07, 5, 22, 4.6); for (const [y, z, r, a] of [[1.15, -.35, .76, .3], [1.15, .3, .74, 2.2], [1.7, .9, .36, 4]]) dalis(k, suk, sv, 0, y, z, r, r, r, 0, 0, a); // vėjo sūkuriai
  const galva = sanaris(k, 0, 2.15, 1.12); dalis(galva, 'rut', vej, 0, 0, 0, .44, .42, .46); dalis(galva, 'kug', sn, 0, -.02, .62, .17, .6, .1, 1.66); const zandas = sanaris(galva, 0, -.1, .3); dalis(zandas, 'kug', sn, 0, -.01, .26, .14, .5, .07, 1.57); dalis(galva, 'rut', medziaga(0xc2384a), 0, -.08, .42, .1, .035, .18); for (const p of [-1, 1]) { dalis(galva, 'rut', b, .27 * p, .1, .24, .15); dalis(galva, 'rut', ak, .31 * p, .1, .34, .085); }
  for (let i = 0; i < 3; i++) dalis(galva, 'kug', i % 2 ? sv : mel, 0, .45 - i * .05, -.12 - i * .17, .09, .55, .09, -.5 - i * .35); // kuodelis
  const kojos = [-1, 1].map(p => { const j = sanaris(k, .28 * p, .65, -.05); dalis(j, 'cil', sn, 0, -.28, 0, .06, .55, .06); for (const q of [-1, 0, 1]) dalis(j, 'rut', sn, .09 * q, -.58, .1, .045, .04, .17, 0, q * .5); return j; });
  const sparnai = [-1, 1].map(p => { const j = sanaris(k, .42 * p, 1.45, .1); dalis(j, sparnoForma(p), mel, 0, 0, 0, 1.25, 1, 1.2); for (let i = 0; i < 4; i++) dalis(j, 'rut', i % 2 ? sv : vej, (.6 + i * .6) * p, .12, -.45 - i * .12, .4, .05, .55 - i * .04, 0, -.35 * p); return j; });
  const uodega = []; let t = sanaris(k, 0, 1.15, -.9); for (let i = 0; i < 3; i++) { for (const q of [-1, 0, 1]) dalis(t, 'rut', q ? vej : sv, q * (.16 + i * .1), 0, -.25, .15, .05, .42, 0, -q * .25); uodega.push(t); t = sanaris(t, 0, 0, -.42); }
  g.userData = { rusis: 'd', k, galva, kojos, sparnai, uodega, zandas, zandasKiek: .6 }; return g;
}

// Karalius, padarytas iš debesų
const KARALIAUS_UGIS = 1.5; // kiek debesų karalius aukštesnis, negu buvo iš pradžių
function kurkDebesuKaraliu() {
  const H = KARALIAUS_UGIS;
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), d1 = medziaga(0xffffff), d2 = medziaga(0xd9e6fb), d3 = medziaga(0xb4c9f2), auk = medziaga(0xffc933, { emissive: 0x4a3000 });
  debesis(k, d3, [[-.9, .5, .1, .62], [.9, .5, .1, .62], [0, .45, .7, .62], [0, .5, -.7, .7]]); debesis(k, d2, [[-.55, .95, .35, .62], [.55, .95, .35, .62], [0, 1.1, -.3, .85]]); debesis(k, d2, [[0, 1.5, .1, .8], [-.42, 1.55, .2, .5], [.42, 1.55, .2, .5]]); debesis(k, d1, [[0, 2.1, .08, .7], [-.3, 2.25, .1, .48], [.3, 2.25, .1, .48], [0, 1.45 + H, .12, .68], [-.5, 1.8 + H, 0, .48], [.5, 1.8 + H, 0, .48], [0, 2.2 + H, 0, .56]]); // ilgas debesų apsiaustas
  const galva = sanaris(k, 0, 3 + H, .1); debesis(galva, d1, [[0, .1, -.28, .5], [-.5, .2, -.06, .2], [.5, .2, -.06, .2], [-.54, -.08, -.02, .2], [.54, -.08, -.02, .2], [-.5, -.34, .06, .21], [.5, -.34, .06, .21]]); // debesų plaukai, o veidas uždedamas kurkDebesuValdova
  debesis(galva, d2, [[-.36, -.56, .2, .22], [.36, -.56, .2, .22], [-.17, -.7, .36, .2], [.17, -.7, .36, .2], [0, -.76, .4, .22], [0, -1, .36, .17], [-.1, -.3, .57, .07], [.1, -.3, .57, .07], [-.21, -.315, .52, .065], [.21, -.315, .52, .065], [-.3, -.35, .46, .05], [.3, -.35, .46, .05]]); // barzda ir ūsai
  dalis(galva, 'cil', auk, 0, .47, -.06, .52, .16, .54); for (let i = 0; i < 7; i++) { const a = i * .8976; dalis(galva, 'kug', auk, Math.sin(a) * .47, .72, -.06 + Math.cos(a) * .48, .1, .4, .1); dalis(galva, 'rut', d1, Math.sin(a) * .47, .94, -.06 + Math.cos(a) * .48, .1); }
  const rankos = [-1, 1].map(p => { const r = sanaris(k, .8 * p, 2 + H, .15); debesis(r, d2, [[.15 * p, -.15, .1, .32], [.28 * p, -.45, .25, .27]]); dalis(r, 'rut', d1, .34 * p, -.75, .42, .24); return r; });
  const nuo = rankos[0].children.length; dalis(rankos[0], 'cil', auk, -.36, -.4 - H / 2, .5, .05, 2.3 + H, .05); dalis(rankos[0], new THREE.TorusGeometry(1, .22, 6, 18, 5), d3, -.36, .95, .5, .3); g.userData = { k, galva, rankos, ugis: H, plastaka: [.34, -.75, .42], skeptras: skeptroSanaris(rankos[0], nuo, [-.34, -.75, .42]) }; return g;
}
function kurkDebesuValdova() { // debesų kūnas ir toks pat tikroviškas veidas kaip karalienių
  const g = sulipdyk(kurkDebesuKaraliu(), 'debesuKaralius', { rastas: 'debesis', lastele: .05, minksta: .4 }), u = g.userData;
  u.veidai = ['debesuKaralius', 'debesuKaraliusBijo'].map(v => kurkVeida(u.galva, v, 1.35, 0, -.68, .02)); u.veidai[1].visible = false; return g;
}
// Sargas: debesis, ant kurio sėdi vėjo žiogas
function kurkZioga() {
  const g = new THREE.Group(), k = sanaris(g, 0, .9, 0), d1 = medziaga(0xffffff), d2 = medziaga(0xc6d8f7), zal = medziaga(0x8fe0b0), zal2 = medziaga(0x4fae8a), ak = medziaga(0x14202c), sp = medziaga(0xe8f6ff, { transparent: true, opacity: .6 });
  debesis(k, d2, [[-.55, -.1, 0, .45], [.55, -.1, 0, .45], [0, -.15, -.35, .5]]); debesis(k, d1, [[0, 0, .2, .55], [-.35, .1, .1, .42], [.35, .1, .1, .42]]);
  const z = sanaris(k, 0, .65, 0); dalis(z, 'rut', zal, 0, .15, -.15, .24, .25, .6, -.2); const galva = sanaris(z, 0, .42, .42); dalis(galva, 'rut', zal, 0, 0, 0, .25, .28, .24);
  for (const p of [-1, 1]) { dalis(galva, 'rut', ak, .17 * p, .07, .13, .09); dalis(galva, 'cil', zal2, .1 * p, .42, .1, .02, .5, .02, .3, 0, -.3 * p); dalis(galva, 'rut', zal2, .18 * p, .66, .18, .05); dalis(z, 'cil', zal2, .32 * p, .3, -.25, .05, .75, .05, -.6, 0, 0); dalis(z, 'cil', zal2, .33 * p, .12, -.6, .04, .8, .04, .7, 0, 0); dalis(z, 'rut', sp, .1 * p, .38, -.35, .1, .05, .55, .15); }
  const rankos = [-1, 1].map(p => { const r = sanaris(z, .2 * p, .2, .25); dalis(r, 'cil', zal2, .04 * p, -.05, .15, .04, .4, .04, 1.1); return r; }); dalis(rankos[0], 'cil', medziaga(0xb58a5a), -.05, .15, .35, .035, 1.5, .035, .5); dalis(rankos[0], 'kri', medziaga(0x7fb4ff, { emissive: 0x1a4a9a }), -.05, .85, .72, .1, .26, .1, .5);
  g.userData = { rusis: 'j', k, z, galva, rankos }; return sulipdyk(g, 'ziogas', { lastele: .04, minksta: .35 });
}
function judinkZioga(o, n, eina, smugis) { const u = o.userData; u.k.position.y = 1 + Math.sin(laikas * 2 + n) * .15; u.z.position.y = .65 + Math.abs(Math.sin(laikas * 4 + n)) * (.08 + eina * .3) + Math.sin(smugis * Math.PI) * .9; u.k.rotation.x = Math.sin(smugis * Math.PI) * .4; u.galva.rotation.y = Math.sin(laikas * 1.3 + n) * .3; }

// Permatoma boružėlė, kuri išsirita iš kiaušinio
function kurkBoruzele() {
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), per = medziaga(0xff4058, { transparent: true, opacity: .62, roughness: .08, envMapIntensity: 1.4 }), tas = medziaga(0x3a3a5c, { transparent: true, opacity: .7 }), spar = medziaga(0xe6f4ff, { transparent: true, opacity: .5 }), gal = medziaga(0x56567c, { transparent: true, opacity: .75 }), ak = medziaga(0x14202c), b = medziaga(0xffffff);
  dalis(k, 'rut', per, 0, .5, -.05, .46, .38, .55); for (const [x, y, z] of [[-.24, .78, .1], [.24, .78, .1], [-.3, .68, -.28], [.3, .68, -.28], [0, .88, -.12]]) dalis(k, 'rut', tas, x, y, z, .1, .06, .1);
  const galva = sanaris(k, 0, .5, .5); dalis(galva, 'rut', gal, 0, 0, 0, .29); for (const p of [-1, 1]) { dalis(galva, 'rut', b, .13 * p, .08, .2, .12); dalis(galva, 'rut', ak, .14 * p, .08, .29, .065); dalis(galva, 'cil', gal, .1 * p, .35, .02, .02, .3, .02, .2, 0, -.35 * p); dalis(galva, 'rut', gal, .16 * p, .5, .05, .05); }
  const sparnai = [-1, 1].map(p => { const s = sanaris(k, .2 * p, .8, 0); dalis(s, 'rut', spar, .35 * p, 0, -.12, .42, .03, .25); return s; }), kojos = [];
  g.userData = { k, galva, kojos, sparnai }; return sulipdyk(g, 'boruzele', { lastele: .035 });
}
// Lizdas su kiaušiniu: lieka savo vietoje. Kai boružėlė išsirita, jame guli tik tuščias skilęs lukštas
const luksto = virsus => nulipdyk('lukstas' + virsus, () => { const N = 28, f = new THREE.SphereGeometry(1, N, 12, 0, 6.2832, virsus ? 0 : 1.35, virsus ? 1.35 : 1.79), q = f.attributes.position, e = virsus ? 12 : 0; for (let i = 0; i <= N; i++) { const v = e * (N + 1) + i; q.setY(v, q.getY(v) + (i % 2 ? .12 : -.1) + Math.sin(i % N * 2.3) * .05); } f.computeVertexNormals(); return f; });
function kurkLizda() {
  const g = new THREE.Group(), sia = tikra('zieve', { spalva: 0xc9a05a, t: 2, n: .6, a: .6 }), a = atsitiktinis(19); for (let i = 0; i < 46; i++) { const k = a() * 6.283, r = .52 + a() * .16; dalis(g, 'cil', sia, Math.sin(k) * r, .06 + a() * .24, Math.cos(k) * r, .022, .5 + a() * .35, .022, 1.57 + (a() - .5) * .5, 0, 0).rotation.set(1.57 + (a() - .5) * .5, 0, -k - 1.57 + (a() - .5) * .5, 'YXZ'); }
  const luk = tikra('oda', { spalva: 0xf3f0ff, t: 2, n: .1, a: .15, roughness: .4, side: THREE.DoubleSide }), tas = medziaga(0xff9fb0), kiausinis = sanaris(g, 0, .12, 0), deme = (t, y, k) => { const r = Math.sqrt(1 - y * y); dalis(t, 'rut', tas, Math.sin(k) * r * .47, y * .63, Math.cos(k) * r * .47, .075, .085, .075); };
  const puse = (t, v) => { const o = new THREE.Mesh(luksto(v), luk); o.scale.set(.48, .64, .48); o.castShadow = true; t.add(o); for (let i = 0; i < 7; i++) deme(t, v ? .42 + i * .07 : -.1 - i * .1, i * 2.1); };
  const apacia = sanaris(kiausinis, 0, .55, 0), virsus = sanaris(kiausinis, 0, .55, 0); puse(apacia, 0); puse(virsus, 1); return Object.assign(g, { userData: { kiausinis, virsus } });
}

// Mėlynas arklys žydrais plaukais
function kurkArkli() { if (SKAICIAI.naujaGrafika) return kurkTikraArkli();
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), mel = medziaga(0x2f62d8), tam = medziaga(0x1f3f96), zyd = medziaga(0x8fe6ff, SKAICIAI.naujaGrafika ? {} : { emissive: 0x1a5a7a }), ak = medziaga(0x14202c), b = medziaga(0xffffff);
  dalis(k, 'rut', mel, 0, 1.45, 0, .55, .55, 1); dalis(k, 'cil', mel, 0, 2, .85, .27, 1.15, .32, .55); const galva = sanaris(k, 0, 2.55, 1.2); dalis(galva, 'rut', mel, 0, 0, .05, .3, .33, .38); dalis(galva, 'rut', mel, 0, -.15, .45, .2, .21, .36); dalis(galva, 'rut', tam, 0, -.18, .7, .17, .17, .15);
  for (const p of [-1, 1]) { dalis(galva, 'kug', mel, .16 * p, .4, -.05, .09, .32, .07); dalis(galva, 'rut', b, .23 * p, .08, .26, .1); dalis(galva, 'rut', ak, .27 * p, .08, .31, .06); }
  const karciai = []; for (let i = 0; i < 7; i++) karciai.push(dalis(k, 'rut', zyd, (i % 2 ? .1 : -.1), 2.75 - i * .17, .98 - i * .13, .17, .32, .2)); dalis(galva, 'rut', zyd, 0, .32, .2, .14, .2, .2); // karčiai
  const uodega = sanaris(k, 0, 1.75, -.95); for (let i = 0; i < 5; i++) dalis(uodega, 'rut', zyd, 0, -i * .25, -.12 - i * .07, .2 - i * .015, .27, .18);
  const kojos = [[-.3, .6], [.3, .6], [-.3, -.6], [.3, -.6]].map(([x, z]) => { const j = sanaris(k, x, 1.15, z); dalis(j, 'cil', mel, 0, -.24, 0, .14, .52, .155); dalis(j, 'rut', mel, 0, -.5, 0, .135, .13, .145); dalis(j, 'cil', mel, 0, -.7, 0, .115, .42, .125); dalis(j, 'cil', zyd, 0, -.85, 0, .16, .16, .17); dalis(j, 'cil', tam, 0, -1.02, .02, .17, .2, .19); return j; });
  g.userData = { k, galva, kojos, keliai: sulenk(kojos, -.49), uodega, karciai }; return sulipdyk(g, 'arklys', { rastas: 'kailis', lastele: .05, minksta: .5, kailis: { ilgis: .03, sluoksniu: 6, tankis: 130, toli: 11 }, akys: ['#2a1a10', '#7a5230'] });
}

function kurkVejoPasauli(kar) {
  laukiniai = []; malunai = []; kurkZirga(kar); if (kar !== 'vejas') return; const g = pasaulis.grupe;
  for (let i = 0; i < 4; i++) { const o = kurkDrakona('vejas'); o.scale.setScalar(1.5); g.add(o); laukiniai.push(o); } // danguje skraido kiti vėjo paukščiai
  for (const [x, z] of [[-16, 6], [17, -12], [-20, -20], [44, 40], [-46, 34]]) { // vėjo malūnai
    const m = new THREE.Group(), b = medziaga(0xfaf6ff), st = medziaga(0x7a6ff0), sp = medziaga(0xffffff); for (let i = 0; i < 7; i++) dalis(m, 'rut', b, Math.cos(i * 2.2) * .1, .3 + i * .58, Math.sin(i * 2.2) * .1, 1.05 - i * .05, .62, 1.05 - i * .05); dalis(m, 'kug', st, 0, 4.6, 0, 1.25, 1.5, 1.25); dalis(m, 'kub', st, 0, .8, .85, .6, 1.3, .2);
    const s = sanaris(m, 0, 3.6, 1.05); for (let i = 0; i < 4; i++) { const r = sanaris(s, 0, 0, 0); r.rotation.z = i * 1.571; dalis(r, 'kub', sp, .1, 1.2, 0, .55, 2, .07); } dalis(s, 'rut', st, 0, 0, .1, .22); m.position.set(x, aukstis(x, z), z); m.rotation.y = Math.atan2(-x, -z); g.add(m); malunai.push(s); pasaulis.kliutys = pasaulis.kliutys.filter(q => Math.hypot(q.x - x, q.z - z) > .1); pasaulis.kliutys.push({ x, z, r: 1.1 });
  }
}
const arklysLaukia = () => !!arklys && !pas.arklys;

// ----- Skridimas ant drakono arba paukščio ir jojimas -----
function jok(kaip) { // 'p' – drakonas arba paukštis, 'a' – karalystės jojamas gyvūnas
  if (!laisva() || kova || pramoga) return; if (zaidejas.joja) return nulipk();
  if (kaip === 'p' && !galiSkristi()) return zinute(`Drakonas dar mažas. Išmokyk jį ${SKAICIAI.skristiReikiaJudesiu} judesių, ir galėsite skristi! 🪽`, 3);
  if (kaip === 'p' && arSuirzes()) return neleidziaJoti();
  if (kaip === 'a' && (!arklys || !pas.arklys)) return; valdyk('l'); zaidejas.joja = kaip; if (kaip === 'a') lyderis.r = arklys.r; garsas(kaip === 'p' ? 'kelione' : 'bugnas');
  const v = kaip === 'p' ? drakonas : arklys; pabirk(v.x, aukstis(v.x, v.z) + 1, v.z, 0xffffff, 20, 5); zinute(kaip === 'p' ? `${pasaulis.kar === 'vanduo' ? 'Plaukiame aukštyn' : 'Skrendame'}! Laikykis tvirtai! ${savaIkona('🐲')}` : arklys.D.joja, 1.8); perpiesk();
}
function nulipk() {
  const k = zaidejas.joja; if (!k) return; zaidejas.joja = ''; stumk(lyderis, .7); const v = k === 'p' ? drakonas : arklys;
  if (v) { v.x = lyderis.x - Math.cos(lyderis.r) * 2.4; v.z = lyderis.z + Math.sin(lyderis.r) * 2.4; v.r = lyderis.r; stumk(v, .7); } perpiesk();
}

function atnaujinkVeja(dt) {
  if (zaidejas.joja && (kova || pramoga || zaidejas.kas !== lyderis || zaidejas.joja === 'a' && !arklys)) nulipk();
  if (zaidejas.joja === 'p') Object.assign(drakonas, { x: lyderis.x, z: lyderis.z, r: lyderis.r, eina: lyderis.eina });
  const a = arklys; if (!a) return; const v = zaidejas.kas;
  if (!pas.arklys) { a.r = Math.sin(laikas * .3) * .8 + 1; a.eina = 0; if (!kova && !pramoga && atstumas(a, v) < 4.5) { pas.arklys = 1; zinute(a.D.radai, 4); garsas('pergale'); pabirk(a.x, aukstis(a.x, a.z) + 2, a.z, 0x8fe6ff, 34, 6); saugok(); perpiesk(); } return; }
  if (zaidejas.joja === 'a') return void Object.assign(a, { x: lyderis.x, z: lyderis.z, r: lyderis.r, eina: lyderis.eina });
  if (kova) { const V = kovosVieta(kova.tipas); if (kova.tipas !== 'm') return kovok(a, 'arklys', dt); if (atstumas(a, V) < SKAICIAI.arenosDydis + 2) { a.x = V.x + 5; a.z = V.z - SKAICIAI.arenosDydis - 3; a.r = 0; } return eik(a, 0, 0, 0, dt); }
  palydi(a, 'arklys', dt);
}
const balnas = () => zaidejas.joja === 'p' ? drakonas.aukstai + (kar === 'vejas' ? 1.15 * drakonoDydis() : (drakonas.o.userData.nugara || 1.62) * drakonoDydis() - .68) : zaidejas.joja === 'a' ? arklys.D.balnas + arklys.aukstai : 0; // kaip aukštai sėdi lyderė
function rodykVeja() {
  rodykOrus();
  const u = lyderis.o && lyderis.o.userData; if (!u) return; const j = zaidejas.joja;
  if (kar !== 'vejas') drakonas.o.userData.k.children.forEach(n => { if (n.isMesh && Math.abs(n.position.x) < .05 && n.position.y > (drakonas.o.userData.nugara ? .9 : 1.45) && n.position.z > -.3 && n.position.z < .8) n.visible = j !== 'p'; }); // atlaisvina vietą balnui
  if (j) { lyderis.o.position.y += balnas() - ((u.klubas || .72) - .72) + (j !== 'a' ? 0 : arklys.D.skrenda ? Math.sin(laikas * 2.2) * .12 + .15 : arklys.o.userData.k.position.y); u.k.position.y = 0; u.kojos.forEach((n, i) => { n.rotation.x = -.5; n.rotation.z = (i ? 1 : -1) * .9; }); u.rankos.forEach(r => r.rotation.x = u.alkunes ? -.6 : -.9); if (u.keliai) { u.keliai.forEach(n => n.rotation.x = .75); u.k.rotation.x = .06; u.k.rotation.y = 0; } if (u.alkunes) u.alkunes.forEach(n => n.rotation.x = -.5); } else u.kojos.forEach(n => n.rotation.z = 0);
  if (u.plaukai) u.plaukai.forEach((p, i) => { p.rotation.x = (i ? .05 : .16) + (lyderis.eina * (j === 'p' ? .2 : .13)) + Math.sin(laikas * 4 - i * .7) * .05; p.rotation.z = Math.sin(laikas * 2.3 - i * .6) * .07; });
  laukiniai.forEach((o, i) => { const a = laikas * (.13 + i * .02) + i * 1.6, R = 30 + i * 8; o.position.set(Math.sin(a) * R, 15 + i * 2.5 + Math.sin(laikas + i), Math.cos(a) * R); o.rotation.y = a + 1.571; judink(o, laikas * .45 + i, 0, 0, true); });
  malunai.forEach((s, i) => s.rotation.z = laikas * (.8 + i * .1)); rodykZirga();
}

// Vėjo karalystėje drakoną atstoja paukštis, o karalienę – karalius, todėl pritaikome žodžius
const ZODZIAI = [[() => kar === 'vejas', { drakonas: 'paukštis', drakoną: 'paukštį', drakono: 'paukščio', drakonu: 'paukščiu', drakonui: 'paukščiui', lyderiu: 'lydere' }], [() => pasaulis.kar === 'vejas', { karalienė: 'karalius', karalienę: 'karalių', karalienės: 'karaliaus', karalienei: 'karaliui', ji: 'jis', ją: 'jį', saugi: 'saugus' }]];
const kn = t => ZODZIAI.reduce((t, [ar, z]) => ar() ? t.replace(/\p{L}+/gu, w => { const n = z[w.toLowerCase()]; return !n ? w : w[0] === w[0].toLowerCase() ? n : n[0].toUpperCase() + n.slice(1); }) : t, String(t));

// ----- Debesų šarvai: krūtinšarvis, antpečiai, rankų ir kojų apsaugos bei sijonas iš purių debesėlių -----
const DSAR = { balta: 0xffffff, seselis: 0xb9cdf4, plokste: 0x9db6ee }; // debesėlių, jų šešėlių ir blizgančių plokščių spalvos
function debesuPlokstes(K, lastele) { // blizgančios plokštės po debesėliais
  const P = DSAR.plokste;
  return lipdyk([elips(0, 0, 1.655, .022, .2, .2, .172, P, .04), kaps(0, [0, 1.58, .008], [0, 1.45, .002], .166, .148, P, .06), ...DPI.flatMap((p, i) => [elips(4 + i, .29 * p, 1.79, 0, .115, .105, .112, P, .03),
    kaps(8 + i, [.366 * p, 1.45, .004], [.408 * p, 1.25, .074], .074, .062, P, .03), elips(8 + i, .345 * p, 1.5, -.02, .07, .06, .075, P, .04), kaps(8 + i, [.408 * p, 1.25, .074], [.424 * p, 1.14, .11], .045, .036, P, .03),
    kaps(6 + i, [.116 * p, .46, .012], [.118 * p, .2, .002], .094, .078, P, .03), elips(6 + i, .116 * p, .54, .045, .078, .075, .07, P, .03),
    elips(2 + i, .1 * p, .93, .168, .075, .15, .03, P, .02), elips(2 + i, .205 * p, .93, .02, .028, .15, .1, P, .02)])], K, lastele);
}
function debesuSarvai(K, lastele) {
  const { balta: B, seselis: S } = DSAR, E = (b, x, y, z, r, c = B, k = .018) => elips(b, x, y, z, r, r * .86, r, c, k);
  const ratas = (y, r, rz, n, d, kaulas, z0 = 0) => Array.from({ length: n }, (_, i) => { const a = (i + .5) / n * 6.2832, x = Math.sin(a) * r, z = Math.cos(a) * rz + z0; return E(kaulas(x), x, y + Math.sin(i * 2.4) * .012, z, d * (1 + Math.sin(i * 3.7) * .14)); });
  return lipdyk([
    // krūtinšarvio kraštai
    ...ratas(1.43, .158, .155, 13, .046, () => 0), ...ratas(1.9, .1, .1, 9, .05, () => 0, .008),
    ...DPI.flatMap(p => [E(0, .085 * p, 1.835, .125, .046), E(0, .155 * p, 1.79, .12, .044)]),
    // antpečiai: po didelį debesį ant kiekvieno peties
    ...DPI.flatMap((p, i) => [E(4 + i, .255 * p, 1.84, 0, .098), E(4 + i, .315 * p, 1.815, .045, .074), E(4 + i, .315 * p, 1.815, -.05, .074), E(4 + i, .35 * p, 1.765, 0, .07), E(4 + i, .24 * p, 1.835, .085, .062), E(4 + i, .24 * p, 1.835, -.085, .062), E(4 + i, .315 * p, 1.745, .058, .05), E(4 + i, .315 * p, 1.745, -.06, .05), E(4 + i, .285 * p, 1.905, .01, .058),
      // rankų apsaugos
      ...[0, 1, 2, 3, 4, 5].flatMap(q => { const a = q * 1.047; return [E(8 + i, .41 * p + Math.cos(a) * .066, 1.235 + Math.sin(a) * .016, .078 + Math.sin(a) * .066, .042), E(8 + i, .362 * p + Math.cos(a) * .072, 1.455, Math.sin(a) * .072, .038)]; }),
      // kojų apsaugos
      ...[0, 1, 2, 3, 4, 5, 6].flatMap(q => { const a = q * .898; return [E(6 + i, .116 * p + Math.cos(a) * .08, .47, .004 + Math.sin(a) * .08, .044), E(6 + i, .118 * p + Math.cos(a) * .068, .185, -.008 + Math.sin(a) * .068, .034)]; }), E(6 + i, .116 * p, .53, .115, .036)]),
    // sijonas: viršutinė eilė ir didesnė apatinė
    ...ratas(1.085, .182, .178, 15, .052, x => Math.abs(x) < .06 ? 0 : x < 0 ? 2 : 3),
    ...DPI.flatMap((p, i) => [-.1, .5, 1.1, 1.7, 2.3, 2.9].flatMap((a, q) => [E(2 + i, .1 * p + Math.sin(a) * .195 * p, .675, .01 + Math.cos(a) * .205, .068 + (q % 2) * .008), E(2 + i, .1 * p + Math.sin(a + .3) * .2 * p, .735, .01 + Math.cos(a + .3) * .195, .048)]))
  ], K, lastele, [[0, .6, 0, .24, S, .75], [0, 1.02, 0, .1, S, .3], ...DPI.map(p => [.33 * p, 1.7, 0, .1, S, .8]), [0, 1.4, .1, .09, S, .6], ...DPI.map(p => [.117 * p, .15, 0, .09, S, .6])]);
}
// Vėjo sūkurys ant krūtinės
function vejoSukurys(k, m) {
  const g = nulipdyk('vSukurys', () => { const T = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 11, r = .006 + .056 * i / 40; T.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, -r * r * 4)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(T), 70, .0075, 7); });
  const o = new THREE.Mesh(g, m); o.position.set(0, 1.665, .206); o.rotation.x = -.06; k.add(o);
}
