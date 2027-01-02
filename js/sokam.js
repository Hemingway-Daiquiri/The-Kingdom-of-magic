// Šokame per milžiniukų koncertą: rodyklės leidžiasi žemyn, o mes spaudžiame tą patį mygtuką, kai rodyklė jį pasiekia.
const SOKAM = {
  krenta: 2,          // kiek sekundžių rodyklė leidžiasi iki mygtuko
  tikslumas: .3,      // kiek sekundžių galima suklysti
  lengva: 88,         // iki kurio dainos žingsnio rodyklės eina lėtai (vėliau – dažniau)
  judesys: .75,       // kiek sekundžių trunka vienas šokio judesys
  zvaigzdes: [.45, .75], // kokią dalį pataikius – dvi ir trys žvaigždutės
  serija: 8           // kas kiek pataikymų iš eilės – fejerverkas
};
const SOKIO_KLAVISAI = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'ArrowRight'], SOKIO_VARDAI = ['Kairėn', 'Šok', 'Tūpk', 'Dešinėn'];
const SOKIO_RASTAS = [0, 3, 0, 3, 1, 1, 2, 1, 0, 0, 3, 3, 2, 1, 2, 1, 3, 0, 1, 3, 0, 1, 2, 2, 0, 1, 3, 2, 0, 1, 3, 1]; // kokia tvarka eina judesiai
const sokejas = { nr: 0, nuo: -9, padeti: false };
const sokioRodykle = '<svg viewBox="0 0 40 40"><path d="M20 4 35 20H26V35H14V20H5Z"/></svg>';

function sokioTakai() { // sukuria keturis takelius su mygtukais
  const d = $('sokioTakai'); if (d.children.length) return;
  SOKIO_VARDAI.forEach((v, i) => {
    const t = document.createElement('div'), b = document.createElement('button'); t.className = 'st s' + i; b.innerHTML = sokioRodykle; b.setAttribute('aria-label', v); b.addEventListener('pointerdown', e => { e.preventDefault(); spauskSoki(i); }); b.addEventListener('click', e => { if (e.detail === 0) spauskSoki(i); }); t.append(b); d.append(t);
  });
  $('sokioBaigti').addEventListener('click', () => veiksmai.baigti());
}
function pradekSokam() {
  sokioTakai(); for (const e of document.querySelectorAll('#sokioTakai i')) e.remove(); const N = [], galas = Math.floor((SKAICIAI.koncertoLaikas - 4) / ZINGSNIS);
  for (let z = 8, n = 0; 2.5 + z * ZINGSNIS < galas * ZINGSNIS; n++) { N.push({ nr: SOKIO_RASTAS[n % SOKIO_RASTAS.length], t: 2.5 + z * ZINGSNIS, e: null, baigta: false }); z += z < SOKAM.lengva ? 4 : n % 4 === 2 ? 2 : 4; }
  koncertas.natos = N; koncertas.pataikyta = koncertas.serija = 0; $('sokioZodis').textContent = 'Šokam!'; $('sokam').hidden = false;
}
function spauskSoki(i) {
  const k = koncertas; if (!k || !k.natos) return; sokejas.nr = i; sokejas.nuo = laikas; const b = $('sokioTakai').children[i].querySelector('button');
  const n = k.natos.find(n => !n.baigta && n.nr === i && Math.abs(n.t - k.t) < SOKAM.tikslumas); b.className = n ? 'gerai' : 'spaudzia'; clearTimeout(b.laikmatis); b.laikmatis = setTimeout(() => { b.className = ''; }, 180); if (!n) return; // ne į ritmą – tik pašokame, niekas nepyksta
  n.baigta = true; if (n.e) n.e.className = 'gerai'; k.pataikyta++; k.serija++; k.linksma = 1; const v = lyderis; pabirk(v.x, aukstis(v.x, v.z) + 1.9, v.z, [0xff5a8a, 0xffd93b, 0x5fd36a, 0x4aa8ff][i], 7, 3);
  $('sokioZodis').textContent = k.serija >= 4 ? `${k.serija} iš eilės!` : ['Puiku!', 'Taip!', 'Šaunu!'][k.pataikyta % 3];
  if (k.serija % SOKAM.serija === 0) { garsas('gerai'); for (const x of [-5, 0, 5]) { const q = scenosTaskas(x, 5); pabirk(q.x, scenele.y + 6, q.z, [0xff5a8a, 0xffd93b, 0x5fd3ff][(x + 5) / 5], 24, 7); } }
}
function atnaujinkSokam() {
  const k = koncertas; if (!k || !k.natos) return; const T = $('sokioTakai').children;
  for (const n of k.natos) {
    const liko = n.t - k.t; if (liko > SOKAM.krenta) break; if (n.e === false) continue;
    if (!n.e) { n.e = document.createElement('i'); n.e.innerHTML = sokioRodykle; T[n.nr].append(n.e); }
    n.e.style.setProperty('--p', 1 - liko / SOKAM.krenta); if (!n.baigta && liko < -SOKAM.tikslumas) { n.baigta = true; n.e.className = 'pro'; k.serija = 0; } if (liko < -.5) { n.e.remove(); n.e = false; }
  }
}
function sokioZvaigzdes() { const k = koncertas, d = k.natos ? k.pataikyta / k.natos.length : 0; return 1 + (d >= SOKAM.zvaigzdes[0] ? 1 : 0) + (d >= SOKAM.zvaigzdes[1] ? 1 : 0); }

