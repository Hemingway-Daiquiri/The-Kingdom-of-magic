// Kūrėjo programėlės serveris: prisijungimas, balso užrašymas, privačios idėjos.

const MODELIS = 'gemini-transcribe-1';
const SESIJOS_DIENOS = 30;          // kiek dienų lieka prisijungta
const MAZ_SLAPTAZODIS = 12;         // trumpiausias leidžiamas slaptažodis
const BANDYMAI_ADRESUI = 5;         // neteisingų bandymų per 15 min. iš vieno adreso
const BANDYMAI_VISIEMS = 100;       // neteisingų bandymų per 15 min. iš viso
const BANDYMU_LANGAS = 15 * 60e3;
const UZRASYMAI_PER_DIENA = 100;    // kad sąskaita negalėtų netikėtai išaugti
const DIDZIAUSIAS_IRASAS = 6e6;     // įrašo teksto pavidalu dydis
const ILGIAUSIA_IDEJA = 5000;       // raidžių

// Formatai, kuriuos priima „Gemini“. „iPhone“ įrašo audio/mp4, tai tas pats m4a.
const FORMATAI = { 'audio/mp4': 'audio/m4a', 'audio/m4a': 'audio/m4a', 'audio/webm': 'audio/webm', 'audio/ogg': 'audio/ogg', 'audio/aac': 'audio/aac' };

// Žaidimo žodžiai, kuriuos užrašymas kitaip supainioja (milžinas → merginas).
const ZODZIAI = ['milžinas', 'milžiniukas', 'karalystė', 'Gėrio karalystė', 'Blogio karalystė', 'Blogio vartai', 'karalienė', 'karalius',
  'tamsos karalius', 'debesų karalius', 'lyderis', 'lyderė', 'drakonas', 'ragana', 'vėžliukas', 'lapiukas', 'sniego kiškis', 'ledo žudikas',
  'alpaka', 'kolibris', 'ryklys', 'boružėlė', 'pilaitė', 'sargas', 'koncertas', 'derlius', 'kiaušinis', 'žemėlapis'];

const LENTELES = [
  'CREATE TABLE IF NOT EXISTS idejos (id TEXT PRIMARY KEY, tekstas TEXT NOT NULL, sukurta INTEGER NOT NULL, busena TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS bandymai (adresas TEXT NOT NULL, laikas INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS uzrasymai (diena TEXT PRIMARY KEY, kiek INTEGER NOT NULL)',
];
let lentelesYra = false;   // tik ženklas: užklausos neturi laukti viena kitos darbo

const atsakyk = (duomenys, status = 200, antrastes = {}) =>
  Response.json(duomenys, { status, headers: { 'Cache-Control': 'no-store', ...antrastes } });
const klaida = (tekstas, status) => atsakyk({ klaida: tekstas }, status);

const baitai = t => new TextEncoder().encode(t);
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');

