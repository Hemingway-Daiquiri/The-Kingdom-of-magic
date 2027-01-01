// Ledo karalystės draugai: sniego kiškis ir ledo žudikas.
let draugai = null; // kitose karalystėse jų nėra

function kurkKiski() { if (grazu('ledas')) return kurkTikraKiski();
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), sn = medziaga(0xffffff), ros = medziaga(0xbfe3f7), ak = medziaga(0x14202c);
  dalis(k, 'rut', sn, 0, .5, -.1, .42, .42, .55); dalis(k, 'rut', sn, 0, .5, -.68, .18);
  const galva = sanaris(k, 0, .95, .4); dalis(galva, 'rut', sn, 0, 0, 0, .32); dalis(galva, 'rut', medziaga(0xff8fb0), 0, 0, .32, .06);
  const ausys = [-1, 1].map(p => { const a = sanaris(galva, .13 * p, .22, -.05); dalis(a, 'rut', sn, 0, .38, 0, .1, .44, .07); dalis(a, 'rut', ros, 0, .38, .04, .055, .34, .05); dalis(galva, 'rut', ak, .15 * p, .08, .27, .05); return a; });
  const kojos = [[-.22, .25], [.22, .25], [-.26, -.35], [.26, -.35]].map(([x, z]) => dalis(k, 'rut', sn, x, .13, z, .13, .13, .24));
  g.userData = { k, galva, ausys, kojos }; return g;
}
function kurkZudika() { if (grazu('ledas')) return kurkTikraZudika();
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), kai = medziaga(0x5aa9dd), pil = medziaga(0xd8f2ff), led = medziaga(0xa8e6ff, { emissive: 0x1a5a80 }), ak = medziaga(0x14202c), b = medziaga(0xffffff);
  const pilvas = sanaris(k, 0, .85, 0); dalis(pilvas, 'rut', kai, 0, 0, 0, .72, .7, .66); dalis(pilvas, 'rut', pil, 0, -.1, .2, .54, .52, .5);
  const burna = sanaris(pilvas, 0, .14, .6); dalis(burna, 'rut', medziaga(0x12324d), 0, 0, 0, .34, .17, .12);
  for (let i = -2; i < 3; i++) { dalis(burna, 'kug', b, i * .11, .08, .1, .05, .15, .05, Math.PI); if (i % 2) dalis(burna, 'kug', b, i * .11, -.09, .1, .05, .13, .05); }
  for (const p of [-1, 1]) { dalis(pilvas, 'rut', b, .22 * p, .44, .44, .16); dalis(pilvas, 'rut', ak, .22 * p, .45, .57, .08); dalis(pilvas, 'kri', led, .4 * p, .74, -.05, .11, .34, .11, 0, 0, -.35 * p); }
  for (const [y, z] of [[.72, -.1], [.5, -.5], [.1, -.68]]) dalis(pilvas, 'kri', led, 0, y, z, .12, .32, .12, z * 1.6);
  const rankos = [-1, 1].map(p => { const r = sanaris(k, .66 * p, .95, .1); dalis(r, 'rut', kai, .06 * p, -.18, .05, .15, .3, .16); return r; });
  const kojos = [-1, 1].map(p => dalis(k, 'rut', kai, .3 * p, .14, .1, .21, .15, .3));
  g.userData = { k, pilvas, burna, rankos, kojos }; return g;
}

function kurkDraugus(kar) {
  if (draugai) for (const d of Object.values(draugai)) scena.remove(d.o);
  draugai = null; if (kar !== 'ledas') return;
  const naujas = (o, x, z, rastas) => { const d = { o, x: rastas ? -2.4 : x, z: rastas ? -1.5 : z, r: 0, eina: 0, smugis: 0, slepiasi: 0 }; stumk(d, 1); o.position.set(d.x, aukstis(d.x, d.z), d.z); scena.add(o); return d; };
  draugai = { kiskis: naujas(kurkKiski(), 3, 21, pas.kiskis), zudikas: naujas(kurkZudika(), -13, -9, pas.zudikas) };
  Object.assign(draugai.kiskis, { tikslas: null, ilsisi: 0, stovi: 0, slepiasi: pas.kiskis ? 0 : 1 });
  if (pas.zudikas) draugai.zudikas.z -= 2;
}
function pastatykDraugus(a) { // per kovą draugai laukia už rato
  if (!draugai) return; draugai.kiskis.tikslas = null;
  if (pas.kiskis) Object.assign(draugai.kiskis, { x: a.x + 4, z: a.z - SKAICIAI.arenosDydis - 2.5, r: 0 });
  if (pas.zudikas) Object.assign(draugai.zudikas, { x: a.x - 4, z: a.z - SKAICIAI.arenosDydis - 2.5, r: 0 });
}

