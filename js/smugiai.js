// Kovos judesiai: kaip užsimoja, smogia, atsitraukia ir krenta lyderiai, drakonai, gyvūnai ir priešai.
// Čia tik išvaizda ir smūgio akimirka; kiek smūgis atima gyvybių, parašyta duomenyse.
const SMUGIAI = {
  kliudo: .12,      // po kiek sekundžių nuo mostelėjimo kardas ar letena pasiekia priešą
  sustoja: .05,     // kiek sekundžių pataikius viskas trumpam „sustingsta“, kad smūgis jaustųsi
  kritimas: 1.5,    // kiek sekundžių krenta ir dingsta nugalėtas priešas
  deriniuiIki: 1.3, // kiek sekundžių galima laukti, kad smūgių derinys tęstųsi
  ratuGreitis: 1.3  // kaip greitai priešai eina ratu aplink mus tarp smūgių
};
// Lyderio smūgių deriniai: smogiant iš eilės, kaskart kitas judesys
const DERINIAI = [['istrizas', 'atgalinis', 'kirtis'], ['durys', 'atgalinis', 'sukinys'], ['istrizas', 'skydu', 'suolis'], ['spyris', 'istrizas', 'durys'], ['atgalinis', 'istrizas', 'sukinys']];

// ----- Žmogaus judesiai -----
// K – kūnas, KP – kūno poslinkis, G – galva, R0/A0/W – kardo ranka, alkūnė, riešas, R1/A1 – skydo ranka, L0/L1 – kojos, N0/N1 – keliai, suk – apsisukimas
const STOVI = { K: [.06, -.28, 0], KP: [0, -.05, 0], G: [.02, .25, 0], R0: [-.45, 0, -.18], A0: [-1.05, 0, 0], W: [.55, 0, 0], R1: [-.75, 0, -.05], A1: [-1.15, 0, 0], L0: [.28, 0, -.06], N0: [.3, 0, 0], L1: [-.38, 0, .06], N1: [.42, 0, 0], suk: 0 };
// Kaip stovime su instrumentu rankose
const GROJA = {
  gitara: { R0: [-.5, 0, .45], A0: [-1.2, 0, 0], R1: [-.75, 0, .5], A1: [-.95, 0, 0], K: [.02, 0, 0], G: [.12, 0, 0] },
  pianinas: { R0: [-.48, 0, .05], A0: [-.42, 0, 0], W: [0, 0, 0], R1: [-.48, 0, -.05], A1: [-.42, 0, 0], K: [.05, 0, 0], G: [.18, 0, 0] },
  bugnas: { R0: [-.5, 0, .1], A0: [-.75, 0, 0], R1: [-.5, 0, -.1], A1: [-.75, 0, 0], K: [.04, 0, 0], G: [.1, 0, 0] }
};
const ISPUOLIS = { L0: [.6, 0, -.05], N0: [.25, 0, 0], L1: [-.85, 0, .05], N1: [.75, 0, 0] }; // žingsnis į priekį
const ZMOGAUS = {
  kirtis: { iki: .6, k: [[.2, { K: [-.18, -.3, 0], R0: [-2.75, 0, -.1], A0: [-.7, 0, 0], W: [-.2, 0, 0], R1: [-.9, 0, .2] }], [.4, { ...ISPUOLIS, K: [.34, .22, 0], KP: [0, -.14, .32], R0: [-1.05, 0, .1], A0: [-.1, 0, 0], W: [1, 0, 0], R1: [.3, 0, .25] }], [.62, { ...ISPUOLIS, K: [.42, .3, 0], KP: [0, -.17, .34], R0: [-.35, 0, .2], A0: [-.1, 0, 0], W: [.8, 0, 0], R1: [.4, 0, .3] }]] },
  istrizas: { iki: .52, k: [[.2, { K: [-.05, -.85, 0], G: [0, .6, 0], R0: [-2.3, 0, -.75], A0: [-.8, 0, 0], W: [.1, 0, 0] }], [.42, { ...ISPUOLIS, K: [.22, .45, 0], KP: [0, -.1, .26], G: [0, -.3, 0], R0: [-1.35, 0, .15], A0: [-.1, 0, 0], W: [1, .3, 0], R1: [.1, 0, .35] }], [.64, { ...ISPUOLIS, K: [.28, .85, 0], KP: [0, -.1, .26], G: [0, -.6, 0], R0: [-.7, 0, .75], A0: [-.35, 0, 0], W: [.9, .7, 0], R1: [.3, 0, .4] }]] },
  atgalinis: { iki: .52, k: [[.2, { K: [.05, .8, 0], G: [0, -.5, 0], R0: [-1.2, 0, .95], A0: [-1, 0, 0], W: [.5, 1.1, 0], R1: [-.3, 0, .2] }], [.42, { K: [.1, -.25, 0], KP: [0, -.07, .2], R0: [-1.45, 0, -.15], A0: [-.1, 0, 0], W: [1.4, 0, 0], L1: [-.6, 0, .05], N1: [.5, 0, 0], L0: [.45, 0, -.05], R1: [-.2, 0, .4] }], [.64, { K: [.05, -.8, 0], G: [0, .5, 0], KP: [0, -.07, .2], R0: [-1.35, 0, -1], A0: [-.2, 0, 0], W: [1.2, -.6, 0], R1: [-.4, 0, .4] }]] },
  durys: { iki: .5, k: [[.22, { K: [.05, -.8, 0], KP: [0, -.12, -.16], G: [0, .7, 0], R0: [.75, 0, -.25], A0: [-1.75, 0, 0], W: [1, 0, 0], R1: [-1.2, 0, 0], A1: [-.4, 0, 0] }], [.4, { ...ISPUOLIS, L1: [-1.1, 0, .05], N1: [1, 0, 0], L0: [.85, 0, -.05], K: [.2, .55, 0], KP: [0, -.24, .55], G: [-.1, -.4, 0], R0: [-1.5, 0, .3], A0: [-.03, 0, 0], W: [1.5, 0, 0], R1: [.5, 0, .3] }], [.6, { ...ISPUOLIS, L1: [-1.1, 0, .05], N1: [1, 0, 0], L0: [.85, 0, -.05], K: [.2, .55, 0], KP: [0, -.24, .55], G: [-.1, -.4, 0], R0: [-1.45, 0, .3], A0: [-.1, 0, 0], W: [1.5, 0, 0], R1: [.5, 0, .3] }]] },
  sukinys: { iki: .62, k: [[.16, { K: [.08, 0, 0], KP: [0, -.16, 0], R0: [-1.2, 0, -.5], A0: [-.7, 0, 0], W: [1, 0, 0], suk: -.9 }], [.44, { K: [.12, 0, 0], KP: [0, -.06, .15], R0: [-1.5, 0, -.7], A0: [-.05, 0, 0], W: [1.4, 0, 0], R1: [-.6, 0, .9], A1: [-.3, 0, 0], L0: [.5, 0, -.1], suk: 3.6 }], [.72, { K: [.1, 0, 0], KP: [0, -.12, .15], R0: [-1.45, 0, -.8], A0: [-.1, 0, 0], W: [1.4, 0, 0], R1: [-.5, 0, .7], suk: 6.283 }]] },
  skydu: { iki: .5, k: [[.22, { K: [.1, .65, 0], KP: [0, -.1, -.12], G: [0, -.5, 0], R1: [.25, 0, .15], A1: [-1.8, 0, 0], R0: [-.2, 0, -.5] }], [.4, { ...ISPUOLIS, L0: [-.8, 0, -.05], N0: [.7, 0, 0], L1: [.6, 0, .05], N1: [.25, 0, 0], K: [.24, -.7, 0], KP: [0, -.1, .5], G: [0, .5, 0], R1: [-1.4, 0, -.25], A1: [-.45, 0, 0], R0: [.5, 0, -.5] }], [.6, { L0: [-.8, 0, -.05], N0: [.7, 0, 0], L1: [.6, 0, .05], K: [.2, -.7, 0], KP: [0, -.1, .45], R1: [-1.35, 0, -.25], A1: [-.5, 0, 0], R0: [.4, 0, -.5] }]] },
  spyris: { iki: .52, k: [[.22, { K: [-.05, -.3, 0], L0: [-1.2, 0, 0], N0: [1.9, 0, 0], L1: [0, 0, 0], N1: [.25, 0, 0], R1: [-1, 0, .2] }], [.4, { K: [-.38, .25, 0], KP: [0, .02, .22], L0: [-1.62, 0, 0], N0: [.05, 0, 0], L1: [.35, 0, 0], N1: [.1, 0, 0], R0: [.2, 0, -.9], A0: [-.7, 0, 0], R1: [-.5, 0, .7] }], [.62, { K: [-.15, .1, 0], KP: [0, 0, .2], L0: [-1, 0, 0], N0: [1.4, 0, 0], L1: [.1, 0, 0], R1: [-.8, 0, .3] }]] },
  suolis: { iki: .72, k: [[.15, { K: [.3, 0, 0], KP: [0, -.38, 0], L0: [-.9, 0, 0], N0: [1.7, 0, 0], L1: [-.9, 0, 0], N1: [1.7, 0, 0], R0: [.5, 0, -.2] }], [.34, { K: [-.3, 0, 0], KP: [0, .95, .3], L0: [.5, 0, 0], N0: [1.2, 0, 0], L1: [-.5, 0, 0], N1: [1.2, 0, 0], R0: [-2.9, 0, 0], A0: [-.6, 0, 0], W: [-.2, 0, 0], R1: [-2.2, 0, -.2] }], [.5, { ...ISPUOLIS, K: [.5, .1, 0], KP: [0, -.28, .6], N1: [1.2, 0, 0], L1: [-1.2, 0, 0], R0: [-.8, 0, .1], A0: [-.05, 0, 0], W: [.9, 0, 0], R1: [-.5, 0, .2] }], [.72, { ...ISPUOLIS, K: [.5, .1, 0], KP: [0, -.28, .6], N1: [1.2, 0, 0], L1: [-1.2, 0, 0], R0: [-.6, 0, .1], A0: [-.05, 0, 0], W: [.8, 0, 0] }]] },
  meta: { iki: .55, ramus: 1, k: [[.25, { K: [-.15, .5, 0], R1: [-2.6, 0, .3], A1: [-1, 0, 0], R0: [-.2, 0, -.2] }], [.45, { K: [.25, -.35, 0], R1: [-1.3, 0, -.1], A1: [-.1, 0, 0], R0: [.3, 0, -.2], L1: [-.5, 0, 0], N1: [.4, 0, 0] }]] },
  bugnas: { iki: .36, ramus: 1, k: [[.25, { R0: [-2.1, 0, 0], A0: [-.6, 0, 0], W: [.3, 0, 0], K: [-.05, -.1, 0] }], [.5, { R0: [-1, 0, .1], A0: [-.2, 0, 0], W: [.9, 0, 0], K: [.18, .1, 0] }]] },
  pianinas: { iki: .4, ramus: 1, k: [[.2, { R0: [-.8, 0, .1], A0: [-.6, 0, 0], R1: [-.42, 0, -.15], A1: [-.3, 0, 0], K: [.02, -.1, 0], G: [.05, 0, 0] }], [.5, { R0: [-.42, 0, .15], A0: [-.3, 0, 0], R1: [-.8, 0, -.1], A1: [-.6, 0, 0], K: [.1, .1, 0], G: [.25, 0, 0] }], [.75, { R0: [-.5, 0, .05], A0: [-.42, 0, 0], R1: [-.42, 0, -.2], A1: [-.3, 0, 0], K: [.08, 0, 0] }]] },
  gitara: { iki: .36, ramus: 1, k: [[.2, { R0: [-.95, 0, .5], A0: [-1.5, 0, 0], R1: [-.8, 0, .55], A1: [-1, 0, 0], K: [-.12, -.12, 0], G: [-.1, .2, 0] }], [.5, { R0: [-.45, 0, .45], A0: [-1.15, 0, 0], R1: [-.8, 0, .55], A1: [-1, 0, 0], K: [.1, .06, 0], G: [.16, 0, 0] }]] }
};
// ----- Keturkojų judesiai (drakonams ir gyvūnams) -----
// L0–L3 – kojos, N0–N3 – keliai, S – sparnai [pakelti, suglausti į priekį], U – kiek riečiasi uodega, zioja – prasižioja
const KETURKOJO = {
  letenaK: { iki: .55, k: [[.22, { K: [-.34, -.3, .12], KP: [0, .06, -.1], G: [.15, .3, 0], L0: [-1.35, 0, -.7], N0: [.9, 0, 0], L1: [.25, 0, 0], S: [.35, 0] }], [.42, { K: [-.12, .38, -.1], KP: [0, .02, .32], G: [.25, -.2, 0], L0: [-1.25, 0, .45], N0: [.05, 0, 0], L1: [.1, 0, 0], S: [.2, 0] }], [.62, { K: [.05, .45, -.05], KP: [0, 0, .3], L0: [-.35, 0, .6], N0: [.2, 0, 0] }]] },
  letenaD: { iki: .55, k: [[.22, { K: [-.34, .3, -.12], KP: [0, .06, -.1], G: [.15, -.3, 0], L1: [-1.35, 0, .7], N1: [.9, 0, 0], L0: [.25, 0, 0], S: [.35, 0] }], [.42, { K: [-.12, -.38, .1], KP: [0, .02, .32], G: [.25, .2, 0], L1: [-1.25, 0, -.45], N1: [.05, 0, 0], L0: [.1, 0, 0], S: [.2, 0] }], [.62, { K: [.05, -.45, .05], KP: [0, 0, .3], L1: [-.35, 0, -.6], N1: [.2, 0, 0] }]] },
  kandimas: { iki: .55, k: [[.22, { K: [-.08, 0, 0], KP: [0, -.12, -.35], G: [-.45, 0, 0], L2: [-.4, 0, 0], N2: [.6, 0, 0], L3: [-.4, 0, 0], N3: [.6, 0, 0], zioja: 1 }], [.4, { K: [.1, 0, 0], KP: [0, 0, .6], G: [.4, 0, 0], L0: [-.6, 0, 0], L1: [-.6, 0, 0], L2: [.6, 0, 0], L3: [.6, 0, 0], S: [.25, 0], zioja: .6 }], [.52, { K: [.08, .1, 0], KP: [0, 0, .5], G: [.25, .35, .2] }], [.66, { K: [.05, -.1, 0], KP: [0, 0, .35], G: [.1, -.35, -.2] }]] },
  trenksmas: { iki: .7, k: [[.3, { K: [-.72, 0, 0], KP: [0, .12, -.15], G: [.3, 0, 0], L0: [-1.3, 0, -.2], N0: [1.1, 0, 0], L1: [-1.3, 0, .2], N1: [1.1, 0, 0], L2: [.55, 0, 0], L3: [.55, 0, 0], S: [.7, 0] }], [.46, { K: [.16, 0, 0], KP: [0, -.12, .35], G: [.1, 0, 0], L0: [-.55, 0, -.15], N0: [.1, 0, 0], L1: [-.55, 0, .15], N1: [.1, 0, 0], L2: [.2, 0, 0], L3: [.2, 0, 0], S: [-.25, 0] }], [.68, { K: [.12, 0, 0], KP: [0, -.1, .3] }]] },
  ragais: { iki: .55, k: [[.24, { K: [.14, 0, 0], KP: [0, -.1, -.3], G: [.75, 0, 0], L2: [-.3, 0, 0], N2: [.5, 0, 0], L3: [-.3, 0, 0], N3: [.5, 0, 0] }], [.42, { K: [-.22, 0, 0], KP: [0, .1, .55], G: [-.45, 0, 0], L0: [-.7, 0, 0], N0: [.6, 0, 0], L1: [-.7, 0, 0], N1: [.6, 0, 0], L2: [.5, 0, 0], L3: [.5, 0, 0], S: [.3, 0] }]] },
  nagai: { iki: .65, k: [[.2, { K: [.12, 0, 0], KP: [0, -.2, -.1], S: [.9, 0] }], [.42, { K: [-.6, 0, 0], KP: [0, .7, .4], G: [.4, 0, 0], L0: [-1.3, 0, 0], L1: [-1.3, 0, 0], S: [-.4, 0] }], [.62, { K: [-.2, 0, 0], KP: [0, .2, .35], L0: [-.4, 0, 0], L1: [-.4, 0, 0], S: [.6, 0] }]] },
  sparnu: { iki: .6, k: [[.25, { K: [-.15, -.55, 0], G: [0, .5, 0], S: [.9, -.3] }], [.45, { K: [.1, .55, 0], KP: [0, 0, .3], G: [0, -.4, 0], S: [-.2, 1] }]] },
  suvis: { iki: .6, k: [[.25, { K: [-.16, 0, 0], KP: [0, 0, -.18], G: [-.5, 0, 0], L0: [-.25, 0, 0], L1: [-.25, 0, 0], S: [.3, 0], zioja: 1 }], [.38, { K: [.06, 0, 0], KP: [0, -.05, .22], G: [.2, 0, 0], S: [.1, 0], zioja: 1 }], [.52, { K: [-.08, 0, 0], KP: [0, 0, -.15], G: [-.05, 0, 0], zioja: .6 }]] },
  trigubas: { iki: .8, k: [[.18, { K: [-.16, -.2, 0], KP: [0, 0, -.15], G: [-.4, -.5, 0], S: [.45, 0], zioja: 1 }], [.3, { K: [.04, -.2, 0], KP: [0, 0, .15], G: [.1, -.5, 0], S: [.3, 0], zioja: 1 }], [.55, { K: [.04, .2, 0], KP: [0, 0, .15], G: [.1, .5, 0], S: [.3, 0], zioja: 1 }]] },
  uodega: { iki: .55, k: [[.15, { K: [.1, 0, .1], KP: [0, -.18, 0], G: [.1, .3, 0], U: .35 }], [.5, { K: [.08, 0, -.14], KP: [0, -.2, 0], G: [0, -.4, 0], U: -.5 }], [.75, { K: [.04, 0, -.08], KP: [0, -.1, 0], U: -.3 }]] },
  suolis: { iki: .5, k: [[.1, { K: [.1, 0, 0], KP: [0, -.2, 0], L0: [-.3, 0, 0], L1: [-.3, 0, 0], N2: [.9, 0, 0], N3: [.9, 0, 0] }], [.35, { K: [-.16, 0, 0], KP: [0, .55, .1], G: [-.1, 0, 0], L0: [-1.2, 0, 0], N0: [.3, 0, 0], L1: [-1.1, 0, 0], N1: [.3, 0, 0], L2: [.95, 0, 0], L3: [1, 0, 0], S: [.35, -.5], zioja: .5 }], [.7, { K: [.14, 0, 0], KP: [0, -.1, 0], L0: [-.5, 0, 0], L1: [-.45, 0, 0], L2: [-.3, 0, 0], L3: [-.3, 0, 0] }]] },
  skydas: { iki: 1.1, k: [[.2, { K: [.1, 0, 0], KP: [0, -.2, 0], G: [.55, 0, 0], S: [-.1, 1.25], N0: [.6, 0, 0], L0: [-.3, 0, 0], N1: [.6, 0, 0], L1: [-.3, 0, 0] }], [.75, { K: [.1, 0, 0], KP: [0, -.2, 0], G: [.45, 0, 0], S: [-.1, 1.25], N0: [.6, 0, 0], L0: [-.3, 0, 0], N1: [.6, 0, 0], L1: [-.3, 0, 0] }]] },
  riaumoja: { iki: 1.15, dreba: .035, k: [[.2, { K: [.1, 0, 0], KP: [0, -.1, -.2], G: [.4, 0, 0] }], [.34, { K: [-.24, 0, 0], KP: [0, .05, .1], G: [-.35, 0, 0], L0: [-.2, 0, -.15], L1: [-.2, 0, .15], S: [.8, -.3], U: .12, zioja: 1 }], [.8, { K: [-.22, 0, 0], KP: [0, .05, .1], G: [-.2, .2, 0], L0: [-.2, 0, -.15], L1: [-.2, 0, .15], S: [.75, -.3], U: -.12, zioja: 1 }]] },
  audra: { iki: 1.4, dreba: .03, k: [[.2, { K: [.14, 0, 0], KP: [0, -.25, 0], G: [.5, 0, 0], S: [-.3, .3] }], [.42, { K: [-.85, 0, 0], KP: [0, .3, 0], G: [.1, 0, 0], L0: [-.9, 0, -.5], N0: [.7, 0, 0], L1: [-.9, 0, .5], N1: [.7, 0, 0], L2: [.7, 0, 0], L3: [.7, 0, 0], S: [1, -.2], zioja: 1 }], [.56, { K: [-.85, 0, 0], KP: [0, .35, 0], G: [0, .2, 0], L0: [-.9, 0, -.6], L1: [-.9, 0, .6], L2: [.7, 0, 0], L3: [.7, 0, 0], S: [.2, 0], zioja: 1 }], [.7, { K: [-.85, 0, 0], KP: [0, .35, 0], G: [0, -.2, 0], L0: [-.9, 0, -.6], L1: [-.9, 0, .6], L2: [.7, 0, 0], L3: [.7, 0, 0], S: [1, 0], zioja: 1 }], [.84, { K: [.14, 0, 0], KP: [0, -.15, .1], S: [-.2, 0] }]] },
  gydosi: { iki: 1.2, k: [[.35, { K: [.12, 0, 0], KP: [0, -.15, 0], G: [.6, .5, 0], S: [-.1, .7], N0: [.4, 0, 0], N1: [.4, 0, 0] }], [.7, { K: [-.14, 0, 0], KP: [0, .06, 0], G: [-.5, 0, 0], S: [.8, 0] }]] },
  pritupia: { iki: .8, k: [[.4, { K: [.05, 0, 0], KP: [0, -.34, 0], G: [.5, 0, 0], S: [-.3, .6], L0: [-.6, 0, 0], N0: [1.1, 0, 0], L1: [-.6, 0, 0], N1: [1.1, 0, 0], L2: [-.6, 0, 0], N2: [1.1, 0, 0], L3: [-.6, 0, 0], N3: [1.1, 0, 0] }]] },
  kyla: { iki: .7, k: [[.25, { K: [.1, 0, 0], KP: [0, -.28, 0], S: [1, 0], N2: [.8, 0, 0], N3: [.8, 0, 0], L2: [-.4, 0, 0], L3: [-.4, 0, 0] }], [.5, { K: [-.35, 0, 0], KP: [0, .1, 0], S: [-.5, 0], L2: [.5, 0, 0], L3: [.5, 0, 0] }]] },
  valgo: { iki: .7, ramus: 1, k: [[.25, { G: [.7, 0, 0], K: [.1, 0, 0], zioja: 1 }], [.5, { G: [.8, 0, 0], K: [.12, 0, 0] }], [.7, { G: [.3, .1, 0], zioja: .7 }]] },
  spardo: { iki: .75, k: [[.28, { K: [.1, 0, 0], KP: [0, -.1, .1], suk: 3.1416 }], [.48, { K: [.42, 0, 0], KP: [0, .1, -.35], G: [-.3, 0, 0], L2: [1.35, 0, 0], N2: [0, 0, 0], L3: [1.25, 0, 0], N3: [0, 0, 0], suk: 3.1416 }], [.64, { K: [.1, 0, 0], L2: [.1, 0, 0], N2: [.8, 0, 0], L3: [.1, 0, 0], N3: [.8, 0, 0], suk: 3.1416 }], [.95, { suk: 6.2832 }]] },
  puola: { iki: .6, k: [[.18, { K: [.08, 0, 0], KP: [0, -.18, -.25], G: [.1, 0, 0], L2: [-.5, 0, 0], N2: [.8, 0, 0], L3: [-.5, 0, 0], N3: [.8, 0, 0] }], [.4, { K: [-.3, 0, 0], KP: [0, .65, .45], G: [.35, 0, 0], L0: [-1.3, 0, 0], N0: [.2, 0, 0], L1: [-1.2, 0, 0], N1: [.2, 0, 0], L2: [.7, 0, 0], L3: [.8, 0, 0], zioja: 1 }], [.62, { K: [.16, 0, 0], KP: [0, -.06, .4], G: [.3, 0, 0], L0: [-.4, 0, 0], L1: [-.3, 0, 0] }]] },
  suktukas: { iki: .6, k: [[.15, { KP: [0, .05, -.3], suk: 0 }], [.55, { K: [.15, 0, 0], KP: [0, .15, .55], suk: 6.2832 }], [.85, { KP: [0, 0, .1], suk: 12.5664 }]] },
  versme: { iki: .6, k: [[.2, { KP: [0, 0, -.4], G: [-.3, 0, 0], zioja: 1 }], [.42, { K: [.05, 0, 1.3], KP: [0, .1, .7], G: [.25, 0, 0] }], [.6, { K: [0, .3, .5], KP: [0, 0, .45], G: [0, .35, 0] }], [.72, { K: [0, -.3, -.3], KP: [0, 0, .3], G: [0, -.35, 0] }]] },
  snapu: { iki: .6, k: [[.15, { KP: [0, .15, -.4], G: [-.35, 0, 0] }], [.3, { K: [.25, 0, 0], KP: [0, 0, .65], G: [.35, 0, 0] }], [.45, { KP: [0, .1, .05], G: [-.2, 0, 0] }], [.6, { K: [.25, 0, 0], KP: [0, 0, .65], G: [.35, 0, 0] }]] },
  // Kas turi rankas: ledo žudikas ir milžiniukas
  rankomis: { iki: .6, k: [[.25, { K: [-.25, 0, 0], KP: [0, .1, -.1], R0: [-2.7, 0, -.2], R1: [-2.7, 0, .2] }], [.45, { K: [.35, 0, 0], KP: [0, -.05, .45], R0: [-.9, 0, .1], R1: [-.9, 0, -.1] }], [.65, { K: [.3, 0, 0], KP: [0, -.05, .4], R0: [-.5, 0, .1], R1: [-.5, 0, -.1] }]] },
  kabliu: { iki: .55, k: [[.22, { K: [0, -.7, 0], R0: [-1, 0, -1.1], R1: [-.6, 0, .1] }], [.42, { K: [.15, .7, 0], KP: [0, 0, .4], R0: [-1.5, 0, .5], R1: [.3, 0, .3] }]] },
  pilvu: { iki: .6, k: [[.25, { K: [.25, 0, 0], KP: [0, -.1, -.35], R0: [.5, 0, -.5], R1: [.5, 0, .5] }], [.45, { K: [-.35, 0, 0], KP: [0, .25, .7], R0: [.3, 0, -1.1], R1: [.3, 0, 1.1] }]] },
  metaLeta: { iki: .55, k: [[.25, { K: [-.55, .3, 0], KP: [0, .1, 0], L0: [-2.3, 0, 0], L1: [-.9, 0, 0], G: [.3, 0, 0] }], [.45, { K: [-.15, -.3, 0], KP: [0, .12, .12], L0: [-.8, 0, 0], L1: [-.4, 0, 0], G: [.2, 0, 0] }]] },
  spjauna: { iki: .6, k: [[.28, { K: [-.12, 0, 0], KP: [0, 0, -.15], G: [-.55, 0, 0] }], [.42, { K: [.08, 0, 0], KP: [0, 0, .25], G: [.35, 0, 0] }], [.6, { G: [.1, 0, 0] }]] }
};
// Kas kokius judesius moka
const MOKA = {
  priesas: ['kirtis', 'istrizas', 'atgalinis', 'durys', 'spyris', 'skydu', 'sukinys'], sargas: ['kirtis', 'istrizas', 'durys', 'skydu', 'atgalinis'], karalius: ['istrizas', 'atgalinis', 'kirtis', 'sukinys'],
  drakonas: ['letenaK', 'kandimas', 'letenaD', 'trenksmas', 'ragais'], paukstis: ['kandimas', 'nagai', 'sparnu'],
  ledas: ['kandimas', 'puola', 'letenaK'], ugnis: ['spjauna'], vanduo: ['versme', 'kandimas'], augalai: ['snapu', 'suktukas'], vejas: ['spardo', 'trenksmas'],
  kiskis: ['metaLeta'], zudikas: ['rankomis', 'kabliu', 'pilvu'], milziniukas: ['rankomis', 'kabliu', 'suktukas'], lapiukas: ['puola', 'kandimas', 'letenaD'], vezliukas: ['suktukas', 'puola'], boruze: ['snapu', 'suktukas']
};
const ikiJudesio = { letena: null, suvis: 'suvis', trigubas: 'trigubas', suolis: 'suolis', uodega: 'uodega', skydas: 'skydas', skrydis: 'kyla', stabdymas: 'trenksmas', slepimasis: 'pritupia', gydymas: 'gydosi', riaumojimas: 'riaumoja', audra: 'audra' };