async function parasas(env, tekstas) {
  const raktas = await crypto.subtle.importKey('raw', baitai(env.CREATOR_PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', raktas, baitai(tekstas)));
}
function vienodi(a, b) {
  if (a.length !== b.length) return false;
  let skirtumas = 0;
  for (let i = 0; i < a.length; i++) skirtumas |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return skirtumas === 0;
}

const sausainis = (reiksme, sekundes) => `__Host-kurejas=${reiksme}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${sekundes}`;

async function prisijunges(req, env) {
  const m = (req.headers.get('Cookie') || '').match(/(?:^|;\s*)__Host-kurejas=(\d+)\.([0-9a-f]{64})/);
  return !!m && Number(m[1]) > Date.now() && vienodi(m[2], await parasas(env, 'sesija:' + m[1]));
}

async function prisijungti(req, env) {
  const { slaptazodis } = await req.json();
  const dabar = Date.now(), nuo = dabar - BANDYMU_LANGAS;
  const adresas = req.headers.get('CF-Connecting-IP') || '?';
  // Bandymą įrašome prieš tikrindami, kad daug bandymų vienu metu neapeitų ribos.
  const [, , kiek] = await env.DB.batch([
    env.DB.prepare('DELETE FROM bandymai WHERE laikas < ?').bind(nuo),
    env.DB.prepare('INSERT INTO bandymai VALUES (?, ?)').bind(adresas, dabar),
    env.DB.prepare('SELECT COUNT(*) AS visi, COALESCE(SUM(adresas = ?), 0) AS mano FROM bandymai').bind(adresas),
  ]);
  const { visi, mano } = kiek.results[0];
  if (mano > BANDYMAI_ADRESUI || visi > BANDYMAI_VISIEMS) return klaida('Per daug bandymų. Pabandykite po 15 minučių.', 429);
  if (typeof slaptazodis !== 'string' || !vienodi(await parasas(env, 'p:' + slaptazodis), await parasas(env, 'p:' + env.CREATOR_PASSWORD)))
    return klaida('Slaptažodis neteisingas.', 401);
  await env.DB.prepare('DELETE FROM bandymai WHERE adresas = ?').bind(adresas).run();
  const sekundes = SESIJOS_DIENOS * 86400, iki = String(dabar + sekundes * 1000);
  return atsakyk({ prisijunges: true }, 200, { 'Set-Cookie': sausainis(iki + '.' + await parasas(env, 'sesija:' + iki), sekundes) });
}

async function uzrasyk(req, env) {
  const formatas = FORMATAI[(req.headers.get('X-Formatas') || '').split(';')[0].trim().toLowerCase()];
  if (!formatas) return klaida('Šio telefono įrašo formato nepažįstu.', 415);
  if (!env.GEMINI_API_KEY) return klaida('Dar neįvestas „Gemini“ raktas.', 503);
  if (Number(req.headers.get('Content-Length')) > DIDZIAUSIAS_IRASAS) return klaida('Įrašas per ilgas.', 413);
  const garsas = await req.text();
  if (garsas.length > DIDZIAUSIAS_IRASAS) return klaida('Įrašas per ilgas.', 413);
  if (!garsas || !/^[A-Za-z0-9+/]+={0,2}$/.test(garsas)) return klaida('Įrašas tuščias arba sugadintas.', 400);

  const diena = new Date().toISOString().slice(0, 10);
  const { kiek } = await env.DB.prepare('INSERT INTO uzrasymai VALUES (?, 1) ON CONFLICT(diena) DO UPDATE SET kiek = kiek + 1 RETURNING kiek').bind(diena).first();
  if (kiek > UZRASYMAI_PER_DIENA) return klaida('Šiandien įrašų jau labai daug. Tęskime rytoj.', 429);

  let ats;
  try {
    ats = await fetch((env.GEMINI_ADRESAS || 'https://generativelanguage.googleapis.com') + '/v1beta/interactions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      // store: false – prašome „Google“ užklausos ir atsakymo nesaugoti vėlesniam skaitymui.
      body: JSON.stringify({
        model: MODELIS, store: false,
        input: [{ type: 'audio', mime_type: formatas, data: garsas }],
        generation_config: { transcription_config: { language_codes: ['lt-LT'], custom_vocabulary: ZODZIAI } },
      }),
      signal: AbortSignal.timeout(60e3),
    });
  } catch {
    return klaida('„Gemini“ neatsakė. Įrašas liko telefone, pabandykite dar kartą.', 502);
  }
  if (!ats.ok) {
    console.error('Gemini', ats.status, (await ats.text()).slice(0, 500));
    return klaida(`„Gemini“ įrašo nepriėmė (${ats.status}). Įrašas liko telefone.`, 502);
  }
  const r = await ats.json();
  const tekstas = (r.output_text ?? (r.steps || []).filter(s => s.type === 'model_output')
    .flatMap(s => s.content || []).filter(c => c.type === 'text').map(c => c.text).join(' ')).trim();
  return tekstas ? atsakyk({ tekstas }) : klaida('Žodžių neišgirdau. Pabandykite arčiau telefono.', 422);
}

async function issaugok(req, env) {
  const { id, tekstas } = await req.json();
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/.test(id)) return klaida('Bloga idėja.', 400);
  const t = typeof tekstas === 'string' ? tekstas.trim() : '';
  if (!t) return klaida('Idėja tuščia.', 400);
  if (t.length > ILGIAUSIA_IDEJA) return klaida('Idėja per ilga, padalykite į dvi.', 400);
  // Tas pats id antrą kartą nekuria kopijos (pvz., kai dingo ryšys ir bandoma iš naujo).
  await env.DB.prepare("INSERT INTO idejos VALUES (?, ?, ?, 'nauja') ON CONFLICT(id) DO UPDATE SET tekstas = excluded.tekstas").bind(id, t, Date.now()).run();
  return atsakyk({ issaugota: true });
}

async function api(req, env) {
  const kelias = new URL(req.url).pathname, ka = req.method + ' ' + kelias;
  if ((env.CREATOR_PASSWORD || '').length < MAZ_SLAPTAZODIS) return klaida(`Programėlė dar neparuošta: reikia bent ${MAZ_SLAPTAZODIS} ženklų slaptažodžio.`, 503);
  if (req.method !== 'GET' && req.headers.get('Origin') !== new URL(req.url).origin) return klaida('Neleidžiama.', 403);

  if (!lentelesYra) {
    await env.DB.batch(LENTELES.map(l => env.DB.prepare(l)));
    lentelesYra = true;
  }

  if (ka === 'POST /api/prisijungti') return prisijungti(req, env);
  if (!await prisijunges(req, env)) return klaida('Reikia prisijungti.', 401);

  if (ka === 'POST /api/atsijungti') return atsakyk({ prisijunges: false }, 200, { 'Set-Cookie': sausainis('', 0) });
  if (ka === 'POST /api/uzrasyk') return uzrasyk(req, env);
  if (ka === 'POST /api/idejos') return issaugok(req, env);
  if (ka === 'GET /api/idejos') {
    const { results } = await env.DB.prepare('SELECT id, tekstas, sukurta, busena FROM idejos ORDER BY sukurta DESC LIMIT 200').all();
    return atsakyk({ idejos: results });
  }
  const m = kelias.match(/^\/api\/idejos\/([0-9a-f-]{36})$/);
  if (m && req.method === 'DELETE') {
    await env.DB.prepare('DELETE FROM idejos WHERE id = ?').bind(m[1]).run();
    return atsakyk({ istrinta: true });
  }
  return klaida('Tokio dalyko nėra.', 404);
}

export default {
  async fetch(req, env) {
    try {
      return await api(req, env);
    } catch (e) {
      if (e instanceof SyntaxError) return klaida('Bloga užklausa.', 400);
      console.error(e);
      return klaida('Kažkas nepavyko. Pabandykite dar kartą.', 500);
    }
  },
};
