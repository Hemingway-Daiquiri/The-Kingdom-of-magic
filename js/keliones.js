// Stebuklingi vartai: kelionės iš vienos karalystės į kitą.
// „issaugota“ – mūsų lyderis ir drakonas, „pas“ – karalystė, kurioje dabar esame.
const VARTU_VIETOS = [{ x: 47, z: -14, r: 4 }, { x: -47, z: -14, r: 4 }, { x: 31, z: -41, r: 4 }, { x: 52, z: 8, r: 4 }, { x: -31, z: -41, r: 4 }, { x: -52, z: 8, r: 4 }];
const BLOGIO_ISEJIMAS = { x: 0, z: -44, r: 4 };
const arAtrakinta = k => k !== 'blogis' || visiZenklai().length >= SKAICIAI.zenkluReikia;
let vartai = [], keliauja = false;
const svecias = () => pasaulis.kar !== kar;
const visiZenklai = () => Object.keys(KARALYSTES).filter(k => gauk(k).karNr > 2);

function kurkVartus(cia) {
  vartai = (cia === 'blogis' ? [kar] : cia === 'geris' ? Object.keys(KARALYSTES) : [...Object.keys(KARALYSTES).filter(k => k !== cia), 'blogis', 'geris']).map((k, i) => {
    const V = cia === 'blogis' ? BLOGIO_ISEJIMAS : cia === 'geris' ? GERIO_VARTAI[i] : VARTU_VIETOS[i], s = KARALYSTES[k], g = new THREE.Group(), tk = grazu(pasaulis.kar), akm = tk ? tikra('uola', { spalva: 0x8a8d92, t: .7, n: 1, a: 1, sn: pasaulis.kar === 'ledas' ? .5 : 0, roughness: .88 }) : medziaga(0x6f6a7c), sp = medziaga(s.spalva, { emissive: s.spalva, emissiveIntensity: .5 });
    if (tk) { const blokas = nulipdyk('vartuAkmuo', () => lipdyk([elips(0, 0, 0, 0, .62, .52, .5, 0xffffff, .1), isk(elips(0, .8, .35, .3, .4, .4, .4, 0, .05)), isk(elips(0, -.75, -.3, .35, .35, .4, .4, 0, .05)), isk(elips(0, .1, .8, -.3, .6, .38, .5, 0, .05))], [0], grub(.09))), L = ledinis({ spalva: s.spalva }); for (let n = 0; n < 13; n++) { const a = -.42 + n * .332, o = new THREE.Mesh(blokas, akm); o.position.set(Math.cos(a) * 2.35, 2.3 + Math.sin(a) * 2.3, 0); o.rotation.set(n * 1.3 % .5, n * 2.1 % .6, a + 1.57); o.castShadow = o.receiveShadow = true; g.add(o); if (n % 2 && n > 1 && n < 11) kristalas(g, L, Math.cos(a) * 2.6, 2.3 + Math.sin(a) * 2.55, .1, .26, .8, .25, a - 1.57); } }
    else for (let n = 0; n < 11; n++) { const a = -.35 + n * .384; dalis(g, 'rut', n % 2 ? akm : sp, Math.cos(a) * 2.3, 2.3 + Math.sin(a) * 2.3, 0, .55, .5, .5); }
    dalis(g, 'cil', akm, 0, tk ? -.5 : .1, 0, 3, tk ? 1.45 : .25, 2);
    const sukurys = new THREE.Mesh(new THREE.CircleGeometry(2.05, 24), new THREE.MeshBasicMaterial({ color: s.spalva, transparent: true, opacity: .6, side: THREE.DoubleSide })); sukurys.position.y = 2.3; g.add(sukurys);
    const spirale = []; for (let n = 0; n < 14; n++) { const o = new THREE.Mesh(FORMOS.rut, new THREE.MeshBasicMaterial({ color: 0xffffff })); o.scale.setScalar(.05 + n * .009); g.add(o); spirale.push(o); }
    const zn = zenklas(arAtrakinta(k) ? s.zenklas : '🔒', 2.4); if (!arAtrakinta(k)) { sukurys.material.color.setHex(0x39324a); for (const o of spirale) o.visible = false; } zn.position.y = 6.2; g.add(zn); g.position.set(V.x, aukstis(V.x, V.z), V.z); g.rotation.y = Math.atan2(-V.x, -V.z); pasaulis.grupe.add(g);
    for (const p of [-1, 1]) pasaulis.kliutys.push({ x: V.x + Math.cos(g.rotation.y) * 2.2 * p, z: V.z - Math.sin(g.rotation.y) * 2.2 * p, r: .6 });
    return { k, atrakinta: arAtrakinta(k), x: V.x, z: V.z, r: g.rotation.y, o: g, spirale, zn, sukurys };
  });
}
const arPrieVartu = () => vartai.find(v => atstumas(v, zaidejas.kas) < 4.5);