// ----- Smūgio akimirka -----
const velesni = []; let sustojo = 0, drebulys = 0;
const veliau = (s, f) => velesni.push({ iki: laikas + s, f, kova }); // įvyks tada, kai kardas ar letena pasieks priešą
function atnaujinkVelesnius() { for (let i = velesni.length - 1; i >= 0; i--) { const q = velesni[i]; if (q.kova !== kova) velesni.splice(i, 1); else if (laikas >= q.iki) { velesni.splice(i, 1); q.f(); } } }
function kitasDerinio(v) { // lyderis: smūgiai eina deriniu
  if (!v.derinys || laikas - v.smoge > SMUGIAI.deriniuiIki || laikas < v.smoge || v.derNr >= v.derinys.length) { let n; do n = Math.random() * DERINIAI.length | 0; while (DERINIAI[n] === v.derinys); v.derinys = DERINIAI[n]; v.derNr = 0; }
  v.smoge = laikas; const m = v.derinys[v.derNr++]; return m === 'skydu' && v === lyderis && ['vejas', 'augalai', 'vanduo'].includes(kar) ? 'spyris' : m;
}
const kitoks = (v, t) => { let m; do m = t[Math.random() * t.length | 0]; while (t.length > 1 && m === v.anksciau); return v.anksciau = m; };
function suduzgina(p) { // pataikius: trumpas sustojimas ir priešas susverdi
  if (zaidejas.kas.vk && laikas - zaidejas.kas.vk.nuo < .4) sustojo = SMUGIAI.sustoja; p.sk = { nuo: laikas, a: null };
}
function atsitrenke(v, nuo) { const a = nuo ? Math.atan2(v.x - nuo.x, v.z - nuo.z) - v.r : Math.PI; v.sk = { nuo: laikas, a }; } // į kurią pusę palinksta gavęs smūgį

