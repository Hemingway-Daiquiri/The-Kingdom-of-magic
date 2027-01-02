// Vandens lyderio rūbas: mėlynas žvynų kostiumas, kriauklių ir koralų šarvai, perlų vėrinys ir pelekų skraistė.
function jurosKostiumas({ PA, PT }, K, lastele) {
  return lipdyk([kaps(0, [0, 1.74, 0], [0, 1.36, 0], .17, .145, PA, .08), elips(0, 0, 1.68, .03, .225, .2, .155, PA, .08), elips(0, 0, 1.82, -.01, .2, .1, .115, PA, .08), kaps(0, [0, 1.34, 0], [0, 1.06, 0], .15, .17, PA, .08), kaps(0, [0, 1.86, 0], [0, 1.95, .005], .1, .088, PA, .04),
    ...DPI.flatMap((p, i) => [kaps(2 + i, [.095 * p, 1.06, 0], [.112 * p, .6, 0], .135, .088, PA, .06), elips(4 + i, .25 * p, 1.79, 0, .105, .1, .105, PA, .07), kaps(4 + i, [.27 * p, 1.78, 0], [.355 * p, 1.5, -.02], .088, .07, PA, .05), kaps(8 + i, [.355 * p, 1.5, -.02], [.41 * p, 1.22, .085], .071, .062, PA, .04)])], K, lastele, [[0, 1.3, 0, .17, PT, .6], ...DPI.flatMap(p => [[.2 * p, 1.5, 0, .1, PT, .7], [.1 * p, .95, .1, .14, PT, .4]])]);
}
function jurosSarvai({ KA, KO }, K, lastele) { // perlo ir koralo spalvos dalys
  const AU = 0xe0aa4c, f = [];
  for (const [i, p] of DPI.entries()) { // antpečiai – kriauklės iš šešių briaunelių
    for (let n = 0; n < 6; n++) { const a = -1.25 + n * .5; f.push(kaps(4 + i, [.2 * p, 1.9, 0], [(.2 + .23 * Math.cos(a * .6)) * p, 1.9 - .085 - .04 * Math.cos(a), Math.sin(a) * .19], .024, .038, n % 2 ? KO : KA, .004)); }
    f.push(elips(4 + i, .2 * p, 1.9, 0, .045, .035, .05, AU, .01));
    f.push(ziedas(8 + i, .411 * p, 1.215, .087, .066, .066, .02, AU, .01)); for (let n = 0; n < 5; n++) { const a = -1.2 + n * .6; f.push(kaps(8 + i, [(.4 + .066 * Math.cos(a)) * p, 1.235, .08 + Math.sin(a) * .066], [(.372 + .105 * Math.cos(a)) * p, 1.37, .035 + Math.sin(a) * .095], .02, .011, n % 2 ? KO : KA, .01)); } // rankogaliai
    f.push(ziedas(6 + i, .115 * p, .55, -.005, .09, .09, .022, AU, .01)); for (let n = 0; n < 5; n++) { const a = -.9 + n * .45; f.push(kaps(6 + i, [.115 * p + Math.sin(a) * .09, .54, Math.cos(a) * .09], [.115 * p + Math.sin(a) * .12, .645 - Math.abs(n - 2) * .02, Math.cos(a) * .118], .022, .013, n % 2 ? KO : KA, .01)); } // antkeliai
  }
  for (let n = 0; n < 7; n++) { const a = (n - 3) * .36; f.push(kaps(0, [0, 1.5, .175], [Math.sin(a) * .155, 1.5 + Math.cos(a) * .165, .187 - Math.abs(a) * .045], .018, .032, n % 2 ? KO : KA, .01)); } f.push(elips(0, 0, 1.495, .19, .034, .028, .024, AU, .01)); // kriauklė ant krūtinės
  for (let n = 0; n < 13; n++) { const a = n * .4833; f.push(elips(0, Math.sin(a) * .128, 1.895 - Math.cos(a) * .02, .01 + Math.cos(a) * .128, .024, .024, .024, 0xfffaf0, .004)); } // perlai
  for (const [kiek, ilgis, r, sp] of [[13, .47, .2, 0x12808f], [13, .25, .228, KO]]) for (let n = 0; n < kiek; n++) { // sijonas iš dviejų eilių bangų
    const a = (n + (ilgis > .4 ? .5 : 0)) / kiek * 6.2832, x = Math.sin(a), z = Math.cos(a), b = Math.abs(x) < .24 ? 0 : x < 0 ? 2 : 3, c = sp; f.push(kaps(0, [x * .165, 1.3, z * .165], [x * r, 1.17, z * r], .03, .04, c, .005), kaps(b, [x * r, 1.17, z * r], [x * (r + .05), 1.3 - ilgis, z * (r + .05)], .04, .008, c, .005));
  }
  return lipdyk(f, K, lastele);
}
function jurosSkraiste(k, tamsus) { // persišviečianti skraistė kaip rajos pelekai
  const s = sanaris(k, 0, 1.86, -.12), geo = nulipdyk('jSkraiste', () => { const N = 24, M = 16, v = [], c = [], id = [], A = new THREE.Color(0x1b3f8c), B = new THREE.Color(0x6fe0dc), C = new THREE.Color(0xf0714f); for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const u = i / N * 2 - 1, t = j / M, kr = Math.abs(Math.cos(u * 7.85)) * .1, pl = .2 + .2 * t + .05 * Math.sin(t * 3.1), y = -t * (1.12 - .2 * u * u - kr * 1.1); v.push(u * pl, y + (1 - t) * .03 * (1 - u * u), -.05 - t * .16 - Math.cos(u * 15.7) * .024 * t + u * u * .11); SP.copy(A).lerp(B, t * .8 + (Math.cos(u * 15.7) > .8 ? .2 : 0)); if (t > .93) SP.copy(C); c.push(SP.r, SP.g, SP.b); if (j < M && i < N) { const q = j * (N + 1) + i; id.push(q, q + N + 1, q + 1, q + 1, q + N + 1, q + N + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(id); g.computeVertexNormals(); return g; });
  const o = new THREE.Mesh(geo, tikra('odine', { spalva: atspalvis(tamsus), vertexColors: true, side: THREE.DoubleSide, t: 1.6, n: .35, a: .5, roughness: .28, envMapIntensity: 1 })); o.castShadow = true; s.add(o); return s;
}
