// Ugnies ir vandens karalysčių draugai: ugnies lapiukas ir burbulų vėžliukas.
let draugelis = null; // ledo ir augalų karalystės turi kitus draugus

function kurkLapiuka() {
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), or = medziaga(0xf0641e), b = medziaga(0xfff1dc), t = medziaga(0x4a1f16), ak = medziaga(0x14202c), l = [0xff5a14, 0xffa51f, 0xffe45a].map(c => medziaga(c, { emissive: c, emissiveIntensity: .55 }));
  dalis(k, 'rut', or, 0, .62, 0, .34, .34, .62); dalis(k, 'rut', b, 0, .55, .32, .25, .28, .34);
  const galva = sanaris(k, 0, 1.08, .5); dalis(galva, 'rut', or, 0, 0, 0, .37, .32, .33); dalis(galva, 'kug', b, 0, -.07, .38, .18, .42, .15, 1.57); dalis(galva, 'rut', ak, 0, -.05, .6, .065);
  const ausys = [-1, 1].map(p => { const a = sanaris(galva, .22 * p, .22, -.03); dalis(a, 'kug', or, 0, .2, 0, .15, .5, .1); dalis(a, 'kug', t, 0, .36, 0, .075, .22, .07); dalis(galva, 'rut', b, .22 * p, -.08, .2, .15, .13, .13); dalis(galva, 'rut', ak, .15 * p, .07, .29, .055, .075, .04); return a; });
  const kojos = [[-.19, .36], [.19, .36], [-.19, -.34], [.19, -.34]].map(([x, z]) => { const j = sanaris(k, x, .45, z); dalis(j, 'cil', or, 0, -.13, 0, .085, .3, .085); dalis(j, 'rut', t, 0, -.34, .03, .1, .1, .13); return j; });
  const uodega = sanaris(k, 0, .75, -.55), liepsnos = []; for (const [x, y, z, r, h, c] of [[0, .25, -.18, .3, .75, 0], [0, .62, -.3, .26, .8, 1], [0, .95, -.3, .16, .6, 2], [.17, .55, -.2, .13, .5, 0], [-.17, .55, -.2, .13, .5, 1]]) liepsnos.push(dalis(uodega, 'kug', l[c], x, y, z, r, h, r, -.25));
  const lauzas = sanaris(g, 0, 0, 0), med = medziaga(0x5b3626, { rastas: 'zieve' }); for (let i = 0; i < 5; i++) { const a = i * 1.257; dalis(lauzas, 'cil', med, Math.sin(a) * .5, .16, Math.cos(a) * .5, .12, 1.1, .12, 1.25, a); liepsnos.push(dalis(lauzas, 'kug', l[i % 3], Math.sin(a) * .42, .5, Math.cos(a) * .42, .2, .8, .2)); }
  g.userData = { k, galva, ausys, kojos, keliai: sulenk(kojos, -.2), uodega, liepsnos, slepykla: lauzas }; return sulipdyk(g, 'lapiukas', { liepsnos: true, rastas: 'kailis', lastele: .032, minksta: .45, kailis: { ilgis: .05, sluoksniu: 9, tankis: 130, svyra: .5, toli: 12 } });
}
function kurkVezliuka() {
  const g = new THREE.Group(), k = sanaris(g, 0, 0, 0), kia = medziaga(0x1f8f86), dem = medziaga(0x74d6b0), kr = medziaga(0xf2dca0), oda = medziaga(0x8fd46a), ak = medziaga(0x14202c), b = medziaga(0xffffff), kor = medziaga(0xff7f8e);
  dalis(k, 'rut', kia, 0, .52, 0, .68, .52, .76); dalis(k, 'cil', kr, 0, .36, 0, .74, .16, .82); dalis(k, 'rut', dem, 0, .95, 0, .24, .12, .27); for (let i = 0; i < 6; i++) { const a = i * 1.047 + .5; dalis(k, 'rut', dem, Math.sin(a) * .46, .74, Math.cos(a) * .52, .16, .12, .17); }
  for (const [x, z, h] of [[.12, -.3, .5], [.28, -.2, .34], [-.05, -.42, .36]]) { dalis(k, 'cil', kor, x, .95 + h / 2 - .1, z, .05, h, .05); dalis(k, 'rut', kor, x, .9 + h, z, .1); } // ant kiauto auga koralai
  const galva = sanaris(k, 0, .62, .74); dalis(galva, 'rut', oda, 0, .16, .2, .33, .31, .34); dalis(galva, 'cil', oda, 0, -.05, -.05, .17, .5, .17, .9);
  for (const p of [-1, 1]) { dalis(galva, 'rut', b, .18 * p, .3, .38, .12); dalis(galva, 'rut', ak, .2 * p, .31, .47, .07); dalis(galva, 'rut', kor, .22 * p, .1, .44, .06); } dalis(galva, 'rut', ak, 0, .06, .53, .1, .025, .03);
  const kojos = [[-.6, .45], [.6, .45], [-.55, -.5], [.55, -.5]].map(([x, z]) => { const j = sanaris(k, x, .3, z); dalis(j, 'rut', oda, Math.sign(x) * .16, -.14, .05, .3, .1, .19); return j; });
  const uodega = sanaris(k, 0, .3, -.8); dalis(uodega, 'kug', oda, 0, 0, -.12, .1, .35, .1, -1.57);
  g.userData = { k, galva, kojos, uodega }; return sulipdyk(g, 'vezliukas', { rastas: 'zvynai', lastele: .035, minksta: .35, akys: ['#2a5a1c', '#b6dc7a'], med: { zvynai: { t: 3.2 } } });
}

