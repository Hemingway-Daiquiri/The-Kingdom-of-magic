// Kitų karalysčių milžinai (pagal vaikų piešinius): kaip atrodo, kuo groja ir kokiu instrumentu juos galima nugalėti.
// Augalų milžinas su gitara – js/milzinas.js; ten ir pati dvikova.
const MILZINAI = {
  augalai: { zenklas: '🎸', garsas: 'gitara', kurk: () => kurkMilzina(), akys: [0xffe27a, .17], aukstis: 9.6, gyvybes: () => SKAICIAI.milzinoGyvybes, lankas: 0x8a5a34,
    mano: { zenklas: '🥁', garsas: 'bugnas', vardas: 'Būgnas', daryti: 'Daryti būgnus', padare: 'Pasidarei būgnus!', su: 'su būgnais', savo: 'savo būgnų', surink: 'Būgnams', liepk: 'Mušk būgną', vel: 'Vėl mušk būgnus!', i: 'Pasidaryk būgnus!', kurk: () => kurkBugnus(), vieta: [0, 1.15, .62], poza: 'bugnas' },
    dalys: ['🪵', '🍃'], dulkes: 0x8fd05a, gabalai: [0x6b4a30, 0x8b8a80, 0x5c9a3c], krito: 'Milžinas subyrėjo!', derlius: 'Žemė pasiėmė milžiną, ir derlius pagerėjo! 🌾🍓', dygsta: '🌱', isaugo: 'Išaugo milžiniukas! Jis nori būti tavo draugas. 💚' },
  ugnis: { zenklas: '🎺', garsas: 'trimitas', kurk: () => ugniesMilzinas(), akys: [0xff2a10, .17], aukstis: 10.4, gyvybes: () => SKAICIAI.ugniesMilzinoGyvybes, lankas: 0x5a2a1c, trenkia: true,
    mano: { zenklas: '🎸', garsas: 'egitara', vardas: 'Gitara', daryti: 'Daryti gitarą', padare: 'Pasidarei elektrinę gitarą!', su: 'su elektrine gitara', savo: 'elektrinės gitaros', surink: 'Elektrinei gitarai', liepk: 'Grok gitara', vel: 'Vėl grok gitara!', i: 'Pasidaryk elektrinę gitarą!', kurk: () => manoGitara(), vieta: [.06, 1.36, .34], poza: 'gitara' },
    dalys: ['🪵', '⚡'], dulkes: 0xffb12a, gabalai: [0x1c1716, 0x2e2420, 0xff5a10], krito: 'Milžinas užgeso!', derlius: 'Žemė pasiėmė milžiną, ir pražydo ugnies gėlės! 🔥🌶️', dygsta: '🔥', isaugo: 'Iš žarijų išaugo ugnies milžiniukas! Jis nori būti tavo draugas. 🔥' },
  ledas: { zenklas: '🎸', garsas: 'egitara', kurk: () => ledoMilzinas(), akys: [0x2f7fe0, .2], aukstis: 10, gyvybes: () => SKAICIAI.milzinoGyvybes, lankas: 0x7fb8e0,
    mano: { zenklas: '🎹', garsas: 'epianinas', vardas: 'Pianinas', daryti: 'Daryti pianiną', padare: 'Pasidarei elektrinį pianiną!', su: 'su elektriniu pianinu', savo: 'elektrinio pianino', surink: 'Elektriniam pianinui', liepk: 'Grok pianinu', vel: 'Vėl grok pianinu!', i: 'Pasidaryk elektrinį pianiną!', kurk: () => kurkPianina(false), vieta: [0, 1.08, .66], poza: 'pianinas' },
    dalys: ['🧊', '⚡'], dulkes: 0xbfe9ff, gabalai: [0xffffff, 0xdcefff, 0x4aa6ea], krito: 'Milžinas ištirpo!', derlius: 'Žemė pasiėmė milžiną, ir išdygo ledo kristalai! ❄️🧊', dygsta: '❄️', isaugo: 'Iš sniego išaugo ledo milžiniukas! Jis nori būti tavo draugas. ❄️' },
  vanduo: { zenklas: '🥁', garsas: 'vbugnas', kurk: () => vandensMilzinas(), akys: [0x12306e, .21], aukstis: 9.4, gyvybes: () => SKAICIAI.milzinoGyvybes, lankas: 0x2a8fa8,
    mano: { zenklas: '🎹', garsas: 'vpianinas', vardas: 'Pianinas', daryti: 'Daryti pianiną', padare: 'Pasidarei vandens pianiną!', su: 'su vandens pianinu', savo: 'vandens pianino', surink: 'Vandens pianinui', liepk: 'Grok pianinu', vel: 'Vėl grok pianinu!', i: 'Pasidaryk vandens pianiną!', kurk: () => kurkPianina(true), vieta: [0, 1.08, .66], poza: 'pianinas' },
    dalys: ['💧', '🐚'], dulkes: 0x8fe6ff, gabalai: [0x8fd0f5, 0x5fb0ea, 0x2c6fd0], krito: 'Milžinas ištiško lašais!', derlius: 'Jūra pasiėmė milžiną, ir užaugo koralai! 🐚🐟', dygsta: '🫧', isaugo: 'Iš lašelių išaugo vandens milžiniukas! Jis nori būti tavo draugas. 🫧' },
  vejas: { zenklas: '🎸', garsas: 'vgitara', kurk: () => vejoMilzinas(), akys: [0x1c2a4a, .15], aukstis: 9.8, gyvybes: () => SKAICIAI.milzinoGyvybes, lankas: 0xc8bcf0,
    mano: { zenklas: '🥁', garsas: 'bugnas', vardas: 'Būgnas', daryti: 'Daryti būgną', padare: 'Pasidarei būgną!', su: 'su būgnu', savo: 'savo būgno', surink: 'Būgnui', liepk: 'Mušk būgną', vel: 'Vėl mušk būgną!', i: 'Pasidaryk būgną!', kurk: () => kurkDebesuBugna(), vieta: [0, 1.02, .66], poza: 'bugnas' },
    dalys: ['☁️', '🪶'], dulkes: 0xe6dcff, gabalai: [0xffffff, 0xe4e8ff, 0xbfd0f2], krito: 'Milžiną išpūtė vėjas!', derlius: 'Dangus pasiėmė milžiną, ir pražydo debesų gėlės! ☁️🌻', dygsta: '☁️', isaugo: 'Iš debesėlio išaugo vėjo milžiniukas! Jis nori būti tavo draugas. ☁️' }
};
const MZ = () => MILZINAI[pasaulis.kar]; // šios karalystės milžinas
const arYraMilzinas = k => !!MILZINAI[k];

