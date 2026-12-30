// Bilans d'une semaine, d'un mois ou d'une année, objectifs par sport, records, régularité et fatigue. Aucun accès à l'écran ici.
// Une activité : { sp, date, min, l (séance de muscu) ou e (événement) }
import { gradeRank as rank } from './seances.js';
import { DAY, addDays, kdate, loadOf, monday, won } from './logic.js';
const p2 = n => String(n).padStart(2, '0');
export const keyOf = (per, day) => per === 'week' ? monday(day) : day.slice(0, per === 'month' ? 7 : 4);
// Bornes d'une période (to exclu), et clés des périodes voisines
export function bounds(per, key) {
  if (per === 'week') { const from = monday(key); return { key: from, from, to: addDays(from, 7), prev: addDays(from, -7), next: addDays(from, 7) }; }
  if (per === 'year') { const y = +key; return { key, from: `${y}-01-01`, to: `${y + 1}-01-01`, prev: String(y - 1), next: String(y + 1) }; }
  const [y, m] = key.split('-').map(Number), k = n => { const t = y * 12 + m - 1 + n; return `${Math.floor(t / 12)}-${p2(t % 12 + 1)}`; };
  return { key, from: key + '-01', to: k(1) + '-01', prev: k(-1), next: k(1) };
}
const tot = (l, f) => l.reduce((n, a) => n + f(a), 0), kmOf = a => a.e?.km || 0;
export function recap(acts, from, to) {
  const list = acts.filter(a => a.date >= from && a.date < to), by = {};
  list.forEach(a => { const o = by[a.sp] ||= { sp: a.sp, n: 0, min: 0, km: 0 }; o.n++; o.min += a.min; o.km += kmOf(a); });
  return { list, n: list.length, min: tot(list, a => a.min), days: new Set(list.map(a => a.date)).size, by: Object.values(by).sort((a, b) => b.min - a.min), long: [...list].sort((a, b) => b.min - a.min)[0] };
}
// Lendemain de la même date dans une autre année, sans décalage les années bissextiles
const an = (y, today) => today.slice(5) === '02-29' ? y + '-03-01' : addDays(y + today.slice(4), 1);
// La période d'avant, coupée au même moment quand celle-ci n'est pas finie
export function before(acts, per, key, today) {
  const b = bounds(per, key), p = bounds(per, b.prev), left = b.to > today, n = Math.round((kdate(addDays(today, 1)) - kdate(b.from)) / DAY), cut = per === 'year' ? an(p.from.slice(0, 4), today) : addDays(p.from, n);
  return { ...recap(acts, p.from, left && cut < p.to ? cut : p.to), part: left };
}
// Semaines d'affilée avec au moins une activité : série en cours et record. Une semaine entamée sans rien ne casse pas la série.
// off(lundi) : semaine de pause déclarée. Sans activité, elle ne compte pas et ne casse rien.
export function weekRuns(dates, today, off = () => false) {
  const w = [...new Set(dates.map(monday))].sort(), k = monday(today), suite = (a, b) => { while ((a = addDays(a, 7)) < b) if (!off(a)) return false; return true; }; let best = 0, n = 0, last = '';
  for (const x of w) { n = last && suite(last, x) ? n + 1 : 1; best = Math.max(best, n); last = x; }
  return { cur: last && suite(last, k) ? n : 0, best };
}
// ---------- Objectifs : { id, sp ('' pour tous), m: 'n' | 'min' | 'km', per, v }
export const okObj = o => !!o && [o.id, o.sp].every(x => typeof x === 'string' && /^[a-z0-9-]*$/.test(x)) && ['n', 'min', 'km'].includes(o.m) && ['week', 'month', 'year'].includes(o.per) && typeof o.v === 'number' && o.v > 0;
const amount = (acts, o, b) => tot(acts.filter(a => (!o.sp || a.sp === o.sp) && a.date >= b.from && a.date < b.to), a => o.m === 'n' ? 1 : o.m === 'min' ? a.min : kmOf(a));
// off(from, to) : jours de pause déclarée. La série d'un objectif tient si le rythme a été suivi sur les jours restants : la période est alors sautée, sans compter comme réussie
export function progress(acts, o, today, off = () => 0) {
  const b = bounds(o.per, keyOf(o.per, today)), cur = amount(acts, o, b), ok = cur >= o.v - 1e-6; let run = ok ? 1 : 0, p = b;
  const part = b => { const n = off(b.from, b.to); return n && o.v * (1 - n / Math.round((kdate(b.to) - kdate(b.from)) / DAY)); }, need = part(b);
  for (let i = 0; i < 600; i++) { p = bounds(o.per, p.prev); const v = amount(acts, o, p), n = part(p); if (v >= o.v - 1e-6) run++; else if (n === 0 && !off(p.from, p.to) || v < n - 1e-6) break; }
  return { cur, ok, run, need: off(b.from, b.to) ? need : null, pct: Math.min(1, cur / o.v), left: Math.round((kdate(b.to) - kdate(today)) / DAY) };
}
// ---------- Records d'un sport
const DIST = [[1, '1 km'], [5, '5 km'], [10, '10 km'], [21.0975, 'Semi-marathon'], [42.195, 'Marathon']];
// es : activités faites de ce sport, de la plus ancienne à la plus récente. u : 'km', 'min', 's' (temps), 'dp', 'n' ou 'gr'
export function bests(es, s) {
  const out = [], top = (k, name, u, f, low) => { let b = null; es.forEach(e => { const v = f(e); if (v > 0 && (!b || (low ? v < b.v : v > b.v))) b = { k, name, u, v, e }; }); if (b) out.push(b); };
  if (s.k === 'dist') {
    top('km', 'Plus longue distance', 'km', e => e.km);
    // Le temps vient de l'allure moyenne d'une sortie de la bonne longueur, à un dixième près
    if (s.pace === 'km') DIST.forEach(([d, n]) => top('t' + d, n, 's', e => e.km >= d * .98 && e.km <= d * 1.1 && e.min ? (Math.abs(e.km / d - 1) < .001 ? e.min : e.min / e.km * d) * 60 : 0, true)); // une course notée 21,1 km garde son temps, à la seconde
    if (s.up) top('dp', 'Plus gros dénivelé', 'dp', e => e.dp);
  }
  if (s.id === 'escalade') [['bloc', /[A-C]/, 'Meilleur bloc'], ['voie', /[a-c]/, 'Meilleure voie']].forEach(([k, re, n]) => { top(k, n, 'gr', e => e.kind !== 'match' && re.test(e.gr || '') ? rank(e.gr) : 0); });
  if (s.k !== 'club') top('min', 'Plus longue durée', 'min', e => e.min);
  return out;
}
// Ce qui complète les records dans le profil : plus grosse semaine, victoires, résultats notés à la main
const HIGH = ['corde', 'arc', 'gym'], numOf = t => +(String(t).match(/\d+(?:[.,]\d+)?/)?.[0] || '0').replace(',', '.');
export const secs = t => { const x = String(t).match(/\d+(?::\d\d){1,2}/)?.[0]; return x ? x.split(':').reduce((n, v) => n * 60 + +v, 0) : 0; };
export function extras(es, s) {
  const wk = {}, f = s.k === 'dist' ? 'km' : 'min', out = { week: null, win: null, mark: null, last: [] };
  es.forEach(e => { const k = monday(e.date); wk[k] = (wk[k] || 0) + (e[f] || 0); });
  const w = Object.entries(wk).sort((a, b) => b[1] - a[1])[0]; if (w?.[1] > 0) out.week = { d: w[0], v: w[1], u: f };
  const ms = es.filter(e => e.kind === 'match' && won(e.res) !== null); if (ms.length) { let n = 0, run = 0; ms.forEach(e => { n = won(e.res) > 0 ? n + 1 : 0; run = Math.max(run, n); }); out.win = { n: ms.filter(e => won(e.res) > 0).length, of: ms.length, run }; }
  if (s.mark && s.id !== 'escalade') { const g = es.filter(e => e.gr && (e.kind !== 'match' || !['crossfit', 'corde'].includes(s.id))), v = s.id === 'hyrox' ? e => secs(e.gr) : e => numOf(e.gr), l = g.filter(e => v(e) > 0); if (s.id === 'hyrox' || HIGH.includes(s.id)) out.mark = l.reduce((a, b) => !a || (s.id === 'hyrox' ? v(b) < v(a) : v(b) > v(a)) ? b : a, null); else out.last = g.slice(-6).reverse(); }
  return out;
}
// Records battus ce jour-là : il faut déjà quelques activités pour que cela veuille dire quelque chose
export function beaten(es, e, s) {
  const i = es.indexOf(e); if (i < 3) return [];
  const old = Object.fromEntries(bests(es.slice(0, i), s).map(b => [b.k, b]));
  return bests(es.slice(0, i + 1), s).filter(b => b.e === e && old[b.k]).map(b => ({ ...b, from: old[b.k] }));
}
// ---------- Fatigue : charge des 7 derniers jours et ressenti, comparés aux 4 semaines d'avant
export function fatigue(acts, today) {
  const x = a => a.l || a.e, of = (a, b) => acts.filter(z => z.date > addDays(today, a) && z.date <= addDays(today, b)), load = l => tot(l, a => loadOf({ min: a.min, feel: x(a).feel }));
  const w = of(-7, 0), wk = [1, 2, 3, 4].map(i => load(of(-7 * (i + 1), -7 * i))).filter(Boolean), us = wk.length > 2 ? tot(wk, n => n) / wk.length : 0, r = us ? load(w) / us : 0;
  const feel = l => l.map(x).filter(z => z.feel).map(z => z.feel), avg = l => tot(l, n => n) / l.length, f1 = feel(w), f0 = feel(of(-35, -7)), a1 = f1.length > 2 ? avg(f1) : 0, a0 = f0.length > 4 ? avg(f0) : 0;
  const days = new Set(acts.map(a => a.date)); let row = 0, d = days.has(today) ? today : addDays(today, -1); while (days.has(d)) { row++; d = addDays(d, -1); }
  if (a1 && a0 && a1 - a0 >= .8 && r <= 1.15) return { k: 'dur', now: a1, was: a0 };
  if (r >= 1.5 && w.length > 2) return { k: 'charge', pct: Math.round((r - 1) * 100) };
  if (f1.length > 2 && w.length > 2 && [...w].sort((a, b) => b.o - a.o).slice(0, 3).every(a => x(a).feel === 5)) return { k: 'suite' };
  if (row > 7) return { k: 'jours', n: row };
  return null;
}
