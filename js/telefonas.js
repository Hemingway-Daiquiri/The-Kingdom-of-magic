// Telefono ekranas: kuo mažiau teksto ant vaizdo. Užduotis po kelių sekundžių susitraukia į ❓, o garsas, namai ir visas ekranas slepiasi po ☰.
const TELEFONAS = {
  uzduotisRodoma: 6 // kiek sekundžių matome naują užduotį, kol ji susitraukia
};
let uzduotiesLaikas;
const arTelefonas = () => arLietimas() && (innerWidth <= 600 || innerHeight <= 460);
function rodykUzduoti(t) { // nauja užduotis visada pasirodo visa
  const e = $('uzduotis'); if (e.textContent === t) return; e.textContent = t; isskleiskUzduoti(true);
}
function isskleiskUzduoti(ar) {
  clearTimeout(uzduotiesLaikas); $('uzduotis').classList.toggle('maza', !ar);
  if (ar) uzduotiesLaikas = setTimeout(() => isskleiskUzduoti(false), TELEFONAS.uzduotisRodoma * 1000);
}
function atverkMeniu(ar) { $('meniu').classList.toggle('atviras', ar); $('daugiau').setAttribute('aria-expanded', ar); }
$('uzduotis').addEventListener('pointerdown', e => { e.preventDefault(); isskleiskUzduoti($('uzduotis').classList.contains('maza')); });
$('daugiau').addEventListener('click', () => { $('daugiau').blur(); atverkMeniu(!$('meniu').classList.contains('atviras')); });
for (const k of ['namo', 'visas2']) $(k).addEventListener('click', () => atverkMeniu(false));
$('ekranas').addEventListener('pointerdown', () => atverkMeniu(false));
$('aprasymas').addEventListener('click', () => $('aprasymas').classList.toggle('atviras')); // trumpas aprašymas paspaudus parodo visą