// ----- Garsai: kiekvienas instrumentas skamba kitaip -----
const NATOS = [220, 262, 294, 330, 392, 440, 523];
let melodija = 0;
function grok(instrumentas) { // zaidejo instrumentas groja savo melodiją, milžinas – atsitiktines natas
  const i = [0, 2, 3, 4, 3, 2, 5, 4][melodija++ % 8]; if (instrumentas === 'bugnas') return garsas('bugnas'); instrumentoGarsas(instrumentas, i);
}
function instrumentoGarsas(k, i = Math.floor(Math.random() * 5)) {
  if (k === 'gitara') return garsas('gitara' + Math.min(4, i)); if (!garsasOn) return;
  try {
    ga = ga || new (window.AudioContext || window.webkitAudioContext)(); if (ga.state === 'suspended') ga.resume();
    const t = ga.currentTime, f = NATOS[i], S = { // [bangos rūšis, kartai nuo natos, garsumas], kilimas, trukmė, filtras
      trimitas: [[['sawtooth', 1, .11], ['square', 1, .03], ['sawtooth', 2, .03]], .05, .5, 1900], egitara: [[['sawtooth', .5, .08], ['square', .503, .06], ['sawtooth', .75, .05]], .008, .75, 2400],
      epianinas: [[['sine', 1, .17], ['sine', 2, .05], ['triangle', 4, .03]], .005, .7, 5000], vpianinas: [[['sine', 2, .15], ['sine', 4.02, .05]], .006, .8, 4000],
      vbugnas: [[['sine', .4, .34], ['sine', .9, .1]], .005, .4, 900], vgitara: [[['triangle', 1, .13], ['sine', 2.01, .05]], .03, .9, 1600] }[k], fl = ga.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(S[3], t); if (k === 'trimitas') { fl.frequency.setValueAtTime(600, t); fl.frequency.linearRampToValueAtTime(S[3], t + .08); } fl.connect(ga.destination);
    for (const [r, x, g] of S[0]) { const o = ga.createOscillator(), v = ga.createGain(); o.type = r; o.frequency.setValueAtTime(f * x, t); if (k[0] === 'v') o.frequency.exponentialRampToValueAtTime(f * x * (k === 'vbugnas' ? 1.9 : 1.03), t + .12); v.gain.setValueAtTime(.001, t); v.gain.linearRampToValueAtTime(g, t + S[1]); v.gain.exponentialRampToValueAtTime(.001, t + S[2]); o.connect(v).connect(fl); o.start(t); o.stop(t + S[2]); }
  } catch (e) { /* be garso irgi galima žaisti */ }
}

// ----- Instrumentai -----
const GITAROS_KRASTAS = { // pusė kontūro: [x, y]
  elektrine: [[0, -1.02], [.42, -1], [.74, -.72], [.72, -.34], [.5, -.05], [.52, .22], [.74, .5], [.8, .82], [.6, .8], [.34, .46], [.16, .4], [-.16, .4], [-.3, .52], [-.56, .74], [-.66, .62], [-.58, .28], [-.46, .02], [-.62, -.32], [-.72, -.68], [-.46, -.98]],
  apvali: [[0, -1.1], [.5, -1.04], [.8, -.7], [.74, -.3], [.48, -.02], [.56, .3], [.48, .62], [.16, .74], [-.16, .74], [-.48, .62], [-.56, .3], [-.48, -.02], [-.74, -.3], [-.8, -.7], [-.5, -1.04]]
};
const gitarosForma = v => nulipdyk('gitara-' + v, () => { const s = new THREE.Shape(); s.setFromPoints(new THREE.CatmullRomCurve3(GITAROS_KRASTAS[v].map(([x, y]) => new THREE.Vector3(x, y, 0)), true).getPoints(64).map(p => new THREE.Vector2(p.x, p.y))); const f = new THREE.ExtrudeGeometry(s, { depth: .16, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 4, curveSegments: 24 }); f.translate(0, 0, -.08); f.computeVertexNormals(); return f; });
const metalas = (c = 0xc8d2dc, r = .22) => tikra('odine', { spalva: c, t: 1.5, n: .04, a: .2, metalness: .95, roughness: r, envMapIntensity: 1.3, ks: 0 });
function kurkElektrine(t, lakas, { grifas = 0x6b4322, lenta = 0x17181c } = {}) { // elektrinė gitara: kūnas, garsintuvai, rankenėlės, stygos
  const g = sanaris(t, 0, 0, 0), ch = metalas(), ju = medziaga(0x101114, { roughness: .35 }), gr = medziaga(grifas, { roughness: .4 }); const k = new THREE.Mesh(gitarosForma('elektrine'), lakas); k.castShadow = true; g.add(k);
  const pl = new THREE.Mesh(gitarosForma('elektrine'), medziaga(lenta, { roughness: .25 })); pl.scale.set(.56, .6, .5); pl.position.set(.04, -.16, .1); g.add(pl);
  dalis(g, 'kub', gr, 0, 1.4, .1, .2, 2.5, .12); dalis(g, 'kub', ju, 0, 1.4, .17, .18, 2.5, .03); for (let i = 0; i < 9; i++) dalis(g, 'kub', ch, 0, .55 + i * .24 - i * i * .006, .19, .18, .014, .014);
  dalis(g, 'kub', lakas, .05, 2.9, .09, .32, .62, .12, 0, 0, -.1); for (let i = 0; i < 6; i++) dalis(g, 'rut', ch, .05 + (i % 2 ? .2 : -.17), 2.7 + (i >> 1) * .2, .1, .05);
  for (const y of [.12, -.18, -.45]) { dalis(g, 'kub', ju, 0, y, .2, .36, .12, .06); for (let i = 0; i < 6; i++) dalis(g, 'rut', ch, -.125 + i * .05, y, .235, .017); }
  dalis(g, 'kub', ch, 0, -.7, .2, .4, .12, .08); for (const [x, y] of [[.4, -.45], [.46, -.65], [.34, -.8]]) dalis(g, 'cil', ch, x, y, .2, .065, .1, .065, 1.57); for (let i = 0; i < 6; i++) dalis(g, 'kub', ch, -.07 + i * .028, 1.05, .245, .008, 3.5, .008); return g;
}
function manoGitara() { // mūsų elektrinė gitara prieš ugnies milžiną: raudona su žaibu
  const g = new THREE.Group(), v = sanaris(g, 0, 0, 0); v.scale.setScalar(.36); v.rotation.z = -1.18; kurkElektrine(v, tikra('odine', { spalva: 0xd01818, t: .8, n: .03, a: .15, roughness: .16, envMapIntensity: 1.3 }));
  const s = new THREE.Shape(); [[-.05, .3], [.3, .3], [.1, .02], [.28, .02], [-.2, -.5], [-.04, -.1], [-.24, -.1]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const z = new THREE.Mesh(nulipdyk('zaibas', () => new THREE.ExtrudeGeometry(s, { depth: .03, bevelEnabled: false })), medziaga(0xffd92e, { emissive: 0xffa000, emissiveIntensity: .6 })); z.position.set(-.46, -.55, .14); z.scale.setScalar(.8); v.add(z); return g;
}
function kurkPianina(vandens) { // klaviatūra ant kojelių; vandens pianinas – permatomas, su burbulais
  const g = new THREE.Group(), B = vandens ? vandensStiklas(0x4cc4ea, .5) : tikra('odine', { spalva: 0xeef5fb, t: 1, n: .03, a: .15, roughness: .2, envMapIntensity: 1.2 }), balt = vandens ? vandensStiklas(0xe2fbff, .82) : medziaga(0xffffff, { roughness: .2 }), juod = vandens ? medziaga(0x0f4f96, { roughness: .15 }) : medziaga(0x14171c, { roughness: .2 }), sv = medziaga(vandens ? 0xbff6ff : 0x39c3ff, { emissive: vandens ? 0x2aa8e0 : 0x18a0ff, emissiveIntensity: 1.2 });
  const v = sanaris(g, 0, 0, 0); v.rotation.x = .1; dalis(v, 'kub', B, 0, -.07, .06, 1.66, .15, .56); dalis(v, 'kub', B, 0, .08, .3, 1.66, .2, .12); dalis(v, 'kub', sv, 0, .19, .3, 1.5, .02, .03); for (const p of DPI) dalis(v, 'kub', B, .8 * p, .05, .02, .07, .12, .5);
  for (let i = 0; i < 14; i++) { const x = -.715 + i * .11; dalis(v, 'kub', balt, x, .035, -.02, .1, .05, .42); if (![2, 6, 9, 13].includes(i)) dalis(v, 'kub', juod, x + .055, .075, .06, .055, .06, .25); }
  for (let i = 0; i < 5; i++) dalis(v, 'cil', i % 2 ? sv : metalas(), -.6 + i * .13, .1, .235, .025, .03, .025, 1.57); const K = vandens ? vandensStiklas(0x3aa8dc, .7) : metalas(0x9fb0c0); for (const p of DPI) for (const q of DPI) dalis(g, 'cil', K, .36 * p, -.56, .12, .028, 1.15, .028, 0, 0, .62 * q);
  if (vandens) for (let i = 0; i < 9; i++) dalis(g, 'rut', vandensStiklas(0xd8fbff, .5), -.75 + i * .19, .26 + (i * 7 % 5) * .07, .3, .03 + i % 3 * .014); return g;
}
function kurkDebesuBugna() { // būgnas prieš vėjo milžiną
  const g = new THREE.Group(), au = auksinis(), k = tikra('audinys', { spalva: 0x8a78e8, t: 2, n: .3, a: .6, roughness: .6 }); dalis(g, 'cil', k, 0, 0, 0, .46, .52, .46); for (const y of [-.25, .25]) { const r = new THREE.Mesh(nulipdyk('bugnoLankas', () => new THREE.TorusGeometry(.465, .032, 8, 36).rotateX(1.5708)), au); r.position.y = y; g.add(r); }
  dalis(g, 'cil', tikra('oda', { spalva: 0xfff6e2, t: 2, n: .1, a: .3, roughness: .5 }), 0, .262, 0, .45, .02, .45); const vir = medziaga(0xfff3d0); for (let i = 0; i < 16; i++) { const a = i * .3927 + .2, o = dalis(g, 'cil', vir, Math.sin(a) * .47, 0, Math.cos(a) * .47, .012, .54, .012); o.rotation.set(0, a, i % 2 ? .32 : -.32); } return g;
}
function vandensStiklas(c, op) { return new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: op, roughness: .06, metalness: .05, envMapIntensity: 1.5, emissive: c, emissiveIntensity: .08 }); }

