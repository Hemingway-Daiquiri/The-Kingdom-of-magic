// Alkanas drakonas suirzta: urzgia, trepsi, purto galvą, pučia dūmus iš šnervių ir nusisuka nuo mūsų, kol jo nepamaitiname.
const SUIRZES = {
  alkis: 30,       // kai sotumas mažesnis, drakonas suirzta (iš 100)
  labai: 10,       // kai sotumas toks, pyksta labiausiai
  urzgia: [6, 11], // kas kiek sekundžių suurzgia (nuo, iki)
  garsumas: .5,    // kaip garsiai urzgia
  veiklos: ['trepsi', 'nusisuka', 'urzgia', 'purtosi', 'uodega'] // ką veikia suirzęs, kai stovime
};
Object.assign(VEIKLU_LAIKAS, { trepsi: 2.6, nusisuka: 4, urzgia: 1.6, uodega: 2.8 });
const suirzimas = { yra: false, kiek: 0, kitas: 2, dumai: 0, zn: null, kar: null };
const arSuirzes = () => suirzimas.yra;

function urzgimoGarsas(ga, garsumas, paukstis) { // gilus urzgimas, o po jo sugurgia pilvas
  const t = ga.currentTime + .02, is = ga.createGain(), fl = ga.createBiquadFilter(), v = ga.createGain(), o = ga.createOscillator(), o2 = ga.createOscillator(), dr = ga.createOscillator(), dg = ga.createGain(), am = ga.createGain(), F = paukstis ? 210 : 74; is.gain.value = garsumas; is.connect(ga.destination);
  fl.type = 'lowpass'; fl.Q.value = 3; fl.frequency.setValueAtTime(paukstis ? 900 : 320, t); fl.frequency.linearRampToValueAtTime(paukstis ? 1900 : 900, t + .3); fl.frequency.linearRampToValueAtTime(paukstis ? 700 : 260, t + .95); o.type = o2.type = 'sawtooth'; for (const [q, x] of [[o, 1], [o2, 1.51]]) { q.frequency.setValueAtTime(F * x, t); q.frequency.linearRampToValueAtTime(F * x * 1.3, t + .3); q.frequency.linearRampToValueAtTime(F * x * .8, t + .95); q.connect(am); }
  dr.type = 'square'; dr.frequency.value = 27; dg.gain.value = .35; am.gain.value = .6; dr.connect(dg).connect(am.gain); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.32, t + .12); v.gain.setValueAtTime(.32, t + .5); v.gain.linearRampToValueAtTime(0, t + .95); am.connect(fl).connect(v).connect(is); for (const q of [o, o2, dr]) { q.start(t); q.stop(t + 1); }
  const p = ga.createOscillator(), pv = ga.createGain(); p.type = 'sine'; p.frequency.setValueAtTime(110, t + 1.05); [170, 95, 190, 120, 80].forEach((f, i) => p.frequency.linearRampToValueAtTime(f, t + 1.15 + i * .1)); pv.gain.setValueAtTime(0, t + 1.05); pv.gain.linearRampToValueAtTime(.28, t + 1.12); pv.gain.setValueAtTime(.28, t + 1.4); pv.gain.linearRampToValueAtTime(0, t + 1.6); p.connect(pv).connect(is); p.start(t + 1.05); p.stop(t + 1.65);
}
function suurzk() {
  ziokis(drakonas.o, .8); suirzimas.urzgia = laikas; dumaiIsSnerviu(7); if (!garsasOn) return;
  try { ga = ga || new (window.AudioContext || window.webkitAudioContext)(); if (ga.state === 'suspended') ga.resume(); urzgimoGarsas(ga, SUIRZES.garsumas, kar === 'vejas'); } catch (e) { /* be garso irgi galima žaisti */ }
}
function dumaiIsSnerviu(n) { const u = drakonas.o.userData; if (!u.zandas || !drakonas.o.visible) return; const b = burnosVieta(drakonas.o); pabirk(b.x, b.y + .15, b.z, kar === 'ugnis' ? 0xff7a1f : 0x8d929c, n, 1); }

function neleidziaJoti() { // suirzęs drakonas nusipurto ir neleidžia ant savęs lipti, kol nepavalgo
  const d = drakonas; d.veikla = { kas: 'purtosi', t: 0, iki: VEIKLU_LAIKAS.purtosi, p: 1, a: 0 }; if (!(laikas - suirzimas.urzgia < .9)) suurzk(); suirzimas.kitas = laikas + SUIRZES.urzgia[0];
  zinute(`Grrr! Drakonas alkanas ir neleidžia ant savęs joti. Pirma pamaitink! ${KARALYSTES[kar].maistoZenklas}`, 3);
}