// ----- Nugalėtas priešas krenta ir pavirsta dūmeliu -----
const krentantys = [];
function krisk(p) {
  const u = p.o.userData; if (p.luitas) p.luitas.visible = false; if (!u.k) return scena.remove(p.o); p.krenta = true; const a = p.sk && p.sk.a !== null ? Math.cos(p.sk.a) : 1;
  krentantys.push({ o: p.o, u, nuo: laikas, y: p.o.position.y, kaip: u.rusis === 'd' ? 'sonu' : u.rusis !== 'l' ? 'sukasi' : a < -.3 ? 'kniubscias' : Math.random() < .3 ? 'keliais' : 'aukstielninkas', p: Math.random() < .5 ? -1 : 1, x: p.o.position.x, z: p.o.position.z, r: p.o.rotation.y, m: p.o.scale.x, sp: p });
}
function rodykKrentancius() {
  for (let i = krentantys.length - 1; i >= 0; i--) {
    const q = krentantys[i], t = (laikas - q.nuo) / SMUGIAI.kritimas, o = q.o, u = q.u; if (t >= 1 || t < 0) { scena.remove(o); krentantys.splice(i, 1); continue; }
    const f = Math.min(1, t / .38), kr = f * f, sok = t > .38 && t < .55 ? Math.sin((t - .38) / .17 * Math.PI) * .07 : 0, dingsta = sklandu((t - .7) / .3), w = Math.min(1, t * 9); o.rotation.order = 'YXZ'; o.scale.setScalar(q.m * (1 - dingsta * .5));
    if (q.kaip === 'sukasi') { o.position.y = q.y - (q.y - aukstis(q.x, q.z)) * kr; o.rotation.y = q.r + t * 14; }
    else if (q.kaip === 'sonu') { o.rotation.z = q.p * (1.35 * kr - sok); pridek(u.galva, .3 * w, -q.p * .5 * w, 0); (u.kojos || []).forEach((n, j) => pridek(n, (j < 2 ? -.6 : .5) * w)); (u.sparnai || []).forEach((n, j) => pridek(n, 0, 0, (j ? 1 : -1) * .5 * w)); }
    else {
      const ke = q.kaip === 'keliais' ? Math.min(1, t / .25) : 0, pa = q.kaip === 'aukstielninkas' ? -1 : 1, gr = ke ? sklandu((t - .25) / .25) : kr; o.rotation.x = pa * (1.5 * gr - sok); o.position.y = q.y - (ke ? .5 * ke * (1 - gr) * q.m : 0) + .16 * gr * q.m;
      const lk = ke * (1 - gr); u.kojos.forEach((n, j) => { pridek(n, (pa < 0 ? -.35 : .1) * w + (j ? -.15 : .1)); if (u.keliai) pridek(u.keliai[j], .45 * w + lk * 1.5); }); u.rankos.forEach((n, j) => pridek(n, pa * -1.2 * w, 0, (j ? 1 : -1) * (.5 + gr * .6) * w)); pridek(u.galva, -pa * .35 * w);
    }
    if (t > .38 && !q.trenke) { q.trenke = true; pabirk(q.x, aukstis(q.x, q.z) + .2, q.z, ZEMES_SPALVA[pasaulis.kar] || 0xb0a0c0, 8, 2.5); }
    if (t > .7) { o.position.y -= dingsta * .5; if (Math.random() < .5) pabirk(q.x + Math.random() - .5, o.position.y + .6, q.z + Math.random() - .5, 0x8a4bd0, 1, 2); }
  }
}

