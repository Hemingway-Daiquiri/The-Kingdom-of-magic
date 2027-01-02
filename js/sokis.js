// Drakono šokis: kai groja milžinas arba milžiniukai, drakonas šoka į taktą, o ne sukasi ratu.
const SOKIS = {
  taktai: 8,    // po kiek taktų keičia judesį
  girdi: 20,    // iš kaip toli girdi milžiną
  jega: 1,      // kaip smarkiai šoka (1 = įprastai)
  einant: .3    // kiek šoka eidamas paskui mus
};
const sokis = { raktas: null, taktas: 0, f: 0, po: 9, kiek: 0, svoriai: [0, 0, 0, 0] };

// Kas dabar groja: nr keičiasi su kiekvienu taktu, x ir z – kur žiūrėti
function drakonuiGroja() {
  const d = drakonas, m = milziniukas; if (!d.o || d.pakiles > 0 || zaidejas.joja === 'p' || pramoga || zaidejas.ore > 0 && zaidejas.kas === d || kova && kova.tipas !== 'm') return null;
  if (koncertas) return koncertas.zingsnis < 0 ? null : { nr: 'k' + (koncertas.zingsnis >> 1), x: SCENA.x, z: SCENA.z };
  if (m && m.groja > 0) return { nr: 'm' + Math.floor(m.groja / .56), x: m.x, z: m.z };
  if (milzinas && milzinas.yra && milzinas.faze !== 'uzburtas' && (kova || atstumas(d, MILZINO_VIETA) < SOKIS.girdi)) return { nr: 'z' + (0 | milzinas.puse), x: MILZINO_VIETA.x, z: MILZINO_VIETA.z };
  return null;
}
function ziurekIMuzika(M, dt) { const d = drakonas; d.r += Math.max(-1.6 * dt, Math.min(1.6 * dt, kampu(Math.atan2(M.x - d.x, M.z - d.z) - d.r))); }
function atnaujinkSoki(dt) {
  const s = sokis, M = drakonuiGroja(); s.po += dt;
  if (M && M.nr !== s.raktas) { s.raktas = M.nr; s.taktas++; s.po = 0; }
  s.f += (s.taktas - s.f) * Math.min(1, dt * 7); const stovi = 1 - Math.min(1, drakonas.eina * 2.5), nori = M ? Math.max(SOKIS.einant, stovi) * SOKIS.jega : 0; s.kiek += (nori - s.kiek) * Math.min(1, dt * 4);
  const dabar = stovi < .5 ? 0 : Math.floor(s.taktas / SOKIS.taktai) % 4; s.svoriai.forEach((w, i) => s.svoriai[i] += ((i === dabar ? 1 : 0) - w) * Math.min(1, dt * 5));
  if (M && kova) ziurekIMuzika(M, dt);
}
function rodykSoki() { // keturi judesiai: siūbuoja, šokinėja, trepsi, šoka piestu
  const s = sokis, u = drakonas.o.userData; if (s.kiek < .01) return;
  const [a, b, c, p] = s.svoriai.map(w => w * s.kiek), P = Math.cos(s.f * Math.PI), h = s.po < .42 ? Math.sin(s.po / .42 * Math.PI) : 0, K = u.k, G = u.galva, L = u.kojos, Q = u.keliai || [], ketur = L.length === 4, st = ketur ? .5 : .2;
  pridek(K, -st * p, 0, -P * (.1 * a + .06 * c + .07 * p), (ketur ? .42 : .02) * p + h * (.6 * b + .08 * a + .12 * p), P * (.35 * a + .12 * c));
  pridek(G, -.25 * h * b + (.4 * h - .1) * c + .3 * p, P * (.4 * a + .2 * p), P * (.2 * a + .12 * b + .1 * c));
  u.sparnai.forEach((n, i) => { const q = i ? 1 : -1; pridek(n, 0, 0, q * ((.3 + q * P * .3) * a + (.15 + h * .75) * b + .15 * c + (.45 + h * .3) * p)); });
  u.uodega.forEach((n, i) => pridek(n, 0, -Math.cos((s.f - i * .15) * Math.PI) * .26 * (a + b * .6 + c + p * .5)));
  L.forEach((n, i) => {
    const q = i % 2 ? 1 : -1, kelia = h * ((s.taktas + i + (i > 1)) % 2 ? 1 : 0), prieky = ketur && i < 2; // trepsi pakaitomis
    pridek(n, .3 * h * b - (ketur ? .7 : .6) * kelia * c + (prieky ? (-.5 + q * P * .55) : st) * p, 0, P * .1 * a); if (Q[i]) pridek(Q[i], .9 * kelia * c + (prieky ? .5 : 0) * p);
  });
}