function atnaujinkSuirzima(dt) {
  const s = suirzimas, i = issaugota, d = drakonas; if (s.kar !== kar) { s.kar = kar; s.yra = i.sotumas < SUIRZES.alkis; s.kitas = laikas + 2; } if (s.kitas > laikas + 30) s.kitas = laikas + 2;
  if (!s.yra && i.sotumas < SUIRZES.alkis) { s.yra = true; d.veikla = null; if (!kova && !pramoga && !koncertas) { zinute(`Drakonas alkanas ir suirzęs! Duok jam valgyti. ${KARALYSTES[kar].maistoZenklas}`, 3.5); s.kitas = laikas + .1; } }
  else if (s.yra && i.sotumas >= SUIRZES.alkis) { s.yra = false; d.veikla = null; s.dziaugiasi = laikas; pabirk(d.x, aukstis(d.x, d.z) + 2.4, d.z, 0xff6fa5, 16, 4); zinute('Mmm, skanu! Drakonas nebepyksta' + (galiSkristi() ? ' ir vėl leidžia joti' : '') + '. 💛', 2.6); }
  if (s.yra && zaidejas.joja === 'p' && !(uzdavinys && uzdavinys.t === 2)) { nulipk(); neleidziaJoti(); } // išalkęs ore nusileidžia, bet žiedų užduotėlę leidžia baigti
  const ramu = !kova && !pramoga && !koncertas && !drakonuiGroja(), pyk = .55 + .45 * Math.min(1, Math.max(0, (SUIRZES.alkis - i.sotumas) / (SUIRZES.alkis - SUIRZES.labai)));
  s.kiek += ((s.yra && ramu ? pyk : 0) - s.kiek) * Math.min(1, dt * 3); if (!s.yra || !ramu) return;
  if (laikas > s.kitas) { s.kitas = laikas + tarpo(...SUIRZES.urzgia) * (1.4 - pyk * .5); suurzk(); } if ((s.dumai -= dt) < 0) { s.dumai = 1.1; dumaiIsSnerviu(2); }
}
function nusisuk(v, dt) { const vd = zaidejas.kas; if (v === vd) return; v.r += Math.max(-2.6 * dt, Math.min(2.6 * dt, kampu(Math.atan2(v.x - vd.x, v.z - vd.z) - v.r))); } // atsuka mums nugarą

function rodykSuirzima() {
  const s = suirzimas, d = drakonas, u = d.o.userData, q = s.kiek; if (!s.zn || s.znKar !== kar || s.zn.parent !== scena) { if (s.zn) s.zn.removeFromParent(); s.zn = zenklas(KARALYSTES[kar].maistoZenklas, 1); s.znKar = kar; scena.add(s.zn); }
  const ur = laikas - (s.urzgia ?? -9), dyd = d.o.scale.x; s.zn.visible = q > .1 && d.o.visible && zaidejas.joja !== 'p'; if (q < .01) return;
  s.zn.position.set(d.x, d.o.position.y + 3.5 * dyd + .5 + Math.abs(Math.sin(laikas * 3)) * .18, d.z); s.zn.material.opacity = Math.min(1, q * 1.6);
  const w = d.veikla && SUIRZES.veiklos.includes(d.veikla.kas) ? d.veikla : null, st = w ? sklandu(Math.min(1, w.t * 3, (w.iki - w.t) * 3)) * q : 0, k = w && w.kas, K = u.k, G = u.galva, L = u.kojos, Q = u.keliai || [], t = laikas, g = ur >= 0 && ur < 1 ? Math.sin(ur * Math.PI) * q : 0;
  // Visada: nuleista galva, kuprinasi, plaka uodega, trūkčioja sparnai
  pridek(G, .22 * q - g * .5, k === 'nusisuka' ? Math.sin(t * 2.2) * .25 * st : Math.sin(t * 2.7) * .12 * q, Math.sin(t * 31) * g * .07); pridek(K, .05 * q - g * .08, 0, Math.sin(t * 37) * g * .025);
  const pl = (k === 'uodega' ? 1.1 : .55) * q; u.uodega.forEach((n, i) => pridek(n, 0, Math.sin(t * (k === 'uodega' ? 9 : 5.5) - i * .7) * .3 * pl)); u.sparnai.forEach((n, i) => pridek(n, 0, 0, (i ? 1 : -1) * (.1 * q + Math.max(0, Math.sin(t * 1.9)) * Math.sin(t * 17) * .09 * q + g * .5)));
  if (k === 'trepsi') { const f = w.t * 8; L.forEach((n, i) => { if (L.length === 4 && i > 1) return; const h = Math.max(0, Math.sin(f + i * Math.PI)) * st; pridek(n, -.75 * h); if (Q[i]) pridek(Q[i], .9 * h); }); pridek(G, 0, 0, Math.sin(f) * .16 * st); pridek(K, 0, 0, Math.sin(f) * .045 * st); if (Math.floor(f / Math.PI) !== s.zng) { s.zng = Math.floor(f / Math.PI); pabirk(d.x + Math.sin(d.r) * .7 * dyd, aukstis(d.x, d.z) + .1, d.z + Math.cos(d.r) * .7 * dyd, ZEMES_SPALVA[pasaulis.kar] || 0xd8c8a0, 3, 1.5); } }
  else if (k === 'urzgia') pridek(K, -.14 * st);
}