// ----- Švytintis pėdsakas paskui kardą arba leteną -----
const PEDSAKO = 10, TP = [new THREE.Vector3(), new THREE.Vector3()];
function kurkPedsaka(spalva) {
  const N = PEDSAKO * 3, g = new THREE.BufferGeometry(), I = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 8), 4)); for (let i = 0; i < N - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(I); g.setDrawRange(0, 0);
  const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })); o.frustumCulled = false; scena.add(o); return { o, t: [], sp: new THREE.Color(spalva) };
}
function pieskPedsaka(st, kur, a, b, spalva, ar) {
  if (!st.ped) { if (!ar) return; st.ped = kurkPedsaka(spalva); } const P = st.ped;
  if (ar) { kur.updateWorldMatrix(true, false); P.t.push([kur.localToWorld(TP[0].fromArray(a)).toArray(), kur.localToWorld(TP[1].fromArray(b)).toArray(), laikas]); if (P.t.length > PEDSAKO) P.t.shift(); }
  while (P.t.length && (laikas - P.t[0][2] > .16 || laikas < P.t[0][2])) P.t.shift(); if (!P.t.length && !ar) { scena.remove(P.o); P.o.geometry.dispose(); P.o.material.dispose(); st.ped = null; return; }
  const p = P.o.geometry.attributes.position, c = P.o.geometry.attributes.color, n = P.t.length; let v = 0;
  const cr = (q, e, j, s) => { const A = P.t[Math.max(0, j - 1)][e][q], B = P.t[j][e][q], C = P.t[Math.min(n - 1, j + 1)][e][q], D = P.t[Math.min(n - 1, j + 2)][e][q]; return .5 * (2 * B + (C - A) * s + (2 * A - 5 * B + 4 * C - D) * s * s + (3 * B - A - 3 * C + D) * s * s * s); };
  for (let j = 0; j < n; j++) for (let s = 0; s < (j < n - 1 ? 3 : 1); s++) { const f = (j + s / 3) / Math.max(1, n - 1); for (const e of [0, 1]) { p.setXYZ(v, cr(0, e, j, s / 3), cr(1, e, j, s / 3), cr(2, e, j, s / 3)); c.setXYZW(v, P.sp.r, P.sp.g, P.sp.b, e ? f * .75 : 0); v++; } }
  P.o.geometry.setDrawRange(0, Math.max(0, v - 2) * 3); p.needsUpdate = c.needsUpdate = true;
}

