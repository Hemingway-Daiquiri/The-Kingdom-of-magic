// Kad telefonas nekaistų ir baterija laikytų ilgiau: nepiešiame dažniau, negu reikia, o sunkius vaizdus (debesis, kalnus) paruošiame iš anksto.

// ----- Kiek kartų per sekundę piešiame -----
let paskutinisLietimas = 0; // kada paskutinį kartą kas nors spaudė
for (const r of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(r, () => { paskutinisLietimas = performance.now(); }, { passive: true, capture: true });
function arRamu() { // niekas nejuda taip greitai, kad reikėtų dažno vaizdo
  if (!vyksta || pokalbis || klausiame || zemDidelis) return true; if (kova || pramoga || koncertas || treniruote || keliauja) return false;
  return performance.now() - paskutinisLietimas > GREITIS.ramuPo * 1000 && !vairas.x && !vairas.y && !Object.values(klavisai).some(Boolean);
}
const kadruReikia = () => arTelefone ? arRamu() ? GREITIS.kadraiRamuTel : GREITIS.kadraiTel : arRamu() ? GREITIS.kadraiRamu : GREITIS.kadrai;
function ciklas(t) { // naršyklė kviečia 60–120 kartų per sekundę, o mes dirbame tik tada, kai jau laikas
  requestAnimationFrame(ciklas); if (t - pries < 1000 / kadruReikia() - 5) return; kadras(t); tildyk(performance.now());
}

// ----- Garsas: kai tylu arba žaidimas paslėptas, garsiakalbį išjungiame. Kitas garsas pats jį įjungia -----
const TYLA = 6000; // po kiek tūkstantųjų sekundės tylos
let garsasMiega = false, garsasIki = 0;
if (window.AudioScheduledSourceNode) for (const v of ['start', 'stop']) {
  const P = window.AudioScheduledSourceNode.prototype, senas = P[v], K = v === 'start' && window.AudioBufferSourceNode && window.AudioBufferSourceNode.prototype;
  const zymek = s => function (kada, ...k) { garsasIki = Math.max(garsasIki, performance.now() + TYLA + Math.max(0, (kada || 0) - this.context.currentTime) * 1000); garsasMiega = false; return s.call(this, kada || 0, ...k); };
  P[v] = zymek(senas); if (K && Object.prototype.hasOwnProperty.call(K, 'start')) K.start = zymek(K.start);
}
function tildyk(dabar) { if (ga && ga.state === 'running' && !garsasMiega && dabar > garsasIki) { garsasMiega = true; ga.suspend(); } }
document.addEventListener('visibilitychange', () => { if (document.hidden) tildyk(Infinity); });

addEventListener('DOMContentLoaded', () => { if (arTelefone) ZEMELAPIS.kasKiek = .09; }); // telefone mažas žemėlapis perpiešiamas rečiau

// ----- Telefone šešėlių kraštą skaičiuojame iš 4 taškų, o ne iš 17 -----
if (arTelefone) THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(/#if defined\( SHADOWMAP_TYPE_PCF \)[\s\S]*?#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)/, `#if defined( SHADOWMAP_TYPE_PCF )
vec2 zTd = shadowMapSize * .5, zTk = 1. / zTd, zTp = shadowCoord.xy * zTd - .5, zTf = fract( zTp ), zTu = ( floor( zTp ) + .5 ) * zTk;
shadow = mix( mix( texture2DCompare( shadowMap, zTu, shadowCoord.z ), texture2DCompare( shadowMap, zTu + vec2( zTk.x, 0. ), shadowCoord.z ), zTf.x ), mix( texture2DCompare( shadowMap, zTu + vec2( 0., zTk.y ), shadowCoord.z ), texture2DCompare( shadowMap, zTu + zTk, shadowCoord.z ), zTf.x ), zTf.y );
#elif defined( SHADOWMAP_TYPE_PCF_SOFT )`);

// ----- Piešimas į paruoštą paveikslėlį -----
const LENGVI = []; let debesuPav = null, kalnuPav = null; // LENGVI – ką dar reikia paruošti prieš piešiant
const paveikslui = (w, h, kita) => new THREE.WebGLRenderTarget(w, h, { depthBuffer: false, ...kita });
const visasLapas = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); return g; })(), LAPO_KAMERA = new THREE.Camera();
function nupiesk(kur, forma, med) { const s = new THREE.Scene(), o = new THREE.Mesh(forma, med), R = piesejas, A = R.autoClear; o.frustumCulled = false; s.add(o); R.autoClear = false; R.setRenderTarget(kur); R.render(s, LAPO_KAMERA); R.setRenderTarget(null); R.autoClear = A; }
function paruoskLengvus() { if (arTelefone) { sujunkNaujus(); tikrinkJungtis(); } while (LENGVI.length) LENGVI.shift()(); if (debesuPav) plaukDebesis(); }

