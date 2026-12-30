// Programmes créés par la personne : une semaine type, une progression, et des semaines modifiées une à une.
// { id, name, n semaines, wk: [séance], up % par semaine, light une semaine allégée toutes les n (0 : jamais), cut % retiré, ov: { semaine: { f volume en %, l séances } } }
// séance : { id, d jour 0-6, k: 't' muscu | 's' autre sport détaillé | 'f' durée seule, ref, sp, min, km, h }
import { addDays, kdate } from './logic.js';
import { build, total } from './seances.js';
// co : course que ce programme prépare, voir prepa.js. { e course, d son jour, km, j jours choisis }
export const okCo = c => c === undefined || (!!c && id(c.e) && /^\d{4}-\d\d-\d\d$/.test(c.d) && num(c.km, .1, 1000) && (c.j === undefined || (Array.isArray(c.j) && c.j.every(d => Number.isInteger(d) && d >= 0 && d < 7))));
export const MAX = 52;
export const blank = id => ({ id, name: 'Mon programme', n: 8, wk: [], up: 0, light: 0, cut: 40, ov: {} });
export const isLight = (p, k) => !!p.light && (k + 1) % p.light === 0;
// Volume d'une semaine, 1 pour la semaine type. La progression s'arrête au double, une semaine allégée part du niveau atteint
export function factor(p, k) {
  const f = p.ov[k]?.f; if (typeof f === 'number') return f / 100;
  let n = 0; for (let i = 0; i < k; i++) if (!isLight(p, i)) n++;
  const lv = Math.min(2, 1 + p.up * (isLight(p, k) ? Math.max(0, n - 1) : n) / 100); return isLight(p, k) ? lv * (1 - p.cut / 100) : lv;
}
export const listOf = (p, k) => p.ov[k]?.l || p.wk;
export const byDay = l => [...l].sort((a, b) => (a.d + 6) % 7 - (b.d + 6) % 7 || (a.h || '99') .localeCompare(b.h || '99'));
const near = (v, s) => Math.max(s, Math.round(v / s) * s);
export const scaleItems = (l, f) => f === 1 ? structuredClone(l) : l.map(i => ({ ...i, sets: Math.max(1, Math.round(i.sets * f)) }));
// Autres sports : les efforts changent, l'échauffement et les récupérations restent
export function scaleB(b, f) {
  const o = structuredClone(b); if (f === 1) return o; const z = Math.max(0, ...o.flatMap(x => x.st.map(s => s.z))), lim = Math.min(2, z);
  for (const x of o) { if (!x.st.some(s => s.z >= lim)) continue; if (x.r > 1) x.r = Math.min(99, Math.max(1, Math.round(x.r * f))); else for (const s of x.st) if (s.z >= lim && s.u !== 'r') s.v = near(s.v * f, s.u === 't' ? s.v >= 300 ? 60 : s.v >= 60 ? 15 : 5 : s.v >= 1000 ? 100 : 25); }
  return o;
}
export const scaleMin = (m, f) => f === 1 ? m : near(m * f, 5);
export const scaleKm = (km, f, m) => f === 1 ? km : Math.round(near(km * f, m ? .1 : .5) * 10) / 10;
export const scaleTpl = (t, f) => ({ ...structuredClone(t), items: t.circ ? structuredClone(t.items) : scaleItems(t.items, f), ...(t.circ && { circ: { ...t.circ, rounds: Math.max(1, Math.round(t.circ.rounds * f)) } }), ...(t.fin && { fin: { circ: { ...t.fin.circ, rounds: Math.max(1, Math.round(t.fin.circ.rounds * f)) }, items: structuredClone(t.fin.items) } }) });
// Tout ce qui va au planning. get(s) rend la séance d'origine, sport(id) la fiche du sport. fromW : première semaine à créer
export function plan(p, from, pg, get, sport, uid, pace = () => 0) {
  const o = { seqs: [], tpls: [], events: [], plan: [] }, ids = {};
  for (let k = 0; k < p.n; k++) {
    const f = factor(p, k), a = addDays(from, 7 * k); if (!f) continue;
    for (const s of byDay(listOf(p, k))) {
      const date = addDays(a, (s.d - kdate(a).getDay() + 7) % 7), src = s.k === 'f' ? null : get(s); if (s.k !== 'f' && !src) continue;
      const keep = x => { const key = s.k + src.id + JSON.stringify(x); return ids[key] ||= (s.k === 't' ? o.tpls : o.seqs)[(s.k === 't' ? o.tpls : o.seqs).push({ ...x, id: uid(), pg }) - 1]; };
      if (s.k === 't') o.plan.push({ id: uid(), date, tpl: keep(scaleTpl(src, f)).id, pg, pw: k });
      else { const q = src && keep({ ...src, b: scaleB(src.b, f) }), sp = sport(s.sp); o.events.push({ id: uid(), sp: s.sp, date, kind: 'entr', feel: 0, h: s.h || '', min: q ? Math.max(1, Math.round(total(q, sp, pace(s.sp)).min)) : scaleMin(s.min, f), ...(q ? { wo: q.id, name: q.name } : {}), ...(!q && s.km ? { km: scaleKm(s.km, f, sp.m) } : {}), pg, pw: k }); }
    }
  }
  return o;
}
// Copie modifiable d'un programme tout prêt : la semaine la plus courante sert de semaine type, les autres sont notées à part
export function fromReady(r, uid) {
  const p = { ...blank(uid()), name: r.name + ' (copie)', test: 1, n: (r.run || r.w).length }, o = { p, seqs: [], tpls: [] }, ids = {}, days = [...r.days].sort((a, b) => (a + 6) % 7 - (b + 6) % 7);
  const weeks = (r.run || r.w).map((w, k) => w.map((x, i) => {
    const key = JSON.stringify(x);
    if (!ids[key]) { const id = uid(); if (r.run) o.seqs.push({ id, sp: r.sp, name: `${r.name}, semaine ${k + 1}${JSON.stringify(w[0]) !== JSON.stringify(w[1]) ? `, sortie ${i + 1}` : ''}`, b: build(x), pg: p.id }); else o.tpls.push({ id, name: r.t[x][0], cat: 'muscu', items: structuredClone(r.t[x][1]), pg: p.id }); ids[key] = id; }
    return { d: days[i], k: r.run ? 's' : 't', ref: ids[key], sp: r.sp, min: 0 };
  })), cnt = {}; weeks.forEach(w => { const k = JSON.stringify(w); cnt[k] = (cnt[k] || 0) + 1; });
  const best = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0], base = best[1] > 1 ? best[0] : JSON.stringify(weeks[0]), own = l => l.map(s => ({ ...s, id: uid() }));
  p.wk = own(JSON.parse(base)); weeks.forEach((w, k) => { if (JSON.stringify(w) !== base) p.ov[k] = { l: own(w) }; }); return o;
}
// Jours utilisés, et programme déplacé sur d'autres jours en gardant l'ordre de la semaine
const wd = d => (d + 6) % 7, lists = p => [p.wk, ...Object.values(p.ov).map(v => v.l || [])];
export const daysOf = p => [...new Set(lists(p).flat().map(s => s.d))].sort((a, b) => wd(a) - wd(b));
export function remap(p, days) { const a = daysOf(p), b = [...days].sort((x, y) => wd(x) - wd(y)); if (a.length === b.length) lists(p).flat().forEach(s => { s.d = b[a.indexOf(s.d)]; }); return p; }
const id = x => typeof x === 'string' && /^[a-z0-9-]+$/.test(x), num = (x, a, b) => typeof x === 'number' && x >= a && x <= b;
const okS = s => !!s && id(s.id) && id(s.sp) && Number.isInteger(s.d) && num(s.d, 0, 6) && ['t', 's', 'f'].includes(s.k) && (s.k === 'f' || id(s.ref)) && num(s.min, 0, 1440) && (s.km === undefined || num(s.km, 0, 1000)) && (s.h === undefined || /^(\d\d:\d\d)?$/.test(s.h));
export const okPlan = p => !!p && id(p.id) && typeof p.name === 'string' && Number.isInteger(p.n) && num(p.n, 1, MAX) && Array.isArray(p.wk) && p.wk.every(okS) && num(p.up, 0, 50) && Number.isInteger(p.light) && num(p.light, 0, 12) && num(p.cut, 0, 100) && okCo(p.co) && !!p.ov && Object.entries(p.ov).every(([k, v]) => /^\d{1,2}$/.test(k) && !!v && (v.f === undefined || num(v.f, 0, 300)) && (v.l === undefined || (Array.isArray(v.l) && v.l.every(okS))));