// Kiškis užuodžia po sniegu paslėptą ledą ir nubėga prie jo
function siuskKiski() {
  const k = draugai && draugai.kiskis; if (!k || !pas.kiskis || k.tikslas) return;
  if (k.ilsisi > 0) return zinute('Kiškis ilsisi. Palauk truputį!');
  let t, n = 0; do { const a = Math.random() * 6.283, r = 14 + Math.random() * 10; t = { x: zaidejas.kas.x + Math.sin(a) * r, z: zaidejas.kas.z + Math.cos(a) * r }; }
  while (n++ < 300 && (!arLaisva(t.x, t.z) || Math.hypot(t.x, t.z) > SKAICIAI.pasaulioDydis - 5 || pasaulis.kliutys.some(q => Math.hypot(q.x - t.x, q.z - t.z) < q.r + 1.5)));
  stumk(t, 1); k.tikslas = t; zinute('Kiškis kažką užuodė! Sek paskui jį.'); garsas('paima'); perpiesk();
}
function pamaitinkZudika() {
  const z = draugai && draugai.zudikas, i = pas; if (!z || !i.zudikas) return;
  if (i.pilvas >= SKAICIAI.zudikoPilvas) return zinute('Ledo žudikas pilnas ledo ir pasiruošęs kovai!');
  if (!i.maistas) return zinute('Neturi ledo. Surink ledo kristalų 🧊');
  i.maistas--; i.pilvas++; z.smugis = 1; garsas('valgo'); pabirk(z.x, aukstis(z.x, z.z) + 1.2, z.z, 0x8fe0ff, 10);
  if (i.pilvas >= SKAICIAI.zudikoPilvas) { i.pasiruoses = true; zinute('Ledo žudikas prisivalgė! Kovoje jis spjaudysis ledu.', 3.5); garsas('gerai'); }
  else zinute(`Kramt! Dar ${SKAICIAI.zudikoPilvas - i.pilvas} 🧊`, 1.3);
  saugok(); perpiesk();
}
function spjaukLedu() {
  const z = draugai && draugai.zudikas, i = pas; if (!kova || !z || !i.pasiruoses || z.smugis > .5) return;
  const p = gyviPriesai().filter(q => q.sustinges <= 0).sort((a, b) => atstumas(a, zaidejas.kas) - atstumas(b, zaidejas.kas))[0]; if (!p) return;
  z.r = Math.atan2(p.x - z.x, p.z - z.z); z.smugis = 1; sauk(z, z.r, true, 0x8fe0ff, 0); Object.assign(suviai[suviai.length - 1], { ledas: p, t: 3 });
  i.pilvas--; if (!i.pilvas) i.pasiruoses = false; garsas('mostas'); saugok(); perpiesk();
}