// Pirmieji sąnariai visiems milžinams vienodi: k, liemuo, galva, rankos
function milzinoKaulai(petys = [1.5, 3.9, .1], kaklas = 4.95) {
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), liemuo = sanaris(k, 0, 1.6, 0), galva = sanaris(liemuo, 0, kaklas - 1.6, .15), rankos = DPI.map(p => sanaris(liemuo, petys[0] * p, petys[1] - 1.6, petys[2])), kojos = DPI.map(p => sanaris(k, .8 * p, 1.4, 0)); return { g, k, liemuo, galva, rankos, kojos, K: [k, liemuo, galva, ...rankos, ...kojos], GY: kaklas };
}
const milzinoAkys = (galva, A, x, y, z, med = {}) => DPI.map(p => { const o = dalis(galva, 'rut', new THREE.MeshStandardMaterial({ color: A[0], roughness: .12, envMapIntensity: 1, ...med }), x * p, y, z, A[1]); const b = dalis(o, 'rut', new THREE.MeshBasicMaterial({ color: 0xffffff }), -.3, .38, .82, .22); b.castShadow = false; return o; });

// ----- Ugnies milžinas: juodos anglies kūnas, pro kurį šviečia žarijos, liepsnų plaukai, groja trimitu -----
function ugniesMilzinas() {
  const { g, k, liemuo, galva, rankos, kojos, K, GY } = milzinoKaulai([1.45, 3.95, .05]), J = 0x241d1b, P = 0x16110f, Z = 0xff4a08, Z2 = 0xff8a1a;
  const kunas = nulipdyk('mUgnis', () => lipdyk([
    elips(0, 0, 1.75, 0, 1, .75, .8, J, .3), elips(1, 0, 2.5, .05, 1.2, 1, .95, J, .4), elips(1, 0, 3.55, 0, 1.55, .85, .98, J, .4), elips(1, 0, 2.35, .72, .62, .58, .42, Z, .2), ...DPI.map(p => elips(1, .62 * p, 3.5, .72, .62, .46, .36, P, .15)), kaps(1, [0, 4, 0], [0, 4.5, .1], .5, .5, J, .25),
    ...DPI.flatMap((p, i) => [kaps(5 + i, [.62 * p, 1.5, 0], [.85 * p, .8, .1], .58, .5, J, .25), kaps(5 + i, [.85 * p, .8, .1], [.92 * p, .3, .1], .5, .44, Z, .2), elips(5 + i, .95 * p, .22, .35, .55, .28, .8, Z2, .2), // kojos
      elips(3 + i, 1.55 * p, 3.95, 0, .72, .62, .68, J, .3), ...(p < 0 ? [kaps(3, [-1.65, 3.7, .1], [-2.1, 2.9, .95], .48, .42, J, .2), kaps(3, [-2.1, 2.9, .95], [-.75, 3.75, 2.05], .42, .34, P, .18), elips(3, -.6, 3.85, 2.15, .4, .36, .4, Z, .15)] : [kaps(4, [1.65, 3.7, .1], [2.3, 2.85, .8], .48, .42, J, .2), kaps(4, [2.3, 2.85, .8], [1.55, 3.35, 2.5], .42, .34, P, .18), elips(4, 1.45, 3.42, 2.65, .42, .38, .42, Z, .15)])]),
    elips(2, 0, GY + .1, .12, .86, .82, .8, J, .2), elips(2, 0, GY + .42, .55, .74, .16, .34, P, .1), elips(2, 0, GY - .42, .38, .62, .42, .55, P, .2), elips(2, 0, GY - .02, .92, .15, .24, .2, P, .08), ...DPI.map(p => elips(2, .62 * p, GY - .12, .6, .24, .2, .26, J, .12)), ...DPI.map(p => isk(elips(2, .33 * p, GY + .2, .88, .2, .15, .2, P, .05))), isk(elips(2, 0, GY - .38, .98, .26, .13, .22, Z, .05)),
    ...[-.45, -.27, -.09, .1, .28, .46].map((x, i) => kaps(2, [x, GY - .55, .72 - Math.abs(x) * .5], [x * 1.1, GY - 1.05 - (i * 3 % 4) * .11, .82 - Math.abs(x) * .5], .15, .045, P, .07)) // varvanti barzda
  ], K, grub(.085), [[0, GY - .38, .86, .26, 0xff3a10, 1], [0, 2.35, 1.1, .6, 0xffa52a, .8], [-1.2, 3, .9, .35, Z, .8], [1.1, 2.9, .85, .3, Z, .8], [.5, 4.1, .8, .22, Z, .7], [-.5, 1.7, .8, .3, Z, .7]]));
  apvilk(g, K, [[kunas, zarijuMedziaga()]]);
  const akys = milzinoAkys(galva, MILZINAI.ugnis.akys, .33, .2, .8 - .15 + .06, { emissive: 0xff2200, emissiveIntensity: 1.6 }); akys.forEach(a => a.children[0].visible = false);
  const plaukai = [], lm = liepsnosMedziaga(), liepsna = (t, x, y, z, r, h, rx, rz, po) => { const s = sanaris(t, x, y, z); s.rotation.set(rx, 0, rz); const o = new THREE.Mesh(liepsnosForma(), lm); o.scale.set(r, h, r); o.position.y = h * .45; o.userData.h = h; s.add(o); s.userData = { rx, rz, po, o }; plaukai.push(s); };
  for (const [x, z, r, h, rz] of [[0, .05, .5, 2.5, 0], [.36, .1, .4, 1.9, -.2], [-.36, .1, .4, 2, .2], [.66, 0, .32, 1.4, -.45], [-.66, 0, .32, 1.35, .45], [.2, -.4, .46, 2.2, -.1], [-.22, -.4, .46, 2.3, .12], [.5, -.45, .36, 1.5, -.35], [-.5, -.45, .36, 1.6, .35], [0, .5, .28, 1.2, 0]]) liepsna(galva, x, .6 - Math.abs(x) * .25, z - .1, r, h, z > .3 ? .15 : -.12, rz, plaukai.length); // liepsnų plaukai
  rankos.forEach((r, i) => { const p = DPI[i]; for (const [x, y, z, a, h, rz] of [[.1, .4, 0, .36, 1.5, -.15], [.42, .3, -.1, .3, 1.1, -.5], [-.2, .42, -.2, .28, 1.1, .1], [.15, .35, .35, .24, .8, -.2]]) liepsna(r, x * p, y, z, a, h, 0, rz * p, plaukai.length); });
  for (const [i, p] of DPI.entries()) for (const [x, z, h] of [[.3, .2, .8], [-.25, .3, .7], [0, .85, .6], [.1, -.4, .9]]) liepsna(kojos[i], (.15 + x) * p, -1.12, z + .1, .24, h, z > .5 ? .4 : 0, -x * p * 1.4, plaukai.length); // kojos dega
  const R = [[-.6, 3.85, 2.15], [1.45, 3.42, 2.65]]; R.forEach(([x, y, z], i) => { for (let n = 0; n < 4; n++) { const o = sanaris(rankos[i], x - 1.45 * DPI[i], y - 3.95, z - .05); liepsna(o, -.22 + n * .15, .16, .16, .11, .5, .5 - n * .1, (n - 1.5) * -.25, plaukai.length); } }); // liepsnų pirštai
  const git = sanaris(liemuo, 0, GY - .42 - 1.6, 1.12), tr = kurkTrimita(); tr.rotation.set(.3, .72, 0); git.add(tr);
  g.userData = { k, liemuo, galva, akys, plaukai, rankos, kojos, git, juda(u, m, uz) {
    for (const s of u.plaukai) { const q = s.userData; q.o.scale.y = q.o.userData.h * (uz ? .6 : 1) * (1 + Math.sin(laikas * 7 + q.po * 1.9) * .14 + Math.sin(laikas * 11.3 + q.po) * .08 + m.plakia * .12); q.o.position.y = q.o.scale.y * .45; s.rotation.z = q.rz + Math.sin(laikas * 3.1 + q.po * 1.3) * .09; s.rotation.x = q.rx + Math.sin(laikas * 2.6 + q.po * 2.1) * .07; }
    const t = m.trenkia > 0 ? Math.sin(Math.min(1, m.trenkia / .55) * Math.PI) : 0, kyla = m.taikosi ? sklandu(1 - m.taikosi.t / SKAICIAI.ugniesTaikymasis) : 0; // pakelia kumštį ir trenkia
    u.rankos[0].rotation.x = uz ? .5 : -m.plakia * .06 - kyla * 1.5 + t * .7; u.rankos[1].rotation.x = uz ? .5 : -m.plakia * .06; u.git.rotation.x = uz ? .7 : -m.plakia * .09; u.git.scale.setScalar(1 + m.plakia * .05);
  } }; return g;
}
const zarijuMedziaga = () => { const m = tikra('uola', { vertexColors: true, t: .5, n: 1, a: .6, roughness: .7, kr: 0xff6a20, ks: .22, sv: 1.1 }), pries = m.onBeforeCompile; // juodoje anglyje šviečia įtrūkimai
  m.onBeforeCompile = s => { pries(s); s.uniforms.zt2 = BANGOS; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float zt2;').replace('#include <opaque_fragment>', `vec3 zc = zP * 1.25; float zr2 = abs(sin(zc.x * 2.1 + sin(zc.y * 2.3 + zc.z) * 1.4) + sin(zc.y * 1.9 + sin(zc.x * 2.2 - zc.z * 1.7) * 1.5) + (zA.b - .45) * .9); float zk2 = 1. - smoothstep(.0, .2, zr2); outgoingLight += mix(vec3(1., .12, .01), vec3(1.5, .6, .1), zk2) * zk2 * (.75 + .3 * sin(zt2 * 2. + zc.y * 2.)) * (1. - smoothstep(.1, .5, vColor.r));\n#include <opaque_fragment>`); };
  const raktas = m.customProgramCacheKey; m.customProgramCacheKey = () => raktas() + 'zarijos'; return m; };
function kurkTrimita() { // auksinis trimitas, priekis +z
  const g = new THREE.Group(), au = tikra('odine', { spalva: 0xf0b23a, t: 1, n: .03, a: .15, metalness: .95, roughness: .18, envMapIntensity: 1.5, ks: 0, side: THREE.DoubleSide });
  const v = (P, r) => { const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(q => new THREE.Vector3(...q))), 48, r, 10), au); o.castShadow = true; g.add(o); };
  const dd = new THREE.Mesh(nulipdyk('trimitoDude', () => new THREE.LatheGeometry([[.085, 0], [.1, .5], [.13, .9], [.2, 1.25], [.36, 1.52], [.62, 1.7], [.66, 1.72], [.62, 1.69]].map(([x, y]) => new THREE.Vector2(x, y)), 36).rotateX(1.5708)), au); dd.position.z = 1.5; dd.castShadow = true; g.add(dd);
  v([[0, 0, .05], [0, 0, .8], [0, 0, 1.55]], .075); v([[0, 0, 1.3], [0, 0, 1.75], [0, -.28, 1.95], [0, -.5, 1.7], [0, -.52, 1.1], [0, -.5, .6], [0, -.26, .4], [0, -.02, .62]], .07); dalis(g, 'cil', au, 0, 0, 0, .15, .14, .11, 1.57);
  for (let i = 0; i < 3; i++) { dalis(g, 'cil', au, 0, -.22, .95 + i * .24, .1, .62, .1); dalis(g, 'cil', au, 0, .16, .95 + i * .24, .04, .22, .04); dalis(g, 'cil', metalas(0xffffff), 0, .28, .95 + i * .24, .085, .04, .085); } return g;
}

