// Palyda: kaip paskui mus juda drakonas ir gyvūnai. Kiekvienas turi savo būdą: pats įsibėgėja, sukasi lanku, renkasi pusę ir apeina kliūtis.
// pagreitis – kaip greitai įsibėgėja, posukis – kaip staigiai sukasi, nugara – kiek laikosi už mūsų, sonas – kiek į šoną, delsia – kiek sekundžių užtrunka suprasti, kad pasukome
const BUDAI = {
  drakonas:    { greitis: 8,   pagreitis: 11, posukis: 2.6, storis: .9, nugara: .6,  sonas: 3.2, delsia: .7, puse: 1,  klaidzioja: 0 },
  lyderis:     { greitis: 7.5, pagreitis: 20, posukis: 6,   storis: .5, nugara: 1.5, sonas: 2.6, delsia: .4, puse: 1,  klaidzioja: 0 },
  kiskis:      { greitis: 9.5, pagreitis: 26, posukis: 7,   storis: .4, nugara: -1,  sonas: 2.6, delsia: .25, puse: -1, klaidzioja: 0 },
  zudikas:     { greitis: 7.6, pagreitis: 8,  posukis: 3,   storis: .8, nugara: 3.4, sonas: 2,   delsia: 1.1, puse: -1, klaidzioja: 0 },
  arklys:      { greitis: 9,   pagreitis: 12, posukis: 2.9, storis: .8, nugara: 1.8, sonas: 4.8, delsia: .9, puse: -1, klaidzioja: 1 },
  draugelis:   { greitis: 8.5, pagreitis: 18, posukis: 5,   storis: .5, nugara: 1,   sonas: 2.7, delsia: .5, puse: -1, klaidzioja: 1 },
  milziniukas: { greitis: 7.8, pagreitis: 9,  posukis: 3.4, storis: .6, nugara: 2.8, sonas: 2.2, delsia: 1,  puse: -1, klaidzioja: 1 },
  mazylis:     { greitis: 8,   pagreitis: 14, posukis: 5,   storis: .4, nugara: 2.6, sonas: .8,  delsia: .8, puse: 1,  klaidzioja: 1 }
};
const takas = [], palyda = new Set(), kampu = a => Math.atan2(Math.sin(a), Math.cos(a));
let vadoGreitis = 0;

function zymekTaka(v, dt) { // įsimena, kur ėjome: jei tiesiai kelias užtvertas, gyvūnai eina mūsų pėdomis
  const g = takas[takas.length - 1], d = g ? Math.hypot(v.x - g.x, v.z - g.z) : 0; if (!g || d > 1) { if (d > 7) takas.length = 0; takas.push({ x: v.x, z: v.z }); if (takas.length > 90) takas.shift(); }
  if (zymekTaka.x !== undefined && dt > 0) { const q = Math.min(30, Math.hypot(v.x - zymekTaka.x, v.z - zymekTaka.z) / dt); vadoGreitis += (q - vadoGreitis) * Math.min(1, dt * 6); } zymekTaka.x = v.x; zymekTaka.z = v.z;
  for (const p of palyda) if (laikas - p.judejo > .5 || laikas < p.judejo) palyda.delete(p);
}
function arKeliasLaisvas(v, a, ilgis, storis, kl) {
  const s = Math.sin(a), c = Math.cos(a);
  for (const k of kl) { if (k.r <= .01) continue; const dx = k.x - v.x, dz = k.z - v.z, t = dx * s + dz * c; if (t <= 0) continue; const u = Math.min(t, ilgis), m = k.r + storis; if ((dx - s * u) ** 2 + (dz - c * u) ** 2 < m * m) return false; }
  return true;
}
const matoKelia = (v, t, storis) => arKeliasLaisvas(v, Math.atan2(t.x - v.x, t.z - v.z), Math.hypot(t.x - v.x, t.z - v.z), storis, pasaulis.kliutys);

