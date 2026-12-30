// Les sept styles d'image à partager. draw(canvas, o, p) dessine tout ; rien d'autre ne sort d'ici.
// o : contenu { sols, sol (images des sols), kick, title, sub, stats [[valeur, nom]], rows [[nom, valeur, part?]], log, parts, el, sets, balls, score, bars, min, plan, pas (marches d'un record, de 0 à 1), nuit (sol presque noir, à éclaircir) }
// p : réglages { s style, fmt, c couleur, det, hero rang du chiffre en avant, photo, cad cadrage de 0 à 1 }
import { place } from './traces.js';
export const SER = 'Newsreader, Georgia, serif', SAN = '"Instrument Sans", system-ui, sans-serif'; const BL = '#ffffff';
export const FONTS = [`400 40px ${SER}`, `500 40px ${SAN}`, `600 40px ${SAN}`];
export const SIZES = { post: [1080, 1350], story: [1080, 1920] };
// Nom, couleur de départ. Les deux styles à photo prennent le sol du sport tant qu'aucune photo n'est choisie
export const STYLES = { terrain: ['Terrain', 'nuit'], affiche: ['Affiche', 'sport'], dessin: ['Dessin', 'nuit'], carnet: ['Carnet', 'clair'], photo: ['Plein cadre', 'sport'], cadre: ['Tirage', 'clair'], colle: ['Autocollant', 'clair'] };
export const isPh = s => s === 'photo' || s === 'cadre';
export const COULS = { sport: 'Sport', nuit: 'Nuit', clair: 'Clair', encre: 'Encre' };
// Fond, texte et touche de couleur, tirés du sol de chaque sport
const EAU = ['#176a8e', '#f0fafd', '#ffd0b5'], GOM = ['#30333b', '#eceef2', '#a5b1ff'];
const SP = {
  muscu: ['#dfe1e6', '#23252c', '#3a46b5'], crossfit: ['#bf3226', '#fff3ef', '#ffd9d2'], hyrox: ['#3f6d35', '#f4f8ee', '#dbe8a8'], hiit: ['#e8c23a', '#23252c', '#363c96'], corde: ['#30333b', '#eceef2', '#e8c23a'], elliptique: GOM,
  volley: ['#e38a35', '#0e3337', BL], beach: ['#d9b777', '#1c2c4e', '#1d4590'], basket: ['#c98f54', '#26170a', BL], hand: ['#1f5fa1', BL, '#f5d77c'], foot: ['#3a7236', '#f4f8ee', '#cfe8a9'], rugby: ['#2f6330', '#f4f8ee', '#cfe8a9'], hockey: ['#dbe8f0', '#17284a', '#c0352c'],
  tennis: ['#a94c27', '#fff6ee', '#ffd7bd'], padel: ['#2458a6', '#f0f6fb', '#a9cdec'], badminton: ['#1b6e51', '#effaf4', '#a9e2c9'], ping: ['#1f5c9c', '#f0f6fb', '#aed2f3'], squash: ['#c98f54', '#26170a', '#6b100b'], pickle: ['#1f6f78', '#effafa', '#bdece8'],
  martial: ['#b3352d', '#fff3ef', '#ffd2c9'], judo: ['#e2b93b', '#2a2410', '#96291f'], jjb: ['#2a5fae', '#f0f6fb', '#b5d2f5'], karate: ['#2c5ea8', '#f0f6fb', '#ffc9bf'], lutte: ['#2257a0', '#f0f6fb', '#f0c650'], mma: ['#d9d6cf', '#26282d', '#a8382c'], boxe: ['#2b63b0', '#f0f6fb', '#ffcbc4'], muay: ['#b0332b', '#f9efdf', '#f7d9a4'],
  running: ['#a63b28', '#fff3ec', '#ffd2bd'], athle: ['#a63b28', '#fff3ec', '#ffd2bd'], marche: ['#c3c6cd', '#23252c', '#363f9e'], trail: ['#44603a', '#f6efe0', '#edc797'], rando: ['#5a664f', '#f2f5ec', '#dfe5a8'], velo: ['#3f424a', BL, '#c9d0ff'], vtt: ['#74502f', '#f8ecdc', '#ecc99b'], ht: GOM, triathlon: EAU,
  natation: EAU, rameur: EAU, ski: ['#e4edf4', '#1d2f42', '#2b689a'], escalade: ['#f0c03a', '#29282e', '#a3241c'], yoga: ['#6a5dac', '#f6f2ff', '#f0d9b5'], danse: ['#74492b', '#f9ecdf', '#eec49c'],
  golf: ['#2f6b33', '#f1f8ec', '#b2e79f'], arc: ['#f2cf3a', '#26282d', '#b32a20'], petanque: ['#b9ab94', '#2c2519', '#7a2f0b'], escrime: ['#a9afba', '#1d1f26', '#28338a'], gym: ['#b93a2a', '#fff3ef', '#ffd2c9'], equitation: ['#d9b777', '#33240c', '#74430d'],
  club: ['#3b4a63', '#eef3fa', '#a9c4e6'], dist: ['#3f424a', BL, '#c9d0ff'], temps: GOM,
};
const CO = { nuit: ['#14151c', '#eeeef2', '#a5b1ff'], clair: ['#f5f5f2', '#1b1d28', '#3a46b5'], encre: ['#a5b1ff', '#14151c', BL] };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, k) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
// ac : grandes surfaces ; tac : la même touche pour du texte, lisible même quand elle est blanche sur un fond clair
export const pal = (c, sp) => { const [bg, ink, ac] = c === 'sport' ? SP[sp] || GOM : CO[c] || CO.nuit; return { bg, ink, ac, tac: ac === BL ? ink : ac, mut: mix(bg, ink, .68), lo: mix(bg, ink, .16) }; };
export const PALS = Object.keys(SP);
// Où viser dans le dessin du sol quand il est recadré
const VISE = { 0: ['volley', 'beach', 'tennis', 'badminton', 'ping', 'pickle', 'gym', 'club', 'temps', 'squash', 'trail', 'escalade'], 1: ['muscu', 'crossfit', 'lutte', 'mma', 'petanque', 'foot'] };
export const vise = id => ['basket', 'hand'].includes(id) ? [0, 1] : VISE[0].includes(id) ? [0, 0] : VISE[1].includes(id) ? [1, 1] : [.5, .5];

