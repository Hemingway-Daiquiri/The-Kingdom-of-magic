// Didysis koncertas Gėrio karalystėje: susirinkus visiems penkiems milžiniukams, jie groja kartu, o svečiai šoka.
const SCENA = { x: 31, z: 12 }, SCENOS_KAMPAS = Math.atan2(-31, 4), KONCERTO_EILE = ['vanduo', 'ledas', 'augalai', 'vejas', 'ugnis']; // kokia eile prisijungia
const SCENOS_VIETOS = { augalai: [-5.2, .5], ledas: [-2.7, -.9], vanduo: [0, .7], vejas: [2.7, -.9], ugnis: [5.2, .5] };
const KONCERTO_ZODZIAI = { vanduo: 'Vandens milžiniukas muša vandens būgną! 🌊', ledas: 'Ledo milžiniukas groja elektrine gitara! ❄️', augalai: 'Augalų milžiniukas prisijungia su gitara! 🌿', vejas: 'Vėjo milžiniukas groja vėjo gitara! 💨', ugnis: 'Ir ugnies milžiniukas su trimitu! 🔥' };
// Daina: 32 žingsniai, kiekvienam instrumentui – kuri nata (_ – tyla)
const _ = null, DAINA = {
  ugnis: [5, _, 5, 4, 3, _, 4, _, 5, _, 6, _, 5, 4, 3, _, 2, _, 2, 3, 4, _, 3, _, 2, 1, 0, _, 0, _, _, _],
  ledas: [0, _, _, 0, _, _, 0, _, 1, _, _, 1, _, _, 1, _, 2, _, _, 2, _, _, 2, _, 0, _, _, 0, _, 0, 0, _],
  augalai: [_, _, 2, _, _, _, 3, _, _, _, 3, _, _, _, 4, _, _, _, 2, _, _, _, 4, _, _, _, 3, _, _, _, 1, _],
  vejas: [_, 3, _, 4, _, 5, _, 4, _, 4, _, 6, _, 5, _, 4, _, 2, _, 4, _, 5, _, 4, _, 3, _, 5, _, 4, _, 3],
  vanduo: [0, _, 2, _, 0, 0, 2, _, 0, _, 2, _, 0, 0, 2, _, 0, _, 2, _, 0, 0, 2, _, 0, _, 2, 2, 0, 2, 2, 2]
};
const ZINGSNIS = .24; // kiek sekundžių trunka vienas dainos žingsnis
let scenele = null, koncertas = null;
const kiekMilziniuku = () => Object.keys(KARALYSTES).filter(k => gauk(k).milziniukas).length;
const koncertasLaukia = () => kiekMilziniuku() === 5 && !gauk('geris').koncertas && issaugota.geris > 1;
const scenosTaskas = (x, z) => ({ x: SCENA.x + Math.cos(SCENOS_KAMPAS) * x + Math.sin(SCENOS_KAMPAS) * z, z: SCENA.z - Math.sin(SCENOS_KAMPAS) * x + Math.cos(SCENOS_KAMPAS) * z });
const arPrieScenos = () => !!scenele && !koncertas && issaugota.geris > 1 && atstumas(zaidejas.kas, scenosTaskas(0, 7)) < 9;