const DRAUGELIAI = {
  vejas: { kurk: kurkBoruzele, zenklas: '🐞', taikoje: 'Laimės!', kovoje: 'Pranyk!', uzduotis: 'Netoliese yra lizdas su kiaušiniu. Kas ten? 🥚', radai: 'Kiaušinis juda… Ritasi permatoma boružėlė! 🐞', pavargo: 'Boružėlė ilsisi. Palauk truputį!', spalva: 0xffb3c6 },
  ugnis: { kurk: kurkLapiuka, zenklas: '🦊', taikoje: 'Per ratą!', kovoje: 'Lapiuk, pirmyn!', uzduotis: 'Netoliese rusena keistas lauželis. Kas ten? 🔥', radai: 'Tai ne lauželis, o ugnies lapiukas! Dabar jis tavo draugas. 🦊', pavargo: 'Lapiukas ilsisi. Palauk truputį!', spalva: 0xff8a2a },
  vanduo: { kurk: kurkVezliuka, zenklas: '🐢', taikoje: 'Nerk žuvų!', kovoje: 'Burbulas!', uzduotis: 'Netoliese guli keistas akmenėlis. Kas ten? 🪨', radai: 'Tai ne akmenėlis, o burbulų vėžliukas! Dabar jis tavo draugas. 🐢', pavargo: 'Vėžliukas ilsisi. Palauk truputį!', spalva: 0x8fe6ff }
};

function kurkDraugeli(kar) {
  draugelis = null; const D = DRAUGELIAI[kar]; if (!D) return;
  let V = { x: 0, z: 17 }; for (let i = 0; i < 40; i++) { const a = .5 + i * .7, r = 16 + i % 4 * 2, x = Math.sin(a) * r, z = Math.cos(a) * r; if (arLaisva(x, z) && !pasaulis.kliutys.some(q => Math.hypot(q.x - x, q.z - z) < q.r + 2.5)) { V = { x, z }; break; } }
  const o = D.kurk(), zn = zenklas('❔', 1.6), rastas = pas.draugelis; pasaulis.grupe.add(o, zn);
  const ratas = new THREE.Group(); for (let i = 0; i < 14; i++) { const a = i * .449; dalis(ratas, 'kug', medziaga(i % 2 ? 0xff5a14 : 0xffc22e, { emissive: i % 2 ? 0xc23000 : 0xa86a00 }), Math.cos(a) * 1.35, 1.75 + Math.sin(a) * 1.35, 0, .2, .6, .2, 0, 0, a - 1.57); } ratas.visible = false; pasaulis.grupe.add(ratas);
  let lizdas; if (kar === 'vejas') { lizdas = kurkLizda(); lizdas.position.set(V.x, aukstis(V.x, V.z), V.z); pasaulis.grupe.add(lizdas); }
  draugelis = { D, o, zn, ratas, kar, lizdas, x: rastas ? -2.4 : V.x, z: rastas ? -1.5 : V.z, r: 0, eina: 0, ilsisi: 0, triukas: 0, aukstai: 0, taikiniai: [], islindo: rastas ? 1 : 0 };
}
const draugelisLaukia = () => !!draugelis && !pas.draugelis;
function pastatykDraugeli(a) { if (draugelis && pas.draugelis) { baikTriuka(); Object.assign(draugelis, { x: a.x - 4, z: a.z - SKAICIAI.arenosDydis - 2.5, r: 0 }); } }
function baikTriuka() { const d = draugelis; if (d) Object.assign(d, { triukas: 0, begaIki: 0, aukstai: 0, taikiniai: [] }).ratas.visible = false; }

