// Tikroviški paviršiai: žvynai, audinys, oda, kailis, sniegas, uola ir ledas. Raštai sukuriami čia pat, be paveikslėlių failų.
const PTR_L = new Map(), ptrLentele = P => { let L = PTR_L.get(P); if (!L) { L = new Float64Array(P * P); for (let b = 0; b < P; b++) for (let a = 0; a < P; a++) { const s = Math.sin(a * 127.1 + b * 311.7 + P) * 43758.5453; L[b * P + a] = s - Math.floor(s); } PTR_L.set(P, L); } return L; }; // suskaičiuojame vieną kartą, paskui tik pasiimame
const ptr = (x, y, P) => { const L = ptrLentele(P), i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), i0 = (i % P + P) % P, i1 = i0 + 1 === P ? 0 : i0 + 1, j0 = (j % P + P) % P * P, j1 = j0 + P === P * P ? 0 : j0 + P; return (L[j0 + i0] * (1 - a) + L[j0 + i1] * a) * (1 - b) + (L[j1 + i0] * (1 - a) + L[j1 + i1] * a) * b; }; // triukšmas, kuris kartojasi be siūlės
const pfb = (u, v, P, n) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += ptr(u * P, v * P, P) * a; P *= 2; a *= .5; } return s; };
const LAST_L = new Map(), lastLentele = P => { let L = LAST_L.get(P); if (!L) { L = new Float64Array(P * P * 2); for (let n = 0; n < P; n++) for (let m = 0; m < P; m++) { const r = Math.sin(m * 127.1 + n * 311.7) * 43758.5453, t = Math.sin(m * 269.5 + n * 183.3) * 43758.5453; L[(n * P + m) * 2] = r - Math.floor(r); L[(n * P + m) * 2 + 1] = t - Math.floor(t); } LAST_L.set(P, L); } return L; };
const lasteles = (u, v, P) => { const L = lastLentele(P); let a = 9, b = 9, id = 0; const x = u * P, y = v * P, i = Math.floor(x), j = Math.floor(y); for (let q = -1; q < 2; q++) for (let w = -1; w < 2; w++) { const k = (((j + w) % P + P) % P * P + ((i + q) % P + P) % P) * 2, r = L[k], X = i + q + .5 + (r - .5) * .85 - x, Y = j + w + .5 + (L[k + 1] - .5) * .85 - y, d = Math.sqrt(X * X + Y * Y); if (d < a) { b = a; a = d; id = r; } else if (d < b) b = d; } return [a, b, id]; };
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
  const H = new Float32Array(N * N), d = new Uint8Array(N * N * 4), q = { zvynai: 15, audinys: 5, oda: 5, odine: 7, kailis: 6, sniegas: 16, uola: 10, ledas: 4, zole: 8, smelis: 7, zieve: 9, lava: 6, bangos: 9, debesis: 9, plyta: 9, pukai: 12, kauburiai: 14 }[vardas]; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const [h, a, r] = RASTAI[vardas](i / N, j / N), k = j * N + i; H[k] = h; d[k * 4 + 2] = riboj(a, 0, 1) * 255; d[k * 4 + 3] = riboj(r, 0, 1) * 255; }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, a = (H[j * N + (i + 1) % N] - H[j * N + (i + N - 1) % N]) * q / 2, b = (H[(j + 1) % N * N + i] - H[(j + N - 1) % N * N + i]) * q / 2; d[k * 4] = riboj(.5 - a * .5, 0, 1) * 255; d[k * 4 + 1] = riboj(.5 - b * .5, 0, 1) * 255; }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
});
// Medžiaga su raštu. t – kiek kartų raštas telpa į metrą, n – nelygumai, a – dėmėtumas, sn – kiek apsnigta, sam – kiek apsamanojusi, sv – kiek švyti raudonos vietos, dyd – raštas nesitempia su forma, lygis – tik iš viršaus
function tikra(rastas, { spalva = 0xffffff, t = 1, n = 1, a = 1, sn = 0, sam = 0, sv = 0, dyd = 0, kr = 0x9fc8f0, ks = .12, per = 0, zeme = 0, ...kita } = {}) { const plokscia = zeme && telefonas; // telefone žemei užtenka vieno rašto iš viršaus, o ne trijų
  const m = svelni(spalva, { kr, ks, roughness: .75, envMapIntensity: .6, ...kita }), senas = m.onBeforeCompile;
  m.onBeforeCompile = s => { senas(s); Object.assign(s.uniforms, { zT: { value: detale(rastas) }, zK: { value: new THREE.Vector4(t, n, a, sn || sam) }, zR: { value: per } });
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
${plokscia ? 'zA = texture2D(zT, zP.xz * zK.x); zD = vec3(zA.x * 2. - 1., 0., zA.y * 2. - 1.); zS = 0.;' : `vec3 zw = pow(abs(normalize(zN)), vec3(5.)); zw /= zw.x + zw.y + zw.z; vec3 zq = zP * zK.x; vec4 zx = texture2D(zT, zq.yz), zy = texture2D(zT, zq.xz), zz = texture2D(zT, zq.xy);
zA = zx * zw.x + zy * zw.y + zz * zw.z; zD = zw.x * vec3(0., zx.xy * 2. - 1.) + zw.y * vec3(zy.x * 2. - 1., 0., zy.y * 2. - 1.) + zw.z * vec3(zz.xy * 2. - 1., 0.); zS = 0.;`}
diffuseColor.rgb *= mix(vec3(1.), vec3(zA.b * 2.2), zK.z);`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (zA.a - .5) * .35 * zK.z, .05, 1.);').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
${sn || sam ? 'vec3 zg = inverseTransformDirection(normal, viewMatrix); zS = smoothstep(.0, .22, zg.y - 1. + zK.w + (zA.b - .4) * .7); diffuseColor.rgb = mix(diffuseColor.rgb, ' + (sam ? 'vec3(.11, .17, .035) * (.5 + zA.b * 1.3)' : 'vec3(.86, .92, 1.)') + ', zS); roughnessFactor = mix(roughnessFactor, .9, zS);' : ''}
normal = normalize(normal + zM * zD * zK.y * (1. - zS * .6));`).replace('#include <opaque_fragment>', `${per ? 'outgoingLight += diffuseColor.rgb * vec3(.35, .75, 1.) * zR * pow(saturate(1. - abs(dot(normal, normalize(vViewPosition)))), 1.5);' : ''}${sv ? `outgoingLight += vColor.rgb * smoothstep(.3, .75, vColor.r - vColor.b * 1.5) * ${sv.toFixed(2)};` : ''}\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'tikra' + !!sn + !!dyd + !!per + !!sam + sv + (plokscia ? 'z' : ''); m.userData.zenklas = JSON.stringify({ rastas, t, n, a, sn, sam, sv, dyd: dyd ? 1 : 0, kr, ks, per, zeme }); m.userData.zenkloF = m.onBeforeCompile; return m;
}

// ----- Kailis: daug plonų sluoksnių su plaukeliais -----
const KAILIAI = [];
function kailiuk(g, kaulai, geo, { ilgis = .07, sluoksniu = 9, tankis = 46, svyra = .5, spalva = 0xffffff, minkstas = 1, toli = 15, plika = [] } = {}) {
  if (matchMedia('(pointer: coarse)').matches) sluoksniu = Math.ceil(sluoksniu * .6); const sk = new THREE.Skeleton(kaulai), ob = [], zb = [0, 1, 2, 3].map(i => new THREE.Vector4(...(plika[i] || [0, 99, 0, .1]))); // plika – kur plaukeliai trumpi (akys, nosis) g.updateMatrixWorld(true); // telefone plaukelių sluoksnių mažiau
  for (let i = 1; i <= sluoksniu; i++) { const s = i / sluoksniu, m = new THREE.MeshStandardMaterial({ color: spalva, vertexColors: true, roughness: .9, envMapIntensity: .55 });
    m.onBeforeCompile = h => { h.uniforms.zs = { value: new THREE.Vector4(s, ilgis, tankis, svyra) }; h.uniforms.zb = { value: zb };
      h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 zP, zN; varying float zl; uniform vec4 zs, zb[4];').replace('#include <begin_vertex>', '#include <begin_vertex>\nzP = position; zN = normal; zl = 1.; for (int i = 0; i < 4; i++) zl = min(zl, smoothstep(zb[i].w * .7, zb[i].w * 1.7, distance(position, zb[i].xyz))); transformed += normalize(normal + vec3(0., -zs.w * zs.x, -zs.w * .8 * zs.x)) * zs.y * zs.x * (.06 + .94 * zl);');
      h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 zP, zN; varying float zl; uniform vec4 zs; float zh(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }').replace('#include <color_fragment>', `#include <color_fragment>
vec3 zq = zP * zs.z, zi = floor(zq), zf = fract(zq) - .5, zo = normalize(zN); zf -= dot(zf, zo) * zo; float zr = zh(zi); if (zl < .04 || zr < zs.x * .92 || length(zf) > .62 * (1.08 - zs.x * zs.x)) discard; diffuseColor.rgb *= mix(.5, 1.12, zs.x) * (.84 + zr * .28);`); };
    m.customProgramCacheKey = () => 'kailis'; const o = new THREE.SkinnedMesh(geo, m); ribok(o); o.receiveShadow = true; g.add(o); o.updateMatrixWorld(true); o.bind(sk, o.matrixWorld); ob.push(o); }
  KAILIAI.push({ g, ob, toli });
}
const KV = new THREE.Vector3(); function rodykKailius() { // iš toli plaukelių nesimato, todėl jų ir nepiešiame
  for (let i = KAILIAI.length - 1; i >= 0; i--) { const q = KAILIAI[i]; let t = q.g; while (t.parent) t = t.parent; if (t !== scena) { q.nera = (q.nera || 0) + 1; if (q.nera > 400) KAILIAI.splice(i, 1); continue; } q.nera = 0; const d = q.g.getWorldPosition(KV).distanceTo(kamera.position), n = d > q.toli * 1.7 ? 0 : Math.ceil((d > q.toli ? 3 : q.ob.length) * lygisDabar().k); q.ob.forEach((o, j) => o.visible = n === q.ob.length || n && j % Math.ceil(q.ob.length / n) === 0); }
}

// ----- Akys -----
const isk = f => { f.neg = 1; return f; }; // išskobia
const tikraAkis = (c1, c2, rep) => paveikslas(512, 256, (t, w, h) => { // tikroviška rainelė su gijomis; rep – siauras drakono vyzdys
  const x = w * .25, y = h * .5, R = rep ? 74 : 41; t.fillStyle = rep ? c1 : '#e9e6e2'; t.fillRect(0, 0, w, h); if (!rep) { const g = t.createRadialGradient(x, y, 30, x, y, 90); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(190,140,130,.45)'); t.fillStyle = g; t.fillRect(0, 0, w, h); } const g = t.createRadialGradient(x, y, 6, x, y, R); g.addColorStop(0, c2); g.addColorStop(.72, c1); g.addColorStop(1, '#0c1420'); t.fillStyle = g; t.beginPath(); t.arc(x, y, R, 0, 7); t.fill(); t.lineWidth = 1.3; for (let i = 0; i < 90; i++) { const a = i * .0698, r = R * (.45 + (i * 7 % 10) * .05); t.strokeStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.25)'; t.beginPath(); t.moveTo(x + Math.cos(a) * R * .32, y + Math.sin(a) * R * .32); t.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); t.stroke(); } t.fillStyle = '#04060a'; t.beginPath(); t.ellipse(x, y, rep ? 13 : 15, rep ? 52 : 15, 0, 0, 7); t.fill(); t.fillStyle = 'rgba(255,255,255,.95)'; t.beginPath(); t.ellipse(x - R * .28, y - R * .36, R * .15, R * .12, 0, 0, 7); t.fill();
});
function dekAki(tevas, pav, x, y, z, r, ry) { const o = new THREE.Mesh(rutulys, new THREE.MeshStandardMaterial({ map: pav, roughness: .08, envMapIntensity: .8 })); o.position.set(x, y, z); o.scale.setScalar(r); o.rotation.y = ry; tevas.add(o); return o; }
