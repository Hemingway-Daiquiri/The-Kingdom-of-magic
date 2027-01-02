// Vėjo karalystė – tikras dangus: viskas iš debesų. Vienur giedra ir pūkiniai debesys, kitur lyja, dar kitur – audra su žaibais.
const ORU_VIETOS = { // kur koks oras: vidurys ir dydis metrais
  lietus: { x: -36, z: -24, r: 23 },
  audra: { x: 37, z: -25, r: 23 }
};
const ZAIBAI = { kas: [4, 9], sviecia: .5, garsas: .5 }; // kas kiek sekundžių žaibuoja, kiek sekundžių šviečia, kaip garsiai griaudžia
let orai = null;
const oroStiprumas = (k, x, z) => { const o = ORU_VIETOS[k]; return 1 - sklandu((Math.hypot(x - o.x, z - o.z) - o.r * .62) / (o.r * .5)); };
const orasCiaPat = (x, z) => oroStiprumas('audra', x, z) > .5 ? 2 : oroStiprumas('lietus', x, z) > .5 ? 1 : 0; // 0 – giedra, 1 – lietus, 2 – audra

// Debesies paviršius: minkšti burbulai, švytintys kraštai, melsva apačia
RASTAI.pukai = (u, v) => { const B = P => { const [a] = lasteles(u, v, P); return Math.sqrt(Math.max(0, 1 - a * a * 1.5)); }, h = B(5) + B(11) * .5 + B(25) * .2, f = pfb(u, v, 4, 4); return [h * 1.1 + f * .25, .3 + h * .085 + (f - .47) * .12, .5]; };
RASTAI.kauburiai = (u, v) => { // dideli minkšti kauburiai be aštrių siūlių – debesies žemei
  const B = (P, s) => { const L = lastLentele(P), x = u * P, y = v * P, i = Math.floor(x), j = Math.floor(y); let m = 0; for (let q = -1; q < 2; q++) for (let w = -1; w < 2; w++) { const k = (((j + w) % P + P) % P * P + ((i + q) % P + P) % P) * 2, X = i + q + .5 + (L[k] - .5) * .85 - x, Y = j + w + .5 + (L[k + 1] - .5) * .85 - y; m += Math.exp(-(X * X + Y * Y) * s); } return m; };
  const h = Math.min(1.25, B(4, 4.5)) + B(10, 4) * .22, f = pfb(u, v, 8, 4); return [h * 1.5 + f * .35, .27 + h * .14 + (f - .47) * .16, .5]; };
