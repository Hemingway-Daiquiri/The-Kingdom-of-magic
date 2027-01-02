// Kaip juda keturkojai: lėtai – žingsniu, greitai – šuoliais, su lenkiamais keliais.
const SUOLIAI = [.5, .62, 0, .12], ZINGSNIAI = [.25, .75, 0, .5]; // kada kuri koja žengia: priekinė kairė, priekinė dešinė, galinė kairė, galinė dešinė
function sulenk(kojos, y) { // kojos apačią prikabina prie kelio
  return kojos.map(j => { const apacia = j.children.filter(c => c.position.y < y), s = sanaris(j, 0, y, 0); for (const c of apacia) { c.position.y -= y; s.add(c); } return s; });
}
// Sparnų, uodegos ir panašių judesių laikrodis: keičiantis greičiui judesys tik paspartėja, bet nešokčioja
function ritmas(u, vardas, laikas, greitis) { const R = u.ritmai = u.ritmai || {}, q = R[vardas] = R[vardas] || { t: laikas, f: laikas % 6.283 }; q.f += Math.min(.1, Math.max(0, laikas - q.t)) * greitis; q.t = laikas; return q.f; }
function eisena(u, laikas, eina, mastas = 1) {
  const dt = Math.min(.1, Math.max(0, laikas - (u.buvo === undefined ? laikas : u.buvo))), b = sklandu((eina - .45) / .4), w = Math.min(1, eina * 2); u.buvo = laikas; u.faze = ((u.faze || 0) + dt * (1.4 + b)) % 1;
  const F = u.faze, T = 6.2832, D = .62 - .26 * b, A = .4 + .32 * b, g = Math.cos(F * T) * .11 * b * w * mastas, vietos = u.vietos = u.vietos || u.kojos.map(j => j.position.z); u.polinkis = -.1 * Math.sin(F * T) * b * w;
  u.kojos.forEach((j, i) => {
    const pr = i < 2, p = (F + ZINGSNIAI[i] + (SUOLIAI[i] - ZINGSNIAI[i]) * b) % 1, ant = p < D, q = ant ? p / D : (p - D) / (1 - D), s = Math.sin(q * Math.PI);
    j.rotation.x = (ant ? A * (2 * q - 1) : A * Math.cos(q * Math.PI) - s * .28) * w; j.position.z = vietos[i] + (pr ? -g : g); // bėgant kūnas susitraukia ir išsitiesia
    if (u.keliai) u.keliai[i].rotation.x = (ant ? .1 * s : (pr ? 1.35 : 1.1) * (.55 + .45 * b) * s) * w;
  });
  u.k.position.y = ((1 + Math.cos((F - .87) * T)) * .1 * b + Math.abs(Math.sin(F * T)) * .03 * (1 - b)) * w * mastas + Math.sin(laikas * 2.2) * .012; u.k.rotation.x = u.polinkis;
}
const kreive = (T, x) => { let i = 1; while (i < T.length - 1 && x > T[i][0]) i++; const [a, v] = T[i - 1], [b, w] = T[i]; return v + (w - v) * sklandu((x - a) / (b - a)); };

// Žmogus: bėgdamas lenkia kelius ir alkūnes, kulnai kyla atgal, kūnas palinksta pirmyn
function zmogausEisena(u, f, e, smugis) {
  if (u.skraiste) { const t = ritmas(u, 'skraiste', performance.now() / 1000, 2 + e * 5); u.skraiste.rotation.x = .07 + e * .6 + Math.sin(t) * (.03 + e * .07); u.skraiste.rotation.z = Math.sin(t * .6) * .035; } // skraistė plevena
  const lenkia = !!u.keliai;
  u.kojos.forEach((j, i) => { const F = f + i * Math.PI, zengia = Math.max(0, -Math.cos(F + .45)); j.rotation.x = (Math.sin(F) * (lenkia ? .68 : .75) - (lenkia ? .2 : 0)) * e; if (lenkia) u.keliai[i].rotation.x = (.16 + zengia * 1.55) * e; });
  const s = Math.sin(f); u.rankos[0].rotation.x = smugis > 0 ? -2.5 * Math.sin(smugis * Math.PI) : -s * .75 * e - .12 + .1 * e; u.rankos[1].rotation.x = s * .6 * e - .2 + .1 * e;
  if (u.alkunes) { u.alkunes[0].rotation.x = smugis > 0 ? -.25 : -.1 - (.75 + s * .25) * e; u.alkunes[1].rotation.x = -.15 - (.85 - s * .2) * e; }
  if (lenkia) { u.k.rotation.x = .13 * e; u.k.rotation.y = s * .07 * e; u.k.position.y = (Math.abs(Math.cos(f)) * .1 - .035) * e + Math.sin(u.kvepuoja = (u.kvepuoja || 0) + .03) * .006; u.galva.rotation.x = -.08 * e; }
}

// Kiškis: atsispiria užpakalinėmis kojomis, ore jas pritraukia, nusileidžia ant priekinių
function kiskioSuolis(u, F, e) {
  const g = kreive([[0, -.45], [.22, 1], [.45, .75], [.85, -.95], [1, -.45]], F), p = kreive([[0, 0], [.22, 1.15], [.45, .95], [.85, .3], [1, 0]], F), a = kreive([[0, .35], [.2, 1], [.5, .6], [.85, -.9], [1, .35]], F);
  u.galines.forEach(j => j.rotation.x = g * e); u.pedos.forEach(j => j.rotation.x = p * e); u.kojos.forEach((j, i) => j.rotation.x = (a + (i ? .12 : -.06)) * e);
}
