// Iš anksto nulipdytos figūros: kad telefonas jų nelipdytų pats, parsisiunčia paruoštas iš „assets/formos“ (jas pagamina „irankiai/iskepk.js“).
// Kiekviena figūra atpažįstama pagal savo aprašymą. Pakeitus figūrą, raktas nebesutampa ir ji nulipdoma vietoje, kaip anksčiau – žaidimas veikia visada, tik kraunasi ilgiau.
const PARUOSTOS = new Map(), PAKETAI = {}, FORMU_LAUKAI = ['t', 'neg', 'kaulas', 'x', 'y', 'z', 'rx', 'ry', 'rz', 'dx', 'dy', 'dz', 'r1', 'r2', 'r', 'storis', 'g', 'kug', 'k', 'sp'];
function formosRaktas(formos, kaulu, lastele, dazai, juostos) {
  let a = 0x811c9dc5, b = 0x2f0b4c47; const s = q => { a = Math.imul(a ^ q, 0x01000193); a ^= a >>> 15; b = Math.imul(b + q | 0, 0x5bd1e995); b ^= b >>> 13; }, n = v => s(typeof v === 'number' ? Math.floor(v * 1e4 + .637) | 0 : -7); // suapvaliname, nes naršyklės skaičiuoja truputį skirtingai
  s(kaulu); n(lastele); s(formos.length);
  for (const f of formos) { for (const l of FORMU_LAUKAI) n(f[l]); if (f.e) for (let i = 0; i < 11; i++) n(f.e[i]); }
  for (const d of dazai) for (const v of d) n(v); if (juostos) for (const c of String(juostos).replace(/\s+/g, '')) s(c.charCodeAt(0));
  return (a >>> 0).toString(36) + '-' + (b >>> 0).toString(36);
}

// Paketo failas pats iškviečia šią funkciją (taip veikia ir atidarius žaidimą tiesiai iš aplanko)
function formuPaketas(vardas, tekstas) { const P = PAKETAI[vardas]; if (P) P.gauta(tekstas); }
function gaukPaketa(vardas) { // grąžina pažadą; jei nepavyksta – figūros bus lipdomos vietoje
  if (vardas === 'ledas') vardas = 'pradzia'; if (PAKETAI[vardas]) return PAKETAI[vardas].laukia; const P = PAKETAI[vardas] = {};
  const meniu = vardas === 'pradzia' && gaukPaketa('meniu'), sis = new Promise(baigta => {
    if (typeof DecompressionStream === 'undefined') return baigta(false);
    const s = document.createElement('script'); s.src = `assets/formos/${vardas}.js`; s.async = true; s.onerror = () => { delete PAKETAI[vardas]; s.remove(); baigta(false); };
    P.gauta = async tekstas => { try { const d = atob(tekstas), b = new Uint8Array(d.length); for (let i = 0; i < d.length; i++) b[i] = d.charCodeAt(i); isskaityk(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); baigta(true); } catch (e) { baigta(false); } s.remove(); };
    document.head.append(s);
  });
  return P.laukia = meniu ? Promise.all([meniu, sis]) : sis; // „pradzia“ papildo „meniu“, todėl reikia abiejų
}
function isskaityk(buf) { const v = new DataView(buf), N = v.getUint32(0, true), sar = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, N))); let o = 4 + N; for (const [raktas, ...d] of sar) { PARUOSTOS.set(raktas, { buf, o, d }); o += d[2]; } }

// Skaičiai faile laikomi kaip skirtumai nuo ankstesnio, kad failas būtų mažas
function paruostaForma(raktas) {
  const P = PARUOSTOS.get(raktas); if (!P) return null; const [n, m, , kaulai, x0, y0, z0, mast] = P.d, B = new Uint8Array(P.buf, P.o); let o = 0;
  const du = (kiek, zingsnis, f) => { for (let c = 0; c < zingsnis; c++) { let p = 0; for (let i = 0; i < kiek; i++) { const z = B[o + i] | B[o + kiek + i] << 8; p = p + (z >> 1 ^ -(z & 1)) & 65535; f(i * zingsnis + c, p, c); } o += kiek * 2; } }, vienas = (kiek, zingsnis, f) => { for (let c = 0; c < zingsnis; c++) { let p = 0; for (let i = 0; i < kiek; i++) { p = p + B[o + i] & 255; f(i * zingsnis + c, p); } o += kiek; } };
  const poz = new Float32Array(n * 3), nor = new Float32Array(n * 3), spa = new Float32Array(n * 3), ks = new Float32Array(n * 4), ki = new Uint16Array(n * 4), id = n > 65535 ? new Uint32Array(m) : new Uint16Array(m), P0 = [x0, y0, z0];
  du(n, 3, (i, v, c) => { poz[i] = P0[c] + v * mast; }); vienas(n, 3, (i, v) => { nor[i] = (v << 24 >> 24) / 127; }); vienas(n, 3, (i, v) => { spa[i] = (v / 255) ** 2; });
  if (kaulai > 1) { vienas(n, 4, (i, v) => { ks[i] = v / 255; }); vienas(n, 4, (i, v) => { ki[i] = v; }); } else for (let i = 0; i < n; i++) ks[i * 4] = 1;
  let did = 0, k = 0; for (; k < m; k++) { let v = 0, s = 0, q; do { q = B[o++]; v |= (q & 127) << s; s += 7; } while (q > 127); id[k] = did - v; if (!v) did++; } // v – kiek viršūnių atgal nuo naujausios
  const g = new THREE.BufferGeometry(), A = (v, s, v2) => g.setAttribute(v2, new THREE.BufferAttribute(v, s)); A(poz, 3, 'position'); A(nor, 3, 'normal'); A(spa, 3, 'color'); A(ks, 4, 'skinWeight'); A(ki, 4, 'skinIndex'); g.setIndex(new THREE.BufferAttribute(id, 1)); return g;
}