function debesiesMedziaga(spalva, { rastas = 'pukai', t = .32, n = .55, kietas = 0, zeme = 0, ...kita } = {}) {
  const m = tikra(rastas, { spalva, vertexColors: true, t, n, zeme, a: .6, roughness: 1, envMapIntensity: .55, kr: 0xffffff, ks: .22, ...kita }), pries = m.onBeforeCompile;
  m.onBeforeCompile = s => { pries(s); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float ze = saturate(dot(normalize(vNormal), normalize(vViewPosition))); vec3 zu = inverseTransformDirection(normal, viewMatrix);
outgoingLight = mix(outgoingLight * vec3(.56, .66, .93) + diffuseColor.rgb * vec3(.07, .1, .2), outgoingLight, smoothstep(-.75, .75, zu.y)); outgoingLight += diffuseColor.rgb * pow(1. - ze, 2.5) * .22;
#include <opaque_fragment>`).replace('#include <dithering_fragment>', `#include <dithering_fragment>${kietas ? '' : '\ngl_FragColor.a = smoothstep(.02, .42, ze + (zA.b - .45) * .9);'}`); };
  if (!kietas) m.alphaToCoverage = true; m.customProgramCacheKey = () => 'debesis' + !!kietas + !!zeme; return m; // minkšti kraštai
}

// Figūros iš debesų
const debesuKalnas = () => nulipdyk('debesuKalnas', () => { const a = atsitiktinis(61), F = [elips(0, 0, .6, 0, 1.15, .75, 1.05, 0xffffff, .1), elips(0, 0, 1.5, 0, .75, .9, .7, 0xffffff, .1)], R = (n, y, q, r) => { for (let i = 0; i < n; i++) { const k = i / n * 6.2832 + y * 2, d = q * (.85 + a() * .3), s = r * (.8 + a() * .4); F.push(elips(0, Math.cos(k) * d, y + (a() - .5) * .25, Math.sin(k) * d, s, s * .9, s, 0xffffff, .045)); } }; R(9, .32, 1.35, .58); R(8, .85, 1.1, .5); R(7, 1.4, .8, .48); R(5, 1.95, .55, .45); R(4, 2.4, .3, .4); F.push(elips(0, .05, 2.75, 0, .4, .38, .4, 0xffffff, .05)); return lipdyk(F, [0], .115, [[0, -.2, 0, 1.7, 0xa9bdf0, .75]]); });
const debesuMedis = n => nulipdyk('debesuMedis' + n, () => { // 0 – apvalus, 1 – kaip eglė, 2 – platus kaip audros debesies viršūnė
  const a = atsitiktinis(33 + n * 7), K = 0xc3d1f6, F = [], P = (x, y, z, r) => F.push(elips(0, x, y, z, r, r * .88, r, 0xffffff, .05)); for (let i = 0; i < 7; i++) { const k = i * 1.9; F.push(elips(0, Math.cos(k) * .09, i * .36, Math.sin(k) * .09, .27 - i * .012, .27, .27 - i * .012, K, .07)); } for (let i = 0; i < 5; i++) F.push(elips(0, Math.cos(i * 1.257) * .34, .02, Math.sin(i * 1.257) * .34, .24, .18, .24, 0xe6ecfc, .06)); // kamienas – susisukęs debesėlis
  const Z = (k, y, d, r, s = 0) => { for (let i = 0; i < k; i++) { const q = i / k * 6.2832 + s; P(Math.cos(q) * d, y + (a() - .5) * .2, Math.sin(q) * d, r * (.85 + a() * .3)); } };
  if (n === 0) { P(0, 3.1, 0, .95); Z(7, 2.7, .85, .55); Z(6, 3.3, .8, .55, .5); Z(4, 3.85, .42, .5, .2); } else if (n === 1) { Z(8, 1.75, .95, .46); P(0, 1.9, 0, .8); Z(6, 2.55, .66, .42, .4); P(0, 2.7, 0, .6); Z(5, 3.3, .42, .36, .1); P(0, 3.4, 0, .45); P(0, 3.95, 0, .36); P(.03, 4.35, 0, .2); } else { Z(5, 2.5, .4, .42); Z(11, 3, 1.25, .42); Z(7, 3.1, .7, .5, .3); P(0, 3.25, 0, .62); Z(4, 3.5, .35, .36, .6); }
  return lipdyk(F, [0], .11, [[0, n === 1 ? 1.3 : 2.1, 0, .9, 0xb4c6f4, .6]]); });
const debesuGele = () => nulipdyk('debesuGele', () => lipdyk([kaps(0, [0, -.1, 0], [.03, .3, 0], .03, .024, 0xbccdf6, .02), kaps(0, [.03, .3, 0], [0, .62, 0], .024, .022, 0xbccdf6, .02), elips(0, .1, .2, .02, .1, .05, .06, 0xd5e0fb, .02), elips(0, -.07, .3, .02, .09, .045, .055, 0xd5e0fb, .02), ...[0, 1, 2, 3, 4].map(i => elips(0, Math.cos(i * 1.2566) * .125, .68, Math.sin(i * 1.2566) * .125, .088, .07, .088, 0xffffff, .012)), elips(0, 0, .71, 0, .065, .06, .065, 0xffe08a, .01)], [0], .046));
const debesuKolona = () => nulipdyk('debesuKolona', () => lipdyk([...Array.from({ length: 8 }, (_, i) => elips(0, Math.cos(i * 2.2) * .07, i * .3, Math.sin(i * 2.2) * .07, .3, .26, .3, 0xffffff, .05)), ...[0, 2.25].flatMap(y => [0, 1, 2, 3, 4, 5].map(i => elips(0, Math.cos(i * 1.047) * .3, y, Math.sin(i * 1.047) * .3, .2, .17, .2, 0xffffff, .04)))], [0], .08));
const debesuPagalve = () => nulipdyk('debesuPagalve', () => { // platus pūkų lopas ant žemės, į kurį švelniai įsminga kojos
  const f = new THREE.IcosahedronGeometry(1, 2), p0 = f.attributes.position, V = [], a = atsitiktinis(19), S = []; for (let i = 0; i < p0.count; i += 3) if (Math.max(p0.getY(i), p0.getY(i + 1), p0.getY(i + 2)) > .1) for (let j = i; j < i + 3; j++) V.push(p0.getX(j), p0.getY(j), p0.getZ(j));
  const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); h.setAttribute('normal', new THREE.Float32BufferAttribute(V, 3)); h.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(V.length / 3 * 2), 2)); const C = []; for (let i = 1; i < V.length; i += 3) { const k = sklandu((V[i] - .05) / .75); C.push(.66 + .34 * k, .74 + .26 * k, .95 + .05 * k); } h.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  for (let i = 0; i < 9; i++) { const k = i * 2.4, d = Math.sqrt(i) * .5, R = (.78 - i * .035) * (.85 + a() * .3); S.push([h, [Math.cos(k) * d, 0, Math.sin(k) * d], [R, R * (.62 - d * .12), R]]); } return suliek(S); });
