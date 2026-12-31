// Graphiques SVG dessinés à la largeur réelle, avec lecture au doigt.
import { nf } from './logic.js'; import { fois } from './texte.js';
const court = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }).replace(/^1 /, '1er ');
// L'année est écrite dès que ce n'est pas l'année en cours
const day = t => { const y = new Date(t).getFullYear(); return court(t) + (y === new Date().getFullYear() ? '' : ' ' + y); };
// min : plus petit écart lisible, pour ne pas écrire deux fois la même valeur
export const ticks = (lo, hi, n = 3, min = 0) => {
  const raw = Math.max((hi - lo) / n, min) || 1, m = 10 ** Math.floor(Math.log10(raw)), s = [1, 2, 2.5, 5, 10].find(x => x * m >= raw) * m;
  const out = []; for (let v = Math.floor(lo / s) * s; v < hi + s * .999; v += s) out.push(+v.toFixed(6)); return out;
};
const ro = new ResizeObserver(es => es.forEach(e => e.target._w !== e.contentRect.width && e.target._draw?.()));
let live = [];
export function reset() { live.forEach(e => ro.unobserve(e)); live = []; }
const mount = (el, draw) => { el._draw = () => { el._w = el.clientWidth; if (el._w) draw(el._w); }; el._draw(); ro.observe(el); live.push(el); };