// ----- Ledo milžinas: sniego kūnas, ledo kristalų karūna, morkos nosis, balta elektrinė gitara su kristalais -----
function ledoMilzinas() {
  const { g, k, liemuo, galva, rankos, kojos, K, GY } = milzinoKaulai(), S = 0xffffff, M = 0xd8ebfb;
  const kunas = nulipdyk('mLedas', () => lipdyk([
    elips(0, 0, 1.15, 0, 1.85, 1.12, 1.5, S, .4), elips(1, 0, 2.5, 0, 1.65, 1.25, 1.35, S, .45), elips(1, 0, 3.65, 0, 1.4, .85, 1.1, S, .4), elips(1, 0, 4.25, .05, .85, .45, .8, M, .3), ...DPI.map((p, i) => elips(5 + i, .85 * p, .3, .5, .8, .42, 1, S, .3)),
    ...DPI.flatMap((p, i) => [elips(3 + i, 1.5 * p, 3.85, .05, .78, .7, .74, S, .35), kaps(3 + i, [1.6 * p, 3.7, .1], [2.3 * p, 2.85, .75], .62, .6, S, .3), ...(p < 0 ? [kaps(3, [-2.3, 2.85, .75], [-.95, 2.6, 2], .58, .44, S, .25), elips(3, -.8, 2.6, 2.1, .48, .44, .46, M, .15)] : [kaps(4, [2.3, 2.85, .75], [1.9, 3.05, 1.75], .58, .44, S, .25), elips(4, 1.85, 3.08, 1.85, .46, .46, .44, M, .15)])]),
    elips(2, 0, GY + .12, .1, 1.05, 1, .98, S, .2), ...DPI.map(p => elips(2, .5 * p, GY - .22, .72, .42, .36, .36, S, .2)), ...DPI.map(p => isk(elips(2, .38 * p, GY + .24, 1.06, .21, .22, .16, M, .06))), isk(elips(2, 0, GY - .42, 1.14, .34, .09, .2, M, .06))
  ], K, grub(.09), [[0, GY - .42, 1, .24, 0x1c5fc0, 1], [.5, GY - .1, .95, .22, 0xffc4cf, .5], [-.5, GY - .1, .95, .22, 0xffc4cf, .5], [0, .1, 0, 1.5, 0x9fcdf2, .5]]));
  apvilk(g, K, [[kunas, tikra('sniegas', { vertexColors: true, t: .55, n: .8, a: .35, roughness: .85, kr: 0x9fd0ff, ks: .3 })]]);
  const L = ledinis({ t: .5 }), TL = ledinis({ t: .5, spalva: 0x5f9cff, emissive: 0x0a38a8, emissiveIntensity: .5 }), plaukai = [];
  for (const [x, y, z, r, h, rx, rz] of [[0, .95, 0, .62, 1.7, 0, 0], [.42, .9, .05, .55, 1.35, 0, -.28], [-.42, .9, .05, .55, 1.4, 0, .28], [.22, .85, -.4, .6, 1.6, -.25, -.1], [-.24, .85, -.4, .6, 1.5, -.25, .12], [.74, .66, 0, .5, 1.05, 0, -.62], [-.74, .66, 0, .5, 1.05, 0, .62], [0, .92, .42, .42, .9, .3, 0]]) kristalas(galva, TL, x, y - .1, z, r, h, rx, rz); // karūna iš ledo
  for (const p of DPI) { kristalas(galva, TL, .9 * p, .25, 0, .5, 1.15, 0, -1.45 * p); kristalas(galva, TL, .98 * p, -.05, .2, .38, .8, .1, -2.3 * p); kristalas(galva, L, .92 * p, .55, .1, .4, .8, 0, -1 * p); } // ausys ir šonai
  dalis(galva, new THREE.ConeGeometry(1, 1, 20, 4), tikra('zieve', { spalva: 0xff8a26, t: 1.4, n: .3, a: .4, roughness: .55 }), 0, .02, 1.32, .15, .75, .15, 1.62); // morkos nosis
  dalis(galva, 'rut', medziaga(0x1c5fc0, { roughness: .3 }), 0, -.43, .99, .3, .085, .09); const akys = milzinoAkys(galva, MILZINAI.ledas.akys, .38, .26, .96);
  const SK = (t, x, y, z, r, h, rx, rz) => kristalas(t, TL, x, y, z, r, h, rx, rz); for (const [x, y, z, r, h, rx, rz] of [[-.75, 2.5, .78, .3, .6, 1, .5], [.85, 2.35, .72, .32, .7, .9, -.6], [.62, 2.3, .8, .22, .42, 1, -.2], [-.35, 1.2, 1.2, .28, .55, 1.2, .3], [.5, .95, 1.25, .3, .6, 1.3, -.3], [1.1, .7, .95, .3, .6, 1, -.9], [-1.15, .75, .9, .3, .6, 1, .9]]) SK(liemuo, x, y, z, r, h, rx, rz);
  rankos.forEach((r, i) => { const p = DPI[i]; for (const [x, y, z, a, h, rx, rz] of [[.25, .45, .1, .42, .85, 0, -.5], [.45, .15, -.15, .36, .7, 0, -1], [.05, .55, .1, .3, .6, .1, -.1], [.95, -.7, .45, .3, .55, .3, -1.4], [.7, -.35, .6, .26, .5, .9, -.9]]) SK(r, x * p, y, z, a, h, rx, rz * p); });
  for (let i = 0; i < 9; i++) { const a = -1.4 + i * .35; SK(k, Math.sin(a) * 1.95, 0, Math.cos(a) * 1.75, .5, .7 + i % 3 * .25, .25 * Math.cos(a), -.35 * Math.sin(a)); } // kristalai prie kojų
  const PI = [[-.8 + 1.5, 2.6 - 3.9, 2], [1.85 - 1.5, 3.08 - 3.9, 1.75]]; PI.forEach(([x, y, z], i) => { for (let n = 0; n < 3; n++) i ? kristalas(rankos[1], TL, x - .22 + n * .22, y + .25, z + .25, .24, .6, 1.2, -.1) : kristalas(rankos[0], TL, x + .15, y + .18 - n * .2, z + .15, .25, .75, .5, -1.7 - n * .1); }); // po tris ledo pirštus
  const git = sanaris(liemuo, 0, .95, 1.75); git.rotation.z = -1.25; const e = kurkElektrine(git, tikra('odine', { spalva: 0xffffff, t: .6, n: .03, a: .1, roughness: .14, envMapIntensity: 1.3 }), { grifas: 0xeaf2f8, lenta: 0xbfe0f6 }); e.scale.setScalar(1.05);
  for (const [x, y, z, r, h, rx, rz] of [[.66, .7, .05, .26, .55, .3, -.7], [.72, -.5, .05, .28, .6, .2, -1.5], [.55, -.9, .05, .26, .55, .3, -2.3], [-.6, -.8, .05, .3, .6, .3, 2.2], [-.62, .55, .05, .26, .5, .3, .9], [-.68, -.35, .1, .2, .42, .5, 1.6], [.35, .3, .18, .14, .3, 1.1, -.4], [.16, 3.1, .1, .16, .4, .2, -.5], [-.12, 2.4, .1, .1, .26, .5, .9], [.12, 1.6, .1, .1, .24, .5, -1]]) kristalas(git, TL, x, y, z, r, h, rx, rz); // gitara apaugusi mėlynais kristalais
  g.userData = { k, liemuo, galva, akys, plaukai, rankos, kojos, git, juda: grojaGitara }; return g;
}
function grojaGitara(u, m, uz) { u.rankos[0].rotation.x = uz ? .2 : .04 - m.plakia * .12; u.rankos[0].rotation.z = uz ? -.1 : m.plakia * .07; u.rankos[1].rotation.x = uz ? .2 : Math.sin(laikas * 2.1) * .03; u.git.rotation.x = uz ? .12 : 0; }

