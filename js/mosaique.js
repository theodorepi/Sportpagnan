// L'année en mosaïque : un carreau par jour, taillé dans le sol du sport pratiqué, une frise par mois. Calcul de la pose et dessin ; les écrans sont dans mosaique-ui.js.
// Rien d'autre ici que des dates, des durées et des sports : ni santé, ni nom, ni lieu.
import { addDays } from './logic.js';
import { SAN, SER, vise } from './images.js';

// Un jour : { d, l: [sport, minutes] du plus long au plus court, m: minutes du jour }. Les jours sans sport sont gardés
export function jours(acts, from, to) {
  const par = {}, out = []; for (const a of acts) if (a.date >= from && a.date <= to) { const p = par[a.date] ||= {}; p[a.sp] = (p[a.sp] || 0) + (a.min || 0); }
  for (let d = from; d <= to; d = addDays(d, 1)) { const l = Object.entries(par[d] || {}).sort((a, b) => b[1] - a[1]); out.push({ d, l, m: l.reduce((n, x) => n + x[1], 0) }); } return out;
}
// Taille du carreau, en largeur et hauteur. Sans durée notée, la taille courante
export const taille = j => !j.l.length ? [1, 1] : !j.m ? [2, 2] : j.m < 40 ? [2, 1] : j.m < 75 ? [2, 2] : j.m < 120 ? [3, 2] : [3, 3];

// Une frise par mois, sur R rangs, remplie de gauche à droite : un mois chargé est plus long, une pause est un creux
function frise(js, R) {
  const occ = [], libre = (x, y, w, h) => { for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) if (y + b >= R || occ[x + a]?.[y + b]) return false; return true; }, met = (x, y, w, h) => { for (let a = 0; a < w; a++) for (let b = 0; b < h; b++) (occ[x + a] ||= [])[y + b] = 1; };
  let av = 0, der = 0; const t = js.map((j, i) => {
    const [w, h] = taille(j), sens = w === h ? [[w, h]] : i % 2 ? [[h, w], [w, h]] : [[w, h], [h, w]]; while (occ[av] && Array.from({ length: R }, (_, y) => occ[av][y]).every(Boolean)) av++;
    // Un repos reste après la séance d'avant, au lieu de revenir boucher un trou du début du mois
    for (let x = j.l.length ? av : Math.max(av, der); ; x++) for (let y = 0; y < R; y++) for (const [a, b] of sens) if (libre(x, y, a, b)) { met(x, y, a, b); if (j.l.length) der = x; return { j, x, y, w: a, h: b }; }
  });
  // Un trou ne reste pas : le carreau voisin s'étire
  const n = occ.length; for (let q = 0; q < 4; q++) for (const o of t) if (o.j.l.length) { if (o.w < 4 && o.x + o.w < n && libre(o.x + o.w, o.y, 1, o.h)) { met(o.x + o.w, o.y, 1, o.h); o.w++; } else if (o.h < 4 && libre(o.x, o.y + o.h, o.w, 1)) { met(o.x, o.y + o.h, o.w, 1); o.h++; } }
  const vides = []; for (let x = 0; x < n; x++) for (let y = 0; y < R; y++) if (!occ[x][y]) vides.push([x, y]); return { t, vides, n };
}
// Toutes les frises dans w sur h au plus, avec les plus grands carreaux qui tiennent. a et b : largeur et hauteur d'une case, e : espace entre deux mois
export function pave(js, w, h) {
  const ms = []; for (const j of js) { const m = j.d.slice(0, 7); if (ms.at(-1)?.m !== m) ms.push({ m, l: [] }); ms.at(-1).l.push(j); }
  // Un seul mois : peu de cases, donc de grands carreaux dès le premier jour. Plusieurs : la page la mieux remplie
  const n = ms.length; let p; for (const R of n < 2 ? [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] : [...(n < 4 ? [12, 11, 10, 9] : []), 8, 7, 6, 5, 4, 3]) {
    const f = ms.map(m => frise(m.l, R)), W = Math.max(n < 2 ? Math.ceil(R * w / h * 1.1) : 10, ...f.map(x => x.n)), c = n * R + (n - 1) * .5, a = n < 2 ? w / W : Math.min(w / W, h / c / .85), b = Math.min(a * 1.3, h / c); if (p && a * W * b * c <= p.w * p.h * (n < 2 ? 1.15 : 1) + 1) continue;
    // Le premier mois est entouré de places libres : on voit ce qu'il reste à poser
    if (n < 2) for (let x = f[0].n; x < W; x++) for (let y = 0; y < R; y++) f[0].vides.push([x, y]);
    p = { R, W, a, b, pas: b * (R + .5), w: a * W, h: b * c, ms: ms.map(m => m.m), t: f.flatMap((x, m) => x.t.map(t => ({ ...t, m }))), vides: f.flatMap((x, m) => x.vides.map(v => [...v, m])) };
  }
  return p;
}

const COUL = { nuit: { joint: '#14151c', vide: '#1f212b', fond: '#181a22', ink: '#eeeef2', mut: '#a2a4b2', repos: '#72758a' }, clair: { joint: '#f5f5f2', vide: '#e4e2db', fond: '#edece6', ink: '#1b1d28', mut: '#5c5f6e', repos: '#8b8e9c' } };
// Sols en matrices, une fois par taille : 365 dessins SVG seraient lents
const mat = {}; const matrice = (id, im, s) => { const k = Math.min(960, Math.max(64, 2 ** Math.ceil(Math.log2(s)))), c = id + k; if (mat[c]) return mat[c]; const cv = document.createElement('canvas'); cv.width = cv.height = k; cv.getContext('2d').drawImage(im, 0, 0, k, k); return mat[c] = cv; };

