// Jojami gyvūnai: kiekvienoje karalystėje gyvena po vieną. Mėlynas arklys aprašytas js/vejas.js.
function griauciai(kojuVietos, galvosVieta, uodegosVieta) { // bendri kaulai: kūnas, galva, uodega, kojos
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), galva = sanaris(k, ...galvosVieta), uodega = sanaris(k, ...uodegosVieta), kojos = kojuVietos.map(v => sanaris(k, ...v)); return { g, k, galva, uodega, kojos, K: [k, galva, uodega, ...kojos] };
}
const dazyta = (kita = {}) => svelni(0xffffff, { vertexColors: true, roughness: .6, ...kita });
function akytes(galva, x, y, z, r) { const m = svelni(0x1a1310, { roughness: .08, envMapIntensity: 1.2 }), b = new THREE.MeshBasicMaterial({ color: 0xffffff }); for (const p of [-1, 1]) { const o = new THREE.Mesh(rutulys, m); o.position.set(x * p, y, z); o.scale.setScalar(r); galva.add(o); const t = new THREE.Mesh(rutulys, b); t.position.set(x * p * 1.12, y + r * .45, z + r * .75); t.scale.setScalar(r * .24); galva.add(t); } }

// Ledo karalystė: didelė mėlyna lapė. Uodegos galiukas, pėdutės ir snukutis balti (taip sugalvojo vaikai)
function kurkLape() {
  const V = [[-.27, .95, .6], [.27, .95, .6], [-.27, .95, -.62], [.27, .95, -.62]], { g, k, galva, uodega, kojos, K } = griauciai(V, [0, 1.85, 1.05], [0, 1.3, -.95]), B = 0x2f74d0, T = 0x1d4fa0, W = 0xfafdff, N = 0x141a2c;
  const geo = nulipdyk('lape', () => lipdyk([elips(0, 0, 1.2, 0, .42, .42, .95, B, .15), elips(0, 0, 1.27, .58, .43, .46, .42, B, .15), elips(0, 0, 1.18, -.6, .4, .42, .4, B, .15), kaps(0, [0, 1.35, .68], [0, 1.8, 1], .32, .24, B, .15), elips(0, 0, 1.28, .92, .27, .36, .2, W, .1), elips(0, 0, 1, .15, .3, .28, .65, W, .1),
    elips(1, 0, 1.95, 1.12, .34, .29, .32, B, .1), ...[-1, 1].flatMap(p => [elips(1, .22 * p, 1.85, 1.2, .17, .14, .2, W, .08), kaps(1, [.2 * p, 2.1, 1.02], [.28 * p, 2.5, .96], .14, .03, B, .05), kaps(1, [.2 * p, 2.15, 1.07], [.265 * p, 2.38, 1.035], .075, .02, T, .03)]), kaps(1, [0, 1.87, 1.35], [0, 1.82, 1.72], .16, .075, W, .08), elips(1, 0, 1.87, 1.79, .065, .055, .05, N, .02),
    kaps(2, [0, 1.3, -.95], [0, 1.25, -1.35], .12, .24, B, .1), kaps(2, [0, 1.25, -1.35], [0, 1.5, -1.95], .26, .3, B, .12), kaps(2, [0, 1.58, -2.08], [0, 1.85, -2.45], .27, .05, W, .06),
    ...V.flatMap(([x, y, z], i) => [elips(3 + i, x, 1, z, .18, .32, .25, B, .1), kaps(3 + i, [x, .82, z], [x, .34, z], .125, .095, B, .07), kaps(3 + i, [x, .3, z], [x, .15, z + .01], .1, .1, W, .03), elips(3 + i, x, .1, z + .08, .125, .1, .19, W, .04)])], K, .055));
  apvilk(g, K, [[geo, dazyta({ roughness: .85, ks: .55 })]]); akytes(galva, .175, .16, .33, .062); g.userData = { k, galva, uodega, kojos }; return g;
}
// Ugnies karalystė: deganti alpaka
function kurkAlpaka() {
  const V = [[-.28, 1, .5], [.28, 1, .5], [-.28, 1, -.55], [.28, 1, -.55]], { g, k, galva, uodega, kojos, K } = griauciai(V, [0, 2.45, .95], [0, 1.6, -.95]), B = 0xd98a4a, W = 0xf0c48c, T = 0x5a2414, N = 0x2b1712, V2 = (x, y, z, r) => elips(0, x, y, z, r, r, r, B, .07), vilna = [];
  for (let i = 0; i < 26; i++) { const a = i * 2.4, z = -.8 + i / 25 * 1.55; vilna.push(V2(Math.sin(a) * .36, 1.35 + Math.cos(a) * .32, z, .2)); }
  const geo = nulipdyk('alpaka', () => lipdyk([elips(0, 0, 1.35, 0, .48, .46, .9, B, .12), ...vilna, kaps(0, [0, 1.55, .65], [0, 2.35, .92], .3, .22, B, .12), ...[0, 1, 2, 3].flatMap(i => [-1, 1].map(p => V2(.17 * p, 1.7 + i * .2, .78 + i * .06, .15))),
    elips(1, 0, 2.55, 1, .27, .27, .27, B, .08), ...[-.14, 0, .14].map(x => elips(1, x, 2.78, .98, .14, .13, .15, B, .06)), kaps(1, [0, 2.48, 1.15], [0, 2.43, 1.42], .17, .13, W, .06), elips(1, 0, 2.49, 1.54, .07, .05, .04, N, .03), ...[-1, 1].map(p => kaps(1, [.17 * p, 2.72, .92], [.27 * p, 3.02, .9], .08, .03, W, .05)), elips(2, 0, 1.58, -.98, .18, .2, .18, B, .08),
    ...V.flatMap(([x, y, z], i) => [elips(3 + i, x, 1, z, .22, .34, .25, B, .1), kaps(3 + i, [x, .75, z], [x, .2, z], .15, .1, W, .08), elips(3 + i, x, .09, z + .05, .12, .09, .15, T, .03)])], K, .055, [[0, 1.4, -.1, .8, 0xe8501c, .5], [0, 2.1, .8, .4, 0xe8501c, .45]]));
  apvilk(g, K, [[geo, dazyta({ kr: 0xff6a1a, ks: .8, roughness: .9, envMapIntensity: .25 })]]); akytes(galva, .2, .13, .24, .06);
  const lie = nulipdyk('liepsnele', () => { const c = new THREE.ConeGeometry(1, 1, 12, 4); c.translate(0, .5, 0); const p = c.attributes.position, s = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * (1 + Math.sin(y * 3.1) * .5) + Math.sin(y * 3) * .25); SP.set(0xe8350a).lerp(SP3.set(0xffe36a), y); s.push(SP.r, SP.g, SP.b); } c.setAttribute('color', new THREE.Float32BufferAttribute(s, 3)); c.computeVertexNormals(); return c; }), lm = dazyta({ emissive: 0xff3c00, emissiveIntensity: .35, roughness: .5, transparent: true, opacity: .92 }), liepsnos = [];
  const L = (t, x, y, z, r, h, rx = 0, rz = 0) => { const o = new THREE.Mesh(lie, lm); o.position.set(x, y, z); o.scale.set(r, h, r); o.rotation.set(rx, 0, rz); t.add(o); liepsnos.push(o); };
  for (let i = 0; i < 7; i++) L(galva, (i - 3) * .07, .36 - Math.abs(i - 3) * .03, .02 - i % 2 * .1, .1, .42 + i % 3 * .1, -.25, -(i - 3) * .14); // liepsnojanti šukuosena
  for (let i = 0; i < 6; i++) { L(k, 0, 1.75 + i * .13, .5 + i * .035, .13, .5, -1, 0); for (const p of [-1, 1]) L(k, .2 * p, 1.7 + i * .12, .6 + i * .045, .1, .38, -.7, -.7 * p); }
  for (let i = 0; i < 12; i++) for (const p of [-1, 1]) if (i % 6 < 5) L(k, .42 * p, 1.35 + (i % 2) * .22, -.75 + i % 6 * .24, .12, .42, -.5, -.75 * p); for (let i = 0; i < 5; i++) L(uodega, (i - 2) * .06, 0, -.1, .11, .5 + i % 2 * .15, -.9, -(i - 2) * .3); kojos.forEach((j, i) => { for (const p of [-1, 1]) L(j, .11 * p, -.55, -.02, .06, .24, -.3, -.5 * p); });
  g.userData = { k, galva, uodega, kojos, liepsnos }; return g;
}
// Vandens karalystė: ryklys
function kurkRykli() {
  const { g, k, galva, uodega, kojos, K } = griauciai([], [0, 1.2, .7], [0, 1.2, -.7]), B = 0x5b7f96, T = 0x3c5b72, W = 0xeaf3f6, R = 0x8c3a44;
  const geo = nulipdyk('ryklys', () => lipdyk([elips(0, 0, 1.2, .05, .5, .5, 1.15, B, .18), elips(0, 0, 1, .15, .4, .36, 1, W, .07), elips(1, 0, 1.24, 1.1, .41, .36, .6, B, .2), kaps(1, [0, 1.27, 1.4], [0, 1.3, 1.85], .25, .1, B, .14), elips(1, 0, .98, 1.1, .32, .2, .5, W, .07), elips(1, 0, 1.05, 1.5, .2, .045, .13, R, .03),
    kaps(2, [0, 1.2, -.7], [0, 1.25, -1.85], .38, .1, B, .2), kaps(2, [0, 1.02, -.7], [0, 1.15, -1.5], .25, .06, W, .06), ...[.22, .1, 0].map((d, i) => kaps(2, [0, 1.25 + i * .25, -1.85 - i * .13], [0, 1.5 + i * .25, -1.98 - i * .13], .085 - i * .018, .07 - i * .018, T, .06)), kaps(2, [0, 1.22, -1.85], [0, .8, -2.1], .08, .03, T, .06),
    ...[-1, 1].flatMap(p => [kaps(0, [.38 * p, 1, .45], [.85 * p, .78, .1], .1, .07, B, .08), kaps(0, [.85 * p, .78, .1], [1.15 * p, .66, -.2], .07, .025, T, .05), kaps(0, [.42 * p, 1.02, .2], [.8 * p, .8, -.02], .06, .05, B, .08)]), ...[0, 1, 2].map(i => kaps(0, [0, 1.6, -.38 - i * .13], [0, 2.08 - i * .12, -.72 - i * .05], .09 - i * .01, .03, T, .07))], K, .05, [[0, 1.75, .2, .55, T, .5], [0, 1.6, 1.2, .4, T, .45]]));
  apvilk(g, K, [[geo, dazyta({ roughness: .3, envMapIntensity: .8, ks: .5 })]]); akytes(galva, .385, .1, .55, .06);
  const d = new THREE.ConeGeometry(.032, .085, 6), dm = svelni(0xffffff); for (let i = 0; i < 9; i++) { const a = (i - 4) * .27, o = new THREE.Mesh(d, dm); o.position.set(Math.sin(a) * .2, -.115, .74 + Math.cos(a) * .16); o.rotation.x = Math.PI; galva.add(o); }
  for (const p of [-1, 1]) for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.CapsuleGeometry(.012, .2, 3, 6), svelni(T)); o.position.set(.462 * p - i * .004 * p, 1.17, .62 - i * .09); o.rotation.x = .2; k.add(o); } // žiaunos
  g.userData = { k, galva, uodega, kojos, plaukia: 1 }; return g;
}
// Augalų karalystė: didelis kolibris
function kurkKolibri() {
  const { g, k, galva, uodega, kojos, K } = griauciai([], [0, 1.75, .65], [0, 1.05, -.65]), Z = 0x159a6c, T = 0x0c6a7a, W = 0xeef3e6, R = 0xe0245e, N = 0x23272b;
  const geo = nulipdyk('kolibris', () => lipdyk([elips(0, 0, 1.25, 0, .42, .46, .78, Z, .15), elips(0, 0, 1.13, .2, .35, .38, .55, W, .08), kaps(0, [0, 1.4, .4], [0, 1.72, .62], .36, .28, Z, .15), elips(0, 0, 1.55, .72, .24, .24, .15, R, .07), elips(1, 0, 1.88, .74, .31, .29, .32, Z, .1), elips(1, 0, 1.73, .86, .2, .14, .18, R, .06), kaps(1, [0, 1.87, .98], [0, 1.83, 2.05], .06, .018, N, .05),
    kaps(2, [0, 1.12, -.6], [0, .98, -1], .27, .18, Z, .12), ...[-2, -1, 0, 1, 2].map(i => kaps(2, [i * .05, 1, -.95], [i * .2, .78 + Math.abs(i) * .03, -1.75 + Math.abs(i) * .1], .1, .07, i % 2 ? T : Z, .03)), ...[-1, 1].flatMap(p => [kaps(0, [.13 * p, .85, -.05], [.15 * p, .66, .05], .045, .03, N, .04), elips(0, .15 * p, .62, .1, .05, .03, .09, N, .03)])], K, .045, [[0, 1.75, -.2, .45, 0x35d08a, .6], [0, 2.1, .7, .25, 0x4be0c0, .6]]));
  apvilk(g, K, [[geo, dazyta({ roughness: .28, envMapIntensity: 1, kr: 0x8affc8, ks: .6 })]]); akytes(galva, .25, .17, .22, .075);
  const pav = nulipdyk('kolibrioSparnas', () => paveikslas(512, 256, t => { for (let i = 0; i < 11; i++) { const a = -.5 + i * .17, x = 30 + i * 6, l = 455 - i * 34; t.save(); t.translate(x, 70 + i * 6); t.rotate(a * .55); const q = t.createLinearGradient(0, 0, l, 0); q.addColorStop(0, '#12805e'); q.addColorStop(.5, '#1b6f86'); q.addColorStop(1, '#2b3f5c'); t.fillStyle = q; t.strokeStyle = 'rgba(220,255,245,.55)'; t.lineWidth = 2.5; t.beginPath(); t.ellipse(l / 2, 0, l / 2, 19, 0, 0, 7); t.fill(); t.stroke(); t.beginPath(); t.moveTo(6, 0); t.lineTo(l - 8, 0); t.stroke(); t.restore(); } }));
  const sparnai = [-1, 1].map(p => { const s = sanaris(k, .3 * p, 1.5, .2), f = nulipdyk('kolSp' + p, () => { const q = new THREE.PlaneGeometry(2.3, 1.3, 10, 4); q.rotateX(-1.5708); q.translate(1.08, 0, -.3); const a = q.attributes.position; for (let i = 0; i < a.count; i++) { a.setY(i, Math.sin(a.getX(i) * 1.2) * .2); a.setX(i, a.getX(i) * p); } q.computeVertexNormals(); return q; }), o = new THREE.Mesh(f, svelni(0xffffff, { map: pav, side: THREE.DoubleSide, alphaTest: .4, roughness: .35, ks: .3, emissive: 0xffffff, emissiveMap: pav, emissiveIntensity: .2 })); o.castShadow = true; s.add(o); return s; });
  g.userData = { k, galva, uodega, kojos, sparnai }; return g;
}

