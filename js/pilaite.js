// Karalienių pilaitės: kiekvienoje karalystėje iš kitokių „plytų“. Priekis atviras, kad lengvai įeitume, o sostas stovi po stogeliu.
const PILAITE = { spindulys: 13.8, vartuKampas: 2.62, sienosAukstis: 3.7, lygu: 17 }; // spindulys, kur stovi vartų bokštai (kampas nuo galo), sienos aukštis, kiek aplink lygios žemės
const PILIU_ISVAIZDA = {
  ledas:   { plytos: [0xa9cfe6, 0xc4e2f2, 0x8dbbd8], stogas: [0x2f6fae, 0x3f86c8], sviesa: 0x8fe4ff, vidus: 0x4f9fd0, takas: 0x24508f, apvadas: 0xd9a441, veliava: 0x2c6fc0, tarpas: .03 },
  ugnis:   { plytos: [0x3a2a30, 0x4a343a, 0x2c2026], stogas: [0xc22618, 0xe2481a], sviesa: 0xffb52e, vidus: 0xff5a14, takas: 0x8f1a12, apvadas: 0xffa51f, veliava: 0xff7a1f, tarpas: .09 },
  vanduo:  { plytos: [0xf3dca0, 0xe8c98a, 0xffe9be], stogas: [0xff7f8e, 0xff9fb0], sviesa: 0x9ff5ff, vidus: 0xd9b878, takas: 0x0c8f9c, apvadas: 0xfff3dc, veliava: 0x18a3b4, tarpas: .02 },
  augalai: { plytos: [0x8a5f3a, 0x7a5232, 0x9a6d44], stogas: [0x3b9440, 0x74c24a], sviesa: 0xfff08a, vidus: 0x4a3220, takas: 0x5fa83c, apvadas: 0xff7fb8, veliava: 0xff7fb8, tarpas: .03 },
  vejas:   { plytos: [0xffffff, 0xf1ecff, 0xe3dcff], stogas: [0xffc933, 0xffd968], sviesa: 0xffe9a0, vidus: 0xe3dcff, takas: 0xb9a8f0, apvadas: 0xffc933, veliava: 0x8fb8ff, tarpas: 0 }
};
let pilaite = null;

// Sudeda daug mažų formų į vieną, kad telefonas pieštų greitai
function lydinys(lapuota) { // lapuota – kurios spalvos kamuoliukus pakeičia tikri lapai
  const dalys = { m: [], s: [], k: [] }, lapai = [], o = new THREE.Object3D(), c = new THREE.Color();
  return {
    dek(forma, sp, x, y, z, sx, sy = sx, sz = sx, rx = 0, ry = 0, rz = 0, kur = 'm') { o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); o.scale.set(sx, sy, sz); o.updateMatrix(); if (lapuota && forma === 'rut' && lapuota.includes(sp)) return void lapai.push(o.matrix.clone()); const g = (typeof forma === 'string' ? FORMOS[forma] : forma), q = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(o.matrix); dalys[kur].push([q, sp]); },
    sukurk(tevas, med) {
      if (lapai.length) { const p = lapuPav('miskas', MISKO_ZALIA), q = new THREE.InstancedMesh(nulipdyk('stogoLapai', () => lapijosForma(31, [[0, 0, 0, 1, .9]], telefonas ? 20 : 34, .36)), lapuMedziaga(p, {}, .01), lapai.length); lapai.forEach((m, i) => q.setMatrixAt(i, m)); q.castShadow = q.receiveShadow = true; q.customDepthMaterial = lapuSeselis(p); q.frustumCulled = false; tevas.add(q); }
      for (const k in dalys) { if (!dalys[k].length) continue; const n = dalys[k].reduce((a, [g]) => a + g.attributes.position.count, 0), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3); let i = 0;
        for (const [g, sp] of dalys[k]) { P.set(g.attributes.position.array, i * 3); N.set(g.attributes.normal.array, i * 3); c.set(sp); for (let j = 0; j < g.attributes.position.count; j++) c.toArray(C, (i + j) * 3); i += g.attributes.position.count; g.dispose(); }
        const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(N, 3)); G.setAttribute('color', new THREE.BufferAttribute(C, 3)); const m = new THREE.Mesh(G, med[k]); m.castShadow = k === 'm'; m.receiveShadow = k !== 's'; tevas.add(m); pilaite.formos.push(G); }
    }
  };
}