// ----- Vandens milžinas: vientisas vandens kūnas be kaklo, ilgi mėlyni plaukai, permatomas vandens būgnas -----
function vandensMilzinas() {
  const { g, k, liemuo, galva, rankos, kojos, K, GY } = milzinoKaulai([1.25, 3.75, .1]), V = 0x9ad4f7, T = 0x6cb8ee;
  const kunas = nulipdyk('mVanduo', () => lipdyk([
    elips(1, 0, 2.15, 0, 1.55, 1.35, 1.25, V, .5), elips(1, 0, 3.3, 0, 1.35, 1, 1.08, V, .5), elips(1, 0, 4.1, .05, 1.08, .7, .95, V, .5), elips(2, 0, GY + .2, .12, 1.05, 1.02, .96, V, .4), ...DPI.map(p => elips(2, .5 * p, GY - .25, .68, .4, .32, .34, V, .25)),
    ...DPI.flatMap((p, i) => [kaps(5 + i, [.72 * p, 1.25, 0], [.8 * p, .5, .05], .62, .56, T, .3), elips(5 + i, .82 * p, .32, .25, .62, .36, .78, T, .25), elips(3 + i, 1.3 * p, 3.7, .1, .5, .48, .5, V, .35), kaps(3 + i, [1.35 * p, 3.65, .15], [1.95 * p, 3, .95], .38, .46, V, .3), elips(3 + i, 1.5 * p, 2.95, 1.75, .56, .42, .8, V, .35)]), // rankos – kaip irklai
    ...DPI.map(p => isk(elips(2, .4 * p, GY + .28, 1.08, .22, .24, .16, T, .06))), isk(elips(2, 0, GY - .3, 1.12, .17, .13, .2, T, .05))
  ], K, grub(.09), [[0, GY - .3, .98, .19, 0x123a86, 1], [0, 2, 1.1, .8, 0xd2f0ff, .5], [.55, GY - .12, .95, .2, 0x7fa8ff, .4], [-.55, GY - .12, .95, .2, 0x7fa8ff, .4]]));
  apvilk(g, K, [[kunas, tikra('bangos', { vertexColors: true, t: .3, n: .55, a: .12, roughness: .08, metalness: .05, envMapIntensity: 1.5, kr: 0x2a6ad8, ks: .75, transparent: true, opacity: .93 })]]);
  const akys = milzinoAkys(galva, MILZINAI.vanduo.akys, .4, .29, .98);
  const pm = tikra('kailis', { vertexColors: true, t: .55, n: .8, a: .7, roughness: .3, envMapIntensity: 1.1, kr: 0x5fa0ff, ks: .35 }), C = 0x1f4fa8, C2 = 0x123478, plaukai = [];
  const kepure = nulipdyk('mVandensPl', () => lipdyk([elips(0, 0, .55, -.12, 1.14, .86, 1.02, C, .1), elips(0, 0, -.1, -.5, .95, 1, .62, C2, .2), isk(elips(0, 0, -.1, 1.05, .78, .88, .72, C, .08)), ...DPI.flatMap(p => [0, 1, 2].map(i => kaps(0, [.06 * p, 1.28 - i * .06, .35 - i * .35], [(1.02 + i * .04) * p, .42, .4 - i * .42], .13, .12, i % 2 ? C : C2, .07)))], [0], grub(.07))); const kp = new THREE.Mesh(kepure, pm); kp.castShadow = true; galva.add(kp);
  const sr = nulipdyk('mVandensSr', () => lipdyk([...sruoga(0, [[0, 0, 0], [.05, -.6, .06], [-.03, -1.25, .08], [.05, -1.95, .02]], .2, .07, C), ...sruoga(0, [[.16, -.05, .03], [.2, -.7, .1], [.12, -1.35, .06], [.2, -1.75, .05]], .15, .05, C2), ...sruoga(0, [[-.15, -.05, .03], [-.14, -.6, .1], [-.2, -1.2, .05], [-.12, -1.65, .05]], .15, .05, C2)], [0], grub(.055)));
  for (let i = 0; i < 13; i++) { const a = .98 + i * .36, s = sanaris(galva, Math.sin(a) * 1.02, .42 - Math.abs(Math.sin(a * .5)) * .1, Math.cos(a) * .88 - .05), o = new THREE.Mesh(sr, pm); o.rotation.y = a; o.castShadow = true; o.scale.set(1.15, i < 2 || i > 10 ? 1.25 : 1.05, 1); s.add(o); s.userData = { a, po: i }; plaukai.push(s); } // ilgi plaukai abiejose veido pusėse
  const git = sanaris(liemuo, 0, .78, 1.95); git.rotation.x = .12; git.add(vandensBugnas());
  g.userData = { k, liemuo, galva, akys, plaukai, rankos, kojos, git, juda(u, m, uz) {
    u.plaukai.forEach(s => { const q = s.userData, b = Math.sin(laikas * 1.9 + q.po * .8) * .06 + .1; s.rotation.set(-b * Math.cos(q.a) * 1, 0, b * Math.sin(q.a)); }); const ps = m.puse || 0; // plaukai plūduriuoja vandenyje
    u.rankos.forEach((r, i) => { const a = i === ps ? m.plakia : 0; r.rotation.x = uz ? .1 : -.28 - Math.sin(Math.min(1, a) * Math.PI) * .38 + (a > .8 ? .2 : 0); }); u.git.children[0].userData.oda.position.y = .6 - Math.sin(laikas * 22) * m.plakia * .05; u.git.children[0].scale.set(1 + m.plakia * .05, 1 - m.plakia * .06, 1 + m.plakia * .05);
  } }; return g;
}
function vandensBugnas() { // permatomas būgnas: viduje vanduo ir burbulai
  const g = new THREE.Group(), st = vandensStiklas(0x49b8ee, .42), kr = vandensStiklas(0xbdf0ff, .85); st.side = THREE.DoubleSide; st.depthWrite = false; const f = nulipdyk('vBugnas', () => new THREE.LatheGeometry([[0, -.62], [.7, -.62], [.84, -.45], [.9, 0], [.84, .45], [.78, .6]].map(([x, y]) => new THREE.Vector2(x, y)), 40)); g.add(new THREE.Mesh(f, st));
  dalis(g, 'cil', vandensStiklas(0x1f86d6, .5), 0, -.12, 0, .8, .85, .8); for (const [y, r] of [[.6, .8], [-.6, .72]]) { const o = new THREE.Mesh(new THREE.TorusGeometry(r, .075, 10, 40).rotateX(1.5708), kr); o.position.y = y; o.castShadow = true; g.add(o); }
  const oda = dalis(g, 'cil', vandensStiklas(0xe4fbff, .7), 0, .6, 0, .78, .035, .78); g.userData.oda = oda; for (let i = 0; i < 14; i++) dalis(g, 'rut', kr, Math.sin(i * 2.4) * (.2 + i * .035), -.4 + (i * 5 % 9) * .1, Math.cos(i * 2.4) * (.2 + i * .035), .035 + i % 3 * .02); // burbulai
  for (let i = 0; i < 10; i++) { const a = i * .628; dalis(g, 'rut', kr, Math.sin(a) * .88, .5 - (i % 3) * .14, Math.cos(a) * .88, .07, .16 + i % 2 * .07, .05); } return g;
}