const tolimasKalnas = () => nulipdyk('tolimasKalnas', () => { // tolumai – tie patys kamuoliai, tik daug lengvesni
  const f = new THREE.IcosahedronGeometry(1, 2), p = f.attributes.position, N = f.attributes.normal, a = atsitiktinis(77), S = []; f.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.count * 3).fill(1), 3)); for (let i = 0; i < p.count; i++) N.setXYZ(i, p.getX(i), p.getY(i), p.getZ(i));
  for (const [n, y, q, r] of [[9, .3, 1.35, .62], [7, .9, 1, .58], [6, 1.5, .7, .52], [4, 2.05, .42, .5], [1, 2.55, 0, .5]]) for (let i = 0; i < n; i++) { const k = i / n * 6.2832 + y * 2, d = q * (.85 + a() * .3), R = r * (.85 + a() * .35); S.push([f, [Math.cos(k) * d, y + (a() - .5) * .25, Math.sin(k) * d], [R, R * .92, R]]); } return suliek(S); });

// Lietus: lašų brūkšneliai krinta nuo debesų
function kurkLietu(g, { x, z, r }, kiek, spalva) {
  const a = atsitiktinis(Math.round(r * 7 + Math.abs(x))), P = [], G = []; for (let i = 0; i < kiek; i++) { const k = a() * 6.2832, d = Math.sqrt(a()) * r * .85, q = [x + Math.cos(k) * d, a(), z + Math.sin(k) * d]; P.push(...q, ...q); G.push(0, 1); }
  const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); f.setAttribute('galas', new THREE.Float32BufferAttribute(G, 1));
  const o = new THREE.LineSegments(f, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: BANGOS, c: { value: new THREE.Color(spalva) } }, vertexShader: 'attribute float galas; uniform float t; varying float a; void main(){ vec3 p = position; float h = fract(position.y - t * (.75 + fract(position.x * 7.) * .2)); p.y = h * 21. + galas * .75; p.x += galas * .1; a = (.25 + galas * .5) * smoothstep(0., .08, h) * smoothstep(1., .9, h); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }', fragmentShader: 'uniform vec3 c; varying float a; void main(){ gl_FragColor = vec4(c, a);\n#include <colorspace_fragment>\n}' })); o.frustumCulled = false; o.renderOrder = 4; g.add(o);
}
function kurkVaivorykste(g) { // ten, kur lietus susitinka su saule
  const o = new THREE.Mesh(new THREE.RingGeometry(27, 32, 72, 1, 0, Math.PI), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec3 p; void main(){ float k = (length(p.xy) - 27.) / 5.; vec3 c = .55 + .45 * cos(6.2832 * (k * .8 + vec3(.2, .53, .87))); gl_FragColor = vec4(c, .5 * smoothstep(0., .18, k) * smoothstep(1., .82, k) * smoothstep(0., 9., p.y));\n#include <colorspace_fragment>\n}' }));
  o.position.set(-44, -2, -46); o.rotation.y = Math.atan2(44, 46); o.renderOrder = 2; g.add(o);
}

// Žaibai ir griaustinis
function kurkZaiba() { // laužyta šviesos juosta nuo debesies iki žemės
  const P = [], id = [], n = [[0, 21, 0]]; for (let i = 1; i <= 9; i++) n.push([(Math.random() - .5) * 4 * (1 - i / 11), 21 - i * 2.35, (Math.random() - .5) * 4 * (1 - i / 11)]); const J = (A, B, r, e) => { for (const [u, v] of [[1, 0], [0, 1]]) { const c = P.length / 3; P.push(A[0] - r * u, A[1], A[2] - r * v, A[0] + r * u, A[1], A[2] + r * v, B[0] - e * u, B[1], B[2] - e * v, B[0] + e * u, B[1], B[2] + e * v); id.push(c, c + 1, c + 2, c + 1, c + 3, c + 2); } };
  for (let i = 0; i < 9; i++) J(n[i], n[i + 1], .2 - i * .012, .19 - i * .012); for (const i of [3, 5, 6]) { let A = n[i]; const k = Math.random() * 6.28; for (let j = 0; j < 3; j++) { const B = [A[0] + Math.cos(k) * 1.5 + Math.random() - .5, A[1] - 1.3, A[2] + Math.sin(k) * 1.5 + Math.random() - .5]; J(A, B, .09 - j * .025, .065 - j * .025); A = B; } }
  const f = new THREE.BufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); f.setIndex(id); return f;
}
function griaustinis(toli) { // kuo toliau trenkė, tuo vėliau ir tyliau girdisi
  if (!garsasOn || !vyksta) return; const s = ZAIBAI.garsas * Math.max(0, 1 - toli / 75); if (s < .03) return;
  try { ga = ga || new (window.AudioContext || window.webkitAudioContext)(); if (ga.state === 'suspended') { if (!garsasMiega) return; ga.resume(); } const il = 2.6, N = Math.floor(ga.sampleRate * il), b = ga.createBuffer(1, N, ga.sampleRate), d = b.getChannelData(0); let v = 0; for (let i = 0; i < N; i++) { const q = i / N; v = v * .985 + (Math.random() * 2 - 1) * .15; d[i] = v * (1 - q) ** 2 * (.55 + .45 * Math.sin(q * 34 + Math.sin(q * 11) * 3)) * Math.min(1, q * 60); }
    const o = ga.createBufferSource(), f = ga.createBiquadFilter(), k = ga.createGain(); o.buffer = b; f.type = 'lowpass'; f.frequency.value = 130 + s * 500; k.gain.value = s * 1.6; o.connect(f).connect(k).connect(ga.destination); o.start(ga.currentTime + toli / 70);
  } catch (e) { /* be garso irgi galima žaisti */ }
}
function rodykOrus() {
  if (!orai || orai.grupe !== pasaulis.grupe) { orai = null; return; } const o = orai, v = zaidejas.kas, A = ORU_VIETOS.audra, w = Math.max(oroStiprumas('audra', v.x, v.z), oroStiprumas('lietus', v.x, v.z) * .6);
  const dt = Math.min(.1, Math.max(0, laikas - (o.buvo ?? laikas))); o.buvo = laikas; o.tamsu += (w - o.tamsu) * Math.min(1, dt * 1.5);
  o.laukia -= dt; if (o.laukia <= 0) { o.laukia = ZAIBAI.kas[0] + Math.random() * (ZAIBAI.kas[1] - ZAIBAI.kas[0]); o.sviesa = 1; const k = Math.random() * 6.28, d = Math.sqrt(Math.random()) * A.r * .75, x = A.x + Math.cos(k) * d, z = A.z + Math.sin(k) * d; o.zaibas.geometry.dispose(); o.zaibas.geometry = kurkZaiba(); o.zaibas.position.set(x, zemesAukstis(x, z), z); griaustinis(Math.hypot(v.x - x, v.z - z)); }
  o.sviesa = Math.max(0, o.sviesa - dt / ZAIBAI.sviecia); const s = o.sviesa ** 1.5; o.zaibas.visible = s > .02; o.zaibas.material.opacity = Math.min(1, s * 1.6); for (const m of o.tamsus) m.emissiveIntensity = s * .5; // debesys nušvinta švelniai, be mirgėjimo
  saule.intensity = o.saule * (1 - o.tamsu * .5); dangausSviesa.intensity = o.dangus * (1 - o.tamsu * .22);
}

function kurkDebesuZeme(g, vietos) {
  dangusIrRukas(g, 'vejas'); const R = SKAICIAI.pasaulioDydis, a = atsitiktinis(5), maz = telefonas, D = new THREE.Object3D();
  const laukai = nulipdyk('zemeApacioje', () => paveikslas(512, 512, (t, w) => { const d = t.createImageData(w, w); for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { const f = kalvos(x * .018, y * .018, 4), k = (y * w + x) * 4, [A, B, C] = f < .44 ? [58, 118, 186] : f < .47 ? [214, 204, 156] : f < .6 ? [112, 160, 92] : [78, 124, 74]; d.data[k] = A; d.data[k + 1] = B; d.data[k + 2] = C; d.data[k + 3] = 255; } t.putImageData(d, 0, 0); })); laukai.wrapS = laukai.wrapT = THREE.RepeatWrapping;
  const jura = new THREE.Mesh(new THREE.CircleGeometry(230, 48).rotateX(-1.5708), new THREE.MeshLambertMaterial({ map: laukai })); jura.position.y = -80; g.add(jura); pasaulis.jura = jura; // žemė su ežerais giliai apačioje
  // Tolimi minkšti debesys: kraštas, žemiau mūsų ir aukštai danguje
  kamuoliai(g, Array.from({ length: maz ? 45 : 80 }, () => { const k = a() * 6.2832, r = 92 + Math.sqrt(a()) * 105; return { x: Math.cos(k) * r, y: -16 - a() * 30, z: Math.sin(k) * r, d: 10 + a() * 14 }; }), { op: .85, plaukia: 5 });
  kamuoliai(g, Array.from({ length: maz ? 60 : 90 }, (_, i) => { const k = i / (maz ? 60 : 90) * 6.2832 + a() * .05, e = i % 3, r = R + [2, 5.5, 8][e]; return { x: Math.cos(k) * r, y: [-1.6, -4.5, -8][e] + a() * 1.2, z: Math.sin(k) * r, d: 4.6 + e * 1.3 + a() * 1.5 }; }), { op: .95, plaukia: .6 });
  kamuoliai(g, Array.from({ length: 18 }, (_, i) => ({ x: Math.cos(i * 1.7) * (24 + i * 4), y: 24 + i % 5 * 3, z: Math.sin(i * 1.7) * (24 + i * 4), d: 5 + i % 4 * 2 })), { op: .75, plaukia: 9 });
  // Medžiagos: giedros, lietaus ir audros debesys
  const M = [debesiesMedziaga(0xf1f4ff), debesiesMedziaga(0xa3b1d4), debesiesMedziaga(0x656d98, { emissive: 0xaab8ff, emissiveIntensity: 0 })], oras = L => [0, 1, 2].map(n => L.filter(t => orasCiaPat(t.x, t.z) === n)), sodink3 = (L, f, y) => oras(L).forEach((q, n) => q.length && daug(q, f, M[n], y, false));
  // Debesies „žemė“: apskrita, spalva priklauso nuo oro
  const zm = debesiesMedziaga(0xffffff, { rastas: 'kauburiai', t: .075, n: .8, kietas: 1, zeme: 1, emissive: 0xaab8ff, emissiveIntensity: 0 }), zeme = kurkZeme(g, 0xbdd2fb, 0x93b4f2, 0xe6eefe, zm, { krantas: 0xf4f7ff, banga: .24 }), P = zeme.geometry.attributes.position, S = zeme.geometry.attributes.color, I = zeme.geometry.index.array, L = [], c1 = new THREE.Color(), roz = new THREE.Color(0xffd5df), gel = new THREE.Color(0xffe9c4), lie = new THREE.Color(0x8f9fc8), aud = new THREE.Color(0x565e8c);
  for (let i = 0; i < I.length; i += 3) if (Math.hypot(P.getX(I[i]), P.getZ(I[i])) < R + 8) L.push(I[i], I[i + 1], I[i + 2]); zeme.geometry.setIndex(L);
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); c1.fromBufferAttribute(S, i).lerp(roz, riboj((kalvos(x * .045 + 3, z * .045, 3) - .48) * 3.2, 0, .6)).lerp(gel, riboj((kalvos(x * .05 + 30, z * .05 + 9, 3) - .52) * 3, 0, .5)).lerp(lie, oroStiprumas('lietus', x, z) * .85).lerp(aud, oroStiprumas('audra', x, z) * .9); S.setXYZ(i, c1.r, c1.g, c1.b); }
  // Kalnai iš debesų, medžiai, krūmai ir gėlės
  const kaln = vietos(maz ? 8 : 10, 3.1), m = vietos(44, .6), kr = vietos(maz ? 26 : 38, .7), ge = vietos(110, 0), sk = vietos(maz ? 9 : 12, 1.9).filter(t => !orasCiaPat(t.x, t.z));
  sodink3(kaln.map((t, i) => ({ ...t, d: t.d * 1.95, h: 1.05 + i * 7 % 4 * .16 })), debesuKalnas(), -.5); m.forEach((t, i) => t.h = .9 + i % 5 * .08);
  const giedra = m.filter(t => !orasCiaPat(t.x, t.z)), ats = [0xffdbe8, 0xe3d6ff, 0xfff0d0, 0xf4f7ff].map(c => debesiesMedziaga(c)); for (let n = 0; n < 4; n++) { const q = giedra.filter((_, i) => i % 4 === n); if (q.length) daug(q, debesuMedis(n % 3), ats[n], -.05, false); } [1, 2].forEach(n => { const q = m.filter(t => orasCiaPat(t.x, t.z) === n); if (q.length) daug(q, debesuMedis(n === 2 ? 2 : 0), M[n], -.05, false); });
  const kg = kr.filter(t => !orasCiaPat(t.x, t.z)); for (const n of [0, 1]) daug(kg.filter((_, i) => i % 2 === n), debesuKauburys(), ats[n * 3], .12, false); sodink3(kr.filter(t => orasCiaPat(t.x, t.z)), debesuKauburys(), .12);
  const gl = [...ge, ...pazersk(maz ? 60 : 110, 29, 58, 0)]; [0xffb9d4, 0xc9b2ff, 0xffffff].forEach((c, n) => daug(gl.filter((_, i) => i % 4 === n), debesuGele(), debesiesMedziaga(c, { t: 1, n: .2, kietas: 1 }), 0, false)); daug(gl.filter((_, i) => i % 4 === 3), pienesPukas(), stiebuMedziaga(), 0, false);
  const pag = pazersk(maz ? 130 : 240, 54, undefined, 0).map(t => ({ ...t, d: t.d * 1.45, h: .95 })); [0, 1, 2].forEach(n => { const q = pag.filter(t => orasCiaPat(t.x, t.z) === n); if (!n) { daug(q.filter((_, i) => i % 3), debesuPagalve(), M[0], -.06, false); daug(q.filter((_, i) => i % 3 === 0), debesuPagalve(), ats[0], -.06, false); } else if (q.length) daug(q, debesuPagalve(), M[n], -.06, false); }); // pūkuota žemė
  // Langai debesyje: pro juos matyti žemė giliai apačioje
  const lv = [], lr = [], li = []; for (const t of sk) { const Q = t.d * 1.95, b = lv.length / 3; for (let e = 0; e <= 3; e++) for (let i = 0; i < 24; i++) { const k = i / 24 * 6.2832, q = Q * e / 3 * (1 + Math.sin(k * 3 + t.r) * .12), x = t.x + Math.cos(k) * q, z = t.z + Math.sin(k) * q; lv.push(x, zemesAukstis(x, z) + .22, z); lr.push(e / 3); if (e < 3) { const c = b + e * 24 + i, n = b + e * 24 + (i + 1) % 24; li.push(c, n, c + 24, n, n + 24, c + 24); } } }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lv, 3)); lg.setAttribute('krastas', new THREE.Float32BufferAttribute(lr, 1)); lg.setIndex(li);
  const langas = new THREE.Mesh(lg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { z: { value: laukai }, t: BANGOS }, vertexShader: 'attribute float krastas; varying float k; varying vec3 p; void main(){ k = krastas; p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform sampler2D z; uniform float t; varying float k; varying vec3 p; void main(){ vec3 d = normalize(p - cameraPosition); vec2 q = p.xz + d.xz * (80. / max(.12, -d.y)); vec3 c = texture2D(z, q / 230. + .5 + t * .0006).rgb; c = mix(c, vec3(.42, .68, .95), .38); c = mix(c, vec3(.8, .89, 1.), smoothstep(.35, 1., k) * .7); gl_FragColor = vec4(c, smoothstep(1., .72, k));\n#include <colorspace_fragment>\n}' })); g.add(langas);
  daug(sk.flatMap(t => Array.from({ length: 11 }, (_, i) => { const k = i / 11 * 6.2832 + t.r, q = t.d * 2.05 * (1 + Math.sin(k * 3 + t.r) * .12); return { x: t.x + Math.cos(k) * q, z: t.z + Math.sin(k) * q, d: t.d * (.42 + i % 3 * .09), r: k * 2, h: .8 }; })), debesuKauburys(), M[0], .12, false); // purūs langų kraštai
  // Tolimi debesų kalnai ir salos aplink; virš lietaus ir audros kabo tamsūs debesys
  const ore = (T, f, med) => { const o = new THREE.InstancedMesh(f, med, T.length); T.forEach((t, i) => { D.position.set(t.x, t.y, t.z); D.scale.set(t.d, t.d * (t.h || 1), t.d); D.rotation.y = t.r || i * 1.3; D.updateMatrix(); o.setMatrixAt(i, D.matrix); }); o.frustumCulled = false; g.add(o); };
  const toli = debesiesMedziaga(0xf1f4ff, { t: .1 }); ore(Array.from({ length: 13 }, (_, i) => { const k = i / 13 * 6.2832 + .3, r = 98 + i * 37 % 45; return { x: Math.cos(k) * r, z: Math.sin(k) * r, y: -20 + i * 11 % 14, d: 9 + i * 5 % 8, h: 1 + i % 3 * .2 }; }), tolimasKalnas(), toli);
  ['lietus', 'audra'].forEach((k, n) => { const o = ORU_VIETOS[k]; ore(Array.from({ length: 7 }, (_, i) => { const q = i * 2.4, r = Math.sqrt(i / 7) * o.r * .85; return { x: o.x + Math.cos(q) * r, z: o.z + Math.sin(q) * r, y: 22 + i % 3 * 1.5, d: 7 + i % 3 * 1.2, h: .62 }; }), debesuKauburys(), M[n + 1]); kurkLietu(g, o, maz ? 260 : 520, n ? 0xaebcf0 : 0xdfeaff); });
  kurkVaivorykste(g); kibirkstys(g, maz ? 40 : 80, 0xffffff, { dydis: .5, greitis: .3 });
  const zaibas = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xf4f0ff, transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); zaibas.visible = false; zaibas.frustumCulled = false; zaibas.renderOrder = 5; g.add(zaibas);
  const O = ORAI.vejas; orai = { grupe: g, zaibas, tamsus: [M[2]], laukia: 3, sviesa: 0, tamsu: 0, saule: O.saule[1], dangus: O.sviesa[2] };
}
