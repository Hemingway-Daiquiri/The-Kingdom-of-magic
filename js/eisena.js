// Kaip juda keturkojai: lėtai – žingsniu, greitai – šuoliais, su lenkiamais keliais.
const SUOLIAI = [.5, .62, 0, .12], ZINGSNIAI = [.25, .75, 0, .5]; // kada kuri koja žengia: priekinė kairė, priekinė dešinė, galinė kairė, galinė dešinė
function sulenk(kojos, y) { // kojos apačią prikabina prie kelio
  return kojos.map(j => { const apacia = j.children.filter(c => c.position.y < y), s = sanaris(j, 0, y, 0); for (const c of apacia) { c.position.y -= y; s.add(c); } return s; });
}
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
