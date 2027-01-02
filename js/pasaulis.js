// Karalystės vaizdas: žemė, medžiai, uolos, maistas ir kovos ratai.
const piesejas = (() => {
  try { return new THREE.WebGLRenderer({ canvas: document.getElementById('ekranas'), antialias: true, powerPreference: arTelefone ? 'low-power' : 'default' }); } catch (e) { return null; }
})();
const scena = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(52, 1, .1, 260);
const dangausSviesa = new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.5), saule = new THREE.DirectionalLight(0xfff3dc, 2.1);
saule.castShadow = true; saule.shadow.mapSize.set(1024, 1024); saule.shadow.normalBias = .06;
Object.assign(saule.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 1, far: 110 }); if (arTelefone) Object.assign(saule.shadow.camera, { left: -23, right: 23, top: 23, bottom: -23 }); // telefone šešėliai tik arčiau mūsų
scena.add(dangausSviesa, saule, saule.target); if (arTelefone) scena.add(zondas);
if (piesejas) { piesejas.debug.checkShaderErrors = false; /* tikrinimas sustingdydavo vaizdą */ piesejas.shadowMap.enabled = true; }

const ARENOS = { d: { x: 30, z: 24 }, l: { x: -30, z: 24 } };
const MILZINO_VIETA = { x: 0, z: -36 }; // milžino aikštė kiekvienoje karalystėje
const KARALIENES_VIETA = { x: 0, z: 43, r: 17 }; // karalienės sostas
const RAGANU_VIETA = { x: 0, z: 13 }; // čia kovojame su raganomis
const kovosVieta = t => t === 'r' || t === 't' ? RAGANU_VIETA : t === 'k' ? KARALIENES_VIETA : t === 'm' ? MILZINO_VIETA : ARENOS[t];
const pasaulis = { augmenija: [], aikstes: [...Object.values(ARENOS), KARALIENES_VIETA], grupe: null, kliutys: [], maistas: [], ratai: {}, kar: null };