// greitis – kaip greitai neša; skrenda – kaip aukštai (0 – bėga žeme); balnas – kaip aukštai sėdi lyderis
const ZIRGAI = {
  ledas: { kurk: () => kurkLape(), zenklas: '🦊', greitis: SKAICIAI.arklioGreitis, skrenda: 0, balnas: .9, zn: 3.8, uzduotis: 'Sniege bėgioja didelė mėlyna lapė. Prieik prie jos! 🦊', radai: 'Mėlynoji lapė nori su tavimi draugauti! Galite joti. 🦊', joja: 'Jojam ant lapės! 🦊' },
  ugnis: { kurk: () => kurkAlpaka(), zenklas: '🦙', greitis: SKAICIAI.alpakosGreitis, skrenda: 0, balnas: 1.15, zn: 4.4, uzduotis: 'Tarp ugnikalnių vaikšto deganti alpaka. Prieik prie jos! 🦙', radai: 'Ugnies alpaka dega, bet draugų nenudegina! Galite joti. 🦙🔥', joja: 'Alpaka lekia kaip liepsna! 🦙🔥' },
  vanduo: { kurk: () => kurkRykli(), zenklas: '🦈', plaukia: 1, greitis: SKAICIAI.ryklioGreitis, skrenda: SKAICIAI.ryklioAukstis, balnas: 1, zn: 3.6, uzduotis: 'Tarp koralų plaukioja ryklys. Nebijok, priplauk prie jo! 🦈', radai: 'Ryklys geras! Jis nori tave pavėžinti. 🦈', joja: 'Plaukiam ant ryklio! 🦈' },
  augalai: { kurk: () => kurkKolibri(), zenklas: '🐦', greitis: SKAICIAI.kolibrioGreitis, skrenda: SKAICIAI.kolibrioAukstis, balnas: .95, zn: 4, uzduotis: 'Pievoje sparnais plazdena didelis kolibris. Prieik prie jo! 🐦', radai: 'Didelis kolibris nori tave paskraidinti! 🐦', joja: 'Skrendam ant kolibrio! 🐦' },
  vejas: { kurk: () => kurkArkli(), zenklas: '🐴', greitis: SKAICIAI.arklioGreitis, skrenda: 0, balnas: 1.25, zn: 4.6, vieta: { x: -14, z: -7 }, uzduotis: 'Pievoje ganosi mėlynas arklys. Prieik prie jo! 🐴', radai: 'Mėlynas arklys nori su tavimi draugauti! Galite joti. 🐴', joja: 'Nagi, jojam! 🐴' }
};
function kurkZirga(kar) {
  arklys = null; const D = ZIRGAI[kar]; if (!D) return; const r = pas.arklys; let t = D.vieta && { ...D.vieta };
  if (!t) { t = { x: 16, z: -10 }; for (let i = 0; i < 60; i++) { const a = 1.9 + i * .9, R = 17 + i % 5 * 2, x = Math.sin(a) * R, z = Math.cos(a) * R; if (arLaisva(x, z) && !pasaulis.kliutys.some(q => Math.hypot(q.x - x, q.z - z) < q.r + 2.5)) { t = { x, z }; break; } } } else if (!r) stumk(t, 1.5);
  const o = D.kurk(), zn = zenklas(D.zenklas, 1.8); pasaulis.grupe.add(o, zn); arklys = { D, o, zn, x: r ? 2.5 : t.x, z: r ? -3 : t.z, r: 0, eina: 0, aukstai: 0 };
}
const galiSkristi = () => kar === 'vejas' || issaugota.moka >= SKAICIAI.skristiReikiaJudesiu; // vėjo paukštis didelis iš karto, o drakonai turi paaugti
const zirgoUzduotis = () => arklysLaukia() && (pasaulis.kar === 'vejas' || issaugota.moka >= 2);
const arOre = () => zaidejas.joja === 'p' || zaidejas.joja === 'a' && arklys && arklys.D.skrenda > 0;
const jojimoGreitis = () => zaidejas.joja === 'p' ? (kar === 'vejas' ? SKAICIAI.skrydzioGreitis : SKAICIAI.drakonoSkrydis) : arklys.D.greitis;
function rodykZirga() {
  const a = arklys; if (!a) return; const w = a.o.userData, D = a.D, joja = zaidejas.joja === 'a', f = laikas * (joja ? 13 : 10), y = aukstis(a.x, a.z); a.aukstai += ((joja ? D.skrenda : 0) - a.aukstai) * .08;
  a.o.position.set(a.x, y + a.aukstai + (D.skrenda ? Math.sin(laikas * 2.2) * .12 + .15 : Math.abs(Math.sin(laikas * 9)) * .25 * a.eina), a.z); a.o.rotation.y = a.r; w.kojos.forEach((n, i) => n.rotation.x = Math.sin(f + (i % 3 ? 3.14 : 0)) * .75 * a.eina);
  if (w.plaukia) { const p = laikas * (2.5 + a.eina * 5); w.uodega.rotation.y = Math.sin(p) * .4; w.k.rotation.y = Math.sin(p + 1.2) * .07; w.galva.rotation.y = Math.sin(p + 2.2) * .12; if (joja && a.eina > .3 && Math.random() < .12) pabirk(a.x, y + a.aukstai + 1, a.z, 0xbdf3ff, 1, 1.5); }
  else { w.galva.rotation.x = pas.arklys || D.skrenda ? Math.sin(laikas * 1.5) * .07 : .4 + Math.sin(laikas * 2) * .1; w.uodega.rotation.z = D.skrenda ? 0 : Math.sin(laikas * 2.5) * .25; w.uodega.rotation.x = D.skrenda ? Math.sin(laikas * 3) * .08 : .15 + a.eina * .5; }
  if (w.sparnai) { const s = .2 + Math.sin(laikas * 34) * .65; w.sparnai.forEach((n, i) => n.rotation.z = i ? s : -s); }
  if (w.liepsnos) w.liepsnos.forEach((l, i) => l.scale.y = (l.userData.h0 = l.userData.h0 || l.scale.y) * (1 + Math.sin(laikas * 11 + i * 2.3) * .2));
  if (w.liepsnos && Math.random() < .22) pabirk(a.x, y + 1.9 + Math.random() * .8, a.z, Math.random() < .5 ? 0xffb52e : 0xff5a14, 1, 1.6); // žiežirbos
  a.zn.visible = !pas.arklys && !kova && vyksta; a.zn.position.set(a.x, y + D.zn + Math.sin(laikas * 3) * .2, a.z);
}