// Juda link taško su inercija: kūnas pirma pasisuka, tik tada lekia; prieš staigų posūkį pristabdo
function juda(v, t, greitis, dt, B) {
  if (!(laikas - v.judejo < .3 && laikas >= v.judejo)) { v.gr = 0; v.stringa = 0; v.apeina = 0; } v.judejo = laikas; palyda.add(v); v.storis = B.storis;
  const dx = t.x - v.x, dz = t.z - v.z, d = Math.hypot(dx, dz); let nori = d > .05 ? greitis : 0, a = d > .05 ? Math.atan2(dx, dz) : v.r;
  if (nori) { // ieško laisvos krypties: pirma tiesiai, tada vis labiau į šoną
    const ilgis = Math.min(d, 2.2 + v.gr * .55), arti = pasaulis.kliutys.filter(k => Math.hypot(k.x - v.x, k.z - v.z) < k.r + B.storis + ilgis);
    if (arti.length && !arKeliasLaisvas(v, a, ilgis, B.storis, arti)) {
      const p = v.apeina || (Math.sin(a - v.r) > 0 ? -1 : 1); let rado = null;
      for (let n = 1; n <= 9 && rado === null; n++) for (const q of [p, -p]) if (arKeliasLaisvas(v, a + q * n * .28, ilgis, B.storis, arti)) { rado = q * n * .28; v.apeina = q; break; }
      if (rado !== null) a += rado; else a += Math.PI;
    } else if (v.apeina && !arti.length) v.apeina = 0;
  }
  const suka = kampu(a - v.r), riba = B.posukis * (v.gr < 2 ? 1.7 : 1) * dt; if (nori) v.r += Math.max(-riba, Math.min(riba, suka * Math.min(1, dt * 9)));
  nori *= Math.max(Math.abs(suka) > 2 ? 0 : .22, Math.cos(suka)); if (nori > d * 4) nori = d * 4;
  const k = (nori > v.gr ? B.pagreitis : B.pagreitis * 1.8) * dt; v.gr += Math.max(-k, Math.min(k, nori - v.gr));
  const x = v.x, z = v.z; v.x += Math.sin(v.r) * v.gr * dt; v.z += Math.cos(v.r) * v.gr * dt;
  for (const q of palyda) if (q !== v) { const qx = v.x - q.x, qz = v.z - q.z, m = Math.hypot(qx, qz), r = B.storis + (q.storis || .5) + .25; if (m < r && m > .01) { const s = Math.min(r - m, 2.4 * dt); v.x += qx / m * s; v.z += qz / m * s; } } // nesusigrūda
  stumk(v, B.storis * .8);
  const nuejo = Math.hypot(v.x - x, v.z - z); v.stringa = greitis > 1 && d > 1.5 && nuejo < greitis * dt * .12 ? v.stringa + dt : Math.max(0, v.stringa - dt * 2);
  if (v.stringa > .9) { v.apeina = -(v.apeina || 1); v.stringa = .2; v.uzstrigo = (v.uzstrigo || 0) + 1; } // bando apeiti iš kitos pusės
  v.eina += (Math.min(1, v.gr / 6) - v.eina) * Math.min(1, dt * 10);
}

// Lydi mus: pats nusprendžia, kurioje pusėje bėgti ir kada pasukti
function palydi(v, kas, dt, mastas = 1) {
  const B = BUDAI[kas], vd = zaidejas.kas, d = atstumas(v, vd);
  if (d > 45 && !kova || v.uzstrigo > 4 && d > 16) { const g = takas[Math.max(0, takas.length - 8)] || vd; v.x = g.x - 1; v.z = g.z - 1; v.gr = 0; v.uzstrigo = 0; stumk(v, B.storis); }
  if (v.kr === undefined) { v.kr = vd.r; v.puse = B.puse; v.faze = Math.random() * 9; }
  v.kr += kampu(vd.r - v.kr) * Math.min(1, dt / B.delsia * (vadoGreitis > 1 ? 1 : .2)); // pasuko vėliau negu mes, ir kiekvienas savu laiku
  const sonas = (B.sonas + Math.sin(laikas * .5 + v.faze) * .6) * mastas, s = Math.sin(v.kr), c = Math.cos(v.kr), vieta = p => ({ x: vd.x - s * B.nugara - c * sonas * p, z: vd.z - c * B.nugara + s * sonas * p });
  if (atstumas(v, vieta(-v.puse)) + 2.5 < atstumas(v, vieta(v.puse))) v.puse *= -1; // lieka toje pusėje, kuri arčiau, o ne bėga aplink mus
  let t = vieta(v.puse);
  if (vadoGreitis < .6) { // mums sustojus, sustoja kur patogu, o nusibodus pasivaikšto
    const iki = atstumas(v, t); v.ilsisi2 = (v.ilsisi2 || 0) + dt;
    if (d < 3 + B.sonas * mastas && d > 1.1 + B.storis * mastas || iki < 1) {
      if (!B.klaidzioja) return juda(v, v, 0, dt, B);
      if (!v.smalsu || atstumas(v, v.smalsu) < .8 || v.smalsu.iki < laikas) { if (v.ilsisi2 < 3 + v.faze * .6) return juda(v, v, 0, dt, B); v.ilsisi2 = 0; const a = Math.random() * 6.283, R = 2.6 + Math.random() * 2.4 * mastas; v.smalsu = { x: vd.x + Math.sin(a) * R, z: vd.z + Math.cos(a) * R, iki: laikas + 4 }; }
      return juda(v, v.smalsu, 2, dt, B);
    }
  } else { v.smalsu = null; v.ilsisi2 = 0; }
  const iki = atstumas(v, t);
  if (iki > 2 && !matoKelia(v, t, B.storis * .7)) { // tiesiai neprieis: renkasi vėliausią mūsų pėdą, iki kurios kelias laisvas
    for (let i = takas.length - 1; i >= 0; i -= 2) if (atstumas(v, takas[i]) > .8 && matoKelia(v, takas[i], B.storis * .7)) { t = takas[i]; break; }
  }
  const g = iki < 1.2 && vadoGreitis > .6 ? vadoGreitis * .9 : Math.min(Math.max(B.greitis * 1.7, vadoGreitis * 1.3), Math.max(vadoGreitis, 2.2) + iki * 1.1);
  juda(v, t, g, dt, B); if (iki < 3) v.uzstrigo = 0;
}
