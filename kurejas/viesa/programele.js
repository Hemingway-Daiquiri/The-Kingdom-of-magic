// Kūrėjo programėlė telefone: įrašymas, užrašymas, pataisymas, išsaugojimas.
const ILGIAUSIAS = 120;              // įrašo ilgis sekundėmis
const $ = id => document.getElementById(id);
const JUODRASTIS = 'kurejas-juodrastis';

let zinutesLaikas;
function sakyk(t) {
  $('zinute').textContent = t;
  clearTimeout(zinutesLaikas);
  zinutesLaikas = setTimeout(() => $('zinute').textContent = '', 7000);
}

async function klausk(kelias, nustatymai) {
  let ats;
  try { ats = await fetch(kelias, nustatymai); } catch { throw new Error('Nėra ryšio. Niekas nedingo, pabandykite dar kartą.'); }
  const r = await ats.json().catch(() => ({}));
  if (ats.status === 401 && kelias !== '/api/prisijungti') rodyk(false);
  if (!ats.ok) throw Object.assign(new Error(r.klaida || 'Kažkas nepavyko.'), { status: ats.status });
  return r;
}
const siusk = (kelias, duomenys) => klausk(kelias, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(duomenys || {}) });

// Vienu metu – vienas veiksmas: mygtukas užrakinamas, klaida parodoma žmogui.
function veiksmas(mygtukas, darbas) {
  return async e => {
    e?.preventDefault();
    if (mygtukas.disabled) return;
    mygtukas.disabled = true;
    sakyk('');
    try { await darbas(); } catch (k) { sakyk(k.message); } finally { mygtukas.disabled = false; }
  };
}

/* ---------- Įrašas telefone: laikomas, kol tekstas užrašytas ---------- */
function saugykla(darbas) {
  return new Promise((gerai, blogai) => {
    const a = indexedDB.open('kurejas', 1);
    a.onupgradeneeded = () => a.result.createObjectStore('irasai');
    a.onerror = () => blogai(a.error);
    a.onsuccess = () => {
      const t = a.result.transaction('irasai', 'readwrite'), u = darbas(t.objectStore('irasai'));
      t.oncomplete = () => { a.result.close(); gerai(u.result); };
      t.onerror = t.onabort = () => { a.result.close(); blogai(t.error); };
    };
  });
}
let irasas = null, garsoAdresas;
async function laikyk(naujas) {
  irasas = naujas;
  rodykIrasa();
  await saugykla(s => naujas ? s.put(naujas, 'paskutinis') : s.delete('paskutinis'))
    .catch(() => naujas && sakyk('Telefonas neleidžia saugoti įrašo. Neuždarykite puslapio, kol neužrašyta.'));
}
function rodykIrasa() {
  if (garsoAdresas) URL.revokeObjectURL(garsoAdresas);
  garsoAdresas = irasas ? URL.createObjectURL(irasas) : undefined;
  if (irasas) $('klausyk').src = garsoAdresas; else $('klausyk').removeAttribute('src');
  atnaujink();
}

/* ---------- Ekranas ---------- */
let rasytuvas = null;
const juodrastis = () => JSON.parse(localStorage.getItem(JUODRASTIS) || 'null');
function atnaujink() {
  const j = juodrastis();
  $('tikrinimas').hidden = !j;
  $('laukia').hidden = !irasas || !!rasytuvas;
  $('irasymas').hidden = !!j || (!!irasas && !rasytuvas);
}
function rodyk(prisijunges) {
  $('prisijungimas').hidden = prisijunges;
  $('darbas').hidden = $('atsijungti').hidden = !prisijunges;
}

async function sarasas() {
  const { idejos } = await klausk('/api/idejos');
  rodyk(true);
  $('tuscia').hidden = idejos.length > 0;
  $('sarasas').replaceChildren(...idejos.map(i => {
    const li = document.createElement('li'), p = document.createElement('p'), d = document.createElement('div');
    const laikas = document.createElement('span'), b = document.createElement('button');
    p.textContent = i.tekstas;
    laikas.textContent = new Date(i.sukurta).toLocaleString('lt-LT', { dateStyle: 'medium', timeStyle: 'short' });
    b.textContent = 'Ištrinti'; b.className = 'tylus';
    // Ištrinti reikia paspausti du kartus.
    b.onclick = () => {
      if (b.dataset.tikrai) return veiksmas(b, async () => { await klausk('/api/idejos/' + i.id, { method: 'DELETE' }); await sarasas(); })();
      b.dataset.tikrai = 1; b.textContent = 'Tikrai ištrinti?';
      setTimeout(() => { delete b.dataset.tikrai; b.textContent = 'Ištrinti'; }, 4000);
    };
    d.append(laikas, b); li.append(p, d);
    return li;
  }));
}

