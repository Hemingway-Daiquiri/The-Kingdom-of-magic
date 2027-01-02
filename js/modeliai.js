// Veikėjų figūros, sudėtos iš paprastų formų. Visos žiūri į +z pusę.
const FORMOS = {
  rut: new THREE.IcosahedronGeometry(1, 2), kub: new THREE.BoxGeometry(1, 1, 1), kug: new THREE.ConeGeometry(1, 1, 7),
  cil: new THREE.CylinderGeometry(1, 1, 1, 10), kri: new THREE.OctahedronGeometry(1)
};
const LYGIOS = { rut: new THREE.SphereGeometry(1, 24, 16), kug: new THREE.ConeGeometry(1, 1, 20), cil: new THREE.CylinderGeometry(1, 1, 1, 20) }; // minkštesnės formos naujai išvaizdai
const lygu = () => SKAICIAI.naujaGrafika;
const medziaga = (spalva, kita) => lygu() ? tikrasDazas(spalva, kita) : new THREE.MeshLambertMaterial({ color: spalva, flatShading: true, ...kita });

function tikrasDazas(spalva, { rastas, atskirai, ...kita } = {}) { if (spalva === 0xffc933 || spalva === 0xffd34d) { const a = metaloAuksas(); a.userData.atskirai = 1; return a; } const m = tikra(rastas || 'oda', { spalva, dyd: 1, ks: .14, ...({ plyta: { t: .22, n: .9, a: .9, roughness: .9 }, zieve: { t: .8, n: .9, a: .8, roughness: .9 } }[rastas] || { t: 1.6, n: .3, a: .35, roughness: .6 }), ...kita }); if (rastas) m.userData.rastas = rastas; if (atskirai) m.userData.atskirai = 1; return m; }

function dalis(tevas, forma, med, x, y, z, sx, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(lygu() && LYGIOS[forma] || FORMOS[forma] || forma, med);
  o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.rotation.set(rx, ry, rz); o.castShadow = true;
  tevas.add(o); return o;
}
function sanaris(tevas, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); tevas.add(g); return g; }