function kurkScena(kar) {
  scenele = koncertas = null; if (kar !== 'geris') return;
  const g = new THREE.Group(), y = aukstis(SCENA.x, SCENA.z), lent = tikra('zieve', { spalva: 0xc98a4c, t: .5, n: .5, a: .5, roughness: .6 }), akm = medziaga(0xf0e3c8, { rastas: 'plyta' }), auk = auksinis(), uz = tikra('audinys', { spalva: 0x8a2fb8, t: .9, n: .5, a: .7, roughness: .8, side: THREE.DoubleSide });
  g.position.set(SCENA.x, y, SCENA.z); g.rotation.y = SCENOS_KAMPAS; pasaulis.grupe.add(g);
  dalis(g, 'kub', akm, 0, .3, 0, 15, 1, 7.4); dalis(g, 'kub', lent, 0, .86, 0, 15.3, .16, 7.7); for (let i = 0; i < 3; i++) dalis(g, 'kub', akm, 0, .1 + i * .22, 4.9 - i * .35, 3.4, .24 + i * .2, .7); // pakyla ir laipteliai
  const KR = [0xff5a5a, 0xffa53a, 0xffe14a, 0x5fd36a, 0x4aa8ff, 0xa878ff]; KR.forEach((c, i) => { const o = new THREE.Mesh(new THREE.TorusGeometry(7.1 - i * .42, .23, 10, 48, Math.PI), medziaga(c, { emissive: c, emissiveIntensity: .25, roughness: .35 })); o.position.set(0, .9, -3.1); o.castShadow = true; g.add(o); }); // vaivorykštės arka
  const sien = new THREE.PlaneGeometry(9.4, 4.7, 60, 1), q = sien.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), virs = q.getY(i) > 0; q.setZ(i, Math.sin(x * 5) * .13); if (virs) q.setY(i, Math.sqrt(Math.max(0, 4.72 * 4.72 - x * x)) - 2.35); } sien.computeVertexNormals(); const u = new THREE.Mesh(sien, uz); u.position.set(0, 3.25, -3.3); u.receiveShadow = true; g.add(u); // uždanga
  for (const p of DPI) { dalis(g, 'cil', akm, 7.6 * p, 2.6, -3, .5, 5.2, .5); dalis(g, 'rut', auk, 7.6 * p, 5.5, -3, .55); } 
  const lemputes = Array.from({ length: 21 }, (_, i) => { const c = KR[i % 6], a = i < 13; return dalis(g, 'rut', new THREE.MeshBasicMaterial({ color: c }), a ? -7.2 + i * 1.2 : Math.cos((i - 12.5) * .4) * 7.5, a ? .98 : .9 + Math.sin((i - 12.5) * .4) * 7.5, a ? 3.9 : -3, .14); });
  for (const x of [-4.5, 0, 4.5]) pasaulis.kliutys.push({ ...scenosTaskas(x, .2), r: 3.9 }); for (const x of [-7, 7]) pasaulis.kliutys.push({ ...scenosTaskas(x, -1), r: 2 });
  const nariai = Object.entries(SCENOS_VIETOS).map(([k, [x, z]]) => {
    const yra = !!gauk(k).milziniukas, pod = dalis(g, 'cil', medziaga(KARALYSTES[k].spalva, { roughness: .4 }), x, 1, z, .95, .14, .95); let o = null, zn = null;
    if (yra) { o = milziniukoFigura(k); o.scale.setScalar(.42); o.position.set(x, 1.07, z); o.rotation.y = -x * .05; g.add(o); } else { zn = zenklas(KARALYSTES[k].zenklas, 1.1); zn.position.set(x, 2.1, z); zn.material.opacity = .55; g.add(zn); }
    const sv = new THREE.Mesh(nulipdyk('prozektorius', () => new THREE.ConeGeometry(1, 1, 28, 1, true).translate(0, -.5, 0)), new THREE.MeshBasicMaterial({ color: KARALYSTES[k].spalva, transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); sv.position.set(x * .8, 8.4, z - .2); sv.scale.set(1.35, 7.5, 1.35); sv.visible = false; g.add(sv);
    return { k, o, zn, pod, sv, x, z, plakia: 0, puse: 0, groja: false };
  });
  const visi = nariai.every(n => n.o), sveciai = !visi ? [] : [['ledas', -9, 6.2], ['ugnis', -6.6, 8.4], ['augalai', 6.6, 8.4], ['vejas', 9, 6.2], ['vanduo', -11, 3.4]].map(([k, x, z], i) => { const o = kurkLyderi(k, false, true), t = scenosTaskas(x, z); o.scale.setScalar(.95); o.visible = false; pasaulis.grupe.add(o); return { o, ...t, i }; });
  scenele = { g, y, lemputes, nariai, sveciai };
}

function kvieskKoncerta() {
  const truksta = scenele.nariai.filter(n => !n.o); if (truksta.length) { garsas('ne'); return zinute(`Koncertui dar trūksta milžiniukų: ${truksta.map(n => KARALYSTES[n.k].zenklas).join(' ')} Surask juos kitose karalystėse!`, 4.5); }
  if (zaidejas.joja) nulipk(); valdyk('l'); const a = scenosTaskas(0, 9.5), b = scenosTaskas(4.4, 8.8); Object.assign(lyderis, { ...a, r: Math.atan2(SCENA.x - a.x, SCENA.z - a.z), eina: 0 }); Object.assign(drakonas, { ...b, r: lyderis.r, eina: 0 });
  kameraKampas = lyderis.r; koncertas = { t: 0, zingsnis: -1, kiek: 0, fejerverkas: 0 }; pradekSokam(); garsas('pergale'); zinute('Prasideda koncertas! Šok: spausk rodyklę, kai ji pasiekia mygtuką! 🎉', 4); perpiesk();
}
function baikKoncerta(visas) {
  const zv = sokioZvaigzdes(), pat = koncertas.pataikyta || 0; koncertas = null; $('sokam').hidden = true; for (const n of scenele.nariai) Object.assign(n, { groja: false, plakia: 0 }); if (!visas) { zinute('Koncertas sustojo. Ateik dar kartą!'); return perpiesk(); }
  const P = gauk('geris'), pirmas = !P.koncertas; P.koncertas = 1; issaugota.dziaugsmas = 100; const rekordas = pat > (P.sokis || 0); if (rekordas) P.sokis = pat; if (pirmas) issaugota.maistas += SKAICIAI.koncertoMaistas; garsas('pergale');
  zinute(`Šokote ${'⭐'.repeat(zv)}! Pataikyta: ${pat}${rekordas ? ' – naujas rekordas!' : ''} ` + (pirmas ? `Milžiniukai dovanoja jums maisto: ${SKAICIAI.koncertoMaistas} ${KARALYSTES[kar].maistoZenklas} 🎉` : 'Valio! 🎉'), 6); saugok(); perpiesk();
}
function atnaujinkKoncerta(dt) {
  if (!scenele) return; for (const n of scenele.nariai) n.plakia = Math.max(0, n.plakia - dt * 4); const k = koncertas; if (!k) return;
  k.t += dt; if (atstumas(zaidejas.kas, SCENA) > 27) return baikKoncerta(false); if (k.t >= SKAICIAI.koncertoLaikas) return baikKoncerta(true);
  atnaujinkSokam(); const nr = Math.floor((k.t - 2.5) / (ZINGSNIS * 16)); while (k.kiek < 5 && nr >= k.kiek) { const n = scenele.nariai.find(q => q.k === KONCERTO_EILE[k.kiek]); n.groja = true; k.kiek++; zinute(KONCERTO_ZODZIAI[n.k], 3); pabirk(...vietaScenoje(n, 2.5), KARALYSTES[n.k].suvis, 26, 6); } // vienas po kito
  const z = Math.floor((k.t - 2.5) / ZINGSNIS); if (z > k.zingsnis && k.t < SKAICIAI.koncertoLaikas - 1.5) { k.zingsnis = z; for (const n of scenele.nariai) { const nata = n.groja && z >= 0 ? DAINA[n.k][z % 32] : null; if (nata === null) continue; n.plakia = 1; n.puse = 1 - n.puse; instrumentoGarsas(MILZINAI[n.k].garsas, nata); } }
  if (k.kiek === 5 && (k.fejerverkas -= dt) <= 0) { k.fejerverkas = .55; const q = scenosTaskas((Math.random() - .5) * 18, -3 - Math.random() * 3); pabirk(q.x, scenele.y + 8 + Math.random() * 4, q.z, [0xff5a8a, 0xffd93b, 0x5fd3ff, 0x8fe04a, 0xb78bff][Math.floor(Math.random() * 5)], 34, 8); }
}
const vietaScenoje = (n, h) => { const t = scenosTaskas(n.x, n.z); return [t.x, scenele.y + h, t.z]; };
function rodykKoncerta() {
  const s = scenele; if (!s) return; const k = koncertas, ritmas = Math.abs(Math.sin(laikas * Math.PI / (ZINGSNIS * 4)));
  s.lemputes.forEach((l, i) => l.scale.setScalar(.12 + (k ? .1 : .03) * Math.max(0, Math.sin(laikas * (k ? 9 : 2) + i * 1.05))));
  s.nariai.forEach((n, i) => { n.sv.visible = !!k && n.groja; if (k) { n.sv.rotation.z = Math.sin(laikas * 1.6 + i) * .14; n.sv.material.opacity = .13 + n.plakia * .16; }
    if (n.zn) return void (n.zn.position.y = 2.1 + Math.sin(laikas * 2 + i) * .12); const u = n.o.userData, gr = k && n.groja ? 1 : 0, f = Math.sin(laikas * Math.PI / (ZINGSNIS * 4) + i * .4);
    judinkMilziniuka(u, n.plakia, n.puse, 0); n.o.position.y = 1.07 + gr * ritmas * .22; u.k.rotation.z = f * (gr ? .13 : .03); u.k.rotation.y = gr * Math.sin(laikas * 1.3 + i) * .25; u.galva.rotation.z = f * (gr ? .18 : .05); u.galva.rotation.x = gr * ritmas * .16; u.kojos.forEach((q, j) => q.rotation.x = gr * Math.max(0, j ? f : -f) * -.4); });
  for (const v of s.sveciai) { v.o.visible = !!k; if (!k) continue; v.o.position.set(v.x, aukstis(v.x, v.z) + Math.abs(Math.sin(laikas * 6.5 + v.i)) * .35, v.z); v.o.rotation.y = Math.atan2(SCENA.x - v.x, SCENA.z - v.z) + Math.sin(laikas * 2.2 + v.i * 1.7) * .6; judink(v.o, laikas + v.i * .3, .45, .5 + Math.sin(laikas * 6.5 + v.i) * .3, false); } // svečiai šoka
}