// ----- Vėjo milžinas: visas iš debesų kamuolių su sūkuriais, gitara iš vėjo -----
function vejoMilzinas() {
  const { g, k, liemuo, galva, rankos, kojos, K, GY } = milzinoKaulai(), B = 0xffffff, M = 0xdde6fb, D = 0xb9c8ee;
  const P = [[5, -.72, 1.5, .02, .72, .68, .72, M], [6, .72, 1.5, .02, .72, .68, .72, M], [5, -.8, .68, .12, .58, .56, .62, B], [6, .8, .68, .12, .58, .56, .62, B], [5, -.86, .2, .4, .5, .26, .68, M], [6, .86, .2, .4, .5, .26, .68, M], // kojos
    [1, -.5, 2.6, .25, .98, .78, .88, B], [1, .58, 2.55, .2, .95, .76, .88, M], [1, 0, 3.55, 0, 1.45, .86, .98, B], [1, 0, 2.9, -.45, 1.2, 1, .7, D], // pilvas ir krūtinė
    [3, -1.58, 3.95, .05, .76, .68, .72, B], [4, 1.58, 3.95, .05, .76, .68, .72, B], [3, -2.1, 3.15, .55, .58, .62, .6, M], [4, 2.15, 3.15, .55, .58, .62, .6, M], [3, -1.55, 2.65, 1.45, .52, .46, .62, B], [4, 2.1, 2.9, 1.4, .5, .46, .6, B], [3, -.85, 2.6, 2.02, .36, .32, .36, M], [4, 1.85, 3.08, 1.85, .34, .32, .34, M],
    [2, 0, GY + .1, .12, 1.02, .92, .92, B], [2, .42, GY - .35, .7, .42, .34, .38, B], [2, -.42, GY - .35, .7, .42, .34, .38, B], [2, 0, GY + .85, .42, .46, .34, .42, M], [2, 0, GY - .12, 1.05, .15, .13, .13, M]];
  const kunas = nulipdyk('mVejas', () => lipdyk([...P.map(([b, x, y, z, a, c, d, sp]) => elips(b, x, y, z, a, c, d, sp, .1)), ...DPI.flatMap(p => [[.5, .9, 0, .46], [.95, .62, -.05, .42], [1.14, .2, .05, .38], [1.1, -.22, .12, .36], [1.24, -.62, .15, .34], [1.12, -1, .2, .3], [1.26, -1.35, .22, .24], [.6, .75, -.55, .5], [.75, .1, -.65, .55], [.7, -.6, -.6, .5]].map(([x, y, z, r], i) => elips(2, x * p, GY + y, z, r, r * .9, r * .95, i % 2 ? M : D, .09))), elips(2, 0, GY + .95, -.1, .6, .4, .6, M, .1)], K, grub(.085)));
  apvilk(g, K, [[kunas, tikra('debesis', { vertexColors: true, t: .35, n: .35, a: .2, emissive: 0x8090c0, emissiveIntensity: .12, roughness: .95, kr: 0xbfd0ff, ks: .45 })]]);
  const sm = new THREE.MeshStandardMaterial({ color: 0x8fa6dc, roughness: .8, transparent: true, opacity: .9 }), tm = new THREE.MeshStandardMaterial({ color: 0x3a5aa8, roughness: .7 }), T = K, N = [[0, 0, 0], [0, 1.6, 0], [0, GY, .15], [-1.5, 3.9, .1], [1.5, 3.9, .1], [-.8, 1.4, 0], [.8, 1.4, 0]], sukuriai = [];
  const sukurys = (b, x, y, z, r, ry, rx = 0, med = sm, kr = 1) => { const o = new THREE.Mesh(nulipdyk('sukurys', () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 34 }, (_, i) => { const t = i / 33, a = t * 13.5, q = .06 + t * .94; return new THREE.Vector3(Math.cos(a) * q, Math.sin(a) * q, -q * q * .3); })), 110, .055, 6)), med); o.position.set(x - N[b][0], y - N[b][1], z - N[b][2]); o.rotation.set(rx, ry, 0); o.scale.set(r * kr, r, r); T[b].add(o); sukuriai.push(o); };
  for (const [i, kr, ry, rx, m] of [[6, 1, -.2, 0, .6], [7, -1, .25, 0, .6], [10, 1, -.35, -.25, .62], [11, -1, .35, -.25, .62], [12, 1, -.75, .1, .6], [13, -1, .8, .1, .6], [0, 1, -.15, .15, .6], [1, -1, .15, .15, .6], [2, 1, -.1, 0, .6], [3, -1, .1, 0, .6], [21, 1, 0, -.35, .7], [19, -1, .35, .2, .62]]) { const [b, x, y, z, a, c, d] = P[i], ax = Math.sin(ry) * Math.cos(rx), ay = -Math.sin(rx), az = Math.cos(ry) * Math.cos(rx); sukurys(b, x + ax * a * .98, y + ay * c * .98, z + az * d * 1.02 + .04, Math.min(a, c) * m, ry, rx, sm, kr); } // sūkuriai ant kiekvieno kamuolio
  for (const [x, y, z, r, rz] of [[-.35, .32, 1.02, .5, .35], [.4, .28, .98, .5, -.3], [0, .2, 1.05, .42, 0]]) { const o = new THREE.Mesh(nulipdyk('vejoBruksnis', () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-1, .1, -.2], [-.4, -.12, 0], [.3, -.1, 0], [1, .16, -.2]].map(q => new THREE.Vector3(...q))), 24, .07, 6)), tm); o.position.set(x, y, z - .25); o.scale.set(r, r, r); o.rotation.z = rz; liemuo.add(o); } // vėjo brūkšniai tarp liemens ir kojų
  const akys = milzinoAkys(galva, MILZINAI.vejas.akys, .34, .14, .9); dalis(galva, 'kub', tm, 0, -.42, 1.02, .4, .06, .05);
  const git = sanaris(liemuo, 0, .95, 1.72); git.rotation.z = -1.25; const vm = new THREE.MeshStandardMaterial({ color: 0xcfe0ff, transparent: true, opacity: .62, roughness: .25, envMapIntensity: 1.3, emissive: 0x6f8fe8, emissiveIntensity: .25 }), bm = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .85, roughness: .5 }), kg = new THREE.Mesh(gitarosForma('apvali'), vm); kg.castShadow = true; git.add(kg); // gitara iš vėjo
  dalis(git, 'kub', vm, 0, 1.75, .06, .2, 2.1, .13); dalis(git, 'kub', vm, 0, 3, .06, .34, .5, .13); const sk = new THREE.Mesh(new THREE.TorusGeometry(.25, .035, 8, 30), bm); sk.position.set(0, .08, .17); git.add(sk); for (let i = 0; i < 4; i++) dalis(git, 'kub', bm, -.06 + i * .04, 1.15, .2, .014, 3.5, .014);
  const gs = [[0, -.55, .19, .42, 1], [.42, .3, .17, .17, -1], [-.42, .32, .17, .17, 1], [.45, -.85, .17, .2, -1]].map(([x, y, z, r, p]) => { const o = new THREE.Mesh(LIPDINIAI.sukurys, bm); o.position.set(x, y, z); o.scale.set(r * p, r, r * .4); git.add(o); return o; });
  const vejai = [0, 1, 2].map(i => { const o = new THREE.Mesh(nulipdyk('vejoJuosta', () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 20 }, (_, i) => { const a = i / 19 * 4.4; return new THREE.Vector3(Math.cos(a), i / 19 * .5, Math.sin(a) * .5); })), 60, .03, 5)), bm); o.scale.setScalar(.5 + i * .14); git.add(o); return o; }); // vėjas sukasi aplink gitarą
  g.userData = { k, liemuo, galva, akys, plaukai: [], rankos, kojos, git, juda(u, m, uz) { grojaGitara(u, m, uz); gs.forEach((o, i) => o.rotation.z = -laikas * (1.5 + i * .4) * Math.sign(o.scale.x)); vejai.forEach((o, i) => { o.rotation.y = laikas * (2.2 - i * .5) + i * 2; o.position.y = -.8 + i * .9 + Math.sin(laikas * 2 + i) * .1; }); u.liemuo.scale.setScalar(1 + Math.sin(laikas * 1.8) * .015); } }; return g;
}