function draugelioTriukas() {
  const d = draugelis; if (!d || !pas.draugelis || d.triukas > 0 || d.taikiniai.length) return;
  if (d.ilsisi > 0) return zinute(d.D.pavargo, 1.6);
  if (kova) {
    if (!gyviPriesai().length) return; d.ilsisi = SKAICIAI.draugelioPoilsis;
    if (d.kar === 'ugnis') { d.taikiniai = gyviPriesai().slice(); d.namo = { x: d.x, z: d.z }; zinute('Lapiukas uždegė priešams kojas! 🔥'); garsas('mostas'); }
    else if (d.kar === 'vejas') { zaidejas.slepiasi = SKAICIAI.nematomumas; pabirk(zaidejas.kas.x, aukstis(zaidejas.kas.x, zaidejas.kas.z) + 1.5, zaidejas.kas.z, d.D.spalva, 30, 6); zinute('Boružėlė padarė tave nematomą! 👻'); garsas('gerai'); }
    else { const v = zaidejas.kas; zaidejas.skydas = SKAICIAI.burbuloLaikas; v.gyv = Math.min(v.maks(), v.gyv + SKAICIAI.burbuloSirdeles); pabirk(v.x, aukstis(v.x, v.z) + 1.5, v.z, d.D.spalva, 30, 6); zinute('Vėžliuko burbulas tave saugo! 🫧'); garsas('gerai'); }
  } else {
    d.ilsisi = SKAICIAI.draugelioPoilsis; d.triukas = d.kar === 'ugnis' ? 1.5 : 2.4; d.ilgis = d.triukas; garsas('mostas');
    if (d.kar === 'ugnis') { // ratas atsiranda prieš mus, kad gerai matytume
      const v = zaidejas.kas, ks = Math.sin(kameraKampas), kc = Math.cos(kameraKampas), x = v.x + ks * 3 + kc * 3, z = v.z + kc * 3 - ks * 3, A = kameraKampas - Math.PI * .78, sx = -Math.sin(A) * 3, sz = -Math.cos(A) * 3; d.begaIki = 2; d.nuo = { x: x + sx, z: z + sz }; d.iki = { x: x - sx, z: z - sz };
      d.ratas.position.set(x, aukstis(x, z), z); d.ratas.rotation.y = A; d.ratas.visible = true; }
    else pabirk(d.x, aukstis(d.x, d.z) + .5, d.z, d.D.spalva, 24, 6);
  }
  perpiesk();
}
function triukasPavyko(d) {
  baikTriuka();
  if (d.kar === 'ugnis') { issaugota.dziaugsmas = Math.min(100, issaugota.dziaugsmas + SKAICIAI.lapiukoDziaugsmas); if (drakonas.sukasi <= 0) drakonas.sukasi = 1; zinute('Lapiukas peršoko liepsnų ratą! Drakonas džiūgauja! 🔥'); }
  else if (d.kar === 'vejas') { // laimė: kartais saulėgrąžos, kartais linksmybės
    if (Math.random() < .5) { pas.maistas += SKAICIAI.boruzelesDovana; zinute(`Laimė! Boružėlė rado ${SKAICIAI.boruzelesDovana} saulėgrąžas! 🌻`); } else { issaugota.dziaugsmas = Math.min(100, issaugota.dziaugsmas + SKAICIAI.boruzelesDziaugsmas); if (drakonas.sukasi <= 0) drakonas.sukasi = 1; zinute('Laimė! Boružėlė pralinksmino drakoną! 💛'); }
    pabirk(d.x, aukstis(d.x, d.z) + 2, d.z, d.D.spalva, 30, 6);
  } else { pas.maistas += SKAICIAI.vezliukoZuvys; zinute(`Vėžliukas parnešė ${SKAICIAI.vezliukoZuvys} žuvis! 🐟`); pabirk(d.x, aukstis(d.x, d.z) + .8, d.z, d.D.spalva, 30, 6); }
  garsas('pergale'); saugok(); perpiesk();
}

