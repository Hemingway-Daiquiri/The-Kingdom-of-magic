// Karalienių jausmai: kai puola, bijo, gūžiasi, dreba ir dengiasi rankomis, o išgelbėtos džiaugiasi.
const JAUSMAI = {
  mato: 16,        // iš kokio atstumo karalienė pradeda bijoti priešo
  labaiBijo: 5,    // kai priešas taip arti, bijo labiausiai
  pritupia: 1,    // kiek pritupia (didesnis skaičius – žemiau)
  atsitraukia: .5, // kiek atsitraukia nuo priešo
  drebejimas: .022,// kaip stipriai dreba
  dziaugiasi: 4.5, // kiek sekundžių džiaugiasi, kai apginate
  kalba: 5         // kas kiek sekundžių ką nors sušunka
};
const BAIMES_ZODZIAI = ['Oi, bijau!', 'Padėkite!', 'Saugokite mane!', 'Jie jau čia!'];
const jausmuPradzia = () => ({ baime: 0, krupteli: 0, dziaugiasi: 0, kalbes: 1, sako: 0, zodziai: null, nuo: null });
const JQ = new THREE.Quaternion(), JQ2 = new THREE.Quaternion(), JA = new THREE.Vector3(), JB = new THREE.Vector3(), JT = new THREE.Vector3();

// Skeptras lieka stačias, kad ir kaip judėtų ranka
function skeptroSanaris(ranka, nuo, [x, y, z]) { const s = sanaris(ranka, x, y, z); for (const d of ranka.children.slice(nuo)) if (d !== s) { s.add(d); d.position.sub(s.position); d.updateMatrix(); } return s; }

function karalieneSako(tekstas, kiek = 1.8) {
  const k = karaliene; if (!k) return; if (!k.zodziai) { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const pav = new THREE.CanvasTexture(c); pav.colorSpace = THREE.SRGBColorSpace; k.zodziai = new THREE.Sprite(new THREE.SpriteMaterial({ map: pav, transparent: true, depthTest: false })); k.zodziai.scale.set(4.4, 1.1, 1); k.zodziai.renderOrder = 9; pasaulis.grupe.add(k.zodziai); }
  const pav = k.zodziai.material.map, t = pav.image.getContext('2d'); t.clearRect(0, 0, 512, 128); let d = 46; do t.font = `700 ${--d}px ui-rounded,"Trebuchet MS",sans-serif`; while (t.measureText(tekstas).width > 440);
  const w = t.measureText(tekstas).width / 2 + 28; t.fillStyle = '#fff'; t.strokeStyle = '#12263a'; t.lineWidth = 6; t.beginPath(); t.moveTo(256 - w + 26, 8); t.arcTo(256 + w, 8, 256 + w, 96, 26); t.arcTo(256 + w, 96, 256 - w, 96, 26); t.lineTo(274, 96); t.lineTo(256, 122); t.lineTo(238, 96); t.arcTo(256 - w, 96, 256 - w, 8, 26); t.arcTo(256 - w, 8, 256 + w, 8, 26); t.closePath(); t.fill(); t.stroke();
  t.fillStyle = '#12263a'; t.textAlign = 'center'; t.textBaseline = 'middle'; t.fillText(tekstas, 256, 54); pav.needsUpdate = true; k.sako = kiek;
}

// Pasuka ranką taip, kad plaštaka atsidurtų tikslo kryptimi (kiek – nuo 0 iki 1)
function nukreipkRanka(r, p, H, tx, ty, tz, kiek) { if (kiek < .004) return; JA.set(H[0] * p, H[1], H[2]).normalize(); JB.set(tx, ty, tz).normalize(); JQ.setFromUnitVectors(JA, JB); r.quaternion.premultiply(JQ2.identity().slerp(JQ, Math.min(1, kiek))); }