// Lyderis ir drakonas kartu daro tą judesį, kurį paspaudėme
function rodykSokam() {
  const k = koncertas, u = lyderis.o && lyderis.o.userData; if (!u) return; if (!k && !$('sokam').hidden) $('sokam').hidden = true;
  if (k) { const W = innerWidth, H = innerHeight, st = W < H; kamera.setViewOffset(W, H, st ? 0 : Math.min(150, W * .14), st ? H * .2 : 0, W, H); } else if (kamera.view && kamera.view.enabled) kamera.clearViewOffset(); document.body.classList.toggle('sokis', !!k); // scena pasislenka, kad mygtukai neuždengtų šokėjų
  if (!!k !== sokejas.padeti || k) { sokejas.padeti = !!k; for (const d of ['kardas', 'skydas']) if (u[d]) u[d].visible = !k; } if (!k) return; // šokant kardas ir skydas padėti į šalį
  const t = (laikas - sokejas.nuo) / SOKAM.judesys; if (!(t >= 0 && t < 1)) return; const s = Math.sin(t * Math.PI), nr = sokejas.nr, [r0, r1] = u.rankos, A = u.alkunes || [], Q = u.keliai || [], D = drakonas.o.userData, sp = D.sparnai || [];
  const sparnai = x => sp.forEach((n, i) => pridek(n, 0, 0, (i ? 1 : -1) * x)), rankos = (x, z) => { pridek(r0, x, 0, -z); pridek(r1, x, 0, z); };
  if (nr === 0 || nr === 3) { // žingsnis į šoną ir ranka aukštyn
    const p = nr ? -1 : 1, kelia = p > 0 ? 1 : 0; pridek(u.k, 0, p * .35 * s, -p * .22 * s, 0, p * .75 * s); pridek(kelia ? r1 : r0, -2.5 * s, 0, p * .35 * s); pridek(kelia ? r0 : r1, 0, 0, -p * .7 * s); pridek(u.galva, 0, 0, -p * .2 * s); pridek(u.kojos[kelia], 0, 0, p * .4 * s); pridek(D.k, 0, p * .22 * s, -p * .16 * s, 0, p * .55 * s); pridek(D.galva, 0, p * .5 * s, -p * .2 * s); sparnai(.35 * s);
  } else if (nr === 1) { // šuolis iškėlus rankas
    pridek(u.k, 0, 0, 0, .85 * s); rankos(-2.7 * s, .35 * s); u.kojos.forEach((n, i) => pridek(n, (i ? -.5 : .35) * s, 0, (i ? 1 : -1) * .2 * s)); Q.forEach(n => pridek(n, .7 * s)); pridek(D.k, -.16 * s, 0, 0, .7 * s); pridek(D.galva, -.35 * s); sparnai(.9 * s);
  } else { // pritūpimas apsisukant
    pridek(u.k, .15 * s, t * 6.283, 0, -.3 * s); rankos(-.6 * s, 1.1 * s); A.forEach(n => pridek(n, -.9 * s)); u.kojos.forEach(n => pridek(n, -.9 * s)); Q.forEach(n => pridek(n, 1.6 * s)); pridek(D.k, .05 * s, 0, 0, -.16 * s); pridek(D.galva, .45 * s, Math.sin(t * 12.57) * .3 * s); D.kojos.forEach((n, i) => pridek(n, (i < 2 ? .35 : -.35) * s)); sparnai(.15 * s);
  }
}