// ----- Pozos: sklandžiai pereina iš vieno judesio į kitą -----
const SANARIAI = ['K', 'KP', 'G', 'R0', 'A0', 'W', 'R1', 'A1', 'L0', 'L1', 'L2', 'L3', 'N0', 'N1', 'N2', 'N3'], NULIS = [0, 0, 0];
function pozaDabar(m, t, baze) { // tarpinė poza tarp dviejų kertinių
  const k = m.k; let i = 0; while (i < k.length && t > k[i][0]) i++; const A = i ? k[i - 1] : [0, baze], B = i < k.length ? k[i] : [1, { ...baze, suk: k[k.length - 1][1].suk || 0 }], r = {}, f0 = Math.min(1, Math.max(0, (t - A[0]) / (B[0] - A[0] || 1))), f = i === 1 ? f0 * f0 * (1.6 - .6 * f0) : sklandu(f0);
  for (const s of SANARIAI) { const a = A[1][s] || baze[s], b = B[1][s] || baze[s]; if (a || b) r[s] = [0, 1, 2].map(q => (a || NULIS)[q] + ((b || NULIS)[q] - (a || NULIS)[q]) * f); }
  for (const s of ['suk', 'U', 'zioja']) r[s] = (A[1][s] || 0) + ((B[1][s] || 0) - (A[1][s] || 0)) * f; r.S = [0, 1].map(q => ((A[1].S || NULIS)[q]) + ((B[1].S || NULIS)[q] - (A[1].S || NULIS)[q]) * f); return r;
}
// v – veikėjas, rinkinys – kaip juda (ZMOGAUS / KETURKOJO), parink – kurį judesį daryti, sp – pėdsako spalva
function animuokKova(v, o, zmogus, parink, sp, { ruosiasi = 0, ruosiaIki = .6, kovoja = !!kova, poza, sustinges = false, mastas = 1 } = {}) {
  const u = o.userData, st = v.pz = v.pz && v.pz.o === o ? v.pz : { o, c: {}, w: 0, wk: 0, S: [0, 0], U: 0, laikas }, dt = Math.min(.1, Math.max(0, laikas - st.laikas)), rink = zmogus ? ZMOGAUS : KETURKOJO, baze = zmogus && kovoja ? poza || STOVI : {}; st.laikas = laikas;
  if (!sustinges) {
    if (ruosiasi > 0 && !(v.vk && v.vk.ruosiasi)) v.vk = { m: parink(true), ruosiasi: true, nuo: laikas };
    if (v.smugis > (st.buvo || 0) + .01) { const pries = v.vk && v.vk.ruosiasi ? v.vk.m : null, m = pries || v.kitas || parink(false); v.kitas = null; v.vk = { m, nuo: laikas - (pries ? rink[m].k[0][0] * rink[m].iki : 0) }; } st.buvo = v.smugis;
    if (v.vk && v.vk.ruosiasi && ruosiasi <= 0 && !(v.smugis > 0)) v.vk = null;
  }
  const m = v.vk && rink[v.vk.m], t = !m ? 1 : v.vk.ruosiasi ? m.k[0][0] * Math.min(1, (1 - ruosiasi / ruosiaIki) * 1.8) : (laikas - v.vk.nuo) / m.iki; if (m && !v.vk.ruosiasi && (t >= 1 || t < 0)) { v.vk = null; }
  const puola = !!(v.vk && m), P = puola ? pozaDabar(m, t, baze) : { ...baze, suk: 0, U: 0, zioja: 0, S: [0, 0] }, eina = v.eina || 0, g = sustinges ? 0 : 1 - Math.exp(-dt * (puola ? 48 : 14));
  st.w += ((puola || kovoja && zmogus ? 1 : 0) - st.w) * (sustinges ? 0 : Math.min(1, dt * (puola ? 40 : 10))); const stovi = 1 - Math.min(1, eina * 1.3);
  st.wk += ((puola ? 1 - eina * .55 : stovi) - st.wk) * (sustinges ? 0 : Math.min(1, dt * 18));
  const sr = v.sk ? (laikas - v.sk.nuo) / .42 : 1; let sx = 0, sz = 0; if (v.sk && v.sk.a === null) { const nuo = [lyderis, drakonas, ...palyda].filter(q => q !== v).sort((a, b) => atstumas(a, v) - atstumas(b, v))[0]; atsitrenke(v, nuo); } if (sr < 1 && sr >= 0) { const j = Math.sin(Math.min(1, sr * 1.6) * Math.PI * .5) * (1 - sr) * 1.5; sx = Math.cos(v.sk.a) * j; sz = -Math.sin(v.sk.a) * j; }
  const dek = (s, node, w, px) => { if (!P[s] && !st.c[s]) return; const c = st.c[s] = st.c[s] || (node ? [node.rotation.x, node.rotation.y, node.rotation.z] : [0, 0, 0]), q = P[s] || (node ? [node.rotation.x, node.rotation.y, node.rotation.z] : NULIS); for (let i = 0; i < 3; i++) c[i] += (q[i] - c[i]) * g; if (node && w > .003) pridek(node, (c[0] - node.rotation.x) * w, (c[1] - node.rotation.y) * w, (c[2] - node.rotation.z) * w); };
  const w = st.w, ru = zmogus && !puola ? w * (1 - eina * .45) : w; dek('K', u.k, puola ? w : w * stovi); dek('G', u.galva || u.burna, w * (puola || zmogus ? 1 : 0)); dek('KP', null, 0);
  const kp = st.c.KP; if (kp) { const a = puola ? w : w * stovi; pridek(u.k, 0, 0, 0, kp[1] * a * mastas, kp[0] * a * mastas, kp[2] * a * mastas); }
  if (u.rankos) { dek('R0', u.rankos[0], ru); dek('R1', u.rankos[1], ru); if (u.alkunes) { dek('A0', u.alkunes[0], ru); dek('A1', u.alkunes[1], ru); } else if (zmogus && P.A0) pridek(u.rankos[0], (P.A0[0]) * .45 * ru), P.A1 && pridek(u.rankos[1], P.A1[0] * .45 * ru); if (u.kardas) dek('W', u.kardas, ru); }
  (u.kojos || []).forEach((n, i) => { dek('L' + i, n, w * st.wk); if (u.keliai) dek('N' + i, u.keliai[i], w * st.wk); });
  st.S[0] += (P.S ? P.S[0] - st.S[0] : -st.S[0]) * g; st.S[1] += (P.S ? P.S[1] - st.S[1] : -st.S[1]) * g; st.U += ((P.U || 0) - st.U) * g; if (u.sparnai && Math.abs(st.S[0]) + Math.abs(st.S[1]) > .004) u.sparnai.forEach((n, i) => pridek(n, 0, -(i ? 1 : -1) * st.S[1], (i ? 1 : -1) * st.S[0]));
  if (Array.isArray(u.uodega) && Math.abs(st.U) > .004) u.uodega.forEach(n => pridek(n, 0, st.U * Math.min(1, 5 / u.uodega.length))); if (P.suk) pridek(u.k, 0, P.suk % 6.2832); if (P.zioja > .3) ziokis(o, .06);
  if (puola && m.dreba && t > .3 && t < .85) { pridek(u.k, 0, 0, Math.sin(laikas * 70) * m.dreba); pridek(u.galva, Math.sin(laikas * 80) * m.dreba); }
  if (sx || sz) { const js = zmogus ? 1 : .55; pridek(u.k, sx * .42 * js, 0, sz * .42 * js, 0, 0, sx * .12); pridek(u.galva || u.burna, sx * .5 * js, sz * .4, 0); if (zmogus) (u.rankos || []).forEach((n, i) => pridek(n, -Math.abs(sx) * .5, 0, (i ? 1 : -1) * .45 * (Math.abs(sx) + Math.abs(sz)))); }
  const kerta = puola && !v.vk.ruosiasi && !m.ramus && t > m.k[0][0] * .9 && t < .66, L = v.vk && (v.vk.m === 'letenaK' ? 0 : v.vk.m === 'letenaD' ? 1 : -1);
  if (zmogus && u.kardas) pieskPedsaka(st, u.kardas, [0, 0, .25], [0, 0, 1.15], sp, kerta && !['skydu', 'spyris'].includes(v.vk.m)); else if (u.kojos && u.kojos.length > 3) pieskPedsaka(st, u.keliai && L >= 0 ? u.keliai[L] : u.k, [0, -.1, .1], [0, -.5, .5], sp, kerta && L >= 0);
  return puola && !v.vk.ruosiasi ? t : -1;
}

