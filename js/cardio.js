// Fréquence cardiaque lue dans les fichiers de montre. Gardé par sortie : { a moyenne, x maximum, b [début, secondes par tranche de 5], c courbe }
const W = 5, med = l => [...l].sort((a, b) => a - b)[l.length >> 1];
export function heart(list, n = 48) { // list : [instant en ms, battements par minute]
  const l = list.filter(p => p[1] >= 30 && p[1] <= 240 && Number.isFinite(p[0])); if (l.length < 10) return null;
  const bins = {}; let tot = 0, sum = 0; const el = [0]; // les pauses de plus de 30 s ne comptent pas
  for (let i = 1; i < l.length; i++) { const d = (l[i][0] - l[i - 1][0]) / 1000, dt = d > 0 && d <= 30 ? d : 0, h = l[i][1], k = Math.floor(h / W) * W; el.push(el[i - 1] + dt); bins[k] = (bins[k] || 0) + dt; tot += dt; sum += h * dt; }
  if (tot < 30) return null; const ks = Object.keys(bins).map(Number), k0 = Math.min(...ks), k1 = Math.max(...ks), b = [k0]; for (let k = k0; k <= k1; k += W) b.push(Math.round(bins[k] || 0));
  const c = []; let j = 0; for (let i = 0; i < n; i++) { const end = tot * (i + 1) / n, s = []; while (j < l.length && el[j] <= end) s.push(l[j++][1]); c.push(s.length ? Math.round(s.reduce((x, y) => x + y) / s.length) : c.at(-1) ?? l[0][1]); }
  // un pic isolé est presque toujours une erreur du capteur : maximum pris sur la médiane de cinq mesures
  let x = 0; for (let i = 2; i < l.length - 2; i++) x = Math.max(x, med(l.slice(i - 2, i + 3).map(p => p[1])));
  return { a: Math.round(sum / tot), x, b, c };
}
export const ZN = ['Très facile', 'Facile', 'Modérée', 'Dure', 'Maximale'], LIM = [0, .6, .7, .8, .9];
export const bounds = max => LIM.map(p => Math.round(p * max));
export const zones = (hr, max) => { const z = [0, 0, 0, 0, 0], lim = bounds(max); (hr?.b || []).slice(1).forEach((s, i) => { const m = hr.b[0] + i * W + 2; z[lim.findLastIndex(x => m >= x)] += s; }); return z; };
export const topOf = es => es.reduce((m, e) => Math.max(m, e.hr?.x || 0), 0);
const num = n => Number.isFinite(n) && n >= 0 && n < 1e6;
export const okHr = h => !!h && num(h.a) && num(h.x) && (h.b === undefined || (Array.isArray(h.b) && h.b.length < 60 && h.b.every(num))) && (h.c === undefined || (Array.isArray(h.c) && h.c.length > 1 && h.c.length <= 80 && h.c.every(num)));
