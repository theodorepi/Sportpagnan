// Dessin des images de la rétrospective, 1080 × 1920. dessine(canvas, page, res, t, w) : t va de 0 à 1 pendant l'apparition, w est la largeur voulue.
// res : { sol: { id: image }, ph: [photos], barre: image }. Les textes restent entre 250 et 1640, là où Instagram ne pose rien.
import { addDays, kdate } from './logic.js';
import { pal } from './images.js';
import { place } from './traces.js';
const SER = 'Newsreader, Georgia, serif', SAN = '"Instrument Sans", system-ui, sans-serif', W = 1080, H = 1920, M = 76, LW = W - 2 * M;
const doux = t => 1 - (1 - Math.max(0, Math.min(1, t))) ** 3;

export function dessine(cv, p, res, t = 1, w = W) {
  const k = w / W; if (cv.width !== w) { cv.width = w; cv.height = Math.round(H * k); } const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H);
  const N = pal('nuit'), f = (s, b = 400) => { g.font = `${b} ${s}px ${b < 500 ? SER : SAN}`; try { g.letterSpacing = `${(b < 500 ? -s * .028 : 0) * k}px`; } catch {} }, larg = (x, s, b) => { f(s, b); return g.measureText(x).width; };
  const tx = (x, X, Y, s, b, c, al = 'left') => { f(s, b); g.textAlign = al; g.fillStyle = c; g.fillText(x, X, Y); };
  const tient = (x, s, b, max, min = 24) => { while (s > min && larg(x, s, b) > max) s -= 2; return s; }, bref = (x, s, b, max) => { if (larg(x, s, b) <= max) return x; while (x.length > 2 && larg(x + '…', s, b) > max) x = x.slice(0, -1).trimEnd(); return x + '…'; };
  const lig = (x, X, Y, s, b, c, max = LW, min = 26, al) => { const z = tient(x, s, b, max, min); tx(bref(x, z, b, max), X, Y, z, b, c, al); return z; };
  const rect = (c, x, y, a, h) => { g.fillStyle = c; g.fillRect(x, y, a, h); }, rond = (c, x, y, r) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fillStyle = c; g.fill(); };
  const couvre = (im, x, y, a, h, c = N.lo) => { if (!im) return rect(c, x, y, a, h); const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, z = Math.max(a / iw, h / ih); g.save(); g.beginPath(); g.rect(x, y, a, h); g.clip(); g.drawImage(im, x + (a - iw * z) / 2, y + (h - ih * z) / 2, iw * z, ih * z); g.restore(); };
  const marque = (c, y = 1630) => tx('Sportpagnan', M, y, 30, 500, c);
  const chif = (l, y, c, m, x = M) => l.forEach(([v, n], i) => { const a = LW / Math.max(2, l.length); lig(v, x + i * a, y, 92, 400, c, a - 30, 40); lig(n, x + i * a, y + 46, 32, 500, m, a - 30, 22); });
  // Un très grand chiffre, qui prend la largeur. Rend sa ligne de base
  const geant = (v, y, c, max = 620) => { const s = tient(v, max, 400, LW + 10, 60); tx(v, M - s * .04, y + s * .7, s, 400, c); return y + s * (v.includes(',') ? .8 : .7); };

  const S = {
    une() {
      rect(N.bg, 0, 0, W, H); const n = p.sols.length, h = 1080; p.sols.forEach((id, i) => { const y0 = Math.round(i * h / n), y1 = Math.round((i + 1) * h / n), a = W * doux(t * 1.5 - i * .12); g.save(); g.beginPath(); g.rect(i % 2 ? W - a : 0, y0, a, y1 - y0); g.clip(); couvre(res.sol[id], 0, y0, W, y1 - y0); g.restore(); });
      lig(p.kick, M, 1190, 62, 400, N.ink); const s = tient(p.year, 470, 400, LW + 20); tx(p.year, M - s * .04, 1190 + 60 + s * .68, s, 400, N.ink); lig(p.sub, M, 1630, 34, 500, N.mut, LW - 230); tx('Sportpagnan', W - M, 1630, 30, 500, N.mut, 'right');
    },
    temps() {
      const C = pal('sport', p.sp); rect(C.bg, 0, 0, W, H); const y = geant(p.v, 300, C.ink, 760); lig(p.u, M, y + 130, 110, 400, C.ink); const z = y + 330; chif(p.stats, z, C.tac, C.mut); tx('Sportpagnan', M, z + 130, 30, 500, C.mut); const q = z + 200, h = (H - q) * doux(t * 1.3); couvre(res.sol[p.sp], 0, H - h, W, H - q);
    },
    jours() {
      rect(N.bg, 0, 0, W, H); const z = tient(String(p.n), 190, 400, 420); tx(String(p.n), M - 6, 390, z, 400, N.ink); const x = M + larg(String(p.n), z, 400) + 26; lig(p.n < 2 ? 'jour actif' : 'jours actifs', x, 336, 44, 600, N.ink, W - M - x); if (p.sub) lig(p.sub, x, 388, 40, 500, N.mut, W - M - x);
      // Une journée à deux sports est partagée en deux
      const cel = (d, X, Y, a, h, mat) => { const l = (p.by[d] || []).slice(0, 3); if (!l.length) return rect(N.lo, X, Y, a, h); l.forEach((q, i) => { const xx = X + a * i / l.length; mat ? couvre(res.sol[q.sp], xx, Y, a / l.length, h, q.c) : rect(q.c, xx, Y, a / l.length, h); }); };
      if (p.court) {
        const n = Math.round((kdate(p.to) - kdate(p.from)) / 864e5) + 1, col = Math.min(n, 7), li = Math.ceil(n / 7), a = LW / col, h = li < 5 ? [n < 8 ? 940 : 420, 330, 240, 190][li - 1] : Math.min(a, 1000 / li), y0 = 520; for (let i = 0; i < col; i++) tx('DLMMJVS'[kdate(addDays(p.from, i)).getDay()], M + a * i, y0 - 24, 30, 500, N.mut);
        for (let i = 0; i < n; i++) { const d = addDays(p.from, i); if (d < p.start || i / n > t * 1.1) continue; const X = M + a * (i % 7), Y = y0 + h * Math.floor(i / 7); cel(d, X, Y, a - 10, h - 10, true); if (!p.by[d]) tx(String(kdate(d).getDate()), X + 14, Y + Math.min(44, h * .6), Math.min(32, h * .4), 500, N.mut); }
      } else {
        const a = LW / 12, h = 1010 / 31, y0 = 500; 'JFMAMJJASOND'.split('').forEach((m, i) => tx(m, M + a * i, y0 - 22, 28, 500, N.mut));
        for (let m = 0; m < 12; m++) for (let j = 1, n = new Date(+p.year, m + 1, 0).getDate(); j <= n; j++) { const d = `${p.year}-${String(m + 1).padStart(2, '0')}-${String(j).padStart(2, '0')}`; if (d < p.start || d > p.to || (m * 31 + j) / 372 > t * 1.1) continue; cel(d, M + a * m, y0 + h * (j - 1), a - 8, h - 6); }
      }
      let X = M, Y = 1576; for (const q of p.leg) { const z = larg(q.name, 30, 500) + 34; if (X + z > W - M) { if (Y > 1576) break; X = M; Y += 52; } rect(q.c, X, Y - 21, 22, 22); tx(q.name, X + 34, Y, 30, 500, N.ink); X += z + 36; }
    },
    sports() {
      rect(N.bg, 0, 0, W, H); lig(`${p.n} sports`, M - 4, 350, 150, 400, N.ink); const l = p.rows, haut = 440, tot = l.reduce((n, r) => n + r.min, 0), min = 118, reste = 1130 - min * l.length; let y = haut;
      l.forEach((r, i) => { const h = min + reste * r.min / tot, q = doux(t * 1.5 - i * .12), a = 430 * q; couvre(res.sol[r.sp], 0, y, a, h - 10, r.c); const c = y + h / 2, z = Math.min(84, h * .5); lig(r.name, 480, c + z * .02, z, 400, N.ink, W - M - 480, 40); lig(`${r.v}, ${r.d}`, 480, c + z * .02 + 44, 32, 500, N.mut, W - M - 480); y += h; });
      if (p.more) tx(`et ${p.more} ${p.more < 2 ? 'autre' : 'autres'}`, 480, 1630, 32, 500, N.mut); marque(N.mut);
    },
    dist() {
      const C = pal('sport', p.sp); rect(C.bg, 0, 0, W, H); const y = geant(p.v, 270, C.ink, 480); lig(p.u, M, y + 100, 84, 400, C.ink); lig(p.sub, M, y + 160, 36, 500, C.mut); const haut = y + 260, bas = 1480, sur = C.ac === '#ffffff' ? '#14151c' : C.bg;
      if (p.pts) { const n = Math.max(2, Math.ceil(p.pts.length * Math.min(1, t * 1.1))), l = p.pts.slice(0, n), Y = v => bas - (bas - haut) * v; g.beginPath(); g.moveTo(0, H); g.lineTo(0, bas); l.forEach(([a, v], i) => { if (i) g.lineTo(a * W, Y(l[i - 1][1])); g.lineTo(a * W, Y(v)); }); g.lineTo(l.at(-1)[0] * W, H); g.closePath(); g.fillStyle = C.ac; g.fill(); if (t < 1) rect(C.ac, 0, bas, W, H - bas); }
      else if (p.seul) { const h = (H - haut) * doux(t * 1.3); couvre(res.sol[p.sp], 0, H - h, W, H - haut); }
      else { const n = p.bars.length, a = W / n; rect(C.ac, 0, bas, W, H - bas); p.bars.forEach((v, i) => rect(C.ac, a * i + (n > 1 ? 5 : 0), bas - (bas - haut) * v * doux(t * 1.4 - i * .04), a - (n > 1 ? 10 : 0), bas - haut)); }
      if (p.stats.length) chif(p.stats, 1530, sur, sur); if (p.pts) { tx(p.ax[0], M, 1650, 30, 500, sur); tx(p.ax[1], W - M, 1650, 30, 500, sur, 'right'); }
    },
    traces() {
      rect(N.bg, 0, 0, W, H); lig(`${p.n} parcours`, M - 4, 370, 150, 400, N.ink); const n = p.l.length, col = n < 2 ? 1 : n < 7 ? 2 : n < 13 ? 3 : n < 25 ? 4 : 5, li = Math.ceil(n / col), a = LW / col, h = Math.min(a * 1.15, 1110 / li), y0 = 450 + (1110 - h * li) / 2;
      p.l.forEach((q, i) => { const pad = a * .1, X = M + a * (i % col) + pad, Y = y0 + h * Math.floor(i / col) + pad, l = place(q.parts, a - 2 * pad, h - 2 * pad), z = l.reduce((s, m) => s + m.length, 0), fin = z * doux(t * 1.4 - i / n * .4); let c = 0; g.strokeStyle = q.c; g.lineWidth = [0, 12, 9, 7, 6, 5][col]; g.lineJoin = g.lineCap = 'round'; l.forEach(m => { g.beginPath(); m.forEach(([u, v], j) => { if (c++ <= fin) g[j ? 'lineTo' : 'moveTo'](X + u, Y + v); }); g.stroke(); }); });
      marque(N.mut);
    },
    muscu() {
      const C = pal('sport', 'muscu'); rect(C.bg, 0, 0, W, H); const b = p.bar && res.barre, h = b ? 460 : 400; b ? couvre(b, 0, 0, W, h, '#26282d') : couvre(res.sol.muscu, 0, 0, W, h); const y = geant(p.v, h + 90, C.ink, 400); lig(p.u, M, y + 96, 80, 400, C.ink); lig(p.sub, M, y + 154, 36, 500, C.mut);
      const l = p.rows, pas = 84, y0 = 1540 - (l.length - 1) * pas; l.forEach(([n, v], i) => { const Y = y0 + i * pas, a = larg(v, 40, 600); tx(v, W - M, Y, 40, 600, C.tac, 'right'); lig(n, M, Y, 40, 500, C.ink, LW - a - 30, 28); if (i) rect(C.lo, M, Y - pas + 26, LW, 2); }); marque(C.mut);
    },
    records() {
      const C = pal('clair'); rect(C.bg, 0, 0, W, H); const l = p.rows, y = l.length ? geant(String(p.n), 280, C.tac, 420) : geant(String(p.n), 380, C.tac, 900); lig(p.n < 2 ? 'record battu' : 'records battus', M, y + 100, 90, 400, C.ink);
      const pas = 146, y0 = 1540 - (l.length - 1) * pas; l.forEach(([n, a, v], i) => { const Y = y0 + i * pas; if (i) rect(C.lo, M, Y - pas + 34, LW, 2); lig(n, M, Y - 62, 34, 500, C.mut); const q = tient(a + v, 66, 400, LW - 160, 40), z = larg(a, q, 400); tx(a, M, Y + 4, q, 400, C.mut); const X = M + z + 34, L = 90 * doux(t * 1.5 - i * .1); g.strokeStyle = C.tac; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round'; if (L > 12) { g.beginPath(); g.moveTo(X, Y - 18); g.lineTo(X + L, Y - 18); g.moveTo(X + L - 16, Y - 34); g.lineTo(X + L, Y - 18); g.lineTo(X + L - 16, Y - 2); g.stroke(); } tx(v, X + 124, Y + 4, q, 400, C.ink); }); marque(C.mut);
    },
    mois() {
      rect(N.bg, 0, 0, W, H); const s = lig(p.v, M - 6, 440, 260, 400, N.ink, LW + 6, 80); lig(p.sub, M, 440 + s * .12 + 60, 42, 500, N.mut); const a = W / 12, bas = 1590, haut = 640;
      p.l.forEach((m, i) => { const h = (bas - haut) * m.h * doux(t * 1.4 - i * .03), X = a * i + 4; if (h > 0) i === p.best ? couvre(res.sol[m.sp], X, bas - h, a - 8, h) : rect(N.lo, X, bas - h, a - 8, h); tx('JFMAMJJASOND'[i], X + a / 2 - 4, bas + 46, 30, i === p.best ? 600 : 500, i === p.best ? N.ink : N.mut, 'center'); });
    },
    rythme() {
      const C = pal('encre'); rect(C.bg, 0, 0, W, H); const s = lig(p.v, M - 6, 440, 260, 400, C.ink, LW + 6, 80); lig(p.sub, M, 440 + s * .12 + 60, 42, 500, C.mut);
      const y0 = 640, h = 98; p.l.forEach((v, i) => { const y = y0 + i * h, on = i === p.best, a = 190 + (W - 190 - 40) * v * doux(t * 1.4 - i * .05); g.globalAlpha = on ? 1 : .16; rect(C.ink, 0, y, a, h - 10); g.globalAlpha = 1; tx(['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'][i], M, y + 58, 38, 600, on ? C.bg : C.ink); if (p.nb[i]) tx(String(p.nb[i]), a - 24, y + 58, 38, 600, on ? C.bg : C.ink, 'right'); });
      if (p.stats.length) { tx(p.stats[0][0], M, 1530, 150, 400, C.ink); const x = M + larg(p.stats[0][0], 150, 400) + 24; lig(p.stats[0][1], x, 1530, 44, 600, C.ink, W - M - x); } marque(C.mut);
    },
    match() {
      const C = pal('sport', p.sp); rect(C.bg, 0, 0, W, H); const y = geant(String(p.n), 280, C.ink, 640); lig(p.u, M, y + 120, 110, 400, C.ink); lig(p.sub, M, y + 184, 38, 500, C.mut); const n = p.l.length, haut = y + 260, dispo = 1540 - haut; let col = 2; while (col < 24 && Math.ceil(n / col) * (LW / col) > dispo) col++; col = Math.max(col, Math.min(n, 5)); const d = LW / col;
      p.l.forEach((v, i) => { if (i / n > t * 1.1) return; const X = M + d * (i % col + .5), Y = haut + d * (Math.floor(i / col) + .5), r = d * .4; if (v > 0) rond(C.ac, X, Y, r); else { g.beginPath(); g.arc(X, Y, r - 3, 0, 7); g.strokeStyle = C.ink; g.lineWidth = Math.max(3, d * .035); g.stroke(); if (!v) rond(C.ink, X, Y, r * .25); } });
      tx(`Plein : gagné. ${p.nul ? 'Point : nul. ' : ''}Vide : perdu.`, M, 1630, 30, 500, C.mut);
    },
    photos() {
      rect(N.bg, 0, 0, W, H); const l = res.ph || [], n = l.length, G = { 1: [[0, 0, 1, 1]], 2: [[0, 0, 1, .5], [0, .5, 1, .5]], 3: [[0, 0, 1, .5], [0, .5, .5, .5], [.5, .5, .5, .5]], 4: [[0, 0, 1, .42], [0, .42, .5, .29], [.5, .42, .5, .29], [0, .71, 1, .29]], 5: [[0, 0, 1, .4], [0, .4, .5, .3], [.5, .4, .5, .3], [0, .7, .5, .3], [.5, .7, .5, .3]], 6: [[0, 0, .5, .34], [.5, 0, .5, .34], [0, .34, .5, .33], [.5, .34, .5, .33], [0, .67, .5, .33], [.5, .67, .5, .33]] }[n] || [];
      l.forEach((im, i) => { const [x, y, a, h] = G[i]; g.globalAlpha = doux(t * 1.6 - i * .1); couvre(im, x * W + (x ? 5 : 0), y * H + (y ? 5 : 0), a * W - (x || a < 1 ? 5 : 0), h * H - 5); g.globalAlpha = 1; });
      const d = g.createLinearGradient(0, 1920, 0, 1180); d.addColorStop(0, 'rgba(12,13,18,.85)'); d.addColorStop(.5, 'rgba(12,13,18,.6)'); d.addColorStop(1, 'rgba(12,13,18,0)'); g.fillStyle = d; g.fillRect(0, 1180, W, 740); tx(p.year, M - 6, 1630, 210, 400, '#fff'); tx('Sportpagnan', W - M, 1630, 30, 500, '#ffffffd9', 'right');
    },
    fin() {
      rect(N.bg, 0, 0, W, H); const n = p.sols.length; p.sols.forEach((id, i) => { const a = Math.round(i * W / n), b = Math.round((i + 1) * W / n); couvre(res.sol[id], a, 0, b - a, 330); }); const s = tient(p.year, 330, 400, LW); tx(p.year, M - s * .04, 610, s, 400, N.ink); lig(p.sub, M, 680, 36, 500, N.mut);
      const l = p.rows, pas = Math.min(158, 860 / l.length), num = Math.max(...l.map(r => larg(r[0], 112, 400))); l.forEach(([v, u], i) => { const Y = 1545 - (l.length - 1 - i) * pas; tx(v, M - 3, Y, 112, 400, i ? N.ink : N.ac); lig(u, M + num + 36, Y, 44, 500, N.mut, LW - num - 36, 28); }); marque(N.mut);
    },
  };
  S[p.k](); return cv;
}
