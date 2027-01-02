// Vandens lyderio apranga (vaikų prašymu): šviesiai mėlyni šarvai, laisvos mėlynos kelnės, rankoje trišakis, skydo nėra.
// Ankstesnis violetinis rūbas pagal piešinį liko istorijoje (commit a29c6d4).
const JURA = { sarvai: 0x62b4ee, krastas: 0xe4f5ff, gilus: 0x2f78c8, marskiniai: 0x1c3a80, kelnes: 0x3f82dc, klostes: 0x1f4fa6, batai: 0x19305f, padas: 0x0c1428 };

function jurosMarskiniai(K, lastele) { // tamsiai mėlyni marškiniai po šarvais
  const M = JURA.marskiniai; return lipdyk([kaps(0, [0, 1.72, 0], [0, 1.45, 0], .14, .11, M, .08), elips(0, 0, 1.69, .005, .218, .17, .128, M, .08), elips(0, 0, 1.825, -.012, .2, .07, .092, M, .08), 
    ...DPI.flatMap((p, i) => [kaps(0, [.04 * p, 1.92, -.02], [.19 * p, 1.84, -.015], .04, .055, M, .06), elips(4 + i, .275 * p, 1.785, 0, .1, .1, .1, M, .05), kaps(4 + i, [.285 * p, 1.76, 0], [.338 * p, 1.56, -.014], .088, .078, M, .04), ziedas(4 + i, .338 * p, 1.55, -.014, .07, .07, .014, JURA.klostes, .01)])], K, lastele);
}
function jurosKelnes(K, lastele) { // laisvos: plačios klešnės su klostėmis, krenta ant batų
  const M = JURA.kelnes, S = JURA.klostes; return lipdyk([kaps(0, [0, 1.22, 0], [0, 1.1, 0], .122, .14, M, .06), ...DPI.flatMap((p, i) => { const X = .142 * p; return [kaps(2 + i, [.1 * p, 1.05, 0], [X, .66, .004], .112, .112, M, .02), kaps(6 + i, [X, .62, .004], [X, .36, -.002], .11, .116, M, .02), elips(6 + i, X, .325, .004, .126, .05, .134, M, .03),
    ...[[.93, .5], [.79, -.6], [.67, .6]].map(([y, q], n) => kaps(n < 2 ? 2 + i : 6 + i, [.07 * p, y + q * .06, .088], [.19 * p, y - q * .06, .084], .012, .022, M, .03)), ...[[.53, -.5], [.42, .5]].map(([y, q]) => kaps(6 + i, [.09 * p, y + q * .06, .092], [.195 * p, y - q * .06, .086], .012, .022, M, .03)),
    ...[.9, 2.2, 3.6, 4.7, 5.7].map(a => kaps(6 + i, [X + Math.cos(a) * .108, .5, Math.sin(a) * .11], [X + Math.cos(a) * .118, .31, Math.sin(a) * .124], .01, .018, M, .018)), kaps(2 + i, [.205 * p, 1.02, 0], [.254 * p, .64, 0], .016, .016, S, .008), kaps(6 + i, [.252 * p, .62, 0], [.262 * p, .33, 0], .016, .016, S, .008)]; })], K, lastele);
}
function jurosBatai(K, lastele) { // tamsiai mėlyni batai
  const B = JURA.batai; return lipdyk(DPI.flatMap((p, i) => { const X = .12 * p, b = 6 + i; return [kaps(b, [X, .33, -.008], [X, .13, -.012], .085, .07, B, .03), elips(b, X, .088, -.01, .072, .072, .086, B, .04), elips(b, X, .088, .09, .068, .052, .14, B, .05), elips(b, X, .076, .185, .061, .042, .09, B, .03), elips(b, X, .022, .15, .078, .022, .138, JURA.padas, .004), elips(b, X, .024, .03, .066, .02, .12, JURA.padas, .004), kaps(b, [X, .04, -.055], [X, .012, -.055], .067, .067, JURA.padas, .005)]; }), K, lastele);
}
function jurosSarvai(K, lastele) { // šviesiai mėlynos plokštės su baltais krašteliais: platūs pečiai, tiesus liemuo
  const S = JURA.sarvai, B = JURA.krastas, G = JURA.gilus;
  return lipdyk([
    elips(0, 0, 1.7, .006, .245, .2, .163, S, .04), elips(0, 0, 1.815, -.014, .215, .085, .13, S, .05), kaps(0, [0, 1.62, .004], [0, 1.47, .002], .172, .158, S, .05), ...DPI.map(p => elips(0, .1 * p, 1.7, .095, .112, .082, .07, S, .025)), // krūtinšarvis iki pat kaklo
    ziedas(0, 0, 1.885, .002, .098, .096, .02, B, .01), ...DPI.flatMap(p => [kaps(0, [0, 1.57, .158], [.19 * p, 1.635, .1], .016, .016, G, .004)]), kaps(0, [0, 1.8, .112], [0, 1.47, .15], .014, .014, G, .004),
    ...[[1.43, S, .159], [1.37, G, .153], [1.31, S, .157]].map(([y, c, r]) => ziedas(0, 0, y, 0, r - .026, r - .03, .036, c, .008)), ziedas(0, 0, 1.245, 0, .137, .137, .034, B, .008), elips(0, 0, 1.245, .168, .045, .042, .02, G, .006), // liemens juostos ir diržas su sagtimi
    ...DPI.flatMap((p, i) => [elips(4 + i, .29 * p, 1.81, 0, .125, .085, .122, S, .01), ziedas(4 + i, .315 * p, 1.768, 0, .112, .116, .013, B, .008), elips(4 + i, .318 * p, 1.725, 0, .106, .056, .108, G, .01), elips(4 + i, .33 * p, 1.67, -.004, .099, .05, .101, S, .01), // antpečiai
      kaps(8 + i, [.366 * p, 1.46, .002], [.412 * p, 1.23, .078], .072, .058, S, .02), ziedas(8 + i, .366 * p, 1.46, .002, .068, .068, .014, B, .008), ziedas(8 + i, .414 * p, 1.215, .08, .053, .053, .013, B, .008), // rankų apsaugos
      kaps(6 + i, [.12 * p, .3, .012], [.12 * p, .16, .004], .096, .08, S, .02), kaps(6 + i, [.12 * p, .29, .108], [.12 * p, .17, .086], .011, .009, B, .008), elips(6 + i, .12 * p, .115, .12, .07, .05, .11, S, .02), // blauzdų ir pėdų plokštės
      ...[1, -1].flatMap(q => [elips(2 + i, .085 * p, 1.1, .128 * q, .066, .115, .028, S, .01), elips(2 + i, .09 * p, 1.02, .134 * q, .056, .05, .022, B, .006)]), elips(2 + i, .18 * p, 1.11, 0, .03, .115, .1, S, .01), elips(2 + i, .193 * p, 1.02, 0, .026, .05, .085, B, .006)]), // šoninės plokštės prie klubų
    ], K, lastele);
}
function jurosOda(K, lastele) { // lieknos, tvirtos rankos, plaštakos ir kaklas
  return lipdyk([kaps(0, [0, 1.86, -.01], [0, 2.07, 0], .076, .07, 0xffffff, .04), ...DPI.flatMap((p, i) => [kaps(4 + i, [.305 * p, 1.72, 0], [.36 * p, 1.5, -.02], .066, .053, 0xffffff, .04), elips(4 + i, .338 * p, 1.6, .02, .054, .09, .056, 0xffffff, .035), kaps(8 + i, [.36 * p, 1.5, -.02], [.418 * p, 1.2, .085], .056, .04, 0xffffff, .04), elips(8 + i, .378 * p, 1.42, .005, .048, .08, .046, 0xffffff, .03), elips(8 + i, .43 * p, 1.1, .12, .046, .066, .061, 0xffffff, .03), ...[0, 1, 2, 3].map(q => kaps(8 + i, [(.457 - q * .004) * p, 1.07 - q * .012, .168 - q * .037], [.413 * p, 1.02, .157 - q * .032], .019, .0155, 0xffffff, .012)), kaps(8 + i, [.398 * p, 1.12, .153], [.383 * p, 1.055, .193], .019, .0155, 0xffffff, .015)])], K, lastele);
}
function jurosTrisakis(d, tamsus) { // ilgas puošnus trišakis: vidurinis smaigalys ir du lenkti šoniniai; delnas laiko kotą ties z = 0
  const sp = new THREE.Color(atspalvis(tamsus)), M = (c, metalness, r, e = 0) => tikra('odine', { spalva: new THREE.Color(c).multiply(sp), t: 2, n: .1, a: .2, metalness, roughness: r, envMapIntensity: 1.4, ks: .05, emissive: new THREE.Color(e).multiply(sp) });
  const R = [0xd79a22, 0xffc93c, 0x1f4fa6, 0x4fd8ff, 0x0a6ac0, 0x5a3300]; // kotas, ašmenys, rankena, akmuo ir jo švytėjimas, aukso švytėjimas
  const kot = M(R[0], .7, .34), met = M(R[1], .75, .27, R[5]), juo = M(R[2], .2, .5);
  const ak = new THREE.MeshStandardMaterial({ color: new THREE.Color(R[3]).multiply(sp), emissive: R[4], emissiveIntensity: .7, roughness: .12 });
  const dek = (v, f, m, x, y, z, rx = 0) => { const o = new THREE.Mesh(nulipdyk('jt' + v, f), m); o.position.set(x, y, z); o.rotation.x = rx; o.castShadow = true; d.add(o); return o; }, cil = (r1, r2, h) => () => new THREE.CylinderGeometry(r1, r2, h, 14), rut = (r, s) => () => new THREE.SphereGeometry(r, 16, s || 12);
  // ašmenys: taškai [x, z, pusė pločio], paskutinis – smaigalys
  const asmenys = (T, storis = .02) => () => { const c = new THREE.CatmullRomCurve3(T.map(q => new THREE.Vector3(q[0], q[1], q[2]))), N = 26, K = [], D = []; for (let i = 0; i <= N; i++) { const q = c.getPoint(i / N), t = c.getTangent(i / N), l = Math.hypot(t.x, t.y) || 1, w = Math.max(q.z, .001); K.push([q.x - t.y / l * w, q.y + t.x / l * w]); D.unshift([q.x + t.y / l * w, q.y - t.x / l * w]); }
    const s = new THREE.Shape(); [...K, ...D].forEach((q, i) => i ? s.lineTo(...q) : s.moveTo(...q)); return new THREE.ExtrudeGeometry(s, { depth: storis, bevelEnabled: true, bevelSize: .008, bevelThickness: .012, bevelSegments: 2 }).translate(0, 0, -storis / 2).rotateX(1.5708); };
  dek('Kotas', cil(.023, .027, 1.5), kot, 0, 0, .25, 1.5708); for (const z of [-.19, -.11, .11, .19, .8]) dek('Juosta', cil(.034, .034, .024), met, 0, 0, z, 1.5708); dek('Rankena', cil(.029, .029, .2), juo, 0, 0, 0, 1.5708);
  dek('Rutulys', rut(.05), met, 0, 0, -.53); dek('Galas', () => new THREE.ConeGeometry(.034, .15, 12), met, 0, 0, -.63, -1.5708);
  dek('Mova', cil(.036, .06, .16), met, 0, 0, .95, 1.5708);
  dek('Vid', asmenys([[0, 0, .03], [0, .14, .024], [0, .25, .03], [0, .34, .07], [0, .46, .036], [0, .6, .001]]), met, 0, 0, 1.02);
  for (const p of DPI) { dek('Son' + p, asmenys([[0, 0, .034], [.11 * p, -.015, .034], [.19 * p, .07, .032], [.185 * p, .2, .028], [.15 * p, .3, .036], [.165 * p, .46, .001]]), met, 0, 0, 1.03); dek('Uzb' + p, asmenys([[.19 * p, .1, .026], [.245 * p, .06, .02], [.275 * p, -.02, .001]]), met, 0, 0, 1.03); }
  dek('Ziedas', () => new THREE.TorusGeometry(.066, .017, 8, 22).rotateX(1.5708), met, 0, 0, 1.03); dek('Akmuo', () => new THREE.OctahedronGeometry(.07, 1), ak, 0, 0, 1.03);
}
function jurosZenklas(k, tamsus) { // rombas ant krūtinės
  const sp = new THREE.Color(atspalvis(tamsus)), M = (c, kita) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiply(sp), roughness: .2, ...kita }), f = nulipdyk('jtRombas', () => new THREE.OctahedronGeometry(1, 0)); for (const [m, r, z] of [[M(JURA.krastas, { metalness: .3 }), .068, .168], [M(0x2ab0ff, { emissive: 0x0a5ac0, emissiveIntensity: .6 }), .047, .178]]) { const o = new THREE.Mesh(f, m); o.position.set(0, 1.7, z); o.scale.set(r * .78, r, .03); o.castShadow = true; k.add(o); }
}