function sparnoForma(puse) {
  const t = [[0, 0, .3], [1.5, .75, .1], [2.3, .2, -.6], [1.5, .05, -.75], [.8, 0, -.95], [0, 0, -.7]], v = [];
  for (let i = 1; i < t.length - 1; i++) for (const p of [t[0], t[i], t[i + 1]]) v.push(p[0] * puse, p[1], p[2]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}

function kurkDrakona(kar, tamsus) {
  if (SKAICIAI.naujaGrafika && kar === 'vanduo') return kurkVandensDrakona(tamsus);
  if (SKAICIAI.naujaGrafika) return kar !== 'vejas' ? kurkTikraDrakona(tamsus, tamsus, kar) : tamsus ? kurkTikraDrakona(true, true, 'ledas') : kurkTikraPauksti(); if (kar === 'vejas') return kurkVejoPauksti();
  const s = KARALYSTES[kar].drakonas, g = new THREE.Group(), k = sanaris(g, 0, 0, 0);
  const kunas = medziaga(tamsus ? 0x37294d : s.kunas), pilvas = medziaga(tamsus ? 0x57427a : s.pilvas),
    puos = medziaga(tamsus ? 0x8a4bd0 : s.puosmena, { emissive: tamsus ? 0x2a0f45 : kar === 'ugnis' ? 0x8a2a00 : 0 }),
    spar = medziaga(tamsus ? 0x241a35 : s.sparnai, { side: THREE.DoubleSide }),
    akis = medziaga(tamsus ? 0xff3344 : 0x14202c, { emissive: tamsus ? 0xff2233 : 0 }), balta = medziaga(0xffffff);
  dalis(k, 'rut', kunas, 0, 1.05, 0, .68, .64, 1.02);
  dalis(k, 'rut', pilvas, 0, .9, .12, .56, .56, .86);
  dalis(k, 'cil', kunas, 0, 1.6, .85, .3, .85, .3, .55);
  const galva = sanaris(k, 0, 2.05, 1.15);
  dalis(galva, 'rut', kunas, 0, 0, 0, .5, .46, .52);
  dalis(galva, 'rut', pilvas, 0, -.07, .48, .31, .17, .36); dalis(galva, 'rut', medziaga(0xb02a3a), 0, -.19, .42, .24, .06, .28); // snukis ir burnos vidus
  const zandas = sanaris(galva, 0, -.2, .2); dalis(zandas, 'rut', pilvas, 0, -.05, .25, .28, .1, .34); dalis(zandas, 'rut', medziaga(0xff7f8e), 0, .035, .25, .13, .04, .22); for (const p of [-1, 1]) dalis(galva, 'kug', balta, .15 * p, -.21, .7, .035, .12, .035, 3.14);
  for (const p of [-1, 1]) {
    dalis(galva, 'rut', balta, .29 * p, .14, .3, .17); dalis(galva, 'rut', akis, .32 * p, .14, .41, .1);
    dalis(galva, 'kug', puos, .24 * p, .55, -.14, .1, .5, .1, -.4, 0, -.2 * p);
  }
  const kojos = [[-.42, .5], [.42, .5], [-.42, -.5], [.42, -.5]].map(([x, z]) => {
    const j = sanaris(k, x, .75, z); dalis(j, 'cil', kunas, 0, -.17, 0, .2, .36, .22); dalis(j, 'rut', kunas, 0, -.36, 0, .19, .17, .2); dalis(j, 'cil', kunas, 0, -.53, 0, .17, .32, .18); dalis(j, 'rut', pilvas, 0, -.64, .1, .22, .12, .28); return j;
  });
  const sparnai = [-1, 1].map(p => { const j = sanaris(k, .4 * p, 1.5, 0); dalis(j, sparnoForma(p), spar, 0, 0, 0, 1); return j; });
  const uodega = []; let t = sanaris(k, 0, 1, -.85);
  for (let i = 0; i < 4; i++) { const r = .36 - i * .075; dalis(t, 'rut', kunas, 0, 0, -.2, r, r, .42); uodega.push(t); t = sanaris(t, 0, .02, -.5); }
  // Puošmenos: ledo kristalai, ugnies liežuviai, pelekai arba žiedai
  const vietos = [[0, 1.72, .35], [0, 1.74, -.1], [0, 1.62, -.55], [-.4, 1.5, .25], [.4, 1.5, .25], [-.42, 1.45, -.4], [.42, 1.45, -.4]];
  if (kar === 'ledas') vietos.forEach(([x, y, z], i) => dalis(k, 'kri', puos, x, y, z, .12, .34 - (i > 2 ? .1 : 0), .12, -.25, i, -x * .9));
  if (kar === 'ugnis') vietos.forEach(([x, y, z], i) => dalis(k, 'kug', puos, x, y + .1, z, .14, .55 - (i > 2 ? .15 : 0), .14, -.6, 0, -x * .9));
  if (kar === 'vanduo') {
    dalis(k, 'kug', puos, 0, 1.95, -.1, .1, .95, .5, -.35);
    for (const p of [-1, 1]) dalis(galva, 'kug', puos, .5 * p, 0, -.1, .07, .5, .28, 0, 0, -1.2 * p);
  }
  if (kar === 'augalai') vietos.forEach(([x, y, z]) => {
    const z1 = sanaris(k, x, y, z); z1.rotation.z = -x * .9;
    for (let i = 0; i < 5; i++) dalis(z1, 'rut', puos, Math.cos(i * 1.257) * .13, .05, Math.sin(i * 1.257) * .13, .09, .05, .09);
    dalis(z1, 'rut', medziaga(0xffd93b), 0, .08, 0, .08);
  });
  if (kar === 'vanduo') dalis(t, 'kug', puos, 0, 0, -.05, .09, .5, .55, -1.57);
  else if (kar === 'augalai') dalis(t, 'rut', puos, 0, 0, -.05, .18, .06, .26);
  else dalis(t, kar === 'ledas' ? 'kri' : 'kug', puos, 0, 0, -.1, .16, .4, .16, -1.57);
  g.userData = { rusis: 'd', k, galva, kojos, keliai: sulenk(kojos, -.37), sparnai, uodega, zandas };
  return g;
}

function kurkLyderi(kar, tamsus, toli) {
  if (SKAICIAI.naujaGrafika) return kurkTikraLyderi(toli || tamsus, tamsus, tamsus && kar === 'vejas' ? 'ledas' : kar); if (kar === 'vejas') return kurkVejoLydere();
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0);
  const S = { ledas: [0xf6fbff, 0x2c8fd6, 0xffdcc2, 0x6b4a33], ugnis: [0xb92a1c, 0xffa51f, 0xe8b08c, 0x2a1a18],
    vanduo: [0x1c93a4, 0xa5f0ea, 0xbfeee9, 0x0f6a80], augalai: [0x4b8f3a, 0x8a5a34, 0xd9a47c, 0x6a3f22] }[kar];
  const [rubas, det, oda, plaukai] = (tamsus ? [0x2d2340, 0x8a4bd0, 0x6f6485, 0x15101f] : S).map(c => medziaga(c));
  const akis = medziaga(tamsus ? 0xff3344 : 0x14202c, { emissive: tamsus ? 0xff2233 : 0 }), metalas = medziaga(tamsus ? 0x51466b : 0xd5dee6);
  dalis(k, 'kug', rubas, 0, 1.2, 0, .55, 1.3, .48);
  dalis(k, 'cil', det, 0, 1.05, 0, .4, .12, .36);
  dalis(k, 'rut', det, 0, 1.62, 0, .32, .13, .3);
  const galva = sanaris(k, 0, 1.98, 0);
  dalis(galva, 'rut', oda, 0, 0, 0, .34); dalis(galva, 'rut', plaukai, 0, .06, -.09, .36, .34, .32);
  for (const p of [-1, 1]) dalis(galva, 'rut', akis, .12 * p, .02, .32, .055);
  if (tamsus) dalis(galva, 'kug', rubas, 0, .5, -.05, .4, .75, .4);
  else if (kar === 'ledas' || kar === 'ugnis') { // aukšta keista kepurė
    dalis(galva, 'cil', det, 0, .24, 0, .4, .14, .4); dalis(galva, 'cil', rubas, 0, .58, -.02, .29, .6, .29, -.08);
    dalis(galva, kar === 'ledas' ? 'rut' : 'kug', det, 0, kar === 'ledas' ? .96 : 1.1, -.05, .15, kar === 'ledas' ? .15 : .5, .15);
  } else if (kar === 'vanduo') {
    dalis(galva, 'kug', det, 0, .46, -.06, .07, .6, .32, -.3);
    for (const p of [-1, 1]) dalis(galva, 'kug', det, .4 * p, .05, 0, .06, .36, .18, 0, 0, -1.3 * p);
  } else { // kepurė, padedanti slėptis krūmuose
    const lapas = medziaga(0x2f7d34), lapas2 = medziaga(0x69b548);
    dalis(galva, 'cil', lapas, 0, .22, 0, .52, .08, .52);
    for (let i = 0; i < 6; i++) dalis(galva, 'rut', i % 2 ? lapas : lapas2, Math.cos(i) * .22, .36 + (i % 3) * .07, Math.sin(i) * .22, .2, .18, .2);
  }
  const kojos = [-1, 1].map(p => { const j = sanaris(k, .2 * p, .7, 0); dalis(j, 'cil', det, 0, -.16, 0, .15, .34, .16); dalis(j, 'rut', det, 0, -.34, 0, .145, .15, .155); dalis(j, 'cil', det, 0, -.51, 0, .135, .32, .145); dalis(j, 'rut', det, 0, -.62, .08, .16, .1, .24); return j; });
  const rankos = [-1, 1].map(p => { const j = sanaris(k, .4 * p, 1.55, 0); dalis(j, 'cil', rubas, 0, -.14, 0, .115, .3, .115); dalis(j, 'rut', rubas, 0, -.3, 0, .115); dalis(j, 'cil', rubas, 0, -.45, 0, .105, .28, .105); dalis(j, 'rut', oda, 0, -.6, 0, .12); return j; });
  const d = sanaris(rankos[0], 0, -.6, .1); // ginklas
  if (kar === 'augalai' && !tamsus) {
    dalis(d, 'cil', medziaga(0x37a837), 0, 0, .35, .06, 1.9, .06, 1.35);
    dalis(d, 'cil', metalas, 0, .36, 1.05, .46, .09, .46, 0, 0, 1.57);
  } else { dalis(d, 'cil', det, 0, 0, .1, .055, .5, .055, 1.4); dalis(d, 'kri', metalas, 0, .12, .85, .09, .65, .17, 1.4); }
  if (kar !== 'augalai' || tamsus) { // skydas su karalystės ženklu
    const sk = sanaris(rankos[1], .16, -.35, .1); sk.rotation.y = .9;
    dalis(sk, 'cil', det, 0, 0, 0, .46, .1, .46, 1.57); dalis(sk, 'cil', rubas, 0, 0, .04, .37, .08, .37, 1.57);
    if (kar === 'ledas') for (let i = 0; i < 3; i++) dalis(sk, 'kub', det, 0, 0, .1, .07, .6, .04, 0, 0, i * 1.047);
    else dalis(sk, kar === 'ugnis' ? 'kug' : 'kri', det, 0, .02, .1, .16, kar === 'ugnis' ? .45 : .25, .05);
  }
  g.userData = { rusis: 'l', k, galva, kojos, rankos, kardas: d, keliai: sulenk(kojos, -.35), alkunes: sulenk(rankos, -.31) };
  return g;
}