function atsitiktinis(s) { return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const sklandu = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

const aukstis = (x, z) => grazu(pasaulis.kar) && pasaulis.kar === 'ledas' ? Math.max(zemesAukstis(x, z), -.88) : zemesAukstis(x, z); // ledo karalystėje einame ledo paviršiumi, o ne po juo
function zemesAukstis(x, z) {
  let h = Math.sin(x * .11 + 1) * Math.cos(z * .09) * 1.5 + Math.sin(x * .05 - z * .07) * 1.6 + 1.5;
  let lygu = sklandu((Math.hypot(x, z) - 7) / 9);
  for (const a of pasaulis.aikstes) lygu = Math.min(lygu, sklandu((Math.hypot(x - a.x, z - a.z) - (a.r || SKAICIAI.arenosDydis)) / 8));
  h = 1 + (h - 1) * lygu;
  return h - sklandu((Math.hypot(x, z) - SKAICIAI.pasaulioDydis + 1) / 9) * 6;
}
const arLaisva = (x, z, r = 0) => Math.hypot(x, z) > 9 + r && pasaulis.aikstes.every(a => Math.hypot(x - a.x, z - a.z) > (a.r || SKAICIAI.arenosDydis) + Math.max(3, r * 1.4 + 1)); // r – kokio storio daiktą statome

// Pasodina daug vienodų dalykų vienu ypu, kad žaidimas nelėtėtų
function sodink(vietos, forma, med, y, sx, sy, sz, rx = 0, dx = 0) {
  const o = new THREE.InstancedMesh(FORMOS[forma], med, vietos.length), d = new THREE.Object3D();
  vietos.forEach((v, i) => {
    d.position.set(v.x + dx * v.d * Math.cos(v.r), aukstis(v.x, v.z) + y * v.d, v.z - dx * v.d * Math.sin(v.r));
    d.scale.set(sx * v.d, sy * v.d, sz * v.d); d.rotation.set(rx, v.r, 0); d.updateMatrix(); o.setMatrixAt(i, d.matrix);
  });
  o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; pasaulis.grupe.add(o); pasaulis.augmenija.push(o);
}

function kurkMaista(kar) {
  const g = new THREE.Group(), v = sanaris(g, 0, .7, 0);
  if (grazu(kar)) { kurkTikraMaista(v, kar); g.userData.v = v; return g; }
  if (kar === 'ledas') { const m = medziaga(0x59c4f7, { emissive: 0x0f5a8a }); dalis(v, 'kri', m, 0, 0, 0, .3, .6, .3); dalis(v, 'kri', m, .28, -.18, 0, .16, .34, .16, 0, 0, -.5); }
  if (kar === 'ugnis') { dalis(v, 'kug', medziaga(0xff2a1a, { emissive: 0x7a0a00 }), 0, 0, 0, .25, .95, .25, 2.8); dalis(v, 'cil', medziaga(0x4fbf3a), 0, .5, -.16, .07, .25, .07); }
  if (kar === 'vanduo') { const m = medziaga(0xff9a3c, { emissive: 0x6a2a00 }); dalis(v, 'rut', m, 0, 0, 0, .18, .3, .5); dalis(v, 'kug', m, 0, 0, -.58, .08, .4, .34, 1.57); }
  if (kar === 'augalai') { const m = medziaga(0xf0264e, { emissive: 0x5a0012 }); for (const [x, y] of [[-.2, 0], [.2, 0], [0, .3]]) dalis(v, 'rut', m, x, y, 0, .24); dalis(v, 'rut', medziaga(0x37a837), 0, .56, 0, .24, .07, .24); }
  if (kar === 'vejas') { const m = medziaga(0xffc81f, { emissive: 0x5a3a00 }); for (let i = 0; i < 9; i++) dalis(v, 'rut', m, Math.sin(i * .698) * .34, Math.cos(i * .698) * .34, 0, .15, .15, .07); dalis(v, 'cil', medziaga(0x6b4322), 0, 0, 0, .26, .14, .26, 1.57); dalis(v, 'cil', medziaga(0x4fae4a), 0, -.6, 0, .05, .6, .05); }
  g.userData.v = v; return g;
}
function padekMaista(m, toli = SKAICIAI.pasaulioDydis - 6) {
  let x, z;
  if (m.derlius) { const r = 2 + Math.random() * 8.5, k = Math.random() * 6.283; x = MILZINO_VIETA.x + Math.cos(k) * r; z = MILZINO_VIETA.z + Math.sin(k) * r; } // derliaus uogos auga milžino vietoje
  else do { const r = 8 + Math.random() * (toli - 8), k = Math.random() * 6.283; x = Math.cos(k) * r; z = Math.sin(k) * r; }
  while (!arLaisva(x, z) || pasaulis.kliutys.some(t => Math.hypot(t.x - x, t.z - z) < t.r + 1));
  m.x = x; m.z = z; m.laukia = 0; m.o.visible = true; m.o.position.set(x, aukstis(x, z), z);
}

function kurkPasauli(kar) {
  if (pasaulis.grupe) { scena.remove(pasaulis.grupe); paleiskPasauli(pasaulis.grupe); }
  pasaulis.aikstes = kar === 'blogis' ? [{ ...RAGANU_VIETA, r: 14 }, { x: 0, z: 42, r: 12 }, BLOGIO_ISEJIMAS] : kar === 'geris' ? [{ x: 0, z: 26, r: 14 }, { x: 0, z: 45, r: 10 }, { x: 0, z: -10, r: 9 }, { ...SCENA, r: 12 }, ...GERIO_VARTAI] : [...Object.values(ARENOS), KARALIENES_VIETA, ...VARTU_VIETOS, MILZINO_VIETA];
  const s = KARALYSTES[kar], g = pasaulis.grupe = new THREE.Group(), R = SKAICIAI.pasaulioDydis;
  scena.add(g); pasaulis.kar = kar; pasaulis.kliutys = []; pasaulis.augmenija = []; pasaulis.maistas = []; pasaulis.ratai = {};
  scena.background = new THREE.Color(s.dangus); scena.fog = new THREE.Fog(s.dangus, 55, 135);

  if (!grazu(kar) && kar !== 'vanduo') {
  const zf = new THREE.PlaneGeometry(R * 2 + 24, R * 2 + 24, 76, 76).toNonIndexed(); zf.rotateX(-Math.PI / 2);
  const p = zf.attributes.position, sp = new Float32Array(p.count * 3), c1 = new THREE.Color(s.zeme), c2 = new THREE.Color(s.zeme2), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) p.setY(i, aukstis(p.getX(i), p.getZ(i)));
  for (let i = 0; i < p.count; i += 3) {
    const x = p.getX(i), z = p.getZ(i); c.lerpColors(c1, c2, Math.min(1, Math.max(0, .45 + Math.sin(x * .21) * Math.cos(z * .17) * .5 + Math.sin(i * 12.9) * .09)));
    for (let j = 0; j < 3; j++) c.toArray(sp, (i + j) * 3);
  }
  zf.setAttribute('color', new THREE.BufferAttribute(sp, 3)); zf.computeVertexNormals();
  const zeme = new THREE.Mesh(zf, new THREE.MeshLambertMaterial({ vertexColors: true })); zeme.receiveShadow = true; g.add(zeme);
  const jura = new THREE.Mesh(new THREE.CircleGeometry(230, 40), new THREE.MeshLambertMaterial({ color: s.jura, emissive: kar === 'ugnis' ? 0xc23000 : 0, transparent: true, opacity: .82 }));
  jura.rotation.x = -Math.PI / 2; jura.position.y = -.9; g.add(jura); pasaulis.jura = jura;
  }

  const a = atsitiktinis({ ledas: 11, ugnis: 23, vanduo: 37, augalai: 51, blogis: 67, vejas: 83, geris: 97 }[kar]);
  const vietos = (n, r) => { const v = []; let b = 0; while (v.length < n && b++ < 3000) {
    const k = a() * 6.283, d = Math.sqrt(a()) * (R - 3), x = Math.cos(k) * d, z = Math.sin(k) * d;
    if (kar === 'augalai' && Math.abs(x) < 9 && z < 0) continue; // takas pas milžiną
    if (kar === 'blogis' && z > 22) continue; // čia siena ir pilis
    if (kar === 'geris' && (Math.abs(z - GERIO_SIENA) < 5 || z > 38 && Math.abs(x) < 18)) continue;
    if (!arLaisva(x, z, r) || pasaulis.kliutys.some(t => Math.hypot(t.x - x, t.z - z) < t.r + r + 1.6)) continue;
    const t = { x, z, d: .8 + a() * .6, r: a() * 6.283 }; v.push(t); if (r) pasaulis.kliutys.push({ x, z, r: r * t.d }); } return v; };

  if (grazu(kar)) ZEMES[kar](g, vietos); // nauja išvaizda
  else if (kar === 'ledas') {
    const m = vietos(75, .7), kr = vietos(34, .8), pu = vietos(40, 0), sn = medziaga(0xffffff), eg = medziaga(0x3f8a86);
    sodink(m, 'cil', medziaga(0x6b4a3a), .6, .25, 1.4, .25);
    [[1.9, 1.6, 2], [3, 1.25, 1.7], [4, .85, 1.5]].forEach(([y, r, h]) => { sodink(m, 'kug', eg, y, r, h, r); sodink(m, 'kug', sn, y + h * .24, r * .62, h * .56, r * .62); });
    const led = medziaga(0x7fd0f7, { emissive: 0x124a70 }); sodink(kr, 'kri', led, .9, .55, 2, .55); sodink(kr, 'kri', led, .5, .4, 1.2, .4, .4, .7);
    sodink(pu, 'rut', sn, 0, 1.3, .5, 1);
  } else if (kar === 'ugnis') {
    const u = vietos(55, .9), m = vietos(34, .4), l = vietos(40, 0), ak = medziaga(0x33222a), zar = medziaga(0xff6a1a, { emissive: 0xd63a00 });
    sodink(u, 'kug', ak, 1.3, 1.3, 3.2, 1.2); sodink(u, 'kug', zar, 2.75, .42, .75, .4); sodink(u, 'kug', ak, .6, .8, 1.7, .8, .2, 1.1);
    sodink(m, 'cil', ak, 1.3, .17, 2.6, .17); sodink(m, 'kug', ak, 2.5, .13, 1.7, .13, .8); sodink(m, 'kug', ak, 2.3, .13, 1.6, .13, -.8);
    sodink(l, 'cil', zar, .03, 1.3, .12, .9);
  } else if (kar === 'vanduo') { kurkPovandeni(g, vietos);
  } else if (kar === 'vejas') { // sala virš debesų
    const m = vietos(48, .5), dm = vietos(26, 0), ge = vietos(120, 0), b = medziaga(0xffffff), b2 = medziaga(0xe3dcff), b3 = medziaga(0xffdfee), zl = medziaga(0x6fc0a0);
    sodink(m, 'cil', medziaga(0xb79a86), 1.3, .2, 2.8, .2); sodink(m, 'rut', b, 3.2, 1.1, .8, 1.05); sodink(m, 'rut', b2, 3, .75, .6, .75, 0, .85); sodink(m, 'rut', b3, 3.8, .7, .55, .7, 0, .25); // debesų medžiai
    sodink(dm, 'rut', b, .15, 1.3, .5, .9); sodink(dm, 'rut', b2, .3, .8, .5, .7, 0, .9);
    sodink(ge, 'cil', zl, .25, .04, .6, .04); sodink(ge.filter((_, i) => i % 2), 'rut', b, .62, .2, .2, .2); sodink(ge.filter((_, i) => !(i % 2)), 'rut', medziaga(0xc3a8ff), .6, .17, .13, .17); // pienių pūkai
    const jd = Array.from({ length: 70 }, (_, i) => ({ x: Math.cos(i * .9) * (70 + i % 5 * 7), z: Math.sin(i * .9) * (70 + i % 5 * 7), d: 1 + i % 4 * .3, r: i })); sodink(jd, 'rut', b, 3, 6, 2.2, 5); sodink(jd, 'rut', b2, 2.5, 4.5, 2, 4, 0, 4);
  } else if (kar === 'geris') { // žydintis sodas
    const m = vietos(46, .6), kr = vietos(30, .5), ge = vietos(150, 0), l1 = medziaga(0x5fb84f), l2 = medziaga(0x8ad66a), ob = medziaga(0xff5a5a);
    sodink(m, 'cil', medziaga(0x9a6b42), 1, .26, 2.2, .26); sodink(m, 'rut', l1, 2.9, 1.3, 1.15, 1.3); sodink(m, 'rut', l2, 3.7, .9, .8, .9, 0, .3); for (const [y, d] of [[2.6, 1.15], [3.2, -1.1], [2.9, 1]]) sodink(m.map(t => ({ ...t, r: t.r + y * 3 })), 'rut', ob, y, .17, .17, .17, 0, d); // obelys
    sodink(kr, 'rut', l2, .35, .9, .7, .9); sodink(kr, 'rut', medziaga(0xffffff), .75, .5, .3, .5);
    sodink(ge, 'cil', l1, .25, .04, .6, .04); [0xff7fb8, 0xffd93b, 0xffffff, 0x8f9bff].forEach((c, n) => sodink(ge.filter((_, i) => i % 4 === n), 'rut', medziaga(c), .6, .2, .12, .2));
  } else if (kar === 'blogis') {
    const m = vietos(50, .5), kr = vietos(26, .7), gr = vietos(60, 0), ak = medziaga(0x1f182c), vio = medziaga(0xa04cff, { emissive: 0x4a1490 }), gb = medziaga(0x6dff8a, { emissive: 0x1f8a3a });
    sodink(m, 'cil', ak, 1.6, .24, 3.4, .24); sodink(m, 'kug', ak, 3.3, .16, 2.6, .16, .9); sodink(m, 'kug', ak, 3, .16, 2.3, .16, -.8); sodink(m, 'kug', ak, 3.8, .14, 2, .14, .2); // sausi medžiai
    if (pas.taika) { const z1 = medziaga(0xff9ecb), z2 = medziaga(0xfff0a0); sodink(m, 'rut', z1, 3.7, 1.5, 1.1, 1.5); sodink(m, 'rut', medziaga(0xffc4e0), 4.5, .9, .8, .9); sodink(vietos(120, 0), 'rut', z2, .3, .22, .18, .22); } // medžiai pražysta
    sodink(kr, 'kri', vio, 1, .5, 2, .5); sodink(kr, 'kri', vio, .6, .35, 1.2, .35, .4, .7);
    sodink(gr, 'cil', medziaga(0xcfc6dd), .25, .1, .6, .1); sodink(gr, 'rut', gb, .6, .38, .2, .38); // šviečiantys grybai
  } else {
    const m = vietos(85, .6), kr = vietos(45, .5), ge = vietos(110, 0), l1 = medziaga(0x3b9440), l2 = medziaga(0x5fb748);
    sodink(m, 'cil', medziaga(0x7a5232), 1.1, .32, 2.4, .32); sodink(m, 'rut', l1, 3.2, 1.6, 1.4, 1.6); sodink(m, 'rut', l2, 4.3, 1.1, 1, 1.1, 0, .4); sodink(m, 'rut', l2, 2.9, 1, .9, 1, 0, 1);
    sodink(kr, 'rut', l1, .4, 1, .8, 1); sodink(kr, 'rut', l2, .5, .6, .6, .6, 0, .7);
    sodink(ge, 'cil', l1, .25, .04, .6, .04); sodink(ge.filter((_, i) => i % 2), 'rut', medziaga(0xff7fb8), .6, .2, .12, .2); sodink(ge.filter((_, i) => !(i % 2)), 'rut', medziaga(0xffd93b), .6, .2, .12, .2);
  }
  if (arKaralyste(kar)) for (const [t, v] of Object.entries(ARENOS)) { // kovos ratai: raudonas – drakonų, mėlynas – lyderių
    const spalva = t === 'd' ? 0xe2482d : 0x3a6fe0, r = new THREE.Group(); r.position.set(v.x, aukstis(v.x, v.z), v.z);
    if (grazu(kar)) kurkTikraRata(r, spalva, kar); else {
    const ziedas = new THREE.Mesh(new THREE.TorusGeometry(SKAICIAI.arenosDydis, .3, 6, 48), medziaga(spalva, { emissive: spalva, emissiveIntensity: .35 })); ziedas.rotation.x = Math.PI / 2; r.add(ziedas);
    for (let i = 0; i < 8; i++) { const k = i * .785; dalis(r, 'cil', medziaga(0x4a4258), Math.cos(k) * SKAICIAI.arenosDydis, 1, Math.sin(k) * SKAICIAI.arenosDydis, .4, 2.2, .4); dalis(r, 'kri', ziedas.material, Math.cos(k) * SKAICIAI.arenosDydis, 2.7, Math.sin(k) * SKAICIAI.arenosDydis, .35, .6, .35); }
    }
    const zn = zenklas(t === 'd' ? '🐉' : '⚔️', 4.5); zn.position.y = 7; r.add(zn); g.add(r); pasaulis.ratai[t] = { o: r, zn };
  }
  if (arKaralyste(kar)) for (let i = 0; i < SKAICIAI.maistoPasaulyje; i++) { const m = { o: kurkMaista(kar) }; g.add(m.o); padekMaista(m); pasaulis.maistas.push(m); }
}