function atnaujinkDraugeli(dt) {
  const d = draugelis; if (!d) return; const v = zaidejas.kas;
  if (!pas.draugelis) {
    if (Math.random() < dt * 1.5) pabirk(d.x, aukstis(d.x, d.z) + .9, d.z, d.D.spalva, 2, 2);
    if (!kova && !pramoga && atstumas(d, v) < 3.5) { pas.draugelis = 1; zinute(d.D.radai, 4.5); garsas('pergale'); pabirk(d.x, aukstis(d.x, d.z) + 1, d.z, d.D.spalva, 34, 6); saugok(); perpiesk(); }
    return;
  }
  d.islindo = Math.min(1, d.islindo + dt * (d.kar === 'vejas' ? .45 : 1.6)); const ilsejosi = d.ilsisi > 0; d.ilsisi = Math.max(0, d.ilsisi - dt); if (ilsejosi && !d.ilsisi) perpiesk();
  if (d.islindo < 1) return;
  if (d.triukas > 0 && d.begaIki > 0) { // pirma nubėga prie rato
    const q = atstumas(d, d.nuo); d.begaIki -= dt; if (q < .4 || d.begaIki <= 0) { d.begaIki = 0; d.nuo = { x: d.x, z: d.z }; d.r = Math.atan2(d.iki.x - d.x, d.iki.z - d.z); } else eik(d, (d.nuo.x - d.x) / q, (d.nuo.z - d.z) / q, 11, dt, 0); return;
  }
  if (d.triukas > 0) {
    d.triukas -= dt; const f = Math.min(1, 1 - d.triukas / d.ilgis);
    if (d.kar === 'ugnis') { d.x = d.nuo.x + (d.iki.x - d.nuo.x) * f; d.z = d.nuo.z + (d.iki.z - d.nuo.z) * f; d.eina = 1; d.aukstai = Math.sin(Math.min(1, Math.max(0, (f - .2) / .6)) * Math.PI) * 1.15; }
    else if (d.kar === 'vejas') { d.r += dt * 8; d.aukstai = Math.sin(f * Math.PI) * 3; if (Math.random() < dt * 20) pabirk(d.x, aukstis(d.x, d.z) + 1.3 + d.aukstai, d.z, [0xffd93b, 0xff9fb0, 0xffffff][Math.floor(Math.random() * 3)], 2, 2); }
    else { d.r += dt * 9; d.aukstai = -Math.sin(f * Math.PI) * 2.4; d.eina = 0; if (Math.random() < dt * 14) pabirk(d.x, aukstis(d.x, d.z) + .3, d.z, d.D.spalva, 2, 3); }
    if (d.triukas <= 0) triukasPavyko(d); return;
  }
  if (kova && d.ilsisi <= 0 && kova.tipas !== 'm' && kova.t > 2.5 && (d.kar === 'ugnis' || v.gyv <= v.maks() * (d.kar === 'vejas' ? .5 : .7))) draugelioTriukas(); // pats žino, kada padėti
  if (kova) { // lapiukas pribėga prie kiekvieno priešo ir grįžta
    if (d.kar === 'ugnis' && d.namo) {
      d.taikiniai = d.taikiniai.filter(p => p.gyv > 0); const p = d.taikiniai[0], t = p || d.namo, q = atstumas(d, t);
      if (q > (p ? 1.3 : .6)) eik(d, (t.x - d.x) / q, (t.z - d.z) / q, 17, dt, 0);
      else if (p) { d.taikiniai.shift(); zeiskPriesa(p, SKAICIAI.smugioStiprumas); pabirk(p.x, aukstis(p.x, p.z) + .6, p.z, 0xff7a1f, 14, 5); if (p.gyv > 0) Object.assign(p, { sustinges: SKAICIAI.karstosKojos, soka: true, ruosiasi: 0 }); } else d.namo = null;
      if (Math.random() < dt * 25) pabirk(d.x, aukstis(d.x, d.z) + .5, d.z, 0xffa51f, 1, 1.5);
    } else kovok(d, 'draugelis', dt);
    return;
  }
  d.namo = null; d.taikiniai = []; palydi(d, 'draugelis', dt);
  if (v.eina < .05 && d.eina < .05) { const t = kameraKampas + Math.PI - d.r; d.r += Math.atan2(Math.sin(t), Math.cos(t)) * dt * 3; } // sustojęs pasisuka į mus
}