// Judesio animacija. ejimas: 0–1, smugis: 1→0, ore: ar skrenda
function judink(o, laikas, ejimas, smugis, ore) {
  const u = o.userData, f = laikas * 11, s = Math.sin(f) * .75 * ejimas;
  u.k.position.y = Math.abs(Math.sin(f)) * .09 * ejimas + Math.sin(laikas * 2.2) * .02;
  u.galva.rotation.y = Math.sin(laikas * .9) * .15 * (1 - ejimas);
  if (u.rusis === 'd') {
    const ketur = u.kojos.length === 4; if (ketur && !ore) eisena(u, laikas, ejimas); else { u.kojos.forEach((n, i) => n.rotation.x = ore ? .9 : (i % 3 ? -s : s)); u.polinkis = 0; if (u.keliai) u.keliai.forEach(n => n.rotation.x = .6); }
    u.galva.rotation.x = -u.polinkis * .8 - (u.zioja || 0) * .22; judinkNasrus(u);
    u.skrenda = (u.skrenda || 0) + ((ore ? 1 : u.plauks || 0) - (u.skrenda || 0)) * .12; const pf = ritmas(u, 'sparnai', laikas, 2.2 + ejimas * 2.3 + u.skrenda * 9), pl = (.35 + Math.sin(pf) * (.12 + ejimas * .05)) * (1 - u.skrenda) + Math.sin(pf) * .75 * u.skrenda;
    u.sparnai.forEach((n, i) => n.rotation.z = i ? pl : -pl);
    const uf = ritmas(u, 'uodega', laikas, 2.5 + ejimas * 4); u.uodega.forEach((n, i) => n.rotation.y = Math.sin(uf - i * .6) * .22);
    if (u.liemuo) vingiuok(u, laikas, ejimas, uf);
    u.k.rotation.x = u.polinkis + (smugis > 0 ? -Math.sin(smugis * Math.PI) * .45 : 0);
  } else {
    zmogausEisena(u, f, ejimas, smugis);
  }
}