// ----- Instrumento dalys, kurias renkame -----
function kurkDali(kar, antra) {
  const d = new THREE.Group(), v = sanaris(d, 0, .6, 0), z = MILZINAI[kar].dalys[antra ? 1 : 0];
  if (z === '🪵') { dalis(v, 'cil', tikra('zieve', { spalva: 0x8a4a2a, t: .8, n: 1 }), 0, 0, 0, .28, 1.2, .28, 0, 0, 1.45); for (const p of DPI) dalis(v, 'cil', medziaga(0xf0c48a), .61 * p, .07 * p, 0, .25, .05, .25, 0, 0, 1.45); }
  else if (z === '⚡') { const s = new THREE.Shape(); [[-.1, .75], [.4, .75], [.14, .2], [.42, .2], [-.28, -.75], [-.06, -.06], [-.36, -.06]].forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const o = new THREE.Mesh(nulipdyk('zaiboDalis', () => new THREE.ExtrudeGeometry(s, { depth: .12, bevelEnabled: true, bevelSize: .04, bevelThickness: .04, bevelSegments: 2 }).translate(0, 0, -.06)), medziaga(0xffdf3a, { emissive: 0xffb000, emissiveIntensity: .9 })); o.castShadow = true; o.position.y = .2; v.add(o); }
  else if (z === '🧊') { const o = new THREE.Mesh(new THREE.BoxGeometry(.3, .24, 1.1), ledinis({ vertexColors: false, spalva: 0xe8f8ff, t: 1 })); for (let i = 0; i < 3; i++) { const q = o.clone(); q.position.set(-.34 + i * .34, i % 2 * .06, 0); q.castShadow = true; v.add(q); } } // ledo klavišai
  else if (z === '💧') { const m = vandensStiklas(0x5fd0ff, .8); dalis(v, 'rut', m, 0, 0, 0, .42); dalis(v, 'kug', m, 0, .5, 0, .33, .68, .33); dalis(v, 'rut', medziaga(0xffffff), -.14, .1, .34, .08); }
  else if (z === '🐚') { const m = tikra('oda', { spalva: 0xffc6b0, t: 2, n: .3, a: .5, roughness: .25, side: THREE.DoubleSide }); for (let i = 0; i < 9; i++) { const a = (i - 4) * .27; dalis(v, 'kug', m, Math.sin(a) * .36, Math.cos(a) * .42 - .1, 0, .12, .85, .1, 3.1416, 0, a); } dalis(v, 'rut', m, 0, -.08, 0, .2, .12, .12); }
  else if (z === '☁️') { const m = tikra('debesis', { spalva: 0xffffff, t: .8, n: .5, a: .25, roughness: .95, kr: 0xc8d4ff, ks: .4 }); for (const [x, y, r] of [[0, .12, .4], [-.38, -.02, .28], [.4, 0, .3], [.12, -.1, .32]]) dalis(v, 'rut', m, x, y, 0, r, r * .85, r * .85); }
  else { const m = tikra('audinys', { spalva: 0xb9a4ff, t: 2, n: .4, roughness: .7, side: THREE.DoubleSide }); dalis(v, 'rut', m, 0, .1, 0, .2, .75, .035, 0, 0, -.4); dalis(v, 'cil', medziaga(0xffffff), 0, 0, .02, .025, 1.7, .025, 0, 0, -.4); } // plunksna
  return d;
}
// Kas išdygsta ten, kur žemė pasiėmė milžiną
function kurkDaiga(kar, r, a) {
  const g = new THREE.Group();
  if (kar === 'ledas') { const m = ledinis({ t: .8 }); for (let n = 0; n < 4; n++) kristalas(g, m, (a() - .5) * .8, -.05, (a() - .5) * .8, .3 + a() * .2, .6 + a() * 1.1, (a() - .5) * .6, (a() - .5) * .6); }
  else if (kar === 'ugnis') { const st = medziaga(0x2a1a14), zd = medziaga(r % 2 ? 0xff5a14 : 0xffb020, { emissive: r % 2 ? 0xff2a00 : 0xff7a00, emissiveIntensity: .7 }); for (let n = 0; n < 3; n++) { const x = (a() - .5) * .9, z = (a() - .5) * .9, h = .6 + a() * .7; dalis(g, 'cil', st, x, h / 2, z, .04, h, .04); for (let i = 0; i < 5; i++) { const q = i * 1.257; dalis(g, 'rut', zd, x + Math.sin(q) * .14, h + .08, z + Math.cos(q) * .14, .06, .2, .1, .5 * Math.cos(q), q, 0); } dalis(g, 'rut', medziaga(0xfff0a0, { emissive: 0xffc040 }), x, h + .1, z, .07); } }
  else if (kar === 'vanduo') { const m = tikra('oda', { spalva: [0xff6f91, 0xffa04a, 0xb06cff, 0x38d0b8][r], t: 2, n: .5, a: .5, roughness: .5 }); for (let n = 0; n < 5; n++) { const q = n * 1.257 + a(), h = .5 + a() * .8; dalis(g, 'cil', m, Math.sin(q) * .2, h / 2, Math.cos(q) * .2, .08, h, .08, Math.cos(q) * .35, 0, -Math.sin(q) * .35); dalis(g, 'rut', m, Math.sin(q) * (.2 + h * .17), h, Math.cos(q) * (.2 + h * .17), .14); } }
  else { const st = medziaga(0x8fc8a8), m = tikra('debesis', { spalva: [0xffffff, 0xe8dcff, 0xffe4f0, 0xdcecff][r], t: 1, n: .4, a: .2, roughness: .95, kr: 0xc8d4ff, ks: .4 }); for (let n = 0; n < 3; n++) { const x = (a() - .5) * .9, z = (a() - .5) * .9, h = .6 + a() * .8; dalis(g, 'cil', st, x, h / 2, z, .035, h, .035); for (const [dx, dy, q] of [[0, .08, .24], [.18, 0, .17], [-.18, 0, .17], [0, 0, .2]]) dalis(g, 'rut', m, x + dx, h + dy, z, q, q * .85, q); } }
  return g;
}

