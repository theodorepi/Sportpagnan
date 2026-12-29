// Tracés : forme du parcours et profil d'altitude, réduits à quelques centaines de caractères pour tenir dans l'activité.
// tr : points au format « polyline » (environ un mètre de précision), el : altitudes à intervalles réguliers.
const R = Math.PI / 180;
export const meters = (a, b) => { const x = Math.sin((b[0] - a[0]) * R / 2) ** 2 + Math.cos(a[0] * R) * Math.cos(b[0] * R) * Math.sin((b[1] - a[1]) * R / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(x))); };
export function encode(pts) {
  let out = '', la = 0, lo = 0; const w = n => { n = n < 0 ? ~(n << 1) : n << 1; while (n >= 32) { out += String.fromCharCode((32 | n & 31) + 63); n >>= 5; } out += String.fromCharCode(n + 63); };
  for (const [a, b] of pts) { const x = Math.round(a * 1e5), y = Math.round(b * 1e5); w(x - la); w(y - lo); la = x; lo = y; } return out;
}
export function decode(s) {
  const out = []; let i = 0, la = 0, lo = 0; const r = () => { let n = 0, k = 0, c; do { c = s.charCodeAt(i++) - 63; if (!(c >= 0)) return NaN; n |= (c & 31) << k; k += 5; } while (c >= 32 && k < 35); return n & 1 ? ~(n >> 1) : n >> 1; };
  while (i < s.length) { la += r(); lo += r(); if (!isFinite(la) || !isFinite(lo)) break; out.push([la / 1e5, lo / 1e5]); } return out;
}
// Mètres autour du premier point : suffisant à l'échelle d'une sortie
const flat = pts => { const k = Math.cos(pts[0][0] * R) * 111195; return pts.map(([a, b]) => [(b - pts[0][1]) * k, (pts[0][0] - a) * 111195]); };
// Garde les points qui comptent dans la forme (Douglas-Peucker)
function thin(p, tol) {
  const keep = new Uint8Array(p.length), st = [[0, p.length - 1]]; keep[0] = keep[p.length - 1] = 1;
  while (st.length) { const [a, b] = st.pop(), [x, y] = p[a], dx = p[b][0] - x, dy = p[b][1] - y, l = dx * dx + dy * dy; let m = 0, k = 0; for (let i = a + 1; i < b; i++) { const t = l ? Math.max(0, Math.min(1, ((p[i][0] - x) * dx + (p[i][1] - y) * dy) / l)) : 0, d = Math.hypot(p[i][0] - x - t * dx, p[i][1] - y - t * dy); if (d > m) { m = d; k = i; } } if (m > tol) { keep[k] = 1; st.push([a, k], [k, b]); } }
  return keep;
}
// pts : [latitude, longitude, altitude?]
export function shape(pts, max = 180, n = 48) {
  pts = pts.filter(p => Math.abs(p[0]) <= 90 && Math.abs(p[1]) <= 180 && (p[0] || p[1])); if (pts.length < 5) return {};
  if (pts.length > 4000) { const k = pts.length / 4000; pts = Array.from({ length: 4000 }, (_, i) => pts[Math.floor(i * k)]).concat([pts.at(-1)]); }
  const p = flat(pts), xs = p.map(q => q[0]), ys = p.map(q => q[1]), lo = l => l.reduce((a, b) => Math.min(a, b)), hi = l => l.reduce((a, b) => Math.max(a, b)); if (Math.max(hi(xs) - lo(xs), hi(ys) - lo(ys)) < 60) return {};
  let tol = 2, k = thin(p, tol); while (k.reduce((a, b) => a + b) > max) k = thin(p, tol *= 1.5);
  const o = { tr: encode(pts.filter((_, i) => k[i])) }, d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const e = pts.map((q, i) => [d[i], q[2]]).filter(q => Number.isFinite(q[1]));
  if (e.length > pts.length / 2 && d.at(-1)) { const el = []; for (let i = 0; i < n; i++) { const a = d.at(-1) * (i - .5) / (n - 1), b = d.at(-1) * (i + .5) / (n - 1), l = e.filter(q => q[0] >= a && q[0] <= b); el.push(Math.round(l.length ? l.reduce((s, q) => s + q[1], 0) / l.length : el.at(-1) ?? e[0][1])); } if (hi(el) - lo(el) >= 8) o.el = el; }
  return o;
}
export const okTr = s => typeof s === 'string' && s.length < 9000 && /^[?-~]{4,}$/.test(s);
// Cache tout ce qui passe près du départ ou de l'arrivée. Rend des morceaux, ou rien si le parcours tourne autour.
export function hide(pts, r = 400) {
  const fine = []; pts.forEach((p, i) => { if (i) { const a = pts[i - 1], n = Math.min(400, Math.ceil(meters(a, p) / 40)); for (let k = 1; k < n; k++) fine.push([a[0] + (p[0] - a[0]) * k / n, a[1] + (p[1] - a[1]) * k / n]); } fine.push(p); });
  const A = fine[0], Z = fine.at(-1), out = [[]]; let all = 0, left = 0;
  fine.forEach((p, i) => { const ok = meters(p, A) > r && meters(p, Z) > r; if (i) { const m = meters(fine[i - 1], p); all += m; if (ok) left += m; } if (ok) out.at(-1).push(p); else if (out.at(-1).length) out.push([]); });
  return left > all * .4 ? out.filter(l => l.length > 1) : [];
}
// Morceaux ajustés à un cadre, sans déformer
export function place(parts, w, h, pad = 0) {
  const o = parts[0][0], k = Math.cos(o[0] * R), l = parts.map(p => p.map(([a, b]) => [(b - o[1]) * k, o[0] - a])), f = l.flat(), xs = f.map(p => p[0]), ys = f.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const z = Math.min((w - 2 * pad) / (x1 - x0 || 1e-9), (h - 2 * pad) / (y1 - y0 || 1e-9)); return l.map(p => p.map(([x, y]) => [(w - (x1 - x0) * z) / 2 + (x - x0) * z, (h - (y1 - y0) * z) / 2 + (y - y0) * z]));
}
const D = l => l.map(p => 'M' + p.map(q => q.map(n => n.toFixed(1)).join(' ')).join('L')).join('');
export function mapSvg(tr, w = 320, h = 210, pad = 18) {
  const pts = decode(tr); if (pts.length < 2) return ''; const l = place([pts], w, h, pad), a = l[0][0], z = l[0].at(-1), mini = w < 80;
  return `<svg class="trk" viewBox="0 0 ${w} ${h}" ${mini ? 'aria-hidden="true"' : 'role="img" aria-label="Tracé du parcours"'}><path d="${D(l)}"/>${mini ? '' : `<circle class="z" cx="${z[0].toFixed(1)}" cy="${z[1].toFixed(1)}" r="6"/><circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="6"/>`}</svg>`;
}
export function altSvg(el, w = 320, h = 64) {
  const lo = Math.min(...el), k = (h - 6) / (Math.max(...el) - lo || 1), p = el.map((v, i) => `${(i * w / (el.length - 1)).toFixed(1)} ${(h - 2 - (v - lo) * k).toFixed(1)}`).join('L');
  return `<svg class="alt" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path class="f" d="M0 ${h}L${p}L${w} ${h}Z"/><path d="M${p}"/></svg>`;
}
