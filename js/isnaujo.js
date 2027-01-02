// Žaidimas iš naujo ir naujas nuotykis, kai pasaka baigta.
const VISOS_VIETOS = [...Object.keys(KARALYSTES), 'blogis', 'geris'];
const arPabaiga = () => !!gauk('blogis').taika;
const nuotykioJega = () => gauk('blogis').ratas * SKAICIAI.naujoNuotykioJega;
const karalieniuSirdys = () => Object.keys(KARALYSTES).reduce((n, k) => n + Math.min(3, gauk(k).karNr), 0);
function arYraZaidimas() { try { return VISOS_VIETOS.some(k => localStorage.getItem('karalyste-' + k)); } catch (e) { return false; } }

function kasToliau() {
  rodykPokalbi('💛 Pasaka baigta!', 'Visos karalystės draugauja. Ką darysime toliau?', [['🌍 Keliauti ir daryti užduotėles', baikKaraliausPokalbi, 1], ['⚔️ Naujas sunkesnis nuotykis', pradekNuotyki], ['🔄 Žaisti viską iš naujo', klauskIsNaujo]]);
}

// Naujas nuotykis: drakonas, judesiai, draugai ir širdelės lieka, o ženklus reikia surinkti iš naujo
function pradekNuotyki() {
  baikKaraliausPokalbi(); const b = gauk('blogis'); Object.assign(b, { sirdys: Math.max(b.sirdys, karalieniuSirdys()), ratas: b.ratas + 1, atverti: 0, atsisake: 0, taika: 0 });
  for (const k in KARALYSTES) Object.assign(gauk(k), { karNr: 0, karMatyta: 0, pergales: 0 });
  try { for (const k of [...Object.keys(KARALYSTES), 'blogis']) localStorage.setItem('karalyste-' + k, JSON.stringify(gauk(k))); } catch (e) { /* naršyklė neleidžia saugoti */ }
  for (const s of suviai.splice(0)) scena.remove(s.o); paruosk(kar); kameraKampas = 0; if (issaugota.geris < 2) pradekGeryje(); kameros(0, true); perpiesk(); garsas('vartai');
  rodykPokalbi(`⚔️ ${b.ratas + 1} nuotykis`, 'Tamsos vėjas išblaškė karalysčių ženklus ir vėl sujaukė karaliaus širdį! Surinkite keturis ženklus 👑. Priešai dabar stipresni, bet jūsų drakonas viską prisimena.', [['Pirmyn! 💪', baikKaraliausPokalbi, 1]]);
}

function klauskIsNaujo() {
  rodykPokalbi('🔄 Žaisti iš naujo?', 'Visos karalystės prasidės nuo pradžių. Drakonai pamirš judesius, dings maistas ir ženklai.', [['Ne, palikti kaip yra', baikKaraliausPokalbi, 1], ['Taip, viską iš naujo', isNaujo]]);
}
function isNaujo() {
  baikKaraliausPokalbi(); for (const k of VISOS_VIETOS) { delete atmintis[k]; try { localStorage.removeItem('karalyste-' + k); } catch (e) { /* naršyklė neleidžia saugoti */ } }
  for (const s of suviai.splice(0)) scena.remove(s.o); iPradzia(); garsas('kelione');
}
function iPradzia() { vyksta = false; atleisk(); $('zaidimas').hidden = true; $('pradzia').hidden = false; rinkis(kar); }
