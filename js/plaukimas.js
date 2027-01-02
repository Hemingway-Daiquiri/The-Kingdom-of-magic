// Plaukimas: vandens karalystėje niekas neina dugnu – plaukia lyderis, drakonas, draugai, sargai, milžinas ir priešai.
// Judesiai pridedami prie įprastų (pridek, js/veiklos.js), todėl kitose karalystėse niekas nesikeičia.
const PLAUKIMAS = {
  stovi: .5,        // kaip aukštai virš dugno laikosi vietoje
  plaukia: 1.1,     // kaip aukštai pakyla plaukdamas
  kovoje: .4,       // kaip aukštai kovodamas
  drakonas: 1.3,    // kaip aukštai pakyla plaukiantis drakonas
  guli: 1.25,       // kiek žmogus atsigula ant vandens (1.57 – visai gulsčias)
  yris: 1.15,       // kiek yrių per sekundę
  burbulai: 2.2     // kiek burbuliukų per sekundę paleidžia
};
const poVandeniu = () => pasaulis.kar === 'vanduo';

// Plaukiko būsena: e – kiek plaukia (0–1), h – kaip aukštai pakilęs, f – kelintas yris
function plaukikas(o, eina, dt, stovi = PLAUKIMAS.stovi, plaukia = PLAUKIMAS.plaukia) {
  const q = o.userData.pl = o.userData.pl || { e: 0, h: stovi, f: Math.random() * 6 }, s = 1 - Math.exp(-dt * 5), nori = eina > .08 ? Math.min(1, eina * 1.25) : 0;
  q.e += (nori - q.e) * s; q.h += (stovi + (plaukia - stovi) * nori - q.h) * s; q.f = (q.f + dt * (2.6 + q.e * (PLAUKIMAS.yris * 6.2832 - 2.6))) % 62.832; return q;
}
const pakelk = (o, q, kiek = 1) => pridek(o, 0, 0, 0, (q.h + Math.sin(laikas * 1.9 + o.id) * .07) * kiek);
function gulkis(k, a, H) { pridek(k, a, 0, 0, H * (1 - Math.cos(a)), 0, -H * Math.sin(a)); } // palinksta apie klubus, o ne apie pėdas
const link = (n, x, w, z) => { if (n) pridek(n, (x - n.rotation.x) * w, 0, z === undefined ? 0 : (z - n.rotation.z) * w); }; // pakeičia ėjimo judesį plaukimo judesiu

// Žmogus: plaukia varlyte – rankos tiesiasi pirmyn ir iriasi į šonus, kojos plaka; sustojęs mina vandenį
function zmogusPlaukia(o, eina, dt, { smugis = 0, kovoja = false, uzsiemes = false } = {}) {
  const u = o.userData, q = plaukikas(o, eina, dt, kovoja ? PLAUKIMAS.kovoje : PLAUKIMAS.stovi, kovoja ? PLAUKIMAS.kovoje + .15 : PLAUKIMAS.plaukia), e = q.e * (kovoja ? .35 : 1), a = PLAUKIMAS.guli * e, r = uzsiemes || smugis > 0 ? 0 : 1;
  pakelk(o, q); gulkis(u.k, a, u.klubas || .72); pridek(u.galva, -a * .62); const plak = laikas * 9;
  u.kojos.forEach((n, i) => { const p = i * Math.PI, mina = -.45 + Math.sin(q.f + p) * .4, kojos = .06 + Math.sin(plak + p) * .3; link(n, mina + (kojos - mina) * e, 1); if (u.keliai) link(u.keliai[i], (.75 + Math.cos(q.f + p) * .35) * (1 - e) + (.22 + Math.cos(plak + p) * .2) * e, 1); });
  const t = (1 - Math.cos(q.f)) / 2, y = q.f % 6.2832 < Math.PI ? 1 : .15; // t: 0 – rankos ištiestos pirmyn, 1 – prie šonų; grįždamos rankos glaudžiasi prie kūno
  u.rankos.forEach((n, i) => { const p = i ? 1 : -1, sk = Math.sin(t * Math.PI) * y; link(n, (-.5 + Math.sin(q.f + i) * .12) * (1 - e) + (-2.75 + t * 2.3) * e, r, p * ((.5 + Math.sin(q.f * 1.5) * .22) * (1 - e) + (.08 + sk * 1.15) * e)); if (u.alkunes) link(u.alkunes[i], -.5 * (1 - e) - (.1 + Math.sin(t * Math.PI) * (1.15 - y * .6)) * e, r); });
  if (u.kardas) pridek(u.kardas, -(u.rankos[0].rotation.x + (u.alkunes ? u.alkunes[0].rotation.x : 0) + 1.35) * e * r); // ginklas visada rodo ten, kur plaukiame
  if (q.e > .5 && Math.random() < dt * PLAUKIMAS.burbulai) burbulas(o, 1.2); return q;
}
// Keturkojis: kojos priglaustos ir iriasi, kūnas siūbuoja. Drakoną pakelia drakonas.aukstai, kitus – pakelk
function keturkojisPlaukia(o, eina, dt, { stovi = PLAUKIMAS.stovi, plaukia = PLAUKIMAS.drakonas, kelia = true } = {}) {
  const u = o.userData, q = plaukikas(o, eina, dt, stovi, plaukia), e = q.e; if (kelia) pakelk(o, q); u.plauks = e;
  u.kojos.forEach((n, i) => { const f = q.f + (i % 3 ? Math.PI : 0); link(n, .75 + Math.sin(f) * .4, e); if (u.keliai) link(u.keliai[i], .55 + Math.cos(f) * .3, e); });
  pridek(u.k, -.06 * e, 0, Math.sin(q.f * .5) * .07 * e); if (e > .5 && Math.random() < dt * PLAUKIMAS.burbulai) burbulas(o, 1.6); return q;
}
const burbuloMedziaga = new THREE.MeshStandardMaterial({ color: 0xe2fbff, emissive: 0x3a98b0, emissiveIntensity: .5, roughness: .05, transparent: true, opacity: .55 });
function burbulas(v, y) { // apvalus burbuliukas kyla aukštyn
  if (!v.visible || dulkes.length > 120) return; const o = new THREE.Mesh(FORMOS.rut, burbuloMedziaga); o.scale.setScalar(.05 + Math.random() * .08); o.position.set(v.position.x + Math.random() * .4 - .2, v.position.y + y, v.position.z + Math.random() * .4 - .2); scena.add(o); dulkes.push({ o, vx: 0, vy: 1.6, vz: 0, t: 1.1, kyla: 1 });
}