/* ---------- Įrašymas ---------- */
async function pradek() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new Error('Ši naršyklė nemoka įrašyti garso.');
  let srautas;
  try { srautas = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch { throw new Error('Leiskite naudoti mikrofoną naršyklės nustatymuose.'); }
  const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => MediaRecorder.isTypeSupported(t));
  const dalys = [], r = rasytuvas = new MediaRecorder(srautas, { mimeType, audioBitsPerSecond: 32000 });
  const nuo = Date.now();
  const rodykLaika = () => {
    const s = Math.floor((Date.now() - nuo) / 1000);
    $('laikas').textContent = `Įrašau ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} iš 2:00`;
    if (s >= ILGIAUSIAS && r.state === 'recording') r.stop();
  };
  const laikrodis = setInterval(rodykLaika, 250);
  rodykLaika();
  r.ondataavailable = e => e.data.size && dalys.push(e.data);
  r.onstop = async () => {
    clearInterval(laikrodis);
    srautas.getTracks().forEach(t => t.stop());
    rasytuvas = null;
    $('laikas').hidden = true;
    $('irasyk').textContent = 'Įrašyk idėją';
    $('irasyk').classList.remove('iraso');
    if (!dalys.length) { atnaujink(); return sakyk('Nieko neįrašyta, pabandykite dar kartą.'); }
    await laikyk(new Blob(dalys, { type: r.mimeType || mimeType }));
    $('uzrasyk').click();
  };
  r.start(1000);
  $('laikas').hidden = false;
  $('irasyk').textContent = 'Baigti';
  $('irasyk').classList.add('iraso');
}

const base64 = b => new Promise((gerai, blogai) => {
  const f = new FileReader();
  f.onload = () => gerai(f.result.slice(f.result.indexOf(',') + 1));
  f.onerror = () => blogai(new Error('Nepavyko perskaityti įrašo.'));
  f.readAsDataURL(b);
});

$('irasyk').onclick = veiksmas($('irasyk'), async () => rasytuvas ? rasytuvas.stop() : pradek());
$('uzrasyk').onclick = veiksmas($('uzrasyk'), async () => {
  $('uzrasyk').textContent = 'Užrašau…';
  try {
    const { tekstas } = await klausk('/api/uzrasyk', { method: 'POST', headers: { 'Content-Type': 'text/plain', 'X-Formatas': irasas.type }, body: await base64(irasas) });
    localStorage.setItem(JUODRASTIS, JSON.stringify({ id: crypto.randomUUID(), tekstas }));
    $('tekstas').value = tekstas;
    await laikyk(null);
  } finally { $('uzrasyk').textContent = 'Užrašyk tekstu'; }
});
$('ismesk').onclick = () => laikyk(null);
$('tekstas').oninput = () => localStorage.setItem(JUODRASTIS, JSON.stringify({ ...juodrastis(), tekstas: $('tekstas').value }));
$('nereikia').onclick = () => { localStorage.removeItem(JUODRASTIS); atnaujink(); };
$('issaugok').onclick = veiksmas($('issaugok'), async () => {
  await siusk('/api/idejos', juodrastis());
  localStorage.removeItem(JUODRASTIS);
  atnaujink();
  sakyk('Idėja išsaugota.');
  await sarasas();
});

const jungtis = $('prisijungimas').querySelector('button');
$('prisijungimas').onsubmit = veiksmas(jungtis, async () => {
  await siusk('/api/prisijungti', { slaptazodis: $('slaptazodis').value });
  $('slaptazodis').value = '';
  await sarasas();
});
$('atsijungti').onclick = veiksmas($('atsijungti'), async () => {
  if (rasytuvas) throw new Error('Pirma baikite įrašą.');
  await siusk('/api/atsijungti');
  $('sarasas').replaceChildren();
  rodyk(false);
});

(async () => {
  const j = juodrastis();
  if (j) $('tekstas').value = j.tekstas;
  irasas = await saugykla(s => s.get('paskutinis')).catch(() => null) || null;
  rodykIrasa();
  try { await sarasas(); } catch (k) { rodyk(false); if (k.status !== 401) sakyk(k.message); }
})();