function rodykJausmus(k, u, dt) {
  const puola = kova && kova.tipas === 'k' ? gyviPriesai() : []; let d = 99; for (const p of puola) { const a = atstumas(p, k); if (a < d) { d = a; k.nuo = p; } }
  const J = JAUSMAI, nori = d < J.mato ? .35 + .65 * Math.min(1, Math.max(0, (J.mato - d) / (J.mato - J.labaiBijo))) : 0; k.baime += (nori - k.baime) * Math.min(1, dt * (nori > k.baime ? 5 : 2)); k.krupteli = Math.max(0, k.krupteli - dt * 1.6); k.dziaugiasi = Math.max(0, k.dziaugiasi - dt); k.sako -= dt;
  if (nori > .5 && (k.kalbes -= dt) <= 0 && k.sako <= 0) { k.kalbes = J.kalba; karalieneSako(BAIMES_ZODZIAI[Math.random() * BAIMES_ZODZIAI.length | 0]); }
  const b = k.baime, kr = k.krupteli, zvilgt = Math.max(0, Math.sin(laikas * 1.3) * 3 - 2) * (1 - kr), M = u.vanduo ? 1.65 : 1, dz = Math.min(1, k.dziaugiasi * 2), hop = dz * Math.abs(Math.sin(laikas * 7)) * .32; // zvilgt – trumpam žvilgteli pro rankas
  const nx = k.nuo ? k.x - k.nuo.x : 0, nz = k.nuo ? k.z - k.nuo.z : 0, n = Math.hypot(nx, nz) || 1, at = J.atsitraukia * b;
  k.o.position.set(k.x + nx / n * at, aukstis(k.x, k.z) + .55 + hop, k.z + nz / n * at);
  const dreba = J.drebejimas * b * (1 + kr), bazeY = u.vanduo ? u.k.position.y : 0, bazeX = u.vanduo ? u.k.rotation.x : 0;
  u.k.position.set(Math.sin(laikas * 43) * dreba, bazeY - (J.pritupia * b + .18 * kr) / M, Math.cos(laikas * 37) * dreba); u.k.rotation.x = bazeX + .2 * b - .2 * kr * b; u.k.rotation.z += -.07 * b + Math.sin(laikas * 39) * dreba * .6;
  u.galva.rotation.x = .34 * b * (1 - zvilgt * .8) + .15 * kr - .12 * dz; u.galva.rotation.y = -.3 * b * (1 - zvilgt); u.galva.rotation.z += .1 * b;
  if (u.veidai) { const bijo = b > .3; u.veidai[0].visible = !bijo; u.veidai[1].visible = bijo; }
  if (u.vanduo) u.vanduo.userData.rankos.forEach((r, i) => { const p = i ? 1 : -1; r.rotation.y = -1.5 * p * b; r.rotation.z += p * (.9 * b + dz * (1.1 + Math.sin(laikas * 14) * .3)); });
  else u.rankos.forEach((r, i) => { const p = i ? 1 : -1, H = u.plastaka, G = u.galva.position, R = r.position, z = r.rotation.z; r.rotation.set(0, 0, z); const deng = Math.max(0, Math.min(1, b * 1.25 + kr * .4)) * (1 - zvilgt * .35);
    nukreipkRanka(r, p, H, (i ? .04 : -.12) - R.x, G.y + (i ? .26 : .02) - R.y, G.z + .6 - R.z, deng); if (dz) nukreipkRanka(r, p, H, .5 * p, 1, .2 + Math.sin(laikas * 14 + i) * .25, dz * (1 - deng));
    if (!i && u.skeptras) { u.skeptras.quaternion.copy(r.quaternion).invert(); if (b > .01) u.skeptras.rotateZ(-.35 * b); } });
  if (dz && Math.random() < dt * 5) pabirk(k.x, aukstis(k.x, k.z) + 3.5, k.z, 0xff6fa5, 3);
  if (k.zodziai) { k.zodziai.visible = k.sako > 0 && k.nera <= 0; k.zodziai.position.set(k.o.position.x, k.o.position.y + 5.1 + (u.ugis || 0) - b * .5, k.o.position.z); }
}
