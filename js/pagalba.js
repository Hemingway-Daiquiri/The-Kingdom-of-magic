// Pagalba kovoje: drakonas ir gyvūnai kovoja patys, kiekvienas savaip. Čia ir drakono nasrai bei gyvybių juostos.
const PAGALBA = {
  poilsis: 4.5,        // kas kiek sekundžių gyvūnas vėl puola
  drakonoPoilsis: 2.8, // kas kiek sekundžių drakonas pats parenka judesį
  prieduGyvybiu: 0.3,  // kiek tvirtesni priešai už kiekvieną mums padedantį draugą (0.3 = 30 %); drakonų kovoje – perpus mažiau
  spjuvioDelsa: 0.16   // kiek sekundžių drakonas žiojasi prieš šaudamas
};
// zala – kiek gyvybių atima, nubloskia – kaip toli, stabdo – kiek sekundžių sustingdo, toli – ar moka pataikyti iš toli
const GYVUNU_GEBEJIMAI = {
  ledas:   { zala: 1, nubloskia: .5, stabdo: 1.2, spalva: 0xdff4ff },          // lapė įkanda šaltai, ir priešas sustingsta
  ugnis:   { zala: 1, nubloskia: 1, toli: 1, spalva: 0xff7a1f },               // alpaka spjaudosi ugnimi
  vanduo:  { zala: 2, nubloskia: .6, spalva: 0x8fe6ff },                       // ryklio dantys stiprūs
  augalai: { zala: 1, nubloskia: .2, dukart: 1, spalva: 0x7fe0b0 },            // kolibris kapsteli du kartus
  vejas:   { zala: 1, nubloskia: 3.4, spalva: 0xcfe4ff },                      // arklys nuspiria tolyn
  kiskis:  { zala: 0, nubloskia: 0, stabdo: 1.6, toli: 1, sniegas: 1, spalva: 0xffffff }, // kiškis apmėto sniego gniūžtėmis
  zudikas: { zala: 1, nubloskia: 1.4, spalva: 0x8fe0ff },
  draugelis: { zala: 1, nubloskia: .5, spalva: 0xffd93b },
  milziniukas: { zala: 1, nubloskia: 1.8, spalva: 0x8fe04a }
};
const kovosPadejejai = () => [...(draugai && pas.kiskis ? ['kiskis'] : []), ...(draugai && pas.zudikas ? ['zudikas'] : []), ...(arklys && pas.arklys ? ['arklys'] : []), ...(draugelis && pas.draugelis ? ['draugelis'] : []), ...(milziniukas && pas.milziniukas ? ['milziniukas'] : [])];
const sustiprink = (gyv, tipas) => Math.round(gyv * (1 + PAGALBA.prieduGyvybiu * (tipas === 'd' ? kovosPadejejai().length * .4 : kovosPadejejai().length + 1)));
const galimaPulti = p => p.gyv > 0 && !(p.aukstai > 1.3) && !(p.suolis > 0);

function sustatykPadejejus() { // kovos pradžioje visi stoja šalia mūsų
  const v = zaidejas.kas, V = { kiskis: () => draugai.kiskis, zudikas: () => draugai.zudikas, arklys: () => arklys, draugelis: () => draugelis, milziniukas: () => milziniukas }; if (v === lyderis) Object.assign(drakonas, { x: v.x + 3.6, z: v.z - .8, r: 0, gr: 0 });
  kovosPadejejai().forEach((k, i) => { const o = V[k](); Object.assign(o, { x: v.x + [-3, -5.2, 5.8, -4, 4.6][i], z: v.z - [.5, 1.2, 1, 2, 2][i], r: 0, auka: null, gr: 0, puola: 1 + i * .7 }); laikykRate(o); });
  drakonas.mano = 1.5;
}

