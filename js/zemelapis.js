// Mažas žemėlapis: kur esame, kur karalienė, vartai, kovos ir kur eiti toliau. Paspaudus (arba Z) jis padidėja ir parodo pavadinimus.
const ZEMELAPIS = {
  kasKiek: .1,   // kas kiek sekundžių perpiešia
  plotis: 66,    // kiek karalystės telpa nuo vidurio iki krašto
  zenklas: 21,   // ženkliukų dydis mažame žemėlapyje
  didelis: 34    // ženkliukų dydis dideliame
};
let zemDidelis = false, zemLaukia = 0, zemFonas = null, zemTikslas = null;

// Viršuje – kur karalienės pilis, apačioje – kur pradedame
function kurkZemelapioFona() {
  const N = 200, c = document.createElement('canvas'), t = c.getContext('2d'), s = KARALYSTES[pasaulis.kar], M = ZEMELAPIS.plotis, R = SKAICIAI.pasaulioDydis, spalva = h => { const q = new THREE.Color(h).getHex(THREE.SRGBColorSpace); return [q >> 16, q >> 8 & 255, q & 255]; }, po = pasaulis.kar === 'vanduo', A = spalva(s.zeme), B = spalva(s.zeme2), J = spalva(po ? 0x0f6f8c : s.jura); c.width = c.height = N;
  const d = t.createImageData(N, N), H = new Float32Array(N * N), X = i => (.5 - (i + .5) / N) * 2 * M;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = aukstis(X(i), X(j));
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const n = j * N + i, h = H[n], x = X(i), z = X(j), jura = Math.hypot(x, z) > R || !po && h < -.85, sv = jura ? 1 : 1 + Math.max(-.22, Math.min(.16, (h - H[Math.max(0, n - N - 1)]) * .9)), m = Math.min(1, Math.max(0, .5 - (h - 1) * .22));
    for (let q = 0; q < 3; q++) d.data[n * 4 + q] = (jura ? J[q] : A[q] + (B[q] - A[q]) * m) * sv; d.data[n * 4 + 3] = 255;
  }
  t.putImageData(d, 0, 0); const P = (x, z) => [(.5 - x / M / 2) * N, (.5 - z / M / 2) * N], e = N / M / 2;
  const medis = new THREE.Color(s.zeme2).multiplyScalar(.45).getStyle(); t.fillStyle = medis; for (const k of pasaulis.kliutys) if (k.r > .3 && Math.hypot(k.x - KARALIENES_VIETA.x, k.z - KARALIENES_VIETA.z) > 18) { t.globalAlpha = .55; t.beginPath(); t.arc(...P(k.x, k.z), Math.max(1.2, k.r * e * 1.2), 0, 7); t.fill(); } t.globalAlpha = 1;
  if (pilaite) { const [x, y] = P(KARALIENES_VIETA.x, KARALIENES_VIETA.z); t.strokeStyle = s.spalva; t.lineWidth = 5; t.beginPath(); t.arc(x, y, PILAITE.spindulys * e, 1.571 + .5, 1.571 - .5 + 6.283); t.stroke(); t.fillStyle = 'rgba(255,255,255,.35)'; t.fill(); }
  const ratas = (V, sp, r = SKAICIAI.arenosDydis) => { const [x, y] = P(V.x, V.z); t.lineWidth = 3; t.strokeStyle = sp; t.fillStyle = 'rgba(255,255,255,.3)'; t.beginPath(); t.arc(x, y, r * e, 0, 7); t.fill(); t.stroke(); };
  if (arKaralyste(pasaulis.kar)) { ratas(ARENOS.d, '#e2482d'); ratas(ARENOS.l, '#3a6fd0'); } if (pasaulis.kar === 'augalai') ratas(MILZINO_VIETA, '#7a5232');
  return zemFonas = { c, grupe: pasaulis.grupe };
}