export function draw(cv, o, p) {
  const [W, H] = SIZES[p.fmt], g = cv.getContext('2d'), story = p.fmt === 'story', M = 76, LW = W - 2 * M, top = story ? 270 : M, bas = story ? H - 300 : H - M, sp = o.sols[0], C = pal(p.c, sp), map = p.det && o.parts?.length > 0, all = o.rows || [], title = o.title || o.kick, date = o.sub || o.kick; cv.width = W; cv.height = H;
  const f = (s, w = 400) => { g.font = `${w} ${s}px ${w < 500 ? SER : SAN}`; try { g.letterSpacing = `${w < 500 ? -s * .028 : 0}px`; } catch {} };
  const larg = (t, s, w) => { f(s, w); return g.measureText(t).width; };
  const tx = (t, x, y, s, w, c, al = 'left') => { f(s, w); g.textAlign = al; g.fillStyle = c; g.fillText(t, x, y); g.textAlign = 'left'; };
  const tient = (t, s, w, max, min = 24) => { while (s > min && larg(t, s, w) > max) s -= 2; return s; };
  const bref = (t, s, w, max) => { if (larg(t, s, w) <= max) return t; while (t.length > 2 && larg(t + '…', s, w) > max) t = t.slice(0, -1).trimEnd(); return t + '…'; };
  // Texte sur une ligne : il rétrécit un peu, puis se coupe
  const lig = (t, x, y, s, w, c, max, min = 26, al) => { const z = tient(t, s, w, max, min); tx(bref(t, z, w, max), x, y, z, w, c, al); return z; };
  const coupe = (t, s, max) => { const l = ['']; for (const m of t.split(/\s+/)) { const n = l.at(-1) ? l.at(-1) + ' ' + m : m; if (!l.at(-1) || larg(n, s, 400) <= max) l[l.length - 1] = n; else l.push(m); } return l; };
  const titre = (x, y, max, s, c, n = 2) => { let l; while (((l = coupe(title, s, max)).length > n || l.some(t => larg(t, s, 400) > max)) && s > 52) s -= 4; if (l.length > n) { l.length = n; l[n - 1] += '…'; } l.forEach((t, i) => tx(bref(t, s, 400, max), x - s * .03, y + s * .74 + i * s * .94, s, 400, c)); return y + s * .74 + (l.length - 1) * s * .94; };
  const rect = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const st = [o.stats[p.hero], ...o.stats.filter((_, i) => i !== p.hero)].filter(Boolean).slice(0, 3), som = l => l.reduce((a, b) => a + b, 0);
  // Rangée de chiffres posée en y. Rend le haut du bloc
  const chif = (l, x, y, max, s, c, m) => { if (!l.length) return y; const cap = max / l.length + 10, nz = l.map(([, n]) => tient(n, 30, 500, cap)), nom = l.map(([, n], i) => bref(n, nz[i], 500, cap)); let ws; s += 2; do { s -= 2; ws = l.map(([v], i) => Math.max(larg(v, s, 400), larg(nom[i], nz[i], 500))); } while (s > 36 && som(ws) + 44 * (l.length - 1) > max); const gap = Math.min(90, l.length > 1 ? (max - som(ws)) / (l.length - 1) : 0); l.forEach(([v], i) => { lig(v, x, y - 54, s, 400, c, max); tx(nom[i], x, y, nz[i], 500, m); x += ws[i] + gap; }); return y - 54 - s * .74; };
  const trait = (x, y, w, h, c, e) => { if (!map || w < 40 || h < 40) return; const l = place(o.parts, w, h); g.strokeStyle = c; g.lineWidth = e; g.lineJoin = g.lineCap = 'round'; l.forEach(q => { g.beginPath(); q.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](x + a, y + b)); g.stroke(); }); };
  const couvre = (im, x, y, w, h, ax = .5, ay = .5) => { if (!im) return rect(C.lo, x, y, w, h); const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, k = Math.max(w / iw, h / ih); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(im, x + (w - iw * k) * ax, y + (h - ih * k) * ay, iw * k, ih * k); g.restore(); };
  // Le sol du sport, ou une bande par sport dans un bilan
  const sols = (x, y, w, h) => { const l = (o.sol || []).slice(0, 4), n = l.length || 1; if (n === 1) return couvre(l[0], x, y, w, h, ...vise(sp)); l.forEach((im, i) => couvre(im, Math.round(x + i * w / n), y, Math.ceil(w / n), h, ...vise(o.sols[i]))); };
  const fond = (x, y, w, h) => p.photo ? couvre(p.photo, x, y, w, h, p.cad ?? .5, p.cad ?? .5) : sols(x, y, w, h);
  const marque = (x, y, c, al) => tx('Sportpagnan', x, y, 30, 500, c, al);
  const combien = (l, max) => l.length > max ? [...l.slice(0, max - 1), [`et ${l.length - max + 1} autres`, '']] : l;
  // Lignes du détail, séparées par un filet, la dernière posée en yb. Rend le haut du bloc
  const lignes = (l, x, yb, w, pas, s, A) => { if (!l.length) return yb; l.forEach(([n, v], i) => { const y = yb - (l.length - 1 - i) * pas, vs = tient(v || '', s, 600, w * .6), vw = v ? larg(v, vs, 600) : 0; if (v) tx(v, x + w, y, vs, 600, A.tac, 'right'); lig(n, x, y, s, 500, v ? A.ink : A.mut, w - vw - 30, s - 6); if (i) rect(A.lo, x, y - pas + pas * .36, w, 2); }); return yb - (l.length - 1) * pas - s; };
  // Un record : le chiffre en très grand, et dessous chaque fois où il a été battu, une marche dans la matière du sol
  const escalier = () => {
    const [v, n] = st[0], [, a, u = ''] = v.match(/^(.*\d)\s(\D+)$/) || [0, v], zones = []; let y = top + 58, s = story ? 400 : 360; rect(C.bg, 0, 0, W, H); lig(title, M, y, 78, 400, C.ink, LW - 240, 44); marque(W - M, y, C.mut, 'right');
    const lu = () => u ? larg(u, s * .3, 400) + s * .09 : 0; while (s > 90 && larg(a, s, 400) + lu() > LW) s -= 4; y += 72 + s * .72; const w = larg(a, s, 400); tx(a, M - s * .03, y, s, 400, C.ink); if (u) tx(u, M + w + s * .06, y, s * .3, 400, C.mut); const sol0 = y + 56;
    y += /,/.test(a) ? 74 + s * .1 : 74; const l1 = n && n !== 'Record' ? `${n}, ${date[0].toLowerCase()}${date.slice(1)}` : date; lig(l1, M, y, 36, 500, C.mut, LW); zones.push([M + larg(l1, 36, 500), y]);
    if (p.det && st.length > 1) { let x = M; y += 128; st.slice(1).forEach(([v, n]) => { tx(v, x - 2, y, 80, 400, C.ink); tx(n, x, y + 48, 30, 500, C.mut); x += Math.max(larg(v, 80, 400), larg(n, 30, 500)) + 64; }); zones.push([x - 64, y + 48]); }
    // L'escalier monte aussi haut que le texte le laisse passer
    const pied = story ? 330 : 120, q = o.pas; let h0 = sol0; const Y = v => h0 + (H - pied - h0) * (1 - v); while (h0 < H - pied - 160 && zones.some(([x, b]) => q.some(m => m.x * W < x + 40 && Y(m.y) < b + 56))) h0 += 10;
    g.save(); g.beginPath(); g.moveTo(0, H); g.lineTo(0, Y(q[0].y)); q.slice(1).forEach((m, i) => { g.lineTo(m.x * W, Y(q[i].y)); g.lineTo(m.x * W, Y(m.y)); }); g.lineTo(W, Y(q.at(-1).y)); g.lineTo(W, H); g.closePath(); g.clip(); sols(0, h0, W, H - h0); if (o.nuit) { g.globalCompositeOperation = 'lighten'; rect('#474b57', 0, h0, W, H - h0); } g.restore();
  };
  const S = {
    // Le sol du sport en grand, une étiquette dessous
    terrain() {
      const l = p.det && !map ? combien(all, story ? 9 : 5) : [], pas = 64, y = H - (l.length ? l.length * pas + 36 : 0) - 430 - (story ? 224 : 0); rect(C.bg, 0, 0, W, H); sols(0, 0, W, y);
      if (p.det) trait(M + 20, (story ? 230 : 0) + 75, LW - 40, y - (story ? 230 : 0) - 150, BL, 13);
      const b = chif(st, M, bas, LW, 96, C.ink, C.mut); lignes(l, M, b - 54, LW, pas, 36, C); const ty = y + 62; titre(M, ty, LW, 112, C.ink, 1); lig(date, M, ty + 138, 32, 500, C.mut, LW - 210); marque(W - M, ty + 138, C.mut, 'right');
    },
    // Un chiffre qui prend toute la place
    affiche() {
      rect(C.bg, 0, 0, W, H); const [v, n] = st[0] || ['', ''], m = v.match(/^([\d:,.\s-]*\d)(?:\s+(\/?\D+))?$/), num = m ? m[1] : v, un = m?.[2] || '', rest = st.slice(1);
      if (num.length < 4) {
        const l = p.det && !map ? combien(all, story ? 9 : 5) : []; let s = story ? 1000 : p.det ? 640 : 860; while (s > 60 && larg(num, s, 400) > LW + 20) s -= 6; const y = top + s * .7, nx = M + larg(num, s, 400), cote = un && nx + 20 + larg(un, 120, 400) < W - M; tx(num, M - s * .045, y, s, 400, C.ink); if (cote) tx(un, nx + 10, y, 120, 400, C.ink);
        lig(un && !cote ? `${un}, ${n[0].toLowerCase()}${n.slice(1)}` : n, M, y + 70, 40, 600, C.tac, LW); lig(date, M, bas, 32, 500, C.mut, LW - 210); marque(W - M, bas, C.mut, 'right'); let b = bas - 58;
        if (p.det) b = (l.length ? lignes(l, M, b - 10, LW, 63, 36, C) : chif(rest, M, b, LW, 80, C.ink, C.mut)) - 40;
        const t = story ? 150 : 120; if (p.det && map) trait(M + 10, y + 120, LW - 20, b - t - y - 170, C.ac, 9); lig(title, M - 3, b - 6, t, 400, C.ink, LW, 60);
      } else {
        const L = bas - top; let s = 900; while (s > 60 && larg(num, s, 400) + (un ? larg(un, s * .3, 400) + s * .08 : 0) > L) s -= 4; const w = larg(num, s, 400); g.save(); g.translate(M + s * .665, bas); g.rotate(-Math.PI / 2); tx(num, -s * .03, 0, s, 400, C.ink); if (un) tx(un, w + s * .05, 0, s * .3, 400, C.ink); g.restore();
        const x = M + s * .665 + 64, cw = W - M - x, y = titre(x, top, cw, 120, C.ink, 4); lig(date, x, y + 66, 32, 500, C.mut, cw); marque(x, bas, C.mut); let b = bas - 74;
        if (p.det) { const l = map ? [] : combien(all, story ? 9 : 6); if (l.length && !map) lignes(l, x, b, cw, 58, 30, C); else { for (const r of [...rest].reverse()) { lig(r[1], x, b, 30, 500, C.mut, cw); lig(r[0], x, b - 42, 84, 400, C.ink, cw, 40); b -= 150; } trait(x + 8, y + 130, cw - 16, b - y - 150, C.ac, 9); } }
      }
    },
    // La séance devient le dessin
    dessin() {
      if (o.pas?.length) return escalier();
      rect(C.bg, 0, 0, W, H); const E = C.ac, y = titre(M, top, LW, story ? 150 : 128, C.ink, 2) + 64, y1 = bas - 70; lig(date, M, y, 34, 500, C.mut, LW - 210); marque(W - M, y, C.mut, 'right');
      if (map || o.el?.length > 1) {
        const el = o.el?.length > 1 ? o.el : null, pied = story ? 700 : 480, d = E === BL ? C.ink : C.bg; let fin = bas - 230;
        if (el) { const h = map ? story ? 330 : 230 : H - pied - y - 90, lo = Math.min(...el), k = h / (Math.max(...el) - lo || 1), hb = H - pied; g.beginPath(); g.moveTo(0, H); el.forEach((v, i) => g.lineTo(i * W / (el.length - 1), hb - (v - lo) * k)); g.lineTo(W, H); g.closePath(); g.fillStyle = E; g.fill(); fin = hb - h; }
        trait(M + 70, y + 50, LW - 140, fin - y - 70, C.ink, 9); chif(p.det ? st : st.slice(0, 1), M, bas, LW, p.det ? 112 : 200, el ? d : C.ink, el ? d : C.mut);
      } else if (o.sets?.length) {
        // Une barre par série ; vide quand elle n'est que prévue
        const l = o.sets, n = som(l.map(e => e[1].length)), gg = n > 30 ? 16 : 26, gp = n > 30 ? 3 : 6, bw = (LW - gg * (l.length - 1) - gp * (n - l.length)) / n, hh = y1 - y - 190; let x = M;
        l.forEach(([haut, s], i) => { const x0 = x; let hm = 0; for (const [k, t] of s) { const h = Math.max(56, hh * k); hm = Math.max(hm, h); if (o.plan) { g.strokeStyle = i ? C.ink : E; g.lineWidth = 4; g.strokeRect(x + 2, y1 - h + 2, Math.max(1, bw - 4), h - 4); } else rect(i ? C.ink : E, x, y1 - h, bw, h); const z = Math.min(30, bw * .56); if (p.det && t && z > 13) tx(t, x + bw / 2, y1 - 18, z, 600, o.plan ? C.ink : i ? C.bg : E === BL ? C.ink : C.bg, 'center'); x += bw + gp; } const w = x - gp - x0; if (p.det && haut) tx(haut, x0, y1 - hm - 18, tient(haut, 54, 400, w + gg - 4, 22), 400, C.ink); x += gg - gp; });
        tx(bref(p.det && !o.plan && l.some(e => e[0]) ? 'En haut les kilos, dans les barres les répétitions' : o.plan ? 'Une barre par série prévue' : 'Une barre par série', 28, 500, LW), M, bas, 28, 500, C.mut);
      } else if (o.balls?.length) {
        const l = o.balls.slice(0, 6), max = Math.max(...l.map(b => b[1] + b[2])), dy = (bas - 70 - y - 60) / l.length, lib = p.det ? 60 : 0, col = Math.min(max, 12), z = Math.min(LW / col, (dy - lib - 10) / Math.ceil(max / col), 150);
        l.forEach((b, i) => { const y0 = y + 60 + dy * i; if (p.det) { lig(b[0], M, y0 + 40, 36, 600, C.ink, LW - 200); tx(`${b[1]} sur ${b[1] + b[2]}`, W - M, y0 + 40, 36, 500, C.mut, 'right'); } for (let k = 0; k < b[1] + b[2]; k++) { const r = Math.max(2, z * .4), cx = M + z * (k % col) + r + 2, cy = y0 + lib + 14 + z * (Math.floor(k / col) + .4); g.beginPath(); g.arc(cx, cy, k < b[1] ? r : Math.max(1, r - 3), 0, 7); if (k < b[1]) { g.fillStyle = E; g.fill(); } else { g.strokeStyle = C.mut; g.lineWidth = Math.min(5, r / 3); g.stroke(); } } });
        tx('Plein : réussi. Vide : raté.', M, bas, 28, 500, C.mut);
      } else if (o.score?.length) {
        const l = o.score, un = l.length === 1 && Math.max(...l[0]) < 8, ch = c => c === C.ink ? C.bg : c === E && E !== BL ? C.bg : C.ink;
        if (un) { const [a, b] = l[0], n = Math.max(a, b, 1), h = Math.min((y1 - y - 60) / n, 260), w = LW / 2 - 6; [[a, M, E], [b, W / 2 + 6, C.ink]].forEach(([k, x, c]) => { for (let i = 0; i < n; i++) i < k ? rect(c, x, y1 - h * (i + 1) + 12, w, h - 12) : (g.strokeStyle = C.lo, g.lineWidth = 4, g.strokeRect(x + 2, y1 - h * (i + 1) + 14, w - 4, h - 16)); if (p.det && k) { const s = Math.min(150, h * .7); tx(String(k), x + 28, y1 - h * k + 12 + (h - 12) / 2 + s * .25, s, 400, ch(c)); } }); }
        else { const h0 = Math.min((y1 - y - 60) / l.length, 300), max = Math.max(...l.flat(), 1), k = (LW / 2) / max; l.forEach(([a, b], i) => { const yy = y1 - h0 * (l.length - i) + 14, h = h0 - 14, wa = Math.max(90, a * k), wb = Math.max(90, b * k), z = Math.min(110, h * .62), ca = a > b ? E : C.lo, cb = b > a ? C.ink : C.lo; rect(ca, W / 2 - wa, yy, wa - 4, h); rect(cb, W / 2 + 4, yy, wb - 4, h); tx(String(a), W / 2 - wa + 22, yy + h / 2 + z * .25, z, 400, ch(ca)); tx(String(b), W / 2 + wb - 22, yy + h / 2 + z * .25, z, 400, ch(cb), 'right'); }); }
        tx('Nous', M, bas, 30, 500, C.mut); un ? tx('Eux', W / 2 + 6, bas, 30, 500, C.mut) : tx('Eux', W - M, bas, 30, 500, C.mut, 'right');
      } else if (o.bars?.length) {
        const l = o.bars, t = som(l.map(b => b[0])), gp = l.length > 40 ? 2 : 6, w = LW - gp * (l.length - 1), b = p.det ? chif(st, M, bas, LW, 100, C.ink, C.mut) - 40 : bas; let x = M; for (const [n, z] of l) { const bw = Math.max(1, w * n / t), h = (b - y - 60) * [.16, .36, .58, .8, 1][z]; rect(z > 2 ? E : mix(C.bg, C.ink, [.3, .5, .72][z]), x, b - h, bw, h); x += bw + gp; }
      } else if (all.some(r => r[2] !== undefined)) {
        // Bilan : une colonne par sport, dans la matière de son sol
        const l = all.filter(r => r[2] !== undefined).slice(0, 5), gp = 18, w = (LW - gp * (l.length - 1)) / l.length, b = p.det ? y1 - 40 : bas; l.forEach((r, i) => { const h = Math.max(40, (b - y - 60) * r[2]), x = M + i * (w + gp), im = o.sol?.[i]; im ? couvre(im, x, b - h, w, h, ...vise(o.sols[i])) : rect(E, x, b - h, w, h); if (p.det) { lig(r[0], x, b + 44, 32, 600, C.ink, w, 22); lig(r[1].split(',')[0], x, b + 84, 30, 500, C.mut, w, 20); } });
      } else {
        // Rien d'autre que du temps : un disque par heure, le dernier entamé
        const h = Math.max(.05, (o.min || 60) / 60), n = Math.min(12, Math.ceil(h - .01)), b = p.det ? chif(st, M, bas, LW, 100, C.ink, C.mut) - 50 : bas, hh = b - y - 60, col = n < 2 ? 1 : n < 5 ? 2 : 3, li = Math.ceil(n / col), d = Math.min((LW - 30 * (col - 1)) / col, (hh - 30 * (li - 1)) / li); for (let i = 0; i < n; i++) { const cx = M + d / 2 + (i % col) * (d + 30), cy = y + 60 + d / 2 + Math.floor(i / col) * (d + 30), q = Math.min(1, h - i); g.beginPath(); g.arc(cx, cy, d / 2, 0, 7); g.fillStyle = C.lo; g.fill(); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, d / 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * q); g.closePath(); g.fillStyle = E; g.fill(); }
      }
    },
    // La page du carnet
    carnet() {
      rect(C.bg, 0, 0, W, H); const vs = 132, ss = (o.sol || []).slice(0, 3); ss.forEach((im, i) => couvre(im, W - M - vs - (ss.length - 1 - i) * (vs + 10), top, vs, vs, ...vise(o.sols[i]))); const lt = LW - ss.length * (vs + 10) - 20; lig(o.kick, M, top + 30, 34, 600, C.ink, lt); if (o.sub) lig(o.sub, M, top + 76, 34, 500, C.mut, lt);
      const y = titre(M, top + (story ? 210 : 180), LW, story ? 168 : 150, C.ink, 2) + 70, l = combien(o.log?.length ? o.log : all, story ? 12 : 8); rect(C.ink, M, y, LW, 3); marque(M, bas, C.mut); const b = bas - (story ? 120 : 84);
      if (!p.det || (l.length < 3 && !map)) { const h = (b - y) / st.length; return st.forEach(([v, n], i) => { const by = y + h * (i + 1) - h * .3; lig(n, M, by, 36, 500, C.mut, LW * .45); lig(v, W - M, by, Math.min(170, h * .62), 400, i ? C.ink : C.tac, LW * .52, 40, 'right'); if (i < st.length - 1) rect(C.lo, M, y + h * (i + 1), LW, 2); }); }
      const cb = chif(st, M, b, LW, 92, C.tac, C.mut) - 44, m = map ? l.length ? LW * .56 : LW : 0; rect(C.ink, M, cb, LW, 3); if (map) trait(M + 10, y + 44, m - 20, cb - y - 88, C.ac === BL ? C.ink : C.ac, 8);
      const X = map ? M + m + 40 : M, w = W - M - X, h = (cb - y) / (l.length || 1), s = Math.min(36, h * .42); l.forEach(([n, v], i) => { const by = y + h * i + h * .5 + s * .35, z = v ? tient(v, s, 600, w * .62, 20) : s, t = v ? bref(v, z, 600, w * .62) : '', vw = v ? larg(t, z, 600) : 0; if (v) tx(t, W - M, by, z, 600, C.ink, 'right'); lig(n, X, by, map ? Math.min(30, s) : s, 500, map || !v ? C.mut : C.ink, w - vw - 24, Math.max(20, s - 8)); if (i) rect(C.lo, X, y + h * i, w, 2); });
    },
    // La photo entière, presque rien dessus
    photo() {
      fond(0, 0, W, H); const l = p.det && !map ? combien(all, 5) : [], voile = (a, b, x) => { const d = g.createLinearGradient(0, a, 0, b); [[0, x], [.45, x * .72], [1, 0]].forEach(([k, q]) => d.addColorStop(k, `rgba(12,13,18,${q})`)); g.fillStyle = d; g.fillRect(0, Math.min(a, b), W, Math.abs(a - b)); }; voile(0, story ? 460 : 240, .5); voile(H, H - (p.det ? 820 : 520) - (story ? 240 : 0), .88);
      const m = 'rgba(255,255,255,.82)', clair = c => som(hex(c)) > 500, ac = p.c === 'sport' ? [C.ac, C.bg, BL].find(clair) : p.c === 'encre' ? '#a5b1ff' : BL; let b = bas;
      if (p.det) { b = l.length ? lignes(l, M, b, LW, 63, 36, { ink: BL, tac: ac, mut: m, lo: 'rgba(255,255,255,.25)' }) - 44 : chif(st, M, b, LW, 100, BL, m) - 50; lig(date, M, b, 34, 500, m, LW); b -= 56; }
      else if (st[0]) { const w = larg(st[0][0], 96, 400); lig(st[0][0], W - M, b, 96, 400, ac, LW * .6, 50, 'right'); lig(date, M, b, 34, 500, m, Math.max(LW * .38, LW - w - 30)); b -= 110; }
      const s = lig(title, M - 3, b, p.det ? 120 : 136, 400, BL, LW, 60); if (p.det) trait(M + 60, top + 60, LW - 120, Math.min(480, b - s - top - 140), ac, 10); marque(W - M, story ? top : M + 20, 'rgba(255,255,255,.92)', 'right');
    },
    // La photo tirée sur papier, avec sa légende
    cadre() {
      rect(C.bg, 0, 0, W, H); const m = 48, w = W - 2 * m, l = p.det && !map ? combien(all, story ? 9 : 5) : [], leg = l.length ? l.length * 60 + 215 : p.det ? 300 : 200, pt = story ? 200 : m, ph = (story ? bas + 30 : H) - leg - pt, y = pt + ph + 100; fond(m, pt, w, ph);
      const dw = Math.min(330, larg(date, 30, 500)); lig(title, m - 2, y, 92, 400, C.ink, w - dw - 40, 44); lig(date, W - m, y, 30, 500, C.mut, 330, 22, 'right');
      if (l.length) lignes(l, m, y + 36 + l.length * 60, w, 60, 35, C); else if (p.det) { chif(st, m, y + 162, w - (map ? 240 : 0), 84, C.tac, C.mut); trait(W - m - 190, y + 34, 190, 140, C.tac, 7); } else lig(st.map(a => a[0]).join('   '), m, y + 62, 38, 600, C.tac, w);
    },
    // Sans fond, à poser sur sa propre story
    colle() {
      g.clearRect(0, 0, W, H); const c = p.c === 'nuit' ? '#14151c' : p.c === 'encre' ? '#a5b1ff' : p.c === 'clair' ? BL : [C.ac, C.bg, BL].find(x => som(hex(x)) > 450), X = W / 2, l = p.det && !map ? combien(all, 5) : []; let y = 200;
      if (p.det && map) { trait(190, 40, 700, 440, c, 13); y = 660; } else if (l.length) { l.forEach(([n, v], i) => { const yy = 80 + i * 64; if (v) { lig(n, X - 14, yy, 36, 600, c, LW / 2, 26, 'right'); lig(v, X + 14, yy, 36, 500, c, LW / 2, 26); } else tx(n, X, yy, 36, 500, c, 'center'); }); y = 80 + l.length * 64 + 120; }
      lig(title, X, y, 150, 400, c, W - 160, 60, 'center'); let s = 94, ws; do { s -= 2; ws = st.map(a => larg(a[0], s, 400)); } while (s > 36 && som(ws) + 70 * (st.length - 1) > W - 150); let x = X - (som(ws) + 70 * (st.length - 1)) / 2; st.forEach(([v, n], i) => { tx(v, x + ws[i] / 2, y + 150, s, 400, c, 'center'); lig(n, x + ws[i] / 2, y + 196, 28, 600, c, ws[i] + 56, 20, 'center'); x += ws[i] + 70; });
      // Seul le dessin est gardé, sans le vide autour
      const im = g.getImageData(0, 0, W, y + 240); cv.height = y + 240; g.putImageData(im, 0, 0);
    },
  };
  S[p.s](); return cv;
}