// Dessine la pose p à partir de x, y, agrandie k fois. o : { sol: { sport: image }, c couleur, n carreaux posés, vif: carreaux à garder allumés }
export function dalle(g, p, x, y, k, o) {
  const C = COUL[o.c] || COUL.nuit, a = p.a * k, b = p.b * k, n = o.n ?? p.t.length;
  // Bords au pixel, pour des joints réguliers
  const px = i => Math.round(x + i * a), py = (i, m) => Math.round(y + m * p.pas * k + i * b), j = Math.max(1, Math.round(Math.min(a * .12, p.w * k * .009))), box = (i, r, l, h, m) => [px(i), py(r, m), px(i + l) - px(i) - j, py(r + h, m) - py(r, m) - j];
  g.fillStyle = C.fond; p.vides.forEach(([i, r, m]) => g.fillRect(...box(i, r, 1, 1, m)));
  p.t.forEach((t, q) => {
    const [X, Y, l, m] = box(t.x, t.y, t.w, t.h, t.m), vif = !o.vif || o.vif(t); if (q >= n) { g.fillStyle = C.fond; return g.fillRect(X, Y, l, m); }
    if (!t.j.l.length) { g.fillStyle = o.vif && vif ? C.repos : C.vide; return g.fillRect(X, Y, l, m); }
    // Deux sports le même jour : le carreau est coupé, dans sa longueur
    const s = t.j.l.slice(0, 2), long = l >= m, d = s.length > 1 ? j : 0; s.forEach(([id], z) => {
      const c = s.length > 1 ? (long ? (l - d) / 2 : (m - d) / 2) : 0, bx = c ? long ? [X + z * (c + d), Y, c, m] : [X, Y + z * (c + d), l, c] : [X, Y, l, m], k = Math.max(bx[2], bx[3]), im = o.sol[id], [ax, ay] = vise(id);
      if (!im) { g.fillStyle = C.vide; return g.fillRect(...bx); }
      // Retourné un carreau sur deux, comme des carreaux de ciment : voisins, ils se répondent
      g.save(); g.beginPath(); g.rect(...bx); g.clip(); g.translate(bx[0] + bx[2] / 2, bx[1] + bx[3] / 2); g.scale(t.x >> 1 & 1 ? -1 : 1, t.y >> 1 & 1 ? -1 : 1); g.drawImage(matrice(id, im, k), -bx[2] / 2 + (bx[2] - k) * ax, -bx[3] / 2 + (bx[3] - k) * ay, k, k); g.restore();
    });
    if (!vif) { g.globalAlpha = .8; g.fillStyle = C.joint; g.fillRect(X, Y, l, m); g.globalAlpha = 1; }
  });
}
// Le carreau sous le doigt, en points de la pose
export const touche = (p, x, y) => { const m = Math.floor(y / p.pas), i = x / p.a, r = (y - m * p.pas) / p.b; return p.t.find(t => t.m === m && i >= t.x && i < t.x + t.w && r >= t.y && r < t.y + t.h) || null; };

// L'affiche : les douze frises, l'année dessous
export const FORMATS = { post: [1080, 1350], story: [1080, 1920] };
export function affiche(cv, js, o) {
  const [W, H] = FORMATS[o.fmt], C = COUL[o.c] || COUL.nuit, g = cv.getContext('2d'), M = 76, st = o.fmt === 'story'; cv.width = W; cv.height = H; g.fillStyle = C.joint; g.fillRect(0, 0, W, H);
  const f = (s, w) => { g.font = `${w} ${s}px ${w < 500 ? SER : SAN}`; try { g.letterSpacing = `${w < 500 ? -s * .028 : 0}px`; } catch {} }, tx = (t, x, y, s, w, c, al = 'left') => { f(s, w); g.textAlign = al; g.fillStyle = c; g.fillText(t, x, y); };
  const n = js.filter(j => j.l.length).length, bas = st ? H - 250 : H - M, y = bas - (st ? 92 : 66); f(400, 400);
  // En story, l'année va d'une marge à l'autre
  const u = g.measureText(o.year), T = st ? 400 * (W - 2 * M) / (u.actualBoundingBoxLeft + u.actualBoundingBoxRight) : 230, p = pave(js, W, y - T * .72 - (st ? 100 : 70)); dalle(g, p, 0, 0, 1, o);
  tx(o.year, M + T / 400 * u.actualBoundingBoxLeft, y, T, 400, C.ink); if (st) tx(`${n} ${n < 2 ? 'jour' : 'jours'} de sport`, M, bas, 40, 500, C.ink); else { tx(String(n), W - M, y - 56, 92, 400, C.ink, 'right'); tx(n < 2 ? 'jour de sport' : 'jours de sport', W - M, y, 34, 500, C.mut, 'right'); tx(o.sub || `Un carreau par jour${p.ms.length > 1 ? ', une ligne par mois' : ''}`, M, bas, 30, 500, C.mut); }
  tx('Sportpagnan', W - M, bas, st ? 36 : 30, 500, C.mut, 'right'); if (st && o.sub) tx(o.sub, M, bas + 56, 30, 500, C.mut); return cv;
}
