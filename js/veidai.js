// Tikroviški veidai. Kiekvienas veidas turi savo bruožus, o odą, antakius ir lūpas nupiešiame atskirai.
// Galva lipdoma be matmenų: smakras – 0, viršugalvis – apie 1. Skaičiai prie bruožų: 1 – įprastas dydis.
const VEIDAI = {
  // Lyderiai (graz): tokie pat dailūs kaip karalienės, tik be pagražinimų; kiekvienas savaip
  lyderis: { oda: '#f2c6a6', lupos: '#c9796e', antakiai: '#4a2f1c', akys: ['#2a72c0', '#b4e2ff'], zandas: .98, smakras: 1.04, nosis: .94, ilgisN: 1.18, kaktos: 0, antakis: .1, storis: 1.45, akis: 1.2, lupa: .9, sypsena: 1.35, raudonis: .5, blakstienos: 1, graz: 1, kampas: .5, pieva: .95 },
  // Karalienės (graz): švelnūs bruožai, kiekviena sava. kampas – kiek pakelti akių kampučiai, pieva – kiek apvalūs skruostai, rastas – piešinys ant veido
  karaliene: { oda: '#fbe3da', lupos: '#d4647e', antakiai: '#8d8288', akys: ['#2a86d0', '#d6f6ff'], zandas: .84, smakras: .8, nosis: .8, ilgisN: 1.22, kaktos: 0, antakis: .1, storis: .95, akis: 1.24, lupa: 1.05, sypsena: 1, raudonis: .5, blakstienos: 1.7, seseliai: '#8fb8ea', moteris: 1, graz: 1, kampas: .9, pieva: .9, rastas: 'snaige', rastoSp: '#5fb2ec' },
  // Kareiviai: rūstūs ir susikaupę, kiekvienas kitoks
  k0: { oda: '#dba583', lupos: '#a5655a', antakiai: '#2e1d12', akys: ['#4b5f6e', '#a9bcc8'], zandas: 1.14, smakras: 1.25, nosis: 1.15, ilgisN: 1.05, kaktos: 1, antakis: -.5, storis: 1.5, akis: .86, lupa: .7, sypsena: -.5, raudonis: .22, raukslesV: .7, barzda: '#3a2417', barzdosTipas: 'pilna' },
  k1: { oda: '#f0c3a6', lupos: '#b56f66', antakiai: '#a8622c', akys: ['#3d7a52', '#a8d8a8'], zandas: .98, smakras: 1.05, nosis: .95, ilgisN: 1.15, kaktos: .8, antakis: -.42, storis: 1.25, akis: .9, lupa: .8, sypsena: -.4, raudonis: .45, raukslesV: .35, barzda: '#b5652b', barzdosTipas: 'usai', strazdanos: 1 },
  k2: { oda: '#9a6444', lupos: '#7c4438', antakiai: '#15100d', akys: ['#3a2313', '#8a5a34'], zandas: 1.06, smakras: 1.15, nosis: 1.25, ilgisN: .95, kaktos: .95, antakis: -.46, storis: 1.35, akis: .9, lupa: 1.1, sypsena: -.45, raudonis: .1, raukslesV: .45, randas: 1 },
  k3: { oda: '#e6bba2', lupos: '#a86c66', antakiai: '#b9bcc0', akys: ['#4f86b4', '#cfe6f4'], zandas: 1, smakras: 1.1, nosis: 1.2, ilgisN: 1.2, kaktos: 1.1, antakis: -.44, storis: 1.7, akis: .84, lupa: .6, sypsena: -.55, raudonis: .3, raukslesV: 1, barzda: '#c9ccd0', barzdosTipas: 'ilga' },
  k4: { oda: '#d9a67c', lupos: '#a8665a', antakiai: '#1c1512', akys: ['#2e1c10', '#6e4826'], zandas: 1.1, smakras: .95, nosis: 1.02, ilgisN: .85, kaktos: .5, antakis: -.4, storis: 1.1, akis: .8, lupa: .9, sypsena: -.42, raudonis: .2, raukslesV: .25, seriai: 1 },
  k5: { oda: '#efcab4', lupos: '#b86a66', antakiai: '#6b4a2c', akys: ['#5a6a74', '#c0ced6'], zandas: .88, smakras: .88, nosis: .85, ilgisN: 1, kaktos: .3, antakis: -.42, storis: 1, akis: 1, lupa: 1, sypsena: -.38, raudonis: .3, raukslesV: .15, blakstienos: 1, moteris: 1 }
};
// Išsigandusi karalienė: tas pats veidas, tik pakelti antakiai, plačios akys, nusvirę lūpų kampučiai
const issigandes = v => ({ ...v, baime: 1, kaktos: .1, akis: v.akis + .2, lupa: v.lupa * .88, sypsena: -1.1, raudonis: v.raudonis * .5 });
VEIDAI.karalieneBijo = issigandes(VEIDAI.karaliene);
VEIDAI.burtininke = { ...VEIDAI.karaliene, antakiai: '#8a6a4a', seseliai: '#d8a8d8', rastas: null }; // gerosios burtininkės
// Debesų karalius: šviesus kaip debesis, geraširdis, panašus į karalienes
VEIDAI.debesuKaralius = { ...VEIDAI.karaliene, oda: '#f9e6e0', lupos: '#cc7f84', antakiai: '#8fa6d4', akys: ['#3a6cc8', '#c8e6ff'], zandas: 1.12, smakras: 1.1, nosis: 1.08, ilgisN: 1.12, storis: 2, akis: 1.2, lupa: .85, sypsena: 1.5, raudonis: .7, blakstienos: .8, seseliai: '#a9b8ea', kampas: .3, pieva: 1.1, rastas: 'debesis', rastoSp: '#8fb0ec' };
VEIDAI.debesuKaraliusBijo = issigandes(VEIDAI.debesuKaralius);
const KAREIVIU_VEIDAI = 6; let kareivioNr = 0;
const AKIS = [.155, .505, .285, .105]; // akies vieta ir dydis