// goal : { v, v0, t0, t1 }, dessiné comme un trajet en pointillés jusqu'à l'échéance
export function line(el, pts, unit, dg = 1, goal = null, { f = v => nf(v, dg), inv = false } = {}) {
  mount(el, W => {
    const H = 190, L = 40 * fois(), R = 14, T = 26, B = 24;
    const vs = pts.map(p => p.v), all = goal ? [...vs, goal.v] : vs, lo = Math.min(...all), hi = Math.max(...all), pad = (hi - lo) * .15 || hi * .1 || 1;
    const ty = ticks(Math.max(0, lo - pad), hi + pad, 3, inv ? 1 / 60 : 10 ** -dg), y0 = ty[0], y1 = ty.at(-1);
    const t0 = pts[0].t, te = pts.at(-1).t, t1 = goal ? Math.max(te, goal.t1) : te, one = t0 === t1;
    const X = t => one ? (L + W - R) / 2 : L + (t - t0) / (t1 - t0 || 1) * (W - L - R), Y = v => { const r = (v - y0) / (y1 - y0); return T + (inv ? r : 1 - r) * (H - T - B); };
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v).toFixed(1)}`).join('');
    // Texte agrandi : deux dates entières se toucheraient
    const dd = (fois() > 1 || innerWidth < 300) && W < 250 * fois() ? t => new Date(t).toLocaleDateString('fr-FR', { month: '2-digit', year: 'numeric' }) : day;
    const xl = one ? [[t0, 'middle']] : [[t0, 'start'], [t1, 'end']];
    el.innerHTML = `<svg width="${W}" height="${H}" role="img" tabindex="0" aria-label="De ${f(vs[0])} à ${f(vs.at(-1))} ${unit}">
      ${ty.map(v => `<line class="grid" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${f(v)}</text>`).join('')}
      ${pts.length > 1 && !inv ? `<path class="area" d="${d}L${X(te)} ${H - B}L${X(t0)} ${H - B}Z"/>` : ''}<path class="ln" d="${d}"/>${goal ? `<path class="gl" d="M${X(Math.max(t0, goal.t0))} ${Y(goal.v0)}L${X(goal.t1)} ${Y(goal.v)}"/><circle class="gd" cx="${X(goal.t1)}" cy="${Y(goal.v)}" r="5"/>` : ''}
      ${xl.map(([t, a]) => `<text x="${X(t)}" y="${H - 5}" text-anchor="${a}">${dd(t)}</text>`).join('')}
      <line class="cross" y1="${T}" y2="${H - B}"/><circle class="dot" r="5"/></svg><div class="tip"></div>`;
    const svg = el.firstChild, dot = svg.querySelector('.dot'), cr = svg.querySelector('.cross'), tip = el.lastChild;
    let k = pts.length - 1;
    const show = i => {
      k = Math.max(0, Math.min(pts.length - 1, i)); const p = pts[k], x = X(p.t);
      dot.setAttribute('cx', x); dot.setAttribute('cy', Y(p.v)); cr.setAttribute('x1', x); cr.setAttribute('x2', x);
      tip.innerHTML = `<b>${f(p.v)} ${unit}</b> ${day(p.t)}`;
      tip.style.left = Math.max(L, Math.min(W - tip.offsetWidth, x - tip.offsetWidth / 2)) + 'px';
    };
    show(k);
    const near = e => { const x = e.clientX - svg.getBoundingClientRect().left; show(pts.reduce((b, p, i) => Math.abs(X(p.t) - x) < Math.abs(X(pts[b].t) - x) ? i : b, 0)); };
    svg.onpointermove = svg.onpointerdown = near;
    svg.onkeydown = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); show(k + s); } };
  });
}

// o : autre découpage que la semaine { x, tip : textes à partir de la date, all : toutes les dates écrites }. at : barre lue au départ, la dernière sinon
export function bars(el, data, fmt, o, at = -1) {
  mount(el, W => {
    const H = 150, L = 0, T = 26, B = 22, n = data.length, slot = (W - L) / n, bw = Math.max(1, Math.min(24, slot - 4));
    const hi = Math.max(1, ...data.map(d => d.v)), Y = v => T + (1 - v / hi) * (H - T - B);
    const every = o?.all ? 1 : Math.ceil(n / Math.max(2, Math.floor(W / 64 / fois())));
    el.innerHTML = `<svg width="${W}" height="${H}" role="img" tabindex="0" aria-label="Valeurs par ${o ? 'mois' : 'semaine'}">
      <line class="grid" x1="0" x2="${W}" y1="${H - B + .5}" y2="${H - B + .5}"/>
      ${data.map((d, i) => { const x = L + slot * i + (slot - bw) / 2, y = Y(d.v), r = 0; return `<g>${d.v ? `<path class="bar" d="M${x} ${H - B}V${y + r}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}V${H - B}Z"/>` : ''}
        ${(n - 1 - i) % every === 0 ? `<text x="${o ? x + bw / 2 : Math.max(24 * fois(), Math.min(W - 24 * fois(), x + bw / 2))}" y="${H - 5}" text-anchor="middle">${o ? o.x(d.t) : court(d.t)}</text>` : ''}</g>`; }).join('')}</svg><div class="tip"></div>`;
    const svg = el.firstChild, tip = el.lastChild, gs = [...svg.querySelectorAll('g')]; let k = at < 0 ? n - 1 : at;
    const show = i => {
      k = Math.max(0, Math.min(n - 1, i)); gs.forEach((g, j) => g.classList.toggle('on', j === k));
      tip.innerHTML = `<b>${fmt(data[k].v)}</b> ${o ? o.tip(data[k].t) : `sem. du ${day(data[k].t)}`}`;
      tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, slot * (k + .5) - tip.offsetWidth / 2)) + 'px';
    };
    show(k);
    svg.onpointermove = svg.onpointerdown = e => show(Math.floor((e.clientX - svg.getBoundingClientRect().left) / slot));
    svg.onkeydown = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); show(k + s); } };
  });
}

export function spark(pts) {
  if (pts.length < 2) return '<svg class="spark" width="64" height="28"></svg>';
  const v = pts.slice(-12).map(p => p.v), lo = Math.min(...v), hi = Math.max(...v);
  const xy = v.map((n, i) => [3 + i / (v.length - 1) * 56, hi === lo ? 14 : 24 - (n - lo) / (hi - lo) * 20]);
  return `<svg class="spark" width="64" height="28" aria-hidden="true"><polyline points="${xy.map(p => p.map(n => n.toFixed(1)).join()).join(' ')}"/><circle cx="${xy.at(-1)[0]}" cy="${xy.at(-1)[1]}" r="3"/></svg>`;
}

// Petits dessins des tuiles, étirés à la largeur de la tuile
export function trend(pts) {
  const v = pts.slice(-10).map(p => p.v), lo = Math.min(...v), hi = Math.max(...v), xy = v.map((n, i) => [6 + i / (v.length - 1) * 128, hi === lo ? 23 : 38 - (n - lo) / (hi - lo) * 30]);
  return `<svg class="art" viewBox="0 0 142 46" aria-hidden="true"><polyline points="${xy.map(p => p.map(n => n.toFixed(1)).join()).join(' ')}"/><circle cx="${xy.at(-1)[0]}" cy="${xy.at(-1)[1]}" r="6"/></svg>`;
}
const share = p => Math.max(0, Math.min(1, p)) * 100, arc = p => p > 0 ? `pathLength="100" stroke-dasharray="${share(p).toFixed(1)} 200"` : 'visibility="hidden"';
export const gauge = p => `<svg class="art gg" viewBox="0 0 142 50" aria-hidden="true"><path d="M10 44Q71 -28 132 44"/><path class="v" d="M10 44Q71 -28 132 44" ${arc(p)}/></svg>`;
export const ring = p => `<svg class="ring" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle class="v" cx="22" cy="22" r="18" transform="rotate(-90 22 22)" ${arc(p)}/></svg>`;

// Barres empilées par sport : data [{ t, parts: [[couleur, valeur]] }], avg : trait de la moyenne
export function stack(el, data, fmt, avg = 0) {
  data.forEach(d => { d.v = d.parts.reduce((n, p) => n + p[1], 0); });
  mount(el, W => {
    const H = 172, T = 28, B = 22, n = data.length, slot = W / n, bw = Math.max(1, Math.min(26, slot - 5)), hi = Math.max(1, avg, ...data.map(d => d.v)), h = v => v / hi * (H - T - B), every = Math.ceil(n / Math.max(2, Math.floor(W / 64 / fois())));
    el.innerHTML = `<svg width="${W}" height="${H}" role="img" tabindex="0" aria-label="Temps par semaine et par sport"><line class="grid" x1="0" x2="${W}" y1="${H - B + .5}" y2="${H - B + .5}"/>
      ${data.map((d, i) => { let y = H - B; const x = slot * i + (slot - bw) / 2; return `<g class="sk">${d.parts.filter(p => p[1]).map(([c, v]) => { const a = h(v); y -= a; return `<rect x="${x}" y="${y}" width="${bw}" height="${Math.max(1, a - 1)}" fill="${c}"/>`; }).join('')}${(n - 1 - i) % every === 0 ? `<text x="${Math.max(24 * fois(), Math.min(W - 24 * fois(), x + bw / 2))}" y="${H - 5}" text-anchor="middle">${court(d.t)}</text>` : ''}</g>`; }).join('')}
      ${avg ? `<line class="avg" x1="0" x2="${W}" y1="${H - B - h(avg)}" y2="${H - B - h(avg)}"/>` : ''}</svg><div class="tip"></div>`;
    const svg = el.firstChild, tip = el.lastChild, gs = [...svg.querySelectorAll('g')]; let k = n - 1;
    const show = i => { k = Math.max(0, Math.min(n - 1, i)); gs.forEach((g, j) => g.classList.toggle('on', j === k)); tip.innerHTML = `<b>${fmt(data[k].v)}</b> sem. du ${day(data[k].t)}`; tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, slot * (k + .5) - tip.offsetWidth / 2)) + 'px'; };
    show(k); svg.onpointermove = svg.onpointerdown = e => show(Math.floor((e.clientX - svg.getBoundingClientRect().left) / slot));
    svg.onkeydown = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); show(k + s); } };
  });
}

// Deux courbes sur la même échelle, lues ensemble au doigt : data [{ t, v: [a, b] }], names : leurs deux noms
export function duo(el, data, names) {
  mount(el, W => {
    const H = 180, L = 46 * fois(), R = 8, T = 26, B = 24, vs = data.flatMap(p => p.v), ty = ticks(0, Math.max(1, ...vs)), y1 = ty.at(-1), t0 = data[0].t, t1 = data.at(-1).t;
    const X = t => L + (t - t0) / (t1 - t0 || 1) * (W - L - R), Y = v => T + (1 - v / y1) * (H - T - B), path = i => data.map((p, n) => `${n ? 'L' : 'M'}${X(p.t).toFixed(1)} ${Y(p.v[i]).toFixed(1)}`).join('');
    el.innerHTML = `<svg width="${W}" height="${H}" role="img" tabindex="0" aria-label="${names.map((n, i) => `${n} de ${nf(data[0].v[i], 0)} à ${nf(data.at(-1).v[i], 0)}`).join(', ')}">
      ${ty.map(v => `<line class="grid" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${nf(v, 0)}</text>`).join('')}
      <path class="ln l2" d="${path(1)}"/><path class="ln" d="${path(0)}"/><text x="${L}" y="${H - 5}">${day(t0)}</text><text x="${W - R}" y="${H - 5}" text-anchor="end">${day(t1)}</text>
      <line class="cross" y1="${T}" y2="${H - B}"/><circle class="dot l2" r="5"/><circle class="dot" r="5"/></svg><div class="tip"></div>`;
    const svg = el.firstChild, dots = [...svg.querySelectorAll('.dot')].reverse(), cr = svg.querySelector('.cross'), tip = el.lastChild; let k = data.length - 1;
    const show = i => {
      k = Math.max(0, Math.min(data.length - 1, i)); const p = data[k], x = X(p.t); dots.forEach((d, n) => { d.setAttribute('cx', x); d.setAttribute('cy', Y(p.v[n])); }); cr.setAttribute('x1', x); cr.setAttribute('x2', x);
      tip.innerHTML = `${day(p.t)} : ${names.map((n, j) => `${n.toLowerCase()} <b>${nf(p.v[j], 0)}</b>`).join(', ')}`; tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x - tip.offsetWidth / 2)) + 'px';
    };
    show(k); svg.onpointermove = svg.onpointerdown = e => show(Math.round((e.clientX - svg.getBoundingClientRect().left - L) / (W - L - R) * (data.length - 1)));
    svg.onkeydown = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); show(k + s); } };
  });
}