// Kiekvieną akimirką: visų kovotojų pozos
function rodykSmugius() {
  const mus = KARALYSTES[kar].suvis, z = zaidejas, muz = kova && kova.tipas === 'm', groja = muz && milzinas.faze === 'muzika' && pasaulis.kar !== 'augalai' && GROJA[MZ().mano.poza], gali = !(z.joja || z.varle > 0);
  if (gali && lyderis.o.visible !== false) animuokKova(lyderis, lyderis.o, true, () => kitasDerinio(lyderis), mus, { kovoja: !!kova && (!muz || !!groja) && (z.kas === lyderis || kova.tipas !== 'd'), poza: groja });
  const P = kar === 'vejas' ? MOKA.paukstis : MOKA.drakonas; if (!z.joja) { const t = animuokKova(drakonas, drakonas.o, false, () => kitoks(drakonas, P), mus); if (t > .46 && drakonas.vk && drakonas.vk.m === 'trenksmas' && !drakonas.vk.trenke) { drakonas.vk.trenke = true; dulkiuRatas(drakonas, 1.2); } }
  if (kova && !muz) for (const p of gyviPriesai()) { if (kova.tipas === 'r') { if (p.smugis > 0 && p.burtu % 2) pridek(p.o.userData.k, 0, (1 - p.smugis) * 6.283); continue; }
    const d = kova.tipas === 'd', stat = p.sustinges > 0 && !p.soka; animuokKova(p, p.o, !d, ruosia => d && ruosia && p.toli ? 'suvis' : kitoks(p, d ? p.o.userData.kojos.length < 4 ? MOKA.paukstis : MOKA.drakonas : p.karalius ? MOKA.karalius : MOKA.priesas), 0xb05cff, { ruosiasi: p.ruosiasi, ruosiaIki: p.karalius ? .9 : p.toli ? .8 : .6, sustinges: stat, kovoja: !p.soka && !(p.pavarges > 0) && !(p.suolis > 0) }); }
  if (karaliene) for (const s of karaliene.sargai) if (s.o.userData.rusis === 'l') animuokKova(s, s.o, true, () => kitoks(s, MOKA.sargas), mus, { kovoja: !!kova && kova.tipas === 'k' });
  const G = (v, k, mastas = .7) => { if (v && v.o) animuokKova(v, v.o, false, () => kitoks(v, MOKA[k]), mus, { mastas }); };
  if (draugai) { G(draugai.zudikas, 'zudikas'); if (kova && !(draugai.kiskis.slepiasi > .2)) G(draugai.kiskis, 'kiskis', .6); } if (kova && arklys && pas.arklys) G(arklys, pasaulis.kar, .9); if (kova && draugelis && pas.draugelis) G(draugelis, draugelis.kar === 'ugnis' ? 'lapiukas' : draugelis.kar === 'vejas' ? 'boruze' : 'vezliukas', .6); if (kova && milziniukas && pas.milziniukas) G(milziniukas, 'milziniukas', .5);
  rodykKrentancius();
}
function dulkiuRatas(v, r) { for (let i = 0; i < 8; i++) pabirk(v.x + Math.sin(i * .785 + v.r) * r, aukstis(v.x, v.z) + .2, v.z + Math.cos(i * .785 + v.r) * r, ZEMES_SPALVA[pasaulis.kar] || 0xd8c8a0, 1, 2.5); drebulys = .2; }