function kovok(v, kas, dt) {
  if (!kova || kova.tipas === 'm') return eik(v, 0, 0, 0, dt);
  const B = BUDAI[kas], G = GYVUNU_GEBEJIMAI[kas === 'arklys' ? pasaulis.kar : kas]; if (kas !== 'kiskis' && kas !== 'zudikas') v.smugis = Math.max(0, (v.smugis || 0) - dt * 2.2); v.puola = (v.puola === undefined ? 1 : v.puola) - dt;
  if (!v.auka || !galimaPulti(v.auka) || !kova.priesai.includes(v.auka)) { const g = gyviPriesai().filter(galimaPulti); v.auka = g.sort((a, b) => atstumas(a, v) + (a.puolaja || 0) * 3 - atstumas(b, v) - (b.puolaja || 0) * 3)[0]; if (v.auka) v.auka.puolaja = (v.auka.puolaja || 0) + 1; }
  const p = v.auka; if (!p) { palydi(v, kas, dt); return laikykRate(v); }
  const d = atstumas(v, p), smok = () => { v.smugis = 1; v.puola = PAGALBA.poilsis * (.8 + Math.random() * .5); };
  if (v.puola > 0) { // tarp puolimų suka ratą aplink priešą
    v.sukasiK = (v.sukasiK === undefined ? Math.random() * 6.283 : v.sukasiK) + dt * .55 * (B.puse || 1); const R = G.toli ? 7 : 4.6; juda(v, { x: p.x + Math.sin(v.sukasiK) * R, z: p.z + Math.cos(v.sukasiK) * R }, B.greitis * .75, dt, B);
  } else if (G.toli && d > 2.4 && d < 13) {
    v.r = Math.atan2(p.x - v.x, p.z - v.z); sauk(v, v.r, true, G.spalva, G.zala); Object.assign(suviai[suviai.length - 1], { ledas: G.sniegas ? p : null, stabdo: G.stabdo, t: 1.6 }); garsas('mostas'); smok();
  } else if (d > 1.5 + B.storis) juda(v, p, B.greitis * 1.5, dt, { ...B, pagreitis: B.pagreitis * 1.8, posukis: B.posukis * 1.8 });
  else {
    v.r = Math.atan2(p.x - v.x, p.z - v.z); smok(); for (let i = 0; i < (G.dukart ? 2 : 1); i++) if (G.zala) zeiskPriesa(p, G.zala); pabirk(p.x, aukstis(p.x, p.z) + 1.2, p.z, G.spalva, 10, 4);
    if (p.gyv > 0) { if (G.nubloskia) nustumk(p, v, p.karalius ? .3 : G.nubloskia); if (G.stabdo) Object.assign(p, { sustinges: G.stabdo, soka: false, ruosiasi: 0 }); }
  }
  laikykRate(v);
}

// Drakonas padeda ir pats renkasi iš išmoktų judesių: gydo ir saugo mus, šaudo, sukasi uodega, kviečia audrą
function kovokDrakonu(dt) {
  const d = drakonas, v = zaidejas.kas, P = gyviPriesai(), moka = id => { const n = JUDESIAI.findIndex(j => j.id === id); return mokaJudesi(n) && d.laukia[n] <= 0 ? n : -1; }; if (!P.length || kova.tipas === 'm') return eik(d, 0, 0, 0, dt);
  d.pakiles = Math.max(0, (d.pakiles || 0) - dt); d.mano = (d.mano || 0) - dt;
  const p = P.slice().sort((a, b) => atstumas(a, d) - atstumas(b, d))[0], q = atstumas(p, d), arti = (c, r) => P.filter(x => atstumas(x, c) < r).length, B = BUDAI.drakonas, silpnas = v.gyv <= v.maks() * .55;
  if (d.mano <= 0) {
    const noriu = [silpnas && 'gydymas', silpnas && !zaidejas.skydas && 'skydas', v.gyv <= v.maks() * .3 && 'slepimasis', P.length > 1 && 'audra', arti(d, 4.8) > 1 && 'uodega', arti(d, 10) > 1 && 'stabdymas', silpnas && arti(v, 4) && 'riaumojimas', q > 9 && 'suolis', q > 6 && 'skrydis', q < 3.6 && 'letena', q > 3 && 'trigubas', q > 2.4 && 'suvis', P.length === 1 && 'audra'];
    for (const id of noriu) { const n = id ? moka(id) : -1; if (n < 0) continue; if (id === 'suolis') d.r = Math.atan2(p.x - d.x, p.z - d.z); darykJudesi(n, true); d.mano = PAGALBA.drakonoPoilsis * (.8 + Math.random() * .5); break; }
  }
  d.ratuK = (d.ratuK || 0) + dt * .4; const sauna = mokaJudesi(1), R = sauna ? 6 : 2.6; if (d.spjauna || d.suolis > 0) eik(d, 0, 0, 0, dt); else if (!sauna && d.mano <= .4) juda(d, p, B.greitis, dt, B); else juda(d, { x: p.x + Math.sin(d.ratuK) * R, z: p.z + Math.cos(d.ratuK) * R }, B.greitis * .8, dt, B);
  laikykRate(d);
}