function rodykDraugeli() {
  const d = draugelis; if (!d) return; const u = d.o.userData, s = sklandu(d.islindo), f = laikas * 13, y = aukstis(d.x, d.z);
  d.zn.visible = !pas.draugelis && !kova && vyksta; d.zn.position.set(d.x, y + 2.8 + Math.sin(laikas * 3) * .2, d.z); d.o.position.set(d.x, y + d.aukstai, d.z); d.o.rotation.y = d.r;
  u.galva.rotation.z = Math.sin(laikas * 2) * .08; if (d.kar === 'ugnis') eisena(u, laikas, d.eina, .5); else u.kojos.forEach((j, i) => j.rotation.y = Math.sin(f + (i % 3 ? 3.14 : 0)) * d.eina * .5);
  if (d.kar === 'vejas') { // kiaušinis juda, skyla, ir išskrenda boružėlė
    const isrito = d.islindo >= .6, kyla = sklandu((d.islindo - .6) / .4), L = d.lizdas.userData; if (isrito && !d.skilo) { d.skilo = true; if (d.islindo < 1) { pabirk(d.x, y + .8, d.z, 0xf3f0ff, 26, 5); garsas('gerai'); } }
    L.kiausinis.rotation.z = isrito ? 0 : Math.sin(laikas * (pas.draugelis ? 32 : 3)) * (pas.draugelis ? .2 : .06); L.virsus.position.set(.85 * kyla, .55 + Math.sin(kyla * Math.PI) * .9 - kyla * .42, .35 * kyla); L.virsus.rotation.set(0, 0, -2.5 * kyla); // lukšto viršus nukrenta šalia, o pats lizdas lieka vietoje
    d.o.visible = isrito; u.k.scale.setScalar(Math.max(.3, .3 + kyla * .7)); u.k.position.y = .35 + kyla * .75 + Math.sin(laikas * 3) * .15 * kyla; u.sparnai.forEach((q, i) => q.rotation.z = (i ? 1 : -1) * (.3 + Math.sin(laikas * 40) * .6));
  } else if (d.kar === 'ugnis') { // pasislėpęs – tik lauželis, iš kurio kyšo ausys
    u.k.position.y -= (1 - s) * .85; u.slepykla.scale.setScalar(Math.max(.01, 1 - s)); u.slepykla.visible = s < 1;
    u.uodega.rotation.y = Math.sin(laikas * 5) * .35; u.uodega.rotation.x = -d.eina * .5; u.ausys.forEach((a, i) => a.rotation.z = (i ? -1 : 1) * (.12 + Math.sin(laikas * 4 + i) * .08)); u.liepsnos.forEach((l, i) => l.scale.y = (l.userData.h0 = l.userData.h0 || l.scale.y) * (1 + Math.sin(laikas * 12 + i * 2) * .18));
  } else { // pasislėpęs – tik kiautas
    const m = Math.max(.01, s); u.galva.scale.setScalar(m); u.uodega.scale.setScalar(m); u.kojos.forEach(j => j.scale.setScalar(m)); u.k.position.y = -(1 - s) * .28 + Math.abs(Math.sin(f * .7)) * .07 * d.eina; u.galva.rotation.x = Math.sin(laikas * 1.7) * .1;
  }
}
