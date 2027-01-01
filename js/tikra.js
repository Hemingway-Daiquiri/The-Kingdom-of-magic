// Tikroviški paviršiai: žvynai, audinys, oda, kailis, sniegas, uola ir ledas. Raštai sukuriami čia pat, be paveikslėlių failų.
const ptr = (x, y, P) => { const h = (a, b) => { const s = Math.sin(((a % P) + P) % P * 127.1 + ((b % P) + P) % P * 311.7 + P) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; }; // triukšmas, kuris kartojasi be siūlės
const pfb = (u, v, P, n) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += ptr(u * P, v * P, P) * a; P *= 2; a *= .5; } return s; };
const lasteles = (u, v, P) => { let a = 9, b = 9, id = 0; const x = u * P, y = v * P, i = Math.floor(x), j = Math.floor(y); for (let q = -1; q < 2; q++) for (let w = -1; w < 2; w++) { const m = ((i + q) % P + P) % P, n = ((j + w) % P + P) % P, r = Math.sin(m * 127.1 + n * 311.7) * 43758.5453, t = Math.sin(m * 269.5 + n * 183.3) * 43758.5453, d = Math.hypot(i + q + .5 + (r - Math.floor(r) - .5) * .85 - x, j + w + .5 + (t - Math.floor(t) - .5) * .85 - y); if (d < a) { b = a; a = d; id = r - Math.floor(r); } else if (d < b) b = d; } return [a, b, id]; };
const RASTAI = { // (u, v) → [aukštis, šviesumas, blizgumas]
  zvynai: (u, v) => { const N = 9, x = u * N, y = v * N * 1.0; let g = [0, .2, .3]; for (let j = Math.floor(y) + 1; j >= Math.floor(y) - 2; j--) { const o = ((j % 2) + 2) % 2 * .5, i = Math.floor(x - o), dx = x - o - i - .5, dy = y - j, r = Math.hypot(dx * 1.12, (dy - .45) * .72); if (dy >= -.1 && r < .62) { const id = Math.sin((((i % N) + N) % N) * 12.9 + (((j % N) + N) % N) * 78.2) * 43758.5, t = id - Math.floor(id), kr = 1 - sklandu((r - .42) / .2); g = [.25 + kr * .5 + dy * .28 - Math.abs(dx) * .22, .3 + kr * .22 + t * .12 - Math.abs(dx) * .1, .35 + t * .25]; } } return g; },
  audinys: (u, v) => { const N = 44, x = u * N, y = v * N, a = Math.abs(Math.sin(x * Math.PI)), b = Math.abs(Math.sin(y * Math.PI)), p = (Math.floor(x) + Math.floor(y)) % 2, h = p ? a * (.6 + .4 * b) : b * (.6 + .4 * a), f = pfb(u, v, 6, 4); return [h * .5 + f * .9 + ptr(u * 128, v * 128, 128) * .2, .34 + h * .16 + (f - .5) * .5 + ptr(u * 90, v * 90, 90) * .12, .5]; },
  oda: (u, v) => { const [a, b] = lasteles(u, v, 34), f = pfb(u, v, 8, 4); return [Math.min(1, (b - a) * 2) * .35 + f * .4, .44 + (f - .47) * .35, .5]; },
  odine: (u, v) => { const [a, b] = lasteles(u + pfb(u, v, 5, 2) * .05, v, 22), f = pfb(u, v, 4, 4); return [Math.min(1, (b - a) * 3.2) * .5 + f * .9, .36 + Math.min(1, (b - a) * 3) * .12 + (f - .5) * .5, f]; },
  kailis: (u, v) => { const s = ptr(u * 70, v * 7 + ptr(u * 9, v * 9, 9) * 1.3, 70) * .6 + ptr(u * 140, v * 12, 140) * .4, f = pfb(u, v, 5, 3); return [s * .8 + f * .6, .26 + s * .4 + (f - .45) * .3, .4]; },
  sniegas: (u, v) => { const f = pfb(u, v, 5, 6), g = ptr(u * 120, v * 120, 120), w = pfb(u + f * .12, v, 3, 2); return [f * 1.1 + g * .1 + Math.sin((v * 9 + w * 2.6) * 6.2832) * .045, .46 + (f - .48) * .22 + (g - .5) * .05, .5]; },
  uola: (u, v) => { const f = 1 - Math.abs(pfb(u, v, 4, 6) * 2 - .96) * 2.2, [a, b] = lasteles(u + pfb(u, v, 6, 3) * .1, v + f * .03, 6), t = sklandu((b - a) * 7); return [f * .8 + t * .7 + ptr(u * 90, v * 90, 90) * .16, .22 + f * .18 + t * .14 + pfb(v, u, 9, 3) * .14, .5]; },
  ledas: (u, v) => { const q = pfb(u, v, 4, 4), [a, b] = lasteles(u + q * .16, v + q * .1, 5), [c, d] = lasteles(u - q * .1, v + q * .12, 13), t = 1 - sklandu((b - a) * 16), s = (1 - sklandu((d - c) * 13)) * sklandu((q - .42) * 7); return [.5 - t * .25 + q * .3, .36 + t * .42 + s * .22 + (q - .48) * .55, .2 + q * .5]; }
};
const detale = (vardas, N = 256) => nulipdyk('R' + vardas, () => { // raštas → paviršiaus nelygumai
  const H = new Float32Array(N * N), d = new Uint8Array(N * N * 4), q = { zvynai: 15, audinys: 5, oda: 5, odine: 7, kailis: 6, sniegas: 16, uola: 10, ledas: 4 }[vardas]; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const [h, a, r] = RASTAI[vardas](i / N, j / N), k = j * N + i; H[k] = h; d[k * 4 + 2] = riboj(a, 0, 1) * 255; d[k * 4 + 3] = riboj(r, 0, 1) * 255; }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, a = (H[j * N + (i + 1) % N] - H[j * N + (i + N - 1) % N]) * q / 2, b = (H[(j + 1) % N * N + i] - H[(j + N - 1) % N * N + i]) * q / 2; d[k * 4] = riboj(.5 - a * .5, 0, 1) * 255; d[k * 4 + 1] = riboj(.5 - b * .5, 0, 1) * 255; }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
});
// Medžiaga su raštu. t – kiek kartų raštas telpa į metrą, n – nelygumai, a – dėmėtumas, sn – kiek apsnigta, dyd – raštas nesitempia su forma, lygis – tik iš viršaus
function tikra(rastas, { spalva = 0xffffff, t = 1, n = 1, a = 1, sn = 0, dyd = 0, kr = 0x9fc8f0, ks = .12, per = 0, ...kita } = {}) {
  const m = svelni(spalva, { kr, ks, roughness: .75, envMapIntensity: .6, ...kita }), senas = m.onBeforeCompile;
  m.onBeforeCompile = s => { senas(s); Object.assign(s.uniforms, { zT: { value: detale(rastas) }, zK: { value: new THREE.Vector4(t, n, a, sn) }, zR: { value: per } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 zP, zN; varying mat3 zM;').replace('#include <begin_vertex>', `#include <begin_vertex>
zP = position; zN = normal; mat3 zb = mat3(1.);
#ifdef USE_SKINNING
zb = mat3(skinMatrix);
#endif
#ifdef USE_INSTANCING
zb = mat3(instanceMatrix) * zb; zP += fract(instanceMatrix[3].xyz * .37) * 3.;
#endif
${dyd ? 'vec3 zs = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)); zP = position * zs; zN = normalize(normal / zs);' : ''}
zM = normalMatrix * zb; zM /= max(1e-4, length(zM[1]));`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 zP, zN; varying mat3 zM; uniform sampler2D zT; uniform vec4 zK; uniform float zR; vec4 zA; vec3 zD; float zS;').replace('#include <color_fragment>', `#include <color_fragment>
vec3 zw = pow(abs(normalize(zN)), vec3(5.)); zw /= zw.x + zw.y + zw.z; vec3 zq = zP * zK.x; vec4 zx = texture2D(zT, zq.yz), zy = texture2D(zT, zq.xz), zz = texture2D(zT, zq.xy);
zA = zx * zw.x + zy * zw.y + zz * zw.z; zD = zw.x * vec3(0., zx.xy * 2. - 1.) + zw.y * vec3(zy.x * 2. - 1., 0., zy.y * 2. - 1.) + zw.z * vec3(zz.xy * 2. - 1., 0.); zS = 0.;
diffuseColor.rgb *= mix(vec3(1.), vec3(zA.b * 2.2), zK.z);`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (zA.a - .5) * .35 * zK.z, .05, 1.);').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
${sn ? 'vec3 zg = inverseTransformDirection(normal, viewMatrix); zS = smoothstep(.0, .22, zg.y - 1. + zK.w + (zA.b - .4) * .7); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .92, 1.), zS); roughnessFactor = mix(roughnessFactor, .9, zS);' : ''}
normal = normalize(normal + zM * zD * zK.y * (1. - zS * .6));`).replace('#include <opaque_fragment>', `${per ? 'outgoingLight += diffuseColor.rgb * vec3(.35, .75, 1.) * zR * pow(saturate(1. - abs(dot(normal, normalize(vViewPosition)))), 1.5);' : ''}\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'tikra' + !!sn + !!dyd + !!per; return m;
}

// ----- Kailis: daug plonų sluoksnių su plaukeliais -----
const KAILIAI = [];
function kailiuk(g, kaulai, geo, { ilgis = .07, sluoksniu = 9, tankis = 46, svyra = .5, spalva = 0xffffff, minkstas = 1, toli = 15 } = {}) {
  if (matchMedia('(pointer: coarse)').matches) sluoksniu = Math.ceil(sluoksniu * .6); const sk = new THREE.Skeleton(kaulai), ob = []; g.updateMatrixWorld(true); // telefone plaukelių sluoksnių mažiau
  for (let i = 1; i <= sluoksniu; i++) { const s = i / sluoksniu, m = new THREE.MeshStandardMaterial({ color: spalva, vertexColors: true, roughness: .9, envMapIntensity: .55 });
    m.onBeforeCompile = h => { h.uniforms.zs = { value: new THREE.Vector4(s, ilgis, tankis, svyra) };
      h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 zP, zN; uniform vec4 zs;').replace('#include <begin_vertex>', '#include <begin_vertex>\nzP = position; zN = normal; transformed += normalize(normal + vec3(0., -zs.w * zs.x, -zs.w * .8 * zs.x)) * zs.y * zs.x;');
      h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 zP, zN; uniform vec4 zs; float zh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }').replace('#include <color_fragment>', `#include <color_fragment>
vec3 zq = zP * zs.z, zi = floor(zq), zf = fract(zq) - .5, zo = normalize(zN); zf -= dot(zf, zo) * zo; float zr = zh(zi); if (zr < zs.x * .92 || length(zf) > .62 * (1.08 - zs.x * zs.x)) discard; diffuseColor.rgb *= mix(.5, 1.12, zs.x) * (.84 + zr * .28);`); };
    m.customProgramCacheKey = () => 'kailis'; const o = new THREE.SkinnedMesh(geo, m); o.frustumCulled = false; o.receiveShadow = true; g.add(o); o.updateMatrixWorld(true); o.bind(sk, o.matrixWorld); ob.push(o); }
  KAILIAI.push({ g, ob, toli });
}
const KV = new THREE.Vector3(); function rodykKailius() { // iš toli plaukelių nesimato, todėl jų ir nepiešiame
  for (let i = KAILIAI.length - 1; i >= 0; i--) { const q = KAILIAI[i]; let t = q.g; while (t.parent) t = t.parent; if (t !== scena) { q.nera = (q.nera || 0) + 1; if (q.nera > 400) KAILIAI.splice(i, 1); continue; } q.nera = 0; const d = q.g.getWorldPosition(KV).distanceTo(kamera.position), n = d > q.toli * 1.7 ? 0 : d > q.toli ? 3 : q.ob.length; q.ob.forEach((o, j) => o.visible = n === q.ob.length || n && j % Math.ceil(q.ob.length / n) === 0); }
}

// ----- Žmogaus galva: akiduobės, vokai, nosis, lūpos -----
const isk = f => { f.neg = 1; return f; }; // išskobia
function galvosFormos(b, x, y, z, s, O, { moteris = 0 } = {}) { // y – smakro aukštis
  const E = (a, c, d, r1, r2, r3, sp = O, k = .04) => elips(b, x + a * s, y + c * s, z + d * s, r1 * s, r2 * s, r3 * s, sp, k * s), C = (p, q, r1, r2, sp = O, k = .03) => kaps(b, [x + p[0] * s, y + p[1] * s, z + p[2] * s], [x + q[0] * s, y + q[1] * s, z + q[2] * s], r1 * s, r2 * s, sp, k * s), pl = moteris ? .94 : 1, P = [-1, 1];
  const F = [E(0, .68, -.05, .37 * pl, .36, .43), E(0, .42, .1, .3 * pl, .34, .28, O, .12), E(0, .1, .22, moteris ? .1 : .13, .09, .1, O, .14), ...P.flatMap(p => [E(.2 * p, .38, .2, .11, .1, .1, O, .1), C([.3 * p, .36, .02], [.1 * p, .1, .2], .07, .06, O, .12), E(.34 * p, .45, -.06, .03, .1, .065, O, .03)]), C([-.17, .62, .315], [.17, .62, .315], .04, .04, O, .08),
    C([0, .58, .35], [0, .4, .46], .035, .05, O, .045), E(0, .385, .46, .05, .04, .05, O, .03), ...P.map(p => E(.052 * p, .375, .42, .035, .032, .04, O, .025)), ...P.map(p => isk(E(.145 * p, .52, .4, .085, .06, .075, O, .05)))];
  F.push(...P.map(p => C([0, .245, .385], [.115 * p, .256, .325], .016, .007, O, .03)), ...P.map(p => C([0, .205, .375], [.11 * p, .242, .32], .02, .007, O, .03)), ...P.map(p => isk(C([0, .225, .41], [.14 * p, .258, .32], .006, .005, O, .01))), ...P.map(p => isk(E(.03 * p, .345, .455, .014, .012, .014, O, .012)))); return F;
}
const galvosDazai = (x, y, z, s, { lupos = 0xb5625c, antakiai = 0x3a2618, skruostai = 0xd9796a } = {}) => { const D = (a, b, c, r, sp, st) => [x + a * s, y + b * s, z + c * s, r * s, sp, st], P = [-1, 1]; return [...P.map(p => D(.22 * p, .38, .3, .13, skruostai, .42)), D(0, .385, .5, .07, skruostai, .35), ...[-.11, -.08, -.045, -.015, .015, .045, .08, .11].map(a => D(a, .225 + a * a * 2.2, .395 - a * a * 5, .026, lupos, .6)), ...P.flatMap(p => [.07, .11, .15, .19, .225].map((a, i) => D(a * p, .63 + Math.sin(i * .8) * .022, .375 - i * .014, .03, antakiai, .85))), ...P.flatMap(p => [-.05, 0, .05].map(a => D((.145 + a) * p, .565 - Math.abs(a) * .3, .36, .025, 0x6b4034, .5)))]; };
const tikraAkis = (c1, c2, rep) => paveikslas(512, 256, (t, w, h) => { // tikroviška rainelė su gijomis; rep – siauras drakono vyzdys
  const x = w * .25, y = h * .5, R = rep ? 74 : 36; t.fillStyle = rep ? c1 : '#e9e6e2'; t.fillRect(0, 0, w, h); if (!rep) { const g = t.createRadialGradient(x, y, 30, x, y, 90); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(190,140,130,.45)'); t.fillStyle = g; t.fillRect(0, 0, w, h); } const g = t.createRadialGradient(x, y, 6, x, y, R); g.addColorStop(0, c2); g.addColorStop(.72, c1); g.addColorStop(1, '#0c1420'); t.fillStyle = g; t.beginPath(); t.arc(x, y, R, 0, 7); t.fill(); t.lineWidth = 1.3; for (let i = 0; i < 90; i++) { const a = i * .0698, r = R * (.45 + (i * 7 % 10) * .05); t.strokeStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.25)'; t.beginPath(); t.moveTo(x + Math.cos(a) * R * .32, y + Math.sin(a) * R * .32); t.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); t.stroke(); } t.fillStyle = '#04060a'; t.beginPath(); t.ellipse(x, y, rep ? 13 : 15, rep ? 52 : 15, 0, 0, 7); t.fill(); t.fillStyle = 'rgba(255,255,255,.95)'; t.beginPath(); t.ellipse(x - R * .28, y - R * .36, R * .15, R * .12, 0, 0, 7); t.fill();
});
function dekAki(tevas, pav, x, y, z, r, ry) { const o = new THREE.Mesh(rutulys, new THREE.MeshStandardMaterial({ map: pav, roughness: .08, envMapIntensity: .8 })); o.position.set(x, y, z); o.scale.setScalar(r); o.rotation.y = ry; tevas.add(o); return o; }