// ----- Drakono nasrai: pirma išsižioja, tada iš burnos išlekia šūvis -----
const ziokis = (o, s) => { const u = o.userData; if (u.zandas) u.ziojaIki = laikas + s; };
function judinkNasrus(u) { if (!u.zandas) return; const nori = u.ziojaIki > laikas && u.ziojaIki < laikas + 3 ? 1 : 0; u.zioja = (u.zioja || 0) + (nori - (u.zioja || 0)) * (nori ? .5 : .18); u.zandas.rotation.x = u.zioja * (u.zandasKiek || .7); }
function burnosVieta(o) { const u = o.userData; o.updateWorldMatrix(true, true); return u.zandas.localToWorld(new THREE.Vector3(0, .06, .5)); }
function spjauk(d, kampai, spalva, zala) { ziokis(d.o, .5); d.spjauna = { t: PAGALBA.spjuvioDelsa, kampai, spalva, zala }; }
function atnaujinkSpjuvi(dt) {
  const s = drakonas.spjauna; if (!s || (s.t -= dt) > 0) return; drakonas.spjauna = null; const t = artimiausias(drakonas, 20); if (t) drakonas.r = Math.atan2(t.x - drakonas.x, t.z - drakonas.z); drakonas.o.rotation.y = drakonas.r;
  for (const k of s.kampai) sauk(drakonas, drakonas.r + k, true, s.spalva, s.zala); const b = burnosVieta(drakonas.o); pabirk(b.x, b.y, b.z, s.spalva, 6, 2); garsas('mostas');
}

// ----- Gyvybių juostos virš priešų galvų -----
const juostos = new Map();
function kurkJuosta(musu) {
  const g = new THREE.Group(), pl = (w, h, sp, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: sp, depthTest: false, transparent: true, fog: false, toneMapped: false })); m.renderOrder = 20 + z; g.add(m); return m; };
  pl(2.2, .44, musu ? 0xffd93b : 0x12263a, 0); pl(2, .24, 0x4a5b6b, 1); const buvo = pl(2, .24, 0xffffff, 2), yra = pl(2, .24, 0x3bab4a, 3); scena.add(g); return { g, buvo, yra, k: 1, dalys: [], pl };
}
function rodykJuosta(kas, x, y, z, gyv, maks) {
  let j = juostos.get(kas); if (!j) { juostos.set(kas, j = kurkJuosta(kas === lyderis || kas === drakonas)); if (maks <= 16) for (let i = 1; i < maks; i++) j.pl(.03, .24, 0x12263a, 4).position.x = -1 + 2 * i / maks; }
  const f = Math.max(0, Math.min(1, gyv / maks)); j.k += (f - j.k) * .12; if (j.k < f) j.k = f; for (const [m, k] of [[j.yra, f], [j.buvo, j.k]]) { m.scale.x = Math.max(.001, k); m.position.x = -1 + k; }
  j.yra.material.color.setHex(f > .6 ? 0x3bc45a : f > .3 ? 0xffb52e : 0xe2482d); j.g.position.set(x, y, z); j.g.quaternion.copy(kamera.quaternion); j.g.scale.setScalar(Math.max(.75, Math.min(1.8, j.g.position.distanceTo(kamera.position) / 17)) * (maks > 16 ? 1.5 : 1)); j.rodo = laikas;
}
function rodykGyvybes() {
  if (kova && kova.tipas === 'm') { if (milzinas && milzinas.yra) rodykJuosta(milzinas, MILZINO_VIETA.x, aukstis(MILZINO_VIETA.x, MILZINO_VIETA.z) + 9.6, MILZINO_VIETA.z, milzinas.gyv, SKAICIAI.milzinoGyvybes); }
  else for (const p of gyviPriesai()) rodykJuosta(p, p.x, aukstis(p.x, p.z) + (p.aukstai || 0) + (p.karalius ? 6.4 : kova.tipas === 'r' ? 4.2 : kova.tipas === 'd' ? 3.9 : 3.7), p.z, p.gyv, p.maks);
  if (kova && kova.tipas !== 'm' && zaidejas.slepiasi <= 0) { const v = zaidejas.kas, d = v === drakonas; rodykJuosta(v, v.x, aukstis(v.x, v.z) + (d ? drakonas.aukstai + 3.5 * drakonoDydis() : zaidejas.varle > 0 ? 1.8 : 3.5), v.z, v.gyv, v.maks()); } // ir mūsų, su geltonu rėmeliu
  for (const [k, j] of juostos) if (j.rodo !== laikas) { scena.remove(j.g); j.g.children.forEach(m => { m.geometry.dispose(); m.material.dispose(); }); juostos.delete(k); }
}