function atnaujinkDraugus(dt) {
  if (!draugai) return; const { kiskis: k, zudikas: z } = draugai, v = zaidejas.kas, i = pas, ks = Math.sin(kameraKampas), kc = Math.cos(kameraKampas);
  for (const d of [k, z]) d.smugis = Math.max(0, d.smugis - dt * 2);
  const sone = (n, gale) => ({ x: v.x + kc * n - ks * gale, z: v.z - ks * n - kc * gale });
  if (!i.zudikas) {
    eik(z, 0, 0, 0, dt); z.r = Math.atan2(v.x - z.x, v.z - z.z);
    if (!kova && !pramoga && atstumas(z, v) < 4) { i.zudikas = 1; zinute(`Radai ledo žudiką! Duok jam ${SKAICIAI.zudikoPilvas} ledo kristalus.`, 4); garsas('gerai'); pabirk(z.x, aukstis(z.x, z.z) + 1.5, z.z, 0x8fe0ff, 24, 6); saugok(); perpiesk(); }
  } else if (kova) { if (i.pasiruoses && kova.t > 3 && (z.spjaus = (z.spjaus || 0) - dt) <= 0) { z.spjaus = 6; spjaukLedu(); } kovok(z, 'zudikas', dt); } else { palydi(z, 'zudikas', dt); if (v.eina < .05 && z.eina < .05) { const t = kameraKampas + Math.PI - z.r; z.r += Math.atan2(Math.sin(t), Math.cos(t)) * dt * 3; } } // sustojęs pasisuka į mus
  if (!i.kiskis) {
    k.slepiasi = 1; if (Math.random() < dt * .8) pabirk(k.x, aukstis(k.x, k.z) + .4, k.z, 0xffffff, 3, 2);
    if (!kova && !pramoga && atstumas(k, v) < 3.5) { i.kiskis = 1; zinute('Radai sniego kiškį! Jis viską užuodžia, tad padės ieškoti.', 4); garsas('gerai'); pabirk(k.x, aukstis(k.x, k.z) + 1, k.z, 0xffffff, 26, 6); saugok(); perpiesk(); }
    return;
  }
  k.ilsisi = Math.max(0, k.ilsisi - dt); let sleptis = 0;
  if (kova) { kovok(k, 'kiskis', dt); sleptis = kova.tipas === 'm' ? 1 : 0; }
  else if (k.tikslas) {
    const t = k.tikslas, d = atstumas(k, t);
    if (d > 1) { if (atstumas(k, v) < 14) eik(k, (t.x - k.x) / d, (t.z - k.z) / d, 11, dt, 0); else { eik(k, 0, 0, 0, dt); k.r = Math.atan2(v.x - k.x, v.z - k.z); } } // palaukia, kad nepasimestum
    else { eik(k, 0, 0, 0, dt); k.smugis = .5; if (Math.random() < dt * 6) pabirk(k.x, aukstis(k.x, k.z) + .2, k.z, 0xffffff, 4, 3);
      if (atstumas(v, t) < 3.5) { k.tikslas = null; k.ilsisi = SKAICIAI.kiskioPoilsis; i.maistas += SKAICIAI.kiskioRadinys; zinute(`Kiškis iškasė ${SKAICIAI.kiskioRadinys} ledo kristalus! 🧊`, 3); garsas('pergale'); pabirk(t.x, aukstis(t.x, t.z) + .6, t.z, 0x59c4f7, 30, 6); saugok(); perpiesk(); } }
  } else { palydi(k, 'kiskis', dt); k.stovi = v.eina > .1 ? 0 : k.stovi + dt; sleptis = k.stovi > 4 ? 1 : 0; }
  k.slepiasi += (sleptis - k.slepiasi) * Math.min(1, dt * 7);
}

function rodykDraugus() {
  if (!draugai) return; const { kiskis: k, zudikas: z } = draugai;
  for (const d of [k, z]) { d.o.position.set(d.x, aukstis(d.x, d.z), d.z); d.o.rotation.y = d.r; }
  let u = k.o.userData; const s = k.slepiasi, fazes = laikas * 2.3 % 1, suolis = Math.sin(fazes * Math.PI) * k.eina; // pasislėpęs atrodo kaip ištiškęs sniegas
  k.o.scale.set(1 + s * 1.1, 1 - s * .84, 1 + s * .7); u.k.position.y = suolis * .55; u.k.rotation.x = k.smugis > 0 ? .35 + Math.sin(laikas * 25) * .12 : u.pedos ? -Math.sin(fazes * 6.283) * .3 * k.eina : -suolis * .2; if (u.pedos) kiskioSuolis(u, fazes, k.eina);
  u.ausys.forEach((a, n) => { a.rotation.x = -.15 - k.eina * .6 - s * 1.3; a.rotation.z = (n ? -1 : 1) * (.08 + Math.sin(laikas * 3 + n) * .06); });
  u = z.o.userData; const pilnas = .85 + .3 * pas.pilvas / SKAICIAI.zudikoPilvas, m = Math.sin(z.smugis * Math.PI);
  u.pilvas.scale.set(pilnas, pilnas, pilnas); u.burna.scale.set(1 + m * .2, 1 + m * 1.3, 1); u.k.position.y = Math.abs(Math.sin(laikas * 10)) * .14 * z.eina; u.k.rotation.z = Math.sin(laikas * 10) * .1 * z.eina;
  u.rankos.forEach((r, n) => r.rotation.x = Math.sin(laikas * 10 + n * 3.14) * .7 * z.eina - m * 1.5);
  u.kojos.forEach((j, n) => { const f = laikas * 10 + (n ? 0 : 3.14); j.userData.y = j.userData.y || j.position.y; j.rotation.x = Math.sin(f) * .75 * z.eina; j.position.y = j.userData.y + Math.max(0, -Math.cos(f)) * .2 * z.eina; }); // trypia iš kojos ant kojos
}