function pastatykKaralyste(k) { pas = gauk(k); kurkPasauli(k); apgyvendink(k); } // sukuria karalystę su visais jos gyventojais
function apgyvendink(k) { // žemė jau yra, atsiranda visi gyventojai, pilys ir vartai
  kurkDraugus(k); kurkMilzinoPasauli(k); kurkMilziniuka(k); kurkKaralienesPasauli(k); kurkBlogi(k); sviesk(k); kurkGeri(k); kurkKaraliausPasauli(); kurkVartus(k); kurkVejoPasauli(k); kurkDraugeli(k); kurkLenta(k);
}
function keliauk(k) {
  if (keliauja || kova || pramoga) return;
  if (!arAtrakinta(k)) return zinute(`Šie vartai užrakinti. Reikia karalysčių ženklų: ${visiZenklai().length} iš ${SKAICIAI.zenkluReikia} 👑`, 3.5);
  nulipk(); keliauja = true; saugok(); garsas('kelione'); for (const q in klavisai) klavisai[q] = false; vairuok(0, 0);
  const u = $('uzdanga'); u.style.background = KARALYSTES[k].spalva; u.firstElementChild.textContent = KARALYSTES[k].zenklas; u.classList.add('rodo');
  Promise.all([gaukPaketa(k), new Promise(r => setTimeout(r, 650))]).then(async () => { try { atvyk(k); await paruoskVaizda(); } finally { u.classList.remove('rodo'); keliauja = false; } });
}
function atvyk(k) {
  const is = pasaulis.kar; for (const s of suviai.splice(0)) scena.remove(s.o); pastatykKaralyste(k); lyderioBugnai();
  const v = vartai.find(q => q.k === is) || vartai[0], x = Math.sin(v.r), z = Math.cos(v.r);
  Object.assign(lyderis, { x: v.x + x * 9, z: v.z + z * 9, r: v.r, eina: 0 }); Object.assign(drakonas, { x: v.x + x * 9 - z * 2.6, z: v.z + z * 9 + x * 2.6, r: v.r, eina: 0 }); Object.assign(zaidejas, { ore: 0, skydas: 0, slepiasi: 0, uzburtas: 0, varle: 0 });
  stumk(lyderis, .7); stumk(drakonas, .7); kameraKampas = v.r; kameros(0, true); kameros.zi.set(lyderis.x, aukstis(lyderis.x, lyderis.z) + 1.5, lyderis.z); pabirk(lyderis.x, aukstis(lyderis.x, lyderis.z) + 1.5, lyderis.z, KARALYSTES[k].suvis, 26, 6);
  zinute(svecias() ? `Atvykote į ${KARALYSTES[k].vardas} karalystę! ${KARALYSTES[k].zenklas}` : `Sugrįžote namo! ${KARALYSTES[k].zenklas}`, 3.2); saugok(); perpiesk();
}
function keliones() { // kur keliauti toliau
  if (blogis || geris || pas.karNr < 3) return null; if (arAtrakinta('blogis') && !gauk('blogis').taika) return vartai.find(v => v.k === 'blogis');
  return vartai.find(v => arKaralyste(v.k) && gauk(v.k).karNr < 3) || null;
}
function kelioniuUzduotis() {
  const n = visiZenklai().length; if (n >= SKAICIAI.zenkluReikia && !gauk('blogis').taika) return gauk('blogis').atverti ? 'Blogio vartai atviri, ten laukia tamsos karalius 🌑' : 'Turite keturis ženklus 👑👑👑👑! Blogio kelias atrakintas 🌑';
  const v = keliones(); return !v ? '' : gauk('blogis').taika ? `Dar neaplankėte visų draugų! Keliauk pro vartus ${KARALYSTES[v.k].zenklas}` : `Ženklai: ${n} iš ${SKAICIAI.zenkluReikia} 👑 Keliauk pro vartus ${KARALYSTES[v.k].zenklas}`;
}
function rodykVartus() {
  const b = vartai.find(v => v.k === 'blogis'); if (b && !b.atrakinta && arAtrakinta('blogis')) { b.atrakinta = true; b.sukurys.material.color.set(KARALYSTES.blogis.spalva); for (const o of b.spirale) o.visible = true; b.zn.removeFromParent(); b.zn = zenklas('🌑', 2.4); b.o.add(b.zn); }
  for (const v of vartai) {
    const cx = zaidejas.kas.x - kamera.position.x, cz = zaidejas.kas.z - kamera.position.z, px = v.x - kamera.position.x, pz = v.z - kamera.position.z, ilgis = Math.hypot(cx, cz) || 1, t = (px * cx + pz * cz) / ilgis;
    v.o.visible = !vyksta || t < -3 || t > ilgis - 2 || Math.abs(px * cz - pz * cx) / ilgis > 5; // neužstoja vaizdo
    v.zn.position.y = 6.2 + Math.sin(laikas * 2 + v.x) * .2; v.sukurys.material.opacity = .5 + Math.sin(laikas * 3) * .12; v.spirale.forEach((o, n) => { const a = laikas * 2.5 + n * .7, r = .15 + n * .135; o.position.set(Math.cos(a) * r, 2.3 + Math.sin(a) * r, .12); }); }
}
