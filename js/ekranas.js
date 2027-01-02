// Žaidimas per visą ekraną: mygtukas ten, kur naršyklė leidžia, o „iPhone“ – patarimas, kaip žaidimą įsidėti į pradžios ekraną.
{
  const d = document, e = d.documentElement, mygtukai = [$('visas'), $('visas2')], programele = matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const gali = !!(d.fullscreenEnabled || d.webkitFullscreenEnabled), dabar = () => d.fullscreenElement || d.webkitFullscreenElement, telefonas = /iPhone|iPod/.test(navigator.userAgent), atskirai = window.top === window;
  const rodyk = () => { for (const b of mygtukai) { b.hidden = programele || !(gali || telefonas && atskirai); b.classList.toggle('mazinti', !!dabar()); b.setAttribute('aria-label', dabar() ? 'Sumažinti' : 'Per visą ekraną'); } };
  const perjunk = ev => {
    ev.currentTarget.blur(); if (!gali) { $('patarimas').hidden = false; return; }
    const r = dabar() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : e.requestFullscreen ? e.requestFullscreen({ navigationUI: 'hide' }) : e.webkitRequestFullscreen(); if (r && r.catch) r.catch(() => { /* naršyklė neleido – žaidžiame kaip anksčiau */ });
  };
  for (const b of mygtukai) b.addEventListener('click', perjunk); $('patarimoGerai').addEventListener('click', () => { $('patarimas').hidden = true; });
  for (const n of ['fullscreenchange', 'webkitfullscreenchange']) d.addEventListener(n, () => { rodyk(); dydis(); }); rodyk();
  if (/^http/.test(location.protocol) && atskirai) { const m = d.createElement('link'); m.rel = 'manifest'; m.href = 'zaidimas.webmanifest'; d.head.append(m); } // įdėjus į pradžios ekraną atsidaro kaip programėlė
}