function kurkPilaite(kar) {
  const I = PILIU_ISVAIZDA[kar], V = KARALIENES_VIETA, y0 = aukstis(V.x, V.z), R = PILAITE.spindulys, a = atsitiktinis(kar.length * 31 + 7), tk = grazu(kar), ren = l => l[Math.floor(a() * l.length)];
  const med = { m: tk ? tikra({ augalai: 'zieve', vejas: 'debesis' }[kar] || 'uola', { vertexColors: true, t: .5, n: .8, a: .7, ...(kar === 'ledas' ? { sn: .32, per: .12, roughness: .5, envMapIntensity: .9 } : { roughness: .85, envMapIntensity: .5 }) }) : medziaga(0xffffff, { vertexColors: true }), s: new THREE.MeshBasicMaterial({ vertexColors: true }), k: new THREE.MeshLambertMaterial({ vertexColors: true }) };
  pilaite = { gabalai: [], veliavos: [], formos: [], x: V.x, z: V.z, y: y0 };
  const gabalas = (x, z, r, h, f) => { const g = new THREE.Group(), L = lydinys(tk && kar === 'augalai' ? I.stogas : null); f(L); L.sukurk(g, med); pasaulis.grupe.add(g); pilaite.gabalai.push({ g, x, z, r, h: y0 + h }); return g; };
  const vieta = (k, r = R) => [V.x + Math.sin(k) * r, V.z + Math.cos(k) * r];
  const plyta = (L, x, y, z, w, h, d, ry) => { // viena plyta: ledo luitas, bazaltas, smiltainis, rąstas arba debesėlis
    const sp = ren(I.plytos), t = I.tarpas;
    if (kar === 'vejas') L.dek('rut', sp, x, y, z, w * .72, h * .78, d * .85, 0, ry); else if (kar === 'augalai') L.dek('cil', sp, x, y, z, d * .5, w * 1.02, d * .5, 0, ry, 1.571);
    else L.dek('kub', sp, x, y, z, w - t, h - t, d * (.94 + a() * .14), 0, ry + (a() - .5) * .05);
  };
  const lapai = (L, x, y, z, r, n) => { for (let i = 0; i < n; i++) { const k = a() * 6.283, q = r * (.55 + a() * .5); L.dek('rut', ren(I.stogas), x + Math.sin(k) * q, y + (a() - .5) * r * .8, z + Math.cos(k) * q, .5 + a() * .35, .42, .5 + a() * .3); if (a() < .5) L.dek('rut', ren([0xff7fb8, 0xffd93b, 0xffffff]), x + Math.sin(k) * (q + .45), y + .2 + (a() - .5) * r * .6, z + Math.cos(k) * (q + .45), .16); } };
  const smaile = (L, x, y, z, r, h) => { // bokšto stogas
    if (kar === 'vanduo') for (let i = 0; i < 7; i++) { const f = i / 7, rr = r * 1.12 * (1 - f * .9); L.dek('rut', I.stogas[i % 2], x + Math.sin(i * 1.3) * .1, y + f * h * .95, z + Math.cos(i * 1.3) * .1, rr, h * .12, rr); } // kriauklė
    else if (kar === 'augalai') { for (let e = 0; e < 4; e++) { const rr = r * (1.25 - e * .28); for (let i = 0; i < 7 - e; i++) { const k = i / (7 - e) * 6.283 + e; L.dek('rut', ren(I.stogas), x + Math.sin(k) * rr * .62, y + e * h * .2, z + Math.cos(k) * rr * .62, rr * .55, h * .17, rr * .55); } } lapai(L, x, y + h * .2, z, r * .9, 4); }
    else { L.dek('kug', I.stogas[0], x, y + h / 2 - .1, z, r * 1.24, h, r * 1.24); for (let i = 1; i < 4; i++) { const f = i / 4; L.dek('cil', I.stogas[1], x, y + h * f - .1, z, r * 1.24 * (1 - f) + .07, .1, r * 1.24 * (1 - f) + .07); } L.dek('rut', I.apvadas, x, y + h, z, .17); }
    if (tk && kar === 'ledas') for (let i = 0; i < 5; i++) { const k = i * 1.257; L.dek(kristaloForma.index ? kristaloForma : kristaloForma, 0xdff4ff, x + Math.sin(k) * r * 1.12, y - .2, z + Math.cos(k) * r * 1.12, .22, 1, .22); }
  };
  const bokstas = (k, r, h, stogoH, rr = R) => {
    const [x, z] = vieta(k, rr); pasaulis.kliutys.push({ x, z, r: r + .15 });
    gabalas(x, z, r * 1.2, h + stogoH, L => {
      const eil = .78, n = Math.max(7, Math.round(r * 5)), w = 2 * r * Math.sin(Math.PI / n) * 1.06;
      L.dek('cil', I.vidus, x, y0 + h / 2 - .6, z, r * .84, h + 1, r * .84, 0, 0, 0, kar === 'ugnis' ? 's' : 'm');
      for (let e = -1; e * eil < h; e++) for (let i = 0; i < n; i++) { const q = (i + (e & 1) * .5) / n * 6.283, b = r * (e < 1 ? 1.06 : .97) + (a() - .5) * .05; plyta(L, x + Math.sin(q) * b, y0 + (e + .5) * eil, z + Math.cos(q) * b, w, eil, .5, q); }
      L.dek('cil', I.apvadas, x, y0 + h + .02, z, r * 1.17, .24, r * 1.17); if (kar !== 'vejas' && kar !== 'augalai') for (let i = 0; i < n; i += 1) if (i % 2) { const q = i / n * 6.283; L.dek('kub', ren(I.plytos), x + Math.sin(q) * r * 1.1, y0 + h + .42, z + Math.cos(q) * r * 1.1, w * .9, .62, .34, 0, q); }
      const i0 = Math.atan2(V.x - x, V.z - z - 7); for (const [yy, dq] of [[h * .5, 0], [h * .78, .55], [h * .78, -.55]]) { const q = i0 + dq, wx = x + Math.sin(q) * (r * 1.14), wz = z + Math.cos(q) * (r * 1.14); L.dek('kub', I.apvadas, wx, y0 + yy, wz, .62, 1.12, .2, 0, q); L.dek('kub', I.sviesa, wx + Math.sin(q) * .06, y0 + yy, wz + Math.cos(q) * .06, .4, .88, .2, 0, q, 0, 's'); } // šviečiantys langeliai
      smaile(L, x, y0 + h + (kar === 'vejas' || kar === 'augalai' ? .3 : .55), z, r, stogoH);
      if (kar === 'augalai') lapai(L, x, y0 + .5, z, r + .5, 5);
    });
    const f = new THREE.Group(), vm = new THREE.MeshLambertMaterial({ color: I.veliava, side: THREE.DoubleSide, emissive: I.veliava, emissiveIntensity: .25 }); f.position.set(x, y0 + h + stogoH + .3, z); dalis(f, 'cil', medziaga(I.apvadas), 0, .5, 0, .05, 1.9, .05);
    const aud = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .8, 6, 1).translate(.75, 0, 0), vm); aud.position.y = 1; f.add(aud); pilaite.formos.push(aud.geometry); pilaite.gabalai[pilaite.gabalai.length - 1].g.add(f); pilaite.veliavos.push(aud);
  };
  const siena = (k1, k2) => { // lenkta siena su dantimis, suskirstyta gabalais, kad neužstotų vaizdo
    const dal = Math.max(1, Math.round(Math.abs(k2 - k1) * R / 4.2));
    for (let d = 0; d < dal; d++) { const p = k1 + (k2 - k1) * d / dal, q = k1 + (k2 - k1) * (d + 1) / dal, [mx, mz] = vieta((p + q) / 2), n = 4, h = PILAITE.sienosAukstis;
      gabalas(mx, mz, 2.2, h + 1, L => { for (let e = -1; e * .74 < h; e++) for (let i = 0; i < n; i++) { const t = p + (q - p) * (i + .5 + (e & 1 ? .25 : -.25)) / n, [x, z] = vieta(t); plyta(L, x, y0 + (e + .5) * .74, z, 1.16, .74, .95, t); }
        const [vx, vz] = vieta((p + q) / 2, R + .02); if (kar === 'ugnis') L.dek('kub', I.vidus, vx, y0 + h / 2, vz, 4, h - .3, .55, 0, (p + q) / 2, 0, 's');
        for (let i = 0; i < n; i++) { const t = p + (q - p) * (i + .5) / n, [x, z] = vieta(t); if (kar === 'augalai') L.dek('rut', ren(I.stogas), x, y0 + h + .35, z, .8, .5, .7); else if (kar === 'vejas') L.dek('rut', ren(I.plytos), x, y0 + h + .3, z, .7, .6, .6); else if (i % 2) L.dek('kub', ren(I.plytos), x, y0 + h + .45, z, .8, .7, .8, 0, t); else if (kar === 'vanduo') L.dek('rut', I.stogas[0], x, y0 + h + .25, z, .3); } });
      for (let i = 0; i < 3; i++) { const [x, z] = vieta(p + (q - p) * (i + .5) / 3); pasaulis.kliutys.push({ x, z, r: .95 }); } }
  };
  const G = PILAITE.vartuKampas; bokstas(0, 3, 8.6, 5, R + .6); for (const p of DPI) { bokstas(.42 * p, 1.7, 7, 3.6); bokstas(1.35 * p, 1.8, 5.6, 3.4); bokstas(G * p, 1.75, 6.2, 3.8); siena(.5 * p, 1.24 * p); siena(1.46 * p, (G - .12) * p); }
  // Stogelis virš sosto: kolonos ir skliautas
  gabalas(V.x, V.z + 5.2, 4.4, 9, L => {
    for (const p of DPI) for (const z of [V.z + 2.4, V.z + 7.4]) { const x = V.x + 4.3 * p; L.dek('cil', ren(I.plytos), x, y0 + 3.3, z, .36, 6.8, .36); L.dek('cil', I.apvadas, x, y0 + .25, z, .56, .5, .56); L.dek('cil', I.apvadas, x, y0 + 6.6, z, .58, .4, .58); if (kar === 'augalai') lapai(L, x, y0 + 5.6, z, .7, 4); pasaulis.kliutys.push({ x, z, r: .55 }); }
    for (let i = 0; i < 11; i++) { const q = i / 10 * Math.PI, x = V.x + Math.cos(q) * 4.5, y = y0 + 6.7 + Math.sin(q) * 2; if (kar === 'vejas' || kar === 'augalai') for (let n = 0; n < 4; n++) L.dek('rut', ren(kar === 'vejas' ? I.plytos : I.stogas), x, y, V.z + 2.4 + n * 1.65, .85, .55, 1.05); else L.dek('kub', I.stogas[i % 2], x, y, V.z + 4.9, 1.5, .28, 5.9, 0, 0, Math.cos(q) * -1.1); }
    L.dek('rut', I.sviesa, V.x, y0 + 7.4, V.z + 2.4, .42, .42, .42, 0, 0, 0, 's');
  });
  // Kilimas nuo vartų iki sosto ir žibintai
  gabalas(V.x, V.z - 9, 0, 0, L => { for (let i = 0; i < 12; i++) { const z = V.z - 14.6 + i * 1; L.dek('kub', i % 2 ? I.takas : ren([I.takas]), V.x, y0 + .03, z, 3, .1, 1.01, 0, 0, 0, 'k'); for (const p of DPI) L.dek('kub', I.apvadas, V.x + 1.6 * p, y0 + .05, z, .2, .12, 1.01, 0, 0, 0, 'k'); } for (const p of DPI) for (const z of [-11, -6.2]) { const x = V.x + 2.7 * p; L.dek('cil', I.apvadas, x, y0 + .9, V.z + z, .09, 1.8, .09); L.dek('rut', I.sviesa, x, y0 + 2, V.z + z, .28, .34, .28, 0, 0, 0, 's'); } });
  pilaite.gabalai.pop();
}
const pilaitesVartai = () => ({ x: KARALIENES_VIETA.x, z: KARALIENES_VIETA.z - PILAITE.spindulys - 1 });
const uzSienos = v => pilaite && atstumas(v, KARALIENES_VIETA) > PILAITE.spindulys - 2 && !(Math.abs(v.x - KARALIENES_VIETA.x) < 4 && v.z < KARALIENES_VIETA.z); // ar karalienę nuo mūsų skiria siena

function rodykPilaite() {
  if (!pilaite) return; pilaite.veliavos.forEach((v, n) => { const P = v.geometry.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i); P.setZ(i, Math.sin(laikas * 5 + n - x * 3) * .16 * x); } P.needsUpdate = true; v.rotation.y = .5 + Math.sin(laikas * .6 + n) * .25; });
  const v = zaidejas.kas, K = kamera.position, y = v.o.position.y + 1.4, dx = v.x - K.x, dz = v.z - K.z, L = dx * dx + dz * dz || 1;
  for (const g of pilaite.gabalai) { // kas atsistoja tarp kameros ir mūsų, to neberodome
    const t = Math.max(0, Math.min(1, ((g.x - K.x) * dx + (g.z - K.z) * dz) / L)), d = Math.hypot(K.x + dx * t - g.x, K.z + dz * t - g.z); g.g.visible = !(vyksta && t < .97 && d < g.r + .5 && K.y + (y - K.y) * t < g.h);
  }
}