// ----- Dangus telefone: debesų raštą pripiešiame po truputį į paveikslėlį, o tarp dviejų paveikslėlių švelniai pereiname -----
const DEBESYS = { dydis: 1024, kasKiek: 12, juostu: 32 }; // paveikslėlio dydis, per kiek sekundžių paruošiamas naujas ir iš kiek juostų
const DEBESU_KODAS = `varying vec2 v; uniform vec3 L; uniform float t;
float h(vec2 q){ return fract(sin(dot(q, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float k(vec2 q){ float v=0., e=.5; for(int i=0;i<6;i++){ v+=n(q)*e; q=mat2(.8,.6,-.6,.8)*q*2.03+3.1; e*=.5; } return v; }
void main(){ float r=min(dot(v,v),1.), y=(1.-r)/(1.+r); vec2 q=2.*v/(1.+r)/(y+.2)*1.25+vec2(t*.008,0.); q+=vec2(k(q*.7+9.),k(q*.7+4.))*.5; gl_FragColor=vec4(smoothstep(.5,.74,k(q)), smoothstep(.45,.8,k(q+L.xz*.14)), 0., 1.); }`;
function lengviDebesys(o) {
  const C = c => ({ value: new THREE.Color(c) }), L = { value: o.kryptis || SAULES_KRYPTIS }; if (!debesuPav) debesuPav = { P: [0, 1, 2].map(() => paveikslui(DEBESYS.dydis, DEBESYS.dydis, { format: THREE.RGFormat })), med: new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { L: { value: null }, t: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position, 1.); }', fragmentShader: DEBESU_KODAS }), laikas: 0, buvo: 0 };
  const D = debesuPav, u = { a: C(o.virsus), b: C(o.vidurys), c: C(o.apacia), s: C(o.saule), d: C(o.debesis), L, t: { value: 0 }, w: { value: o.be ? .12 : .9 }, A: { value: null }, B: { value: null }, f: { value: 0 } };
  D.u = u; D.med.uniforms.L.value = L.value; LENGVI.push(() => { D.nuo = D.laikas; D.juosta = 0; piesDebesis(0, D.nuo); piesDebesis(1, D.nuo + DEBESYS.kasKiek); });
  return new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 p; uniform vec3 a,b,c,s,d,L; uniform float w, f; uniform sampler2D A, B;
void main(){ vec3 e=normalize(p); float y=max(e.y,0.); vec3 o=mix(c,b,smoothstep(0.,.26,y)); o=mix(o,a,smoothstep(.2,.85,y));
 vec2 q=e.xz/(1.+y)*.5+.5, z=mix(texture2D(A,q).rg, texture2D(B,q).rg, f); o=mix(o,mix(d,b*.62+.2,z.g*.6),z.r*smoothstep(.03,.2,y)*w);
 float l=max(dot(e,L),0.), l2=l*l, l6=l2*l2*l2; o+=s*(l6*.16+pow(l,60.)*.3)+s*smoothstep(.9975,.9985,l); gl_FragColor=vec4(o,1.);
 #include <colorspace_fragment>
}` });
}
function piesDebesis(i, t, juosta = -1) { const D = debesuPav, k = D.P[i], h = DEBESYS.dydis / DEBESYS.juostu; k.scissorTest = true; if (juosta < 0) k.scissor.set(0, 0, DEBESYS.dydis, DEBESYS.dydis); else k.scissor.set(0, juosta * h, DEBESYS.dydis, h); D.med.uniforms.t.value = t; nupiesk(k, visasLapas, D.med); }
function plaukDebesis() {
  const D = debesuPav, T = DEBESYS.kasKiek, dabar = performance.now() / 1000; D.laikas += Math.min(.1, Math.max(0, dabar - D.buvo)); D.buvo = dabar; let f = (D.laikas - D.nuo) / T; // paslėpus žaidimą debesys palaukia
  while (D.juosta < DEBESYS.juostu && D.juosta < f * (DEBESYS.juostu + 1)) piesDebesis(2, D.nuo + 2 * T, D.juosta++);
  if (f >= 1) { D.P.push(D.P.shift()); D.nuo += T; D.juosta = 0; f = Math.max(0, f - 1); } D.u.A.value = D.P[0].texture; D.u.B.value = D.P[1].texture; D.u.f.value = f;
}

// ----- Kalnai telefone: uolas ir sniegą nupiešiame vieną kartą, paskui tik rodome paveikslėlį -----
function kalnuNuotrauka(o) {
  LENGVI.push(() => { const m = o.material, pries = m.onBeforeCompile, raktas = m.customProgramCacheKey(), b = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false, toneMapped: false, depthTest: false, depthWrite: false });
    b.onBeforeCompile = h => { pries(h); h.vertexShader = h.vertexShader.replace('#include <project_vertex>', 'vec4 mvPosition = vec4(0.); gl_Position = vec4(uv * 2. - 1., 0., 1.);'); h.fragmentShader = h.fragmentShader.replace('#include <opaque_fragment>', 'gl_FragColor = vec4(sqrt(diffuseColor.rgb), 1.);'); }; b.customProgramCacheKey = () => raktas + 'nuotrauka';
    if (!kalnuPav) { kalnuPav = paveikslui(4096, 512, { minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true }); kalnuPav.texture.wrapS = THREE.RepeatWrapping; kalnuPav.texture.anisotropy = 2; } nupiesk(kalnuPav, o.geometry, b); b.dispose();
    const l = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: kalnuPav.texture }); l.onBeforeCompile = h => { h.fragmentShader = h.fragmentShader.replace('#include <map_fragment>', 'vec4 zk = texture2D(map, vMapUv); diffuseColor.rgb = zk.rgb * zk.rgb;'); }; l.customProgramCacheKey = () => 'kalnuNuotrauka'; o.material = l; m.dispose(); });
}

// ----- Atspindžiai telefone: matiniams paviršiams (kailiui, sniegui, akmeniui) užtenka 9 skaičių apie aplinkos šviesą, o blizgantys tebeatspindi tikrą dangų -----
const zondas = new THREE.LightProbe(); // jo šviesa naudojama tik vietoj atspindžių, papildomai neapšviečia
if (arTelefone) {
  const C = THREE.ShaderChunk, keisk = (k, a, b) => { if (!C[k].includes(a)) console.warn('taupyk: nerasta vieta ' + k); C[k] = C[k].replace(a, b); };
  keisk('lights_fragment_begin', 'irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );', '');
  keisk('lights_fragment_maps', 'iblIrradiance += getIBLIrradiance( geometryNormal );', `#ifdef USE_LIGHT_PROBES
iblIrradiance += max( vec3( 0. ), getLightProbeIrradiance( lightProbe, geometryNormal ) ) * envMapIntensity;
#else
iblIrradiance += getIBLIrradiance( geometryNormal );
#endif`);
  keisk('lights_fragment_maps', 'radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );', `#ifdef USE_LIGHT_PROBES
if ( material.roughness >= .5 ) radiance += max( vec3( 0. ), getLightProbeIrradiance( lightProbe, normalize( mix( reflect( - geometryViewDir, geometryNormal ), geometryNormal, material.roughness * material.roughness ) ) ) ) * RECIPROCAL_PI * envMapIntensity;
else
#endif
radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );`);
}
function aplinkosSviesa(sc) { // apžiūri dangų į visas puses ir suskaičiuoja, iš kur kiek šviesos
  const N = 24, k = new THREE.WebGLCubeRenderTarget(N, { generateMipmaps: false }), c = new THREE.CubeCamera(.1, 500, k), px = new Uint8Array(N * N * 4), sh = new THREE.SphericalHarmonics3(), b = new Array(9), d = new THREE.Vector3(); c.update(piesejas, sc); let W = 0;
  const K = [(u, v) => [1, v, -u], (u, v) => [-1, v, u], (u, v) => [u, 1, -v], (u, v) => [u, -1, v], (u, v) => [u, v, 1], (u, v) => [-u, v, -1]]; // kur žiūri kiekvienas vaizdo taškas
  for (let s = 0; s < 6; s++) { piesejas.readRenderTargetPixels(k, 0, 0, N, N, px, s); for (let i = 0; i < N * N; i++) { const u = -1 + (i % N + .5) * 2 / N, v = 1 - (Math.floor(i / N) + .5) * 2 / N, q = 1 + u * u + v * v, w = 4 / (Math.sqrt(q) * q); W += w; d.set(...K[s](u, v)).normalize(); THREE.SphericalHarmonics3.getBasisAt(d, b); for (let j = 0; j < 9; j++) { const e = sh.coefficients[j], g = b[j] * w / 255; e.x += px[i * 4] * g; e.y += px[i * 4 + 1] * g; e.z += px[i * 4 + 2] * g; } } }
  k.dispose(); return sh.scale(4 * Math.PI / W);
}