// ----- Ugnies milžinas ne tik groja, bet ir trenkia kumščiu: raudonas ratas parodo, iš kur reikia pabėgti -----
function ugniesKumstis(dt) {
  const m = milzinas; if (!MZ().trenkia) return; m.trenkia = Math.max(0, (m.trenkia || 0) - dt);
  if (m.faze !== 'muzika') { m.taikosi = null; m.ikiSmugio = SKAICIAI.ugniesSmugisKas; return; }
  if (!m.taikosi) { m.ikiSmugio = (m.ikiSmugio ?? SKAICIAI.ugniesSmugisKas) - dt; if (m.ikiSmugio <= 0) { m.taikosi = { x: lyderis.x, z: lyderis.z, t: SKAICIAI.ugniesTaikymasis }; if (!m.ispejo) { m.ispejo = true; zinute('Milžinas kelia kumštį! Bėk iš raudono rato! 🔥', 2.6); } garsas('ne'); } return; }
  m.taikosi.t -= dt; if (m.taikosi.t > 0) return;
  const q = m.taikosi, d = atstumas(lyderis, q); m.taikosi = null; m.ikiSmugio = SKAICIAI.ugniesSmugisKas; m.trenkia = .55; drebulys = .35; garsas('smugis'); for (let i = 0; i < 3; i++) pabirk(q.x, aukstis(q.x, q.z) + .4 + i * .5, q.z, i % 2 ? 0xffc53d : 0xff5a14, 16, 7);
  if (d < SKAICIAI.ugniesSmugioPlotis) { m.jega -= SKAICIAI.ugniesSmugioBauda; lyderis.zalojamas = .3; garsas('oi'); const V = MILZINO_VIETA, a = Math.atan2(lyderis.x - V.x, lyderis.z - V.z); lyderis.x += Math.sin(a) * 1.6; lyderis.z += Math.cos(a) * 1.6; zinute('Oi! Kumštis pataikė!', 1.5); }
}
function rodykKumsti() {
  const m = milzinas; if (!MZ().trenkia) return; if (!m.zyme) { m.zyme = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-1.5708), new THREE.MeshBasicMaterial({ color: 0xff2a14, transparent: true, opacity: .4, depthWrite: false, side: THREE.DoubleSide })); m.zyme.add(new THREE.Mesh(new THREE.TorusGeometry(1, .05, 6, 48).rotateX(1.5708), new THREE.MeshBasicMaterial({ color: 0xffe06a }))); pasaulis.grupe.add(m.zyme); }
  m.zyme.visible = !!m.taikosi; if (m.taikosi) { const q = m.taikosi; m.zyme.position.set(q.x, aukstis(q.x, q.z) + .14, q.z); m.zyme.scale.setScalar(SKAICIAI.ugniesSmugioPlotis * (1.05 - .35 * q.t / SKAICIAI.ugniesTaikymasis)); m.zyme.material.opacity = .3 + Math.abs(Math.sin(laikas * 10)) * .3; }
}