const drakonoPlaukimas = () => !poVandeniu() ? 0 : kova ? PLAUKIMAS.kovoje : drakonas.veikla ? 0 : drakonas.eina > .08 ? PLAUKIMAS.drakonas : PLAUKIMAS.stovi; // užsiėmęs savo reikalais drakonas nusileidžia ant dugno
const plaukimoAukstis = v => v === lyderis && v.o && v.o.userData.pl && poVandeniu() && !zaidejas.joja ? v.o.userData.pl.h : 0; // kiek pakilti kamerai ir skydui

function rodykPlaukima(dt) {
  if (!poVandeniu()) { if (drakonas.o) drakonas.o.userData.plauks = 0; return; } const z = zaidejas, kv = !!kova;
  if (!z.joja) { zmogusPlaukia(lyderis.o, lyderis.eina, dt, { smugis: lyderis.smugis, kovoja: kv, uzsiemes: !!lyderis.veikla && z.kas !== lyderis }); }
  if (z.joja !== 'p' && !(z.ore > 0 && z.kas === drakonas) && !(kv && drakonas.pakiles > 0)) keturkojisPlaukia(drakonas.o, drakonas.veikla ? 0 : drakonas.eina, dt, { kelia: false }); else drakonas.o.userData.plauks = 0;
  if (kv) for (const p of gyviPriesai()) { const e = p.sustinges > 0 ? 0 : p.ejo || 0; if (kova.tipas === 'd') keturkojisPlaukia(p.o, e, dt, { stovi: PLAUKIMAS.kovoje, plaukia: PLAUKIMAS.kovoje + .3 }); else if (p.o.userData.rusis === 'l') zmogusPlaukia(p.o, e, dt, { smugis: p.smugis, kovoja: true }); }
  if (karaliene) for (const g of karaliene.sargai) { const q = plaukikas(g.o, g.eina, dt, .25, .9); pakelk(g.o, q); pridek(g.o.userData.k, (g.o.userData.rusis === 'z' ? .12 : .75) * q.e); }
  if (milziniukas && pas.milziniukas && milziniukas.islindo >= 1) { const m = milziniukas, u = m.o.userData, q = plaukikas(m.o, m.groja > 0 ? 0 : m.eina, dt); pakelk(m.o, q); gulkis(u.k, .8 * q.e, 2); pridek(u.galva, -.45 * q.e); u.kojos.forEach((n, i) => link(n, Math.sin(q.f * (1 + q.e) + i * Math.PI) * .45, 1)); u.rankos.forEach((n, i) => pridek(n, -.9 * q.e * (1 + Math.sin(q.f)) * .5, 0, (i ? 1 : -1) * .4 * q.e)); }
  if (draugelis && pas.draugelis && draugelis.islindo >= 1) { const d = draugelis, u = d.o.userData, q = plaukikas(d.o, d.eina, dt, .35, 1.1); pakelk(d.o, q); pridek(u.k, -.14 * q.e, 0, Math.sin(q.f * .5) * .1 * q.e); u.kojos.forEach((n, i) => pridek(n, 0, 0, (n.position.x < 0 ? -1 : 1) * Math.sin(q.f + (i > 1 ? 1.6 : 0)) * (.25 + .35 * q.e))); }
  if (milzinas) {
    const m = milzinas, u = m.o.userData; if (m.yra) { const puola = m.sokis || m.sprintas || m.kelia > 0, q = plaukikas(m.o, puola ? 0 : m.eina, dt, puola ? 0 : .35, 1.1); pakelk(m.o, q); gulkis(u.k, .4 * q.e, 2); pridek(u.galva, -.25 * q.e); if (!puola) u.kojos.forEach((n, i) => link(n, .15 + Math.sin(q.f * 1.3 + i * Math.PI) * .4, q.e)); } // prieš smūgį milžinas nusileidžia ant dugno
    for (const k of m.kareiviai) zmogusPlaukia(k.o, 0, dt, { uzsiemes: true });
  }
  if (uzdavinys && uzdavinys.t === 1) for (const d of uzdavinys.daiktai) { const u = d.o.userData; if (u.rusis === 'l') zmogusPlaukia(d.o, d.eina, dt); else if (u.rusis === 'd') keturkojisPlaukia(d.o, d.eina, dt, { plaukia: .9 }); else pakelk(d.o, plaukikas(d.o, d.eina, dt)); }
}