// Karalienės veidas: plona nosytė, aukšti skruostikauliai, smulkus smakras, didelės akys
function grazuForma(v, lastele) {
  const P = [-1, 1], O = 0xffffff, E = (x, y, z, a, b, c, k) => elips(0, x, y, z, a, b, c, O, k), C = (a, b, r1, r2, k) => kaps(0, a, b, r1, r2, O, k), [ax, ay, az, ar] = AKIS, s = v.sypsena * .018, n = v.nosis / .8, N = (v.ilgisN - 1) * .12, a = v.akis, q = v.pieva, L = v.lupa, lw = .092 + .012 * L, kp = .012 + .008 * v.kampas;
  return lipdyk([E(0, .68, -.06, .355, .36, .43, .1), E(0, .48, .1, .3, .33, .285, .12), E(0, .25, .11, .215 * v.zandas, .17, .222, .16), E(0, .085, .258, .066 * v.smakras, .05, .062, .1),
    ...P.flatMap(p => [C([.25 * p, .34, 0], [.11 * p * v.smakras, .125, .19], .048 * v.zandas, .046, .13), E(.18 * p, .378 + .03 * (1 - q), .212, .1 * q, .085 * q, .105, .13), E(.33 * p, .45, -.06, .026, .085, .055, .025)]), C([-.14, .612, .312], [.14, .612, .312], .024, .024, .09),
    C([0, .57, .352], [0, .43 - N, .404], .015 * n, .02 * n, .05), E(0, .402 - N, .424, .0265 * n, .024 * n, .028, .032), ...P.map(p => E(.029 * p * n, .393 - N, .4, .016 * n, .0155, .022, .022)),
    ...P.map(p => isk(E(ax * p, ay + .014, .487, .1, .055, .085, .07))), ...P.map(p => E(ax * p, ay, az, ar + .013, ar + .011, ar + .013, .035)),
    ...P.map(p => isk(C([(ax - .05 * a) * p, ay - .01, .392], [(ax + .053 * a) * p, ay + kp, .372], .017 * a, .015 * a, .007))), ...P.map(p => isk(E(ax * p, ay + .002, .41, .056 * a, .025 * a, .06, .007))),
    E(0, .24, .275, .125, .075, .1, .1), ...P.flatMap(p => [C([.014 * p, .2505, .372], [lw * p, .238 + s, .318], .0125 * L, .0045, .014), C([0, .21, .37], [lw * .78 * p, .227 + s * .8, .328], .0185 * L, .006, .018), isk(C([0, .229, .4], [lw * 1.05 * p, .2365 + s, .328], .004, .003, .006)), isk(E(.016 * p * n, .376 - N, .424, .0075 * n, .006, .009, .008))]), isk(C([0, .36 - N, .42], [0, .28, .396], .005, .007, .018)), isk(C([-.025, .168, .388], [.025, .168, .388], .009, .009, .035))], [0], lastele);
}
function veidoForma(v, lastele) { if (v.graz) return grazuForma(v, lastele);
  const P = [-1, 1], O = 0xffffff, E = (x, y, z, a, b, c, k) => elips(0, x, y, z, a, b, c, O, k), C = (a, b, r1, r2, k) => kaps(0, a, b, r1, r2, O, k), [ax, ay, az, ar] = AKIS, s = v.sypsena * .018, n = v.nosis, N = (v.ilgisN - 1) * .12, a = v.akis, m = v.moteris ? 1 : 0, lw = (m ? .076 : .1) + .012 * v.lupa, ak = m ? .029 : .032;
  return lipdyk([E(0, .68, -.06, .36, .36, .43, .1), E(0, .47, .1, .305, .34, .29, .12), E(0, .22, .1, .215 * v.zandas, .16, .24, .15), E(0, .085, .27, .08 * v.smakras, .062, .08, .1),
    ...P.flatMap(p => [C([.27 * p, .32, .0], [.13 * p * v.smakras, .12, .2], .05 * v.zandas, .05, .12), E(.185 * p, .385, .2, .1, .085, .11, .11), E(.335 * p, .45, -.06, .028, .095, .06, .025)]),
    C([-.15, .6, .315], [.15, .6, .315], .028 + .02 * v.kaktos, .028 + .02 * v.kaktos, .07), ...(v.kaktos > .2 ? P.map(p => C([.05 * p, .585, .36], [.2 * p, .625, .3], .022 * v.kaktos, .018 * v.kaktos, .04)) : []),
    C([0, .575, .345], [0, .41 - N, .435], .026 * (.6 + .4 * n), .036 * n, .05), E(0, .385 - N, .455, .04 * n, .036, .042, .03), ...P.map(p => E(.046 * p * n, .378 - N, .418, .027 * n, .025, .033, .024)),
    ...P.map(p => isk(E(ax * p, ay + .012, .485, .1, .055, .085, .07))), ...P.map(p => E(ax * p, ay, az, ar + .013, ar + .011, ar + .013, .035)),
    ...P.map(p => isk(C([(ax - .052 * a) * p, ay - .008, .392], [(ax + .055 * a) * p, ay + (m ? .012 : .004), .372], .021 * a, .019 * a, .007))), ...P.map(p => isk(E(ax * p, ay + .002, .41, .058 * a, ak * a, .06, .007))),
    E(0, .235, .32, .12, .075, .1, .07), ...P.flatMap(p => [C([.012 * p, .252, .405], [lw * p, .24 + s, .345], .014 * v.lupa, .005, .016), C([0, .206, .4], [lw * .8 * p, .228 + s * .8, .35], .021 * v.lupa, .006, .02), isk(C([0, .228, .434], [lw * 1.06 * p, .236 + s, .355], .0045, .0035, .006)), isk(E(.022 * p * n, .36 - N, .452, .011 * n, .009, .013, .01))]), isk(C([0, .33 - N, .452], [0, .277, .43], .009, .011, .02)), isk(C([-.03, .165, .418], [.03, .165, .418], .012, .012, .035))], [0], lastele);
}
const VP = { w: 1, y0: -.06, h: 1.2 }; // kokią galvos dalį dengia piešinys
// Piešinys ant veido: snaigės, liepsnelės arba lapeliai prie akių ir ant kaktos
function pieskRasta(t, v, X, Y, U) {
  const pies = { // kiekvienas piešinukas – apie 1 dydžio, viršūnė į viršų
    snaige: () => { for (let i = 0; i < 6; i++) { t.save(); t.rotate(i * 1.0472); t.beginPath(); t.moveTo(0, 0); t.lineTo(0, -1); for (const q of [.5, .75]) { t.moveTo(-.24, -q - .22); t.lineTo(0, -q); t.lineTo(.24, -q - .22); } t.stroke(); t.restore(); } },
    liepsna: () => { t.beginPath(); t.moveTo(0, -1.25); t.bezierCurveTo(.15, -.6, .75, -.3, .5, .35); t.bezierCurveTo(.35, .8, -.35, .8, -.5, .35); t.bezierCurveTo(-.65, -.05, -.25, -.2, -.25, -.55); t.bezierCurveTo(-.1, -.5, 0, -.8, 0, -1.25); t.fill(); },
    debesis: () => { t.beginPath(); for (const [x, y, r] of [[-.6, .2, .42], [0, -.15, .6], [.6, .2, .42], [0, .25, .4]]) { t.moveTo(x + r, y); t.arc(x, y, r, 0, 7); } t.fill(); },
    lapas: () => { t.beginPath(); t.moveTo(0, -1.1); t.quadraticCurveTo(.75, -.2, 0, .9); t.quadraticCurveTo(-.75, -.2, 0, -1.1); t.fill(); }
  }[v.rastas];
  t.save(); t.fillStyle = t.strokeStyle = v.rastoSp; t.lineCap = 'round'; t.lineWidth = .17;
  for (const [x, y, d, k] of [[0, .735, .03, 0], [.05, .722, .017, .6], [.093, .705, .012, .8], [.272, .565, .019, .7], [.292, .515, .014, 1], [.298, .468, .01, 1.3]]) for (const p of x ? [-1, 1] : [1]) { t.save(); t.translate(X(x * p), Y(y)); t.scale(U(d), U(d) * VP.w / VP.h); t.rotate(k * p); t.globalAlpha = .9; pies(); t.restore(); }
  t.restore();
}
function veidoPav(v) {
  return paveikslas(1024, 1024, (t, W, H) => {
    const X = x => (x / VP.w + .5) * W, Y = y => (1 - (y - VP.y0) / VP.h) * H, U = r => r / VP.w * W, P = [-1, 1], rnd = atsitiktinis(7), s = v.sypsena * .018, N = (v.ilgisN - 1) * .12, a = v.akis, [ax, ay] = AKIS, lw = (v.graz ? .092 : v.moteris ? .076 : .1) + .012 * v.lupa;
    const deme = (x, y, r, sp, st, ry = r) => { t.save(); t.translate(X(x), Y(y)); t.scale(U(r), U(ry) * H / W / VP.h * VP.w); const g = t.createRadialGradient(0, 0, 0, 0, 0, 1), c = new THREE.Color(sp).getStyle().replace('rgb', 'rgba'); g.addColorStop(0, c.replace(')', `,${st})`)); g.addColorStop(.5, c.replace(')', `,${st * .5})`)); g.addColorStop(1, c.replace(')', ',0)')); t.fillStyle = g; t.fillRect(-1, -1, 2, 2); t.restore(); };
    const linija = (tsk, sp, st, pl) => { t.strokeStyle = sp; t.globalAlpha = st; t.lineWidth = U(pl); t.lineCap = 'round'; t.beginPath(); t.moveTo(X(tsk[0]), Y(tsk[1])); t.quadraticCurveTo(X(tsk[2]), Y(tsk[3]), X(tsk[4]), Y(tsk[5])); t.stroke(); t.globalAlpha = 1; };
    t.fillStyle = v.oda; t.fillRect(0, 0, W, H); const tam = '#' + new THREE.Color(v.oda).multiplyScalar(.42).getHexString();
    for (let i = 0; i < 2600; i++) { t.globalAlpha = .035; t.fillStyle = i % 2 ? '#a04a30' : '#fff4e6'; t.beginPath(); t.arc(rnd() * W, rnd() * H, 1 + rnd() * 3, 0, 7); t.fill(); } t.globalAlpha = 1;
    if (v.graz) { // švelnūs skaistalai, akių šešėliai ir šviesa ant skruostų bei nosies
      for (const p of P) { deme(.225 * p, .37, .13, v.lupos, v.raudonis * .62, .085); deme((ax + .02) * p, ay + .065, .125, v.seseliai || tam, v.seseliai ? .75 : .2, .055); deme((ax + .075) * p, ay + .035, .06, v.seseliai || tam, v.seseliai ? .55 : .12, .035); deme(.215 * p, .445, .07, '#ffffff', .3, .025); deme(ax * p, .435, .1, '#' + new THREE.Color(v.oda).lerp(new THREE.Color('#ffffff'), v.seseliai ? .3 : .14).getHexString(), .5, .03); deme(.31 * p, .2, .11, tam, .1, .2); deme(.04 * p, .46, .025, tam, .13, .09); }
      deme(0, .49, .016, '#ffffff', .34, .1); deme(0, .408 - N, .016, '#ffffff', .4, .014); deme(0, .284, .02, '#ffffff', .22, .01); deme(0, .165, .05, tam, .13, .014); deme(0, .72, .14, '#ffffff', .16, .07);
    } else {
    for (const p of P) { deme(.2 * p, .36, .13, '#d8584a', v.raudonis * .55, .1); deme(ax * p, ay + .03, .13, v.seseliai || tam, v.seseliai ? .34 : .28, .065); deme((ax - .075) * p, ay, .05, tam, .22); deme(.3 * p, .2, .12, tam, .16, .2); } deme(0, .385 - N, .07, '#d8584a', v.raudonis * .5); deme(0, .16, .07, tam, .14, .02); }
    if (v.seriai || v.barzda) for (let i = 0; i < 5200; i++) { const x = (rnd() - .5) * .6, y = .02 + rnd() * .3, d = Math.hypot(x / .3, (y - .2) / .2); if (y > .17 && Math.abs(x) < .12 + (y - .17) * .3 && !(y > .26 && y < .31) || d > 1.25) continue; t.globalAlpha = .3; t.fillStyle = v.barzda || v.antakiai; t.fillRect(X(x), Y(y), 2, 3); } t.globalAlpha = 1;
    if (v.strazdanos) for (let i = 0; i < 90; i++) { const x = (rnd() - .5) * .5, y = .38 + (rnd() - .5) * .12; t.globalAlpha = .4; t.fillStyle = '#a5582e'; t.beginPath(); t.arc(X(x), Y(y), 1.5 + rnd() * 2.5, 0, 7); t.fill(); } t.globalAlpha = 1;
    // Lūpos
    const Lx = lw * 1.02, cy = .236 + s, vid = .228, hv = .031 * v.lupa, ha = .04 * v.lupa; t.beginPath(); t.moveTo(X(-Lx), Y(cy)); t.bezierCurveTo(X(-Lx * .6), Y(vid + hv * .75), X(-.03), Y(vid + hv * 1.15), X(0), Y(vid + hv * .8)); t.bezierCurveTo(X(.03), Y(vid + hv * 1.15), X(Lx * .6), Y(vid + hv * .75), X(Lx), Y(cy)); t.bezierCurveTo(X(Lx * .6), Y(vid - ha * .95), X(.03), Y(vid - ha * 1.15), X(0), Y(vid - ha * 1.12)); t.bezierCurveTo(X(-.03), Y(vid - ha * 1.15), X(-Lx * .6), Y(vid - ha * .95), X(-Lx), Y(cy)); t.save(); t.filter = 'blur(2px)'; t.globalAlpha = v.moteris ? .92 : .72; t.fillStyle = v.lupos; t.fill(); t.restore();
    deme(0, vid - ha * .55, .045, '#ffe4de', v.moteris ? .42 : .2, .012); linija([-Lx, cy, 0, vid - .006 - s * .4, Lx, cy], '#4a1c1a', .75, .0055); for (const p of P) deme(Lx * p, cy, .016, '#4a1c1a', .4);
    // Akių krašteliai ir raukšlelė virš voko
    for (const p of P) { const k = v.moteris || v.graz ? .012 : .004; linija([(ax - .078 * a) * p, ay - .01, ax * p, ay + .078 * a, (ax + (v.graz ? .074 : .085) * a) * p, ay + k], tam, .8, v.moteris ? .012 : .008); linija([(ax - .07 * a) * p, ay - .012, ax * p, ay - .066 * a, (ax + (v.graz ? .06 : .08) * a) * p, ay + k], tam, v.graz ? .16 : .35, .006); linija([(ax - .075) * p, ay + .035, ax * p, ay + .11 * a, (ax + .1) * p, ay + .03], tam, .45, .006); }
    // Antakiai iš atskirų plaukelių
    for (const p of P) for (let i = 0; i < 190; i++) { const u = rnd(), x = .055 + u * .2, lenkia = v.moteris ? Math.sin(u * 2.5) * .034 : Math.sin(u * 2.7) * .02, pl = .021 * v.storis * (u < .15 ? .6 + u * 2.6 : 1 - (u - .15) * .85), y = (v.antakis > 0 ? .596 : .608) + v.antakis * .09 * (1 - u * 1.25) * -1 * (v.antakis < 0 ? -1 : .35) + lenkia + (v.baime || 0) * (.052 - u * .1) - (v.antakis < 0 ? .002 : -.008) + (rnd() - .5) * pl; t.globalAlpha = .55 + rnd() * .3; t.strokeStyle = v.antakiai; t.lineWidth = 2.2; t.beginPath(); t.moveTo(X(x * p), Y(y)); t.lineTo(X((x + .022) * p), Y(y + .012 - u * .018)); t.stroke(); } t.globalAlpha = 1;
    if (v.rastas) pieskRasta(t, v, X, Y, U);
    if (v.raukslesV) { const r = v.raukslesV; for (const p of P) { linija([.022 * p, .575, .03 * p, .61, .02 * p, .65], tam, .6 * r + .15, .007); linija([.075 * p, .36, .135 * p, .31, .135 * p, .235], tam, .5 * r, .007); linija([(ax - .05) * p, .43, ax * p, .41, (ax + .07) * p, .432], tam, .4 * r, .005); for (const d of [-.014, 0, .014]) linija([(ax + .1) * p, .5 + d, (ax + .12) * p, .5 + d * 1.6, (ax + .145) * p, .495 + d * 2.6], tam, .35 * r, .004); } for (const y of [.69, .735]) linija([-.17, y, 0, y + .02, .17, y], tam, .32 * r, .005); }
    if (v.randas) { linija([.12, .66, .17, .5, .2, .33], '#f0c8b0', .75, .011); linija([.127, .66, .177, .5, .207, .33], '#6a2c22', .5, .004); }
  });
}
const ODOS = {}; // kad tas pats veidas neštųsi iš naujo
function kurkVeida(galva, vardas, S, x, y, z, { toli, tamsus } = {}) {
  const v = VEIDAI[vardas], g = new THREE.Group(), sp = atspalvis(tamsus), geo = nulipdyk('veidas-' + vardas + (toli ? 'T' : ''), () => { const f = veidoForma(v, toli ? .0235 : .0165), p = f.attributes.position, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i) / VP.w + .5; u[i * 2 + 1] = (p.getY(i) - VP.y0) / VP.h; if (p.getZ(i) < -.02) u[i * 2] = .02; } f.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return f; });
  const pav = nulipdyk('veidoPav-' + vardas, () => veidoPav(v)), o = new THREE.Mesh(geo, tikra('oda', { spalva: sp, map: pav, t: 1.9, n: v.moteris ? .05 : .12, a: .14, roughness: .5, kr: 0xff9a80, ks: .14, ...(v.graz ? { emissive: 0xffffff, emissiveMap: pav, emissiveIntensity: .1 } : {}) })); o.castShadow = o.receiveShadow = true; g.add(o);
  const ap = nulipdyk('akys-' + (tamsus ? 'T' : vardas), () => tamsus ? tikraAkis('#c01020', '#ff7040') : tikraAkis(...v.akys)), [ax, ay, az, ar] = AKIS, a = v.akis, bl = new THREE.MeshStandardMaterial({ color: v.moteris ? 0x1a1210 : 0x2a1c14, roughness: .7 });
  for (const p of DPI) { const e = dekAki(g, ap, ax * p, ay, az, ar, (v.graz ? -.02 : .03) * p); if (tamsus) Object.assign(e.material, { emissive: new THREE.Color(0xff2a10), emissiveIntensity: .45 });
    const lash = new THREE.Mesh(nulipdyk(`blakst-${vardas}${p}`, () => { const T = []; for (let i = 0; i <= 8; i++) { const q = i / 4 - 1, dx = q * .077 * a, dy = (v.moteris || v.graz ? .0305 : .033) * a * (1 - q * q) + (q > 0 ? q * q * (v.moteris || v.graz ? .016 : .004) : -q * q * .009), R = ar + .0155; T.push(new THREE.Vector3((ax + dx) * p, ay + dy, az + Math.sqrt(Math.max(.001, R * R - dx * dx - dy * dy)))); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(T), 14, .0042 * (v.blakstienos || .7), 5); }), bl); g.add(lash);
    if (v.blakstienos > 1.5 && v.graz && !toli) { const N = 9, im = new THREE.InstancedMesh(nulipdyk('blakstiena', () => { const c = new THREE.ConeGeometry(.0026, 1, 4); c.translate(0, .5, 0); return c; }), bl, N), D = new THREE.Object3D(), aukstyn = new THREE.Vector3(0, 1, 0), R = ar + .0155; // atskiros blakstienos, į kraštą ilgesnės
      for (let i = 0; i < N; i++) { const q = -.55 + i / (N - 1) * 1.55, dx = q * .077 * a, dy = .0305 * a * (1 - q * q) + (q > 0 ? q * q * .016 : -q * q * .009); D.position.set((ax + dx) * p, ay + dy, az + Math.sqrt(Math.max(.001, R * R - dx * dx - dy * dy))); D.quaternion.setFromUnitVectors(aukstyn, new THREE.Vector3((.1 + q * .75) * p, .75, .65).normalize()); D.scale.set(1, .02 + .016 * Math.max(0, q + .3), 1); D.updateMatrix(); im.setMatrixAt(i, D.matrix); } g.add(im); } }
  if (v.barzdosTipas) { const B = new THREE.Color(v.barzda).getHex(), t = v.barzdosTipas, E = (x, y, z, a, b, c, k = .05) => elips(0, x, y, z, a, b, c, B, k), C = (a, b, r1, r2, k = .03) => kaps(0, a, b, r1, r2, B, k); const bg = nulipdyk('barzda-' + vardas, () => lipdyk([...DPI.flatMap(p => [C([.015 * p, .29, .425], [.1 * p, .262, .375], .026, .024), C([.1 * p, .262, .375], [.15 * p, t === 'usai' ? .16 : .2, .315], .024, t === 'usai' ? .01 : .03)]), ...(t === 'usai' ? [] : [E(0, .07, .29, .125, .085, .125), ...DPI.flatMap(p => [C([.15 * p, .19, .29], [.05 * p, .07, .33], .045, .06), C([.28 * p, .4, .06], [.25 * p, .2, .14], .03, .055), C([.25 * p, .2, .14], [.1 * p, .06, .26], .055, .07)]), ...[-.1, -.05, 0, .05, .1].map(x => C([x, .07, .33 - Math.abs(x) * .4], [x * .6, t === 'ilga' ? -.26 + Math.abs(x) : -.06 + Math.abs(x) * .4, .36 - Math.abs(x) * .5], .05, .018))])], [0], .026));
    const m = new THREE.Mesh(bg, tikra('kailis', { vertexColors: true, spalva: sp, t: 1.9, n: .8, a: 1, roughness: .75 })); m.castShadow = true; g.add(m); }
  g.scale.setScalar(S); g.position.set(x, y, z); galva.add(g); return g;
}
