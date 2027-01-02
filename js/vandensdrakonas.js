// Vandens drakonas: ilgas kaip gyvatė, be sparnų, trumpomis kojomis ir labai ilga uodega su peleku. Plaukia vingiuodamas.
const VANDENS_DRAKONAS = {
  uodegosDalys: 8,     // iš kiek dalių uodega (daugiau – ilgesnė)
  dalis: .54,          // vienos uodegos dalies ilgis
  vingis: [.09, .15, .2] // kiek vingiuoja kūnas: stovi, eina, plaukia
};
function kurkVandensDrakona(tamsus) {
  const kar = 'vanduo', V = DRAKONU_ISVAIZDA[kar], { B, P, M, H } = V, D = VANDENS_DRAKONAS, n = D.uodegosDalys, Kr = puosk(kar), sp = atspalvis(tamsus), g = new THREE.Group(), k = sanaris(g, 0, 0, 0), dy = -.38, dz = .78;
  const galva = sanaris(k, 0, 2.2 + dy, 1.12 + dz), l1 = sanaris(k, 0, .8, .1), l2 = sanaris(l1, 0, 0, -.75), liemuo = [l1, l2], z2 = -.65, uodega = []; // liemuo lankstosi dviejose vietose
  const kojos = [sanaris(k, -.3, .7, .95), sanaris(k, .3, .7, .95), sanaris(l2, -.27, -.1, -.6), sanaris(l2, .27, -.1, -.6)], Z0 = -1.6; let t = sanaris(l2, 0, 0, Z0 - z2); for (let i = 0; i < n; i++) { uodega.push(t); t = sanaris(t, 0, -.045, -D.dalis); }
  const keliai = [sanaris(kojos[0], -.12, -.3, -.09), sanaris(kojos[1], .12, -.3, -.09), sanaris(kojos[2], -.11, -.27, .15), sanaris(kojos[3], .11, -.27, .15)], K = [k, galva, ...kojos, l1, l2, ...keliai, ...uodega];
  const R = i => .25 * Math.pow(1 - i / n, .85) + .022, uy = i => .8 - .045 * i, uz = i => Z0 - i * D.dalis;
  const kunas = nulipdyk('vDrak' + (tamsus ? 'T' : ''), () => lipdyk([
    elips(0, 0, .86, 1, .34, .39, .5, B, .16), kaps(0, [0, .84, .8], [0, .82, .1], .32, .3, B, .14), kaps(6, [0, .82, .1], [0, .81, -.65], .3, .29, B, .14), kaps(7, [0, .81, -.65], [0, .81, -1.05], .29, .3, B, .14), elips(7, 0, .82, -1.2, .29, .33, .45, B, .14), kaps(7, [0, .81, -1.3], [0, .8, -1.7], .27, .25, B, .1),
    elips(0, 0, .68, 1.02, .24, .25, .42, P, .1), kaps(0, [0, .66, .8], [0, .65, .1], .2, .19, P, .08), kaps(6, [0, .65, .1], [0, .65, -.65], .19, .18, P, .08), kaps(7, [0, .65, -.65], [0, .67, -1.3], .18, .15, P, .08),
    kaps(0, [0, .98, 1.3], [0, 1.28, 1.72], .29, .21, B, .14), kaps(0, [0, 1.28, 1.72], [0, 1.82, 1.9], .21, .155, B, .1), kaps(0, [0, .84, 1.42], [0, 1.24, 1.86], .18, .135, P, .08), kaps(0, [0, 1.24, 1.86], [0, 1.72, 2.03], .135, .1, P, .06),
    ...drakonoGalva(V).map(f => ({ ...f, y: f.y + dy, z: f.z + dz })),
    ...DPI.flatMap((p, i) => [elips(2 + i, .3 * p, .74, .95, .14, .2, .2, B, .1), kaps(2 + i, [.33 * p, .66, .93], [.42 * p, .4, .86], .125, .09, B, .06), elips(2 + i, .42 * p, .4, .85, .09, .085, .095, B, .04), kaps(8 + i, [.42 * p, .39, .86], [.44 * p, .15, .97], .086, .064, B, .05), elips(8 + i, .44 * p, .085, 1.04, .1, .07, .12, B, .05), ...[-1, 0, 1].map(q => kaps(8 + i, [(.44 + q * .05) * p, .08, 1.09], [(.44 + q * .085) * p, .05, 1.25], .042, .034, B, .025))]),
    ...DPI.flatMap((p, i) => [elips(4 + i, .26 * p, .76, -1.23, .16, .24, .25, B, .1), kaps(4 + i, [.29 * p, .68, -1.21], [.38 * p, .43, -1.1], .155, .1, B, .07), kaps(10 + i, [.38 * p, .43, -1.1], [.4 * p, .27, -1.33], .098, .066, B, .05), kaps(10 + i, [.4 * p, .27, -1.33], [.4 * p, .11, -1.24], .066, .058, B, .04), elips(10 + i, .4 * p, .08, -1.17, .095, .065, .11, B, .05), ...[-1, 0, 1].map(q => kaps(10 + i, [(.4 + q * .05) * p, .075, -1.13], [(.4 + q * .085) * p, .048, -.96], .042, .034, B, .025))]),
    ...uodega.map((_, i) => kaps(12 + i, [0, uy(i), uz(i)], [0, uy(i + 1), uz(i + 1)], R(i), R(i + 1), B, .08))], K, tamsus ? .06 : .04,
    [[0, 1.27, 1, .28, M, .55], [0, 1.2, .5, .26, M, .55], [0, 1.18, 0, .26, M, .55], [0, 1.16, -.5, .26, M, .55], [0, 1.18, -1.05, .27, M, .55], [0, 1.1, -1.55, .22, M, .55], [0, 1.52, 1.58, .2, M, .5], [0, 2.3 + dy, .98 + dz, .17, M, .5], [0, 2.56 + dy, 1.25 + dz, .13, M, .5], [0, 2.44 + dy, 1.7 + dz, .09, M, .4], ...uodega.map((_, i) => [0, uy(i) + R(i), uz(i) - .2, .2 - i * .012, M, .55]), ...DPI.flatMap(p => [[.165 * p, 2.415 + dy, 1.47 + dz, .055, H, .85], [.068 * p, 2.35 + dy, 1.96 + dz, .022, 0x28323c, .9], [.44 * p, .05, 1.23, .09, H, .5], [.4 * p, .05, -.98, .09, H, .5]])]));
  const zv = tikra('zvynai', { spalva: sp, vertexColors: true, t: 1.75, n: .9, a: .95, roughness: .34, envMapIntensity: .9, kr: V.sp[1], ks: .25 }); apvilk(g, K, [[kunas, zv]]);
  const L = puosmenuMedziaga(kar, tamsus), { zandas, dF } = drakonoNasrai(galva, kar, tamsus, zv, L);
  // Ištisinis nugaros pelekas nuo kaklo iki uodegos galo
  for (const [y, z, r, h, a] of [[1.72, 1.74, .13, .3, -.75], [1.46, 1.6, .16, .38, -.8], [1.22, 1.38, .18, .44, -.75], [1.2, 1.1, .2, .5, -.6], [1.15, .78, .2, .5, -.55], [1.1, .46, .2, .5, -.55], [1.08, .16, .2, .5, -.55]]) Kr(k, L, 0, y, z, r, h, a);
  for (const z of [-.08, -.38]) Kr(l1, L, 0, .28, z, .2, .5, -.55); for (const z of [-.02, -.32, -.62, -.9]) Kr(l2, L, 0, .28 - Math.max(0, -z - .6) * .12, z, .2, .5, -.6);
  uodega.forEach((q, i) => { const a = 1 - i / n; Kr(q, L, 0, R(i) * .88, -.1, .1 + a * .09, .24 + a * .24, -.75); Kr(q, L, 0, R(i + .5) * .88, -.36, .1 + a * .07, .22 + a * .2, -.75); });
  const gal = uodega[n - 1]; for (const [x, h, r] of [[-1.05, .85, .3], [-1.57, .7, .22], [-2.1, .85, .3]]) Kr(gal, L, 0, -.02, -.42, r, h, x); // uodegos galas – žuvies pelekas
  const nag = tikra('odine', { spalva: V.nag, t: 4, n: .2, a: .6, roughness: .25 }); keliai.forEach((q, i) => { const p = i % 2 ? 1 : -1, pr = i < 2, X = pr ? .44 : .4, kx = pr ? .42 : .38, ky = pr ? .4 : .43, kz = pr ? .86 : -1.1; for (const e of [-1, 0, 1]) { const c = new THREE.Mesh(dF, nag); c.position.set((X + e * .09 - kx) * p, .04 - ky, (pr ? 1.31 : -.9) - kz); c.scale.set(.026, .11, .026); c.rotation.x = 1.85; q.add(c); } });
  // Kai priekis pakyla (šoka, puola), lenkiasi tik liemuo, o ilgas kūnas ir uodega guli pagal kalniukus
  const atnaujink = g.updateMatrixWorld, grandis = [l1, l2, ...uodega], zPo = [.1, z2, ...uodega.map((_, i) => uz(i)), uz(n)];
  g.updateMatrixWorld = function (f) {
    const q = g.position, m = g.scale.z, sn = Math.sin(g.rotation.y) * m, cs = Math.cos(g.rotation.y) * m, H = zPo.map(z => aukstis(q.x + sn * z, q.z + cs * z)), zemai = riboj(1.5 - (q.y - aukstis(q.x, q.z)), 0, 1), kr = -riboj(k.rotation.x, -1.2, 1.2) * .5; let pr = 0;
    grandis.forEach((s, i) => { const a = riboj(Math.atan2(H[i + 1] - H[i], (zPo[i] - zPo[i + 1]) * m), -.6, .6) * zemai; s.rotation.x = a - pr + (i < 2 ? kr : 0); pr = a; }); return atnaujink.call(this, f);
  };
  g.userData = { rusis: 'd', k, galva, kojos, keliai, sparnai: [], liemuo, uodega, zandas, zandasKiek: .62, nugara: 1.16 }; return g;
}
function vingiuok(u, laikas, eina, uf) { // ilgas kūnas juda banga nuo pečių iki uodegos galo
  const [a, b, c] = VANDENS_DRAKONAS.vingis, s = u.skrenda, v = (a + (b - a) * eina) * (1 - s) + c * s; u.polinkis *= .35;
  let lenk = 0; if (drakonas.o && drakonas.o.userData === u && !zaidejas.joja) { const dx = lyderis.x - drakonas.x, dz = lyderis.z - drakonas.z, m = drakonas.o.scale.x, c = Math.cos(drakonas.r), q = Math.sin(drakonas.r), x = (dx * c - dz * q) / m, z = (dx * q + dz * c) / m; if (z < -.8 && z > -6.5 && Math.abs(x) < 1.6) lenk = (x < 0 ? -1 : 1) * Math.min(1, (1.6 - Math.abs(x)) * 1.2) * .17; }
  u.lenk = (u.lenk || 0) + (lenk - (u.lenk || 0)) * .08; // uodega pasitraukia į šoną, jei už jos stovi lyderis
  u.liemuo.forEach((n, i) => n.rotation.y = (i ? u.lenk : 0) + Math.sin(uf + (2 - i) * .6) * v); u.uodega.forEach((n, i) => n.rotation.y = (i < 5 ? u.lenk : 0) + Math.sin(uf - i * .6) * (.15 + s * .12)); u.k.position.y += Math.sin(uf * .5) * .12 * s;
}