function zenklas(tekstas, dydis) { // ore kabantis paveikslėlis
  const c = document.createElement('canvas'); c.width = c.height = 128; const t = c.getContext('2d');
  const pav = new THREE.CanvasTexture(c), piesk = () => { t.clearRect(0, 0, 128, 128); t.font = `104px "${IKONU_SRIFTAS}", sans-serif`; t.textAlign = 'center'; t.textBaseline = 'alphabetic'; t.fillText(tekstas, 64, 99); pav.needsUpdate = true; }; pav.colorSpace = THREE.SRGBColorSpace;
  piesk(); if (!ikonosYra) PAVEIKSLELIAI.push(piesk);
  const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: pav, transparent: true })); o.scale.setScalar(dydis); return o;
}

// Sustabdo prie medžių, uolų ir karalystės krašto
function stumk(v, r) {
  for (const k of pasaulis.kliutys) { if (k.r <= .01) continue; /* atidaryti vartai nebestabdo */ const dx = v.x - k.x, dz = v.z - k.z, d = Math.hypot(dx, dz), m = k.r + r; if (d < m && d > .001) { v.x = k.x + dx / d * m; v.z = k.z + dz / d * m; } }
  const d = Math.hypot(v.x, v.z), R = SKAICIAI.pasaulioDydis - 2; if (d > R) { v.x *= R / d; v.z *= R / d; }
}