function zemelapioVietos() { // [vieta, ženklas, pavadinimas]
  const v = [], K = pasaulis.kar; for (const g of vartai) v.push([g, arAtrakinta(g.k) ? KARALYSTES[g.k].zenklas : '🔒', KARALYSTES[g.k].vardas]);
  if (arKaralyste(K)) { v.push([KARALIENES_VIETA, '👑', kn('Karalienė')], [ARENOS.d, '🐉', 'Drakonų kova'], [ARENOS.l, '⚔️', 'Lyderių kova']); if (K === 'augalai') v.push([MILZINO_VIETA, '🎸', 'Milžinas']); if (gauk('blogis').taika) v.push([LENTA, '📜', 'Užduotėlės']); }
  if (K === 'geris') { v.push([GERIO_KARALIUS, '👑', 'Karalius']); if (issaugota.geris < 2) v.push([BURTININKIU_VIETA, '🌟', 'Burtininkės']); }
  if (K === 'blogis') v.push(pas.atverti ? [KARALIAUS_VIETA, '👑', 'Karalius'] : [RAGANU_VIETA, '🧙‍♀️', 'Raganos']); return v;
}
function piesZemelapi() {
  const c = $('zemelapis'), px = c.clientWidth; if (!px) return; const q = Math.min(3, devicePixelRatio || 1), W = Math.round(px * q); if (c.width !== W) c.width = c.height = W; if (!zemFonas || zemFonas.grupe !== pasaulis.grupe) kurkZemelapioFona();
  const t = c.getContext('2d'), M = ZEMELAPIS.plotis, did = zemDidelis, dz = did ? Math.min(ZEMELAPIS.didelis, px / 13) : ZEMELAPIS.zenklas * Math.min(1, px / 130), rb = px / 2 - dz * .4, P = (x, z) => [(.5 - x / M / 2) * px, (.5 - z / M / 2) * px], telpa = ([x, y], r = rb) => { const a = x - px / 2, b = y - px / 2, d = Math.hypot(a, b); return d > r ? [px / 2 + a / d * r, px / 2 + b / d * r] : [x, y]; };
  t.setTransform(q, 0, 0, q, 0, 0); t.clearRect(0, 0, px, px); t.save(); t.beginPath(); t.arc(px / 2, px / 2, px / 2, 0, 7); t.clip(); t.imageSmoothingQuality = 'high'; t.drawImage(zemFonas.c, 0, 0, px, px);
  const v = zaidejas.kas, [x, y] = P(v.x, v.z), kampas = a => Math.atan2(-Math.cos(a), -Math.sin(a)), ka = kampas(kameraKampas); // kur žiūrime
  const sp = t.createRadialGradient(x, y, 0, x, y, px * .24); sp.addColorStop(0, 'rgba(255,255,255,.75)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); t.fillStyle = sp; t.beginPath(); t.moveTo(x, y); t.arc(x, y, px * .24, ka - .5, ka + .5); t.fill();
  const zn = (k, [a, b], d) => { t.font = `${d}px "${IKONU_SRIFTAS}",sans-serif`; t.textAlign = 'center'; t.textBaseline = 'alphabetic'; t.fillText(k, a, b + d * .33); }, taskas = (o, sp, r) => { const [a, b] = P(o.x, o.z); t.fillStyle = sp; t.strokeStyle = '#12263a'; t.lineWidth = 1.5; t.beginPath(); t.arc(a, b, r, 0, 7); t.fill(); t.stroke(); };
  if (!kova && did) for (const m of pasaulis.maistas) if (m.laukia <= 0) taskas(m, '#ffb3d1', did ? 4 : 2); // maistas
  const vietos = zemelapioVietos(); for (const [o, k] of vietos) if (did || px > 95 || !'🐉⚔️'.includes(k)) zn(k, telpa(P(o.x, o.z)), dz);
  for (const g of palyda) if (g !== v) taskas(g, g === drakonas ? '#ffd93b' : '#fff', (g === drakonas ? 3.6 : 2.6) * (did ? 1.6 : 1));
  if (kova) for (const p of gyviPriesai()) taskas(p, '#e2482d', did ? 6 : 4);
  if (zemTikslas) { const [a, b] = telpa(P(zemTikslas.x, zemTikslas.z)), r = dz * (.62 + .1 * Math.sin(laikas * 5)); t.lineWidth = did ? 5 : 3.5; t.strokeStyle = '#12263a'; t.beginPath(); t.arc(a, b, r + 1.5, 0, 7); t.stroke(); t.lineWidth = did ? 4 : 2.5; t.strokeStyle = '#ffd93b'; t.beginPath(); t.arc(a, b, r + 1, 0, 7); t.stroke(); }
  t.save(); t.translate(x, y); t.rotate(kampas(v.r)); const r = did ? 15 : Math.max(8, px * .065); t.beginPath(); t.moveTo(r, 0); t.lineTo(-r * .75, r * .72); t.lineTo(-r * .35, 0); t.lineTo(-r * .75, -r * .72); t.closePath(); t.fillStyle = '#e2482d'; t.strokeStyle = '#fff'; t.lineWidth = did ? 6 : 4; t.lineJoin = 'round'; t.stroke(); t.fill(); t.restore(); // mes
  if (did) { const f = Math.max(11, Math.min(15, px / 32)); t.font = `700 ${f}px ui-rounded,"Trebuchet MS",sans-serif`; t.textAlign = 'center'; t.lineJoin = 'round'; for (const [o, , n] of vietos.concat([[v, '', 'Tu čia!']])) { let [a, b] = P(o.x, o.z); if (o !== v) [a, b] = telpa([a, b]); const w = t.measureText(n).width / 2 + 4, yy = b + (o === v ? 30 : dz * .5 + f), rx = Math.sqrt(Math.max(1, (px / 2 - 4) ** 2 - (yy - px / 2) ** 2)); a = Math.max(px / 2 - rx + w, Math.min(px / 2 + rx - w, a)); t.strokeStyle = '#12263a'; t.lineWidth = 4; t.strokeText(n, a, yy); t.fillStyle = o === v ? '#ffd93b' : '#fff'; t.fillText(n, a, yy); } }
  t.restore();
}
function rodykZemelapi(dt) {
  if (!vyksta) return; if (zemDidelis && (kova || pramoga || keliauja || pokalbis || klausiame || treniruote)) didinkZemelapi(false);
  const slepti = !!(kova && kova.tipas === 'm'); if ($('zemelapis').hidden !== slepti) $('zemelapis').hidden = slepti; if (slepti || (zemLaukia -= dt) > 0) return; zemLaukia = ZEMELAPIS.kasKiek; piesZemelapi();
}
function didinkZemelapi(ar = !zemDidelis) { if (ar && (kova || pokalbis || klausiame || treniruote)) return; zemDidelis = ar; $('zemelapis').classList.toggle('didelis2', ar); zemLaukia = 0; piesZemelapi(); }
