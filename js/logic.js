// Calculs purs : dates, unités, records, enchaînement des séries. Aucun accès au DOM.
export const DAY = 864e5;
const p2 = n => String(n).padStart(2, '0');
export const dkey = d => { d = new Date(d); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; };
export const kdate = k => { const [y, m, d] = k.split('-'); return new Date(+y, m - 1, +d); };
export const addDays = (k, n) => { const d = kdate(k); d.setDate(d.getDate() + n); return dkey(d); };
export const monday = k => addDays(k, -((kdate(k).getDay() + 6) % 7));

const NF = {}; // un format garde sa forme : le refaire à chaque nombre ralentit les longues listes
export const nf = (n, d = 1) => (NF[d] ||= new Intl.NumberFormat('fr-FR', { maximumFractionDigits: d })).format(Math.round(n * 10 ** d) / 10 ** d);
export const num = s => { const n = parseFloat(String(s).replace(',', '.').replace(/\s/g, '')); return isFinite(n) ? n : 0; };
export const clock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${h}:${p2(m)}:${p2(s % 60)}` : `${m}:${p2(s % 60)}`; };
export const dur = min => Math.round(min) < 60 ? `${min > 0 ? Math.max(1, Math.round(min)) : 0} min` : `${Math.floor(Math.round(min) / 60)} h ${p2(Math.round(min) % 60)}`;

// a = charge, lest ou distance ; b = répétitions ou secondes
export const hasA = t => ['kg', 'pc', 'secl', 'cm', 'cht'].includes(t);
export const isSec = t => t === 'sec' || t === 'secl';
export const unitA = t => ({ cm: 'cm', cht: 's' }[t] || 'kg');
export const labelA = t => ({ kg: 'Charge (kg)', pc: 'Lest (kg)', secl: 'Charge (kg)', cm: 'Mesure (cm)', cht: 'Temps (s)' }[t]);

export function fmtSet(t, s) {
  const b = isSec(t) ? (s.b >= 60 ? clock(s.b) : `${nf(s.b)} s`) : nf(s.b, 0);
  if (t === 'kg') return s.a ? `${nf(s.a, 2)} kg × ${b}` : `${b} ${s.b === 1 ? 'rep' : 'reps'}`;
  if (t === 'cht') return s.a ? `${nf(s.a, 2)} s${s.b > 1 ? ` × ${b}` : ''}` : `${b} passage${s.b > 1 ? 's' : ''}`;
  if (t === 'cm') return s.a ? `${nf(s.a)} cm × ${b}` : `${b} sauts`;
  const lest = hasA(t) && s.a ? ` +${nf(s.a, 2)} kg` : '';
  return isSec(t) ? b + lest : `${b} ${s.b === 1 ? 'rep' : 'reps'}${lest}`;
}
export const fmtTarget = (t, i) => {
  const r = i.lo === i.hi || !i.hi ? `${i.lo}` : `${i.lo} à ${i.hi}`;
  return `${i.sets.filter?.(s => !s.k).length ?? i.sets} × ${r}${isSec(t) ? ' s' : ''}`;
};

// Formule d'Epley, peu fiable au-delà de 12 répétitions
export const e1rm = s => s.b < 1 || s.b > 12 || !s.a ? 0 : s.b === 1 ? s.a : s.a * (1 + s.b / 30);
const work = sets => sets.filter(s => !s.k);

// Poids du corps à une date : la dernière pesée connue, sinon la première
let body = [];
export const setBody = list => { body = list.map(m => ({ t: +kdate(m.d), v: m.v })).sort((a, b) => a.t - b.t); };
export const bodyAt = t => (body.findLast(m => m.t <= t) || body[0])?.v || 0;

export const METRICS = {
  bw1: { name: '1RM avec le corps', unit: 'kg', f: (ss, bw) => bw ? Math.max(0, ...ss.map(s => e1rm({ a: bw + s.a, b: s.b }))) : 0 },
  tm: { name: 'Meilleur chrono', unit: 's', d: 2, low: true, f: ss => { const v = ss.map(s => s.a).filter(a => a > 0); return v.length ? Math.min(...v) : 0; } },
  e1: { name: '1RM estimé', unit: 'kg', f: ss => Math.max(0, ...ss.map(e1rm)) },
  max: { name: 'Charge max', unit: 'kg', f: ss => Math.max(0, ...ss.map(s => s.a)) },
  lest: { name: 'Lest max', unit: 'kg', f: ss => Math.max(0, ...ss.map(s => s.a)) },
  vol: { name: 'Volume', unit: 'kg', f: ss => ss.reduce((n, s) => n + s.a * s.b, 0) },
  cm: { name: 'Meilleure mesure', unit: 'cm', f: ss => Math.max(0, ...ss.map(s => s.a)) },
  reps: { name: 'Reps max', unit: 'reps', f: ss => Math.max(0, ...ss.map(s => s.b)) },
  tot: { name: 'Reps totales', unit: 'reps', f: ss => ss.reduce((n, s) => n + s.b, 0) },
  sec: { name: 'Meilleur temps', unit: 's', f: ss => Math.max(0, ...ss.map(s => s.b)) },
  tsec: { name: 'Temps total', unit: 's', f: ss => ss.reduce((n, s) => n + s.b, 0) },
};
export const bestOf = (m, vs) => METRICS[m].low ? Math.min(...vs) : Math.max(...vs);
export const metricsOf = (t, bw) => bw ? ['bw1', 'reps', 'lest', 'tot'] : ({ kg: ['e1', 'max', 'vol'], pc: ['reps', 'lest', 'tot'], rep: ['reps', 'tot'], sec: ['sec', 'tsec'], secl: ['sec', 'max', 'tsec'], cm: ['cm', 'tot'], cht: ['tm', 'tot'] }[t]);

// ---------- Type d'effort et tempo, réglés sur un exercice d'une séance : ef = { k type, s secondes de tenue (iso), t [excentrique, pause étirée, concentrique (0 : explosif), pause contractée] }
export const EFFORTS = { exc: 'Excentrique', iso: 'Isométrique', exp: 'Explosif', con: 'Concentrique' };
export const canEf = type => ['kg', 'pc', 'rep'].includes(type);
export const okEf = e => !!e && typeof e === 'object' && (e.k === undefined || Object.hasOwn(EFFORTS, e.k)) && (e.s === undefined || (Number.isInteger(e.s) && e.s > 0 && e.s <= 600)) && (e.t === undefined || (Array.isArray(e.t) && e.t.length === 4 && e.t.every(n => Number.isInteger(n) && n >= 0 && n <= 60)));
export const isIso = e => e?.k === 'iso' && e.s > 0;
// Isométrique et excentrique ne se comparent pas aux charges habituelles : ils ont leur propre historique
export const varOf = i => ['iso', 'exc'].includes(i.ef?.k) ? i.ef.k : '';
export const tempoTxt = t => t.map((n, i) => i === 2 && !n ? 'X' : n).join('-');
export const effTxt = e => !e ? '' : [e.k && EFFORTS[e.k].toLowerCase(), isIso(e) ? `tenue ${e.s} s` : e.t && `tempo ${tempoTxt(e.t)}`].filter(Boolean).join(', ');
const PH = ['Excentrique', 'Pause', 'Concentrique', 'Pause'];
export const phases = e => isIso(e) ? [{ n: 'Tiens', d: e.s }] : e?.t ? e.t.map((d, i) => ({ n: i === 2 && !d ? 'Explosif' : PH[i], d: i === 2 && !d ? 1 : d })).filter(p => p.d) : [];
export const repSecs = e => phases(e).reduce((n, p) => n + p.d, 0);
export const setSecs = i => { const r = repSecs(i.ef); return r ? Math.max(10, r * ((i.lo + (i.hi || i.lo)) / 2 || 1)) : 40; };
// Où en est-on du tempo après el secondes ? Trois secondes pour se placer
export function paceAt(e, reps, el) {
  const ps = phases(e), one = repSecs(e); if (el < 3) return { k: -1, n: 'Place-toi', left: 3 - el, rep: 0 }; let x = el - 3; const rep = Math.floor(x / one); if (rep >= reps) return { end: true, rep: reps }; x -= rep * one;
  for (let k = 0; k < ps.length; k++) { if (x < ps[k].d) return { k: rep * ps.length + k, n: ps[k].n, left: ps[k].d - x, rep }; x -= ps[k].d; }
  return { end: true, rep: reps };
}
// Toutes les fois où un exercice a été fait, de la plus ancienne à la plus récente
export function historyOf(logs, ex, before = Infinity, v = '') {
  const out = [];
  for (const l of logs) if (l.t < before) {
    const its = l.items.filter(i => i.ex === ex && varOf(i) === v);
    // un circuit et des séries classiques d'une même séance restent séparés
    for (const circ of [false, true]) { const sets = its.filter(i => !!(l.circ || i.c) === circ).flatMap(i => i.sets); if (work(sets).length) out.push({ t: l.t, log: l.id, circ, sets, work: work(sets) }); }
  }
  return out.sort((x, y) => x.t - y.t);
}
// Mesure affichée par défaut : la première qui couvre le plus de séances
export const mainMetric = (t, hist, bw) => metricsOf(t, bw).map(m => [m, METRICS[m].low ? 1e3 * Math.min(1, series(hist, m).length) : series(hist, m).length]).reduce((a, b) => b[1] > a[1] ? b : a, [undefined, 0])[0];
export const series = (hist, m) => hist.map(h => ({ t: h.t, v: METRICS[m].f(h.work, bodyAt(h.t)) })).filter(p => p.v > 0);

// Meilleure performance d'un exercice : la série elle-même (a charge, b répétitions ou secondes), sa date, et le 1RM estimé
export function peak(type, hist) {
  let m = null; const all = hist.flatMap(h => h.work.map(s => ({ ...s, t: h.t }))), low = type === 'cht', key = type === 'kg' || type === 'cm' || low ? 'a' : 'b', o = key === 'a' ? 'b' : 'a';
  for (const s of all) if (s[key] > 0 && (!m || (low ? s[key] < m[key] : s[key] > m[key] || (s[key] === m[key] && (s[o] || 0) > (m[o] || 0))))) m = s;
  if (!m) return null; const e1 = type === 'kg' ? Math.max(...all.map(e1rm)) : 0, lest = type === 'pc' || type === 'secl' ? all.filter(s => s.a > 0 && s.b > 0).sort((x, y) => y.a - x.a || y.b - x.b)[0] : null;
  return { a: m.a, b: m.b, t: m.t, e1, lest: lest || null };
}
// Records battus dans une séance, par rapport à tout ce qui la précède
export function recordsIn(logs, log, exo) {
  const out = [], exs = new Set(log.items.filter(i => !varOf(i)).map(i => i.ex)), av = new Map();
  // Un seul passage sur les séances d'avant : un bilan annuel appelle cette fonction pour chaque séance
  for (const l of logs) if (l.t < log.t && l.id !== log.id) for (const i of l.items) if (exs.has(i.ex) && !varOf(i)) for (const s of i.sets) if (!s.k) { const p = av.get(i.ex); if (p) p.push(s); else av.set(i.ex, [s]); }
  for (const ex of exs) {
    const e = exo(ex);
    if (!e || e.cat === 'mob' || e.cat === 'prev') continue;
    const prev = av.get(ex); if (!prev) continue;
    const now = work(log.items.filter(i => i.ex === ex && !varOf(i)).flatMap(i => i.sets));
    for (const m of metricsOf(e.type)) {
      if (['vol', 'tot', 'tsec'].includes(m)) continue;
      const a = METRICS[m].f(prev), b = METRICS[m].f(now);
      if (a > 0 && b > 0 && (METRICS[m].low ? b < a - 1e-6 : b > a + 1e-6)) out.push({ ex, m, from: a, to: b });
    }
  }
  return out;
}

export const volume = (log, exo) => log.items.reduce((n, i) => {
  const e = exo(i.ex), t = e?.type, w = e?.bw ? bodyAt(log.t) : 0;
  return t === 'kg' || t === 'pc' ? n + work(i.sets).reduce((m, s) => m + (s.a + w) * s.b, 0) : n;
}, 0);
export const countSets = log => log.items.reduce((n, i) => n + work(i.sets).length, 0);
export const estimate = items => items.reduce((n, i) => n + (i.sets.length ?? i.sets) * (setSecs(i) + (i.ss ? 0 : i.rest)), 0) / 60;

// Conseil de progression : toutes les séries de travail ont atteint le haut de la fourchette
export function advice(type, target, last, step = 2.5) {
  if (!last || !['kg', 'pc'].includes(type) || !target.hi) return null;
  const w = last.work, top = Math.max(...w.map(s => s.a));
  if (w.length < Math.min(target.n, 2) || !w.every(s => s.a === top && s.b >= target.hi)) return null;
  return type === 'kg' && !top ? null : top + step;
}

// Après validation d'une série : où aller et faut-il se reposer ?
export function nextStep(items, i) {
  let a = i, b = i;
  while (a > 0 && items[a - 1].ss) a--;
  while (items[b].ss && b < items.length - 1) b++;
  // l'échauffement se termine avant d'entrer dans l'enchaînement
  if (items[i].sets.find(s => !s.ok)?.k) return { i, rest: true };
  const done = k => items[k].sets.filter(s => s.ok && !s.k).length;
  const open = k => items[k].sets.some(s => !s.ok);
  const grp = []; for (let k = a; k <= b; k++) if (open(k)) grp.push(k);
  if (grp.length) {
    const min = Math.min(...grp.map(done));
    const j = grp.find(k => done(k) === min);
    return { i: j, rest: !(j > i && done(j) < done(i)) };
  }
  for (let n = 1; n < items.length; n++) { const k = (i + n) % items.length; if (open(k)) return { i: k, rest: true }; }
  return { i, rest: false, end: true };
}

export function skillStep(skill, logs, manual) {
  const ok = skill.steps.map(([ex, n, g], k) => manual[skill.id + k] ??
    logs.some(l => work(l.items.filter(i => i.ex === ex).flatMap(i => i.sets)).filter(s => s.b >= g).length >= n));
  const cur = ok.findIndex(x => !x);
  return { ok, cur: cur < 0 ? skill.steps.length : cur };
}

// Semaines consécutives avec au moins une séance ; la semaine en cours ne casse pas la suite
export function streak(logs, today, events = []) {
  const w = new Set([...logs.map(l => monday(dkey(l.t))), ...events.filter(evDone).map(e => monday(e.date))]);
  let k = monday(today), n = 0;
  if (!w.has(k)) k = addDays(k, -7);
  while (w.has(k)) { n++; k = addDays(k, -7); }
  return n;
}

// Charge d'entraînement : minutes × effort sur 10 (ressenti 1 à 5, doublé). Sans ressenti, une séance compte comme « Soutenu ».
// Un entraînement, un match ou une sortie est fait quand il est noté, ou enregistré avec ses chiffres (ok)
export const evDone = e => !!(e.feel || e.ok);
export const loadOf = x => x.min * (x.feel || 3) * 2;
export function weekLoad(logs, events, wk) {
  const end = addDays(wk, 7), inW = d => d >= wk && d < end;
  return {
    gym: logs.filter(l => inW(dkey(l.t))).reduce((n, l) => n + loadOf(l), 0),
    vol: events.filter(e => evDone(e) && inW(e.date)).reduce((n, e) => n + loadOf(e), 0),
  };
}
// Moyenne des quatre semaines précédentes, si au moins trois sont comparables (volley noté elles aussi quand il l'est cette semaine)
export function usualLoad(logs, events, wk) {
  const { vol } = weekLoad(logs, events, wk);
  const v = [1, 2, 3, 4].map(n => weekLoad(logs, events, addDays(wk, -7 * n))).filter(x => !vol || x.vol).map(x => x.gym + x.vol).filter(Boolean);
  return v.length < 3 ? 0 : v.reduce((a, b) => a + b) / v.length;
}
const LEGS = ['Quadriceps', 'Ischios', 'Fessiers', 'Mollets', 'Détente', 'Pliométrie'];
export const heavyLegs = (items, exo) => items.reduce((n, i) => n + (LEGS.includes(exo(i.ex).group) ? i.sets : 0), 0) >= 8;

// Disques à mettre de chaque côté, du plus lourd au plus léger
export function plates(total, bar, list) {
  let r = Math.round((total - bar) / 2 * 1000) / 1000; const out = [];
  if (r < 0) return { out, left: 0, under: true };
  for (const p of [...list].sort((a, b) => b - a)) while (r >= p - 1e-9) { out.push(p); r = Math.round((r - p) * 1000) / 1000; }
  return { out, left: r * 2 };
}
// Montée en charge avant la première série de travail
export function warmup(w, bar = 0, step = 2.5) {
  if (w < 30) return [];
  const out = [];
  for (const [p, b] of [[.5, 8], [.7, 4], [.85, 2]]) {
    const a = Math.max(bar, Math.round(w * p / step) * step);
    if (a < w && a > (out.at(-1)?.a || 0)) out.push({ a, b });
  }
  return out;
}

// Recherche en français ou en anglais : « pull up », « pullups » et « tractions » trouvent les mêmes exercices.
// Renvoie 0 (nom exact), 1 (début du nom), 2 (mots trouvés) ou -1.
// Abréviations courantes, développées avant la recherche
const ABBR = { dvp: 'developpe', dc: 'developpe couche', di: 'developpe incline', sdt: 'souleve de terre', sdtr: 'souleve de terre roumain', dm: 'developpe militaire', ohp: 'developpe militaire', bp: 'developpe couche', dl: 'souleve de terre', bss: 'squat bulgare', mu: 'muscle up', fl: 'front lever', bl: 'back lever', hspu: 'pompes en equilibre', ht: 'hip thrust', bw: 'poids du corps', kb: 'kettlebell', db: 'dumbbell', bb: 'barbell', cmj: 'countermovement jump' };
export const expand = q => ABBR[q] ? ABBR[q].replace(/ /g, '-') : q.split('-').map(w => ['kb', 'db', 'bb'].includes(w) ? ABBR[w] : w).join('-');
// Nombre de fautes entre deux mots : lettre en trop, oubliée, changée ou inversée
export function typos(a, b, max = 2) {
  if (Math.abs(a.length - b.length) > max) return max + 1; let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let k = 1; k <= b.length; k++) { c[k] = Math.min(p[k] + 1, c[k - 1] + 1, p[k - 1] + (a[i - 1] !== b[k - 1])); if (i > 1 && k > 1 && a[i - 1] === b[k - 2] && a[i - 2] === b[k - 1]) c[k] = Math.min(c[k], p2[k - 2] + 1); } p2 = p; p = c; }
  return p[b.length];
}
export function searchRank(names, extra, q) {
  const all = names.join('-') + '-' + extra, flat = all.replace(/-/g, ''), one = q.replace(/s$/, '');
  if (names.includes(q) || names.includes(one)) return 0;
  if (names.some(n => n.startsWith(one))) return 1;
  if (names.some(n => ('-' + n).includes('-' + one))) return 2;
  if (q.split('-').every(w => ('-' + all).includes('-' + w) || (w.length > 4 && (all.includes(w) || all.includes(w.replace(/s$/, ''))))) || (one.length > 3 && flat.includes(one.replace(/-/g, '')))) return 3;
  // Fautes de frappe : une par mot, deux dans un mot long
  const ws = all.split('-').filter(w => w.length > 2);
  return q.length > 3 && q.split('-').every(w => w.length < 4 ? ws.some(x => x.startsWith(w)) : ws.some(x => { const m = w.length > 6 ? 2 : 1; return typos(w, x, m) <= m || (x.length > w.length && typos(w, x.slice(0, w.length), m) <= m); })) ? 4 : -1;
}

// Circuits chronométrés. Un tour = tous les exercices de la liste une fois.
export const CIRC = {
  emom: { name: 'EMOM', rounds: 10, on: 60, off: 0, pause: 0 },
  tab: { name: 'Tabata', rounds: 8, on: 20, off: 10, pause: 0 },
  tours: { name: 'Circuit', rounds: 3, on: 40, off: 20, pause: 60 },
};
export const PREP = 10;
// i et r désignent l'exercice et le tour en cours, ou ceux qui arrivent pendant un repos
export function circSteps(c, n) {
  const out = [{ k: 'prep', i: 0, r: 1, dur: PREP }];
  for (let r = 1; r <= c.rounds; r++) for (let i = 0; i < n; i++) {
    out.push({ k: 'work', i, r, dur: c.on });
    const last = i === n - 1; if (last && r === c.rounds) break;
    const dur = last && c.pause ? c.pause : c.off;
    if (dur) out.push({ k: last && c.pause ? 'pause' : 'rest', i: last ? 0 : i + 1, r: last ? r + 1 : r, dur });
  }
  let t = 0; for (const s of out) { s.from = t; t += s.dur; }
  return out;
}
export const circLen = (c, n) => n ? circSteps(c, n).reduce((t, s) => t + s.dur, 0) - PREP : 0;
export function circAt(steps, el) {
  const n = steps.findIndex(s => el < s.from + s.dur);
  return n < 0 ? { n: steps.length, end: true, left: 0 } : { n, left: steps[n].from + steps[n].dur - el };
}
// Tours faits pour chaque exercice ; un effort interrompu compte à partir de la moitié
export function circDone(steps, el, count, skipped = []) {
  const out = Array(count).fill(0);
  steps.forEach((s, n) => { if (s.k === 'work' && !skipped.includes(n) && el >= s.from + s.dur / 2) out[s.i]++; });
  return out;
}

export function weekReview(logs, events, plan, wk) {
  const end = addDays(wk, 7), inW = d => d >= wk && d < end, ps = plan.filter(p => inW(p.date));
  const ls = logs.filter(l => inW(dkey(l.t))).sort((a, b) => a.t - b.t), vs = events.filter(e => evDone(e) && inW(e.date));
  return { logs: ls, volley: vs, planned: ps.length, done: ps.filter(p => p.log).length, min: [...ls, ...vs].reduce((n, x) => n + x.min, 0) };
}
// Un entraînement ou un match terminé (ou sans horaire, le jour même) et pas encore noté
export function toRate(e, now) {
  if (evDone(e) || e.date > dkey(now) || e.date < addDays(dkey(now), -2)) return false;
  if (e.date < dkey(now) || !e.h) return true;
  const [h, m] = e.h.split(':'), d = kdate(e.date); d.setHours(+h, +m + e.min); return now >= +d;
}
// Séries d'une séance, regroupées quand la charge ne change pas : 75 kg × 9, 8, 8
export const fmtSets = (t, sets) => (t === 'kg' || t === 'cm') && sets.length > 1 && sets[0].a && sets.every(s => s.a === sets[0].a) ? `${nf(sets[0].a, 2)} ${unitA(t)} × ${sets.map(s => nf(s.b, 0)).join(', ')}` : sets.map(s => fmtSet(t, s)).join(', ');

// Charge conseillée d'une séance à l'autre. r = marge notée (reps encore possibles, 3 veut dire 3 ou plus)
export function suggest(type, target, last, step = 2.5) {
  if (!last || !['kg', 'pc'].includes(type) || !target.hi) return null;
  const w = last.work, top = Math.max(...w.map(s => s.a)), rs = w.map(s => s.r).filter(x => x !== undefined), avg = rs.reduce((a, b) => a + b, 0) / rs.length;
  const up = advice(type, target, last, step);
  if (up) return rs.length === w.length && avg >= 3 && top >= 40 ? { a: top + 2 * step, why: 'easy' } : { a: up, why: 'top' };
  if (w.length < 2 || rs.length * 2 < w.length || !w.every(s => s.a === top) || (type === 'kg' && !top)) return null;
  if (avg >= 2 && w.every(s => s.b >= target.lo && s.b + (s.r ?? 0) > target.hi)) return { a: top + step, why: 'room' };
  if (avg <= .5 && w.filter(s => s.b < target.lo).length * 2 >= w.length && top > step) return { a: top - step, why: 'heavy' };
  return null;
}
// Même idée pendant la séance, à partir de la série qui vient d'être faite
export function suggestNow(type, target, s, step = 2.5) {
  if (!s || s.r === undefined || !['kg', 'pc'].includes(type) || (type === 'kg' && !s.a)) return null;
  if (s.r >= 3 && s.b >= target.hi) return { a: s.a + step, why: 'more' };
  if (s.r === 0 && s.b < target.lo && s.a > step) return { a: s.a - step, why: 'less' };
  return null;
}

// Déplace un exercice. À l'intérieur d'un enchaînement, l'enchaînement reste ; en sortir ou y entrer le met à jour.
export function moveItem(items, from, to) {
  let a = from, b = from; while (a > 0 && items[a - 1].ss) a--; while (b < items.length - 1 && items[b].ss) b++;
  if (to >= a && to <= b) { const f = items.map(i => i.ss); items.splice(to, 0, ...items.splice(from, 1)); items.forEach((i, k) => { i.ss = f[k]; }); return items; }
  const it = items[from]; if (from && items[from - 1].ss) items[from - 1].ss = !!it.ss;
  items.splice(from, 1); it.ss = to > 0 && !!items[to - 1].ss; items.splice(to, 0, it); items.at(-1).ss = false;
  return items;
}

// Retire un exercice : l'enchaînement continue sans lui, et ne se colle pas à l'exercice d'après
export function removeItem(items, n) {
  const [x] = items.splice(n, 1); if (x && !x.ss && n) items[n - 1].ss = false; if (items.length) items.at(-1).ss = false; return x;
}

// Séances modèles par usage : { n: fois sur 60 jours, t: dernière fois }
export function usage(logs, id, now) {
  const ls = logs.filter(l => l.tpl === id);
  return { n: ls.filter(l => l.t > now - 60 * DAY).length, t: Math.max(0, ...ls.map(l => l.t)) };
}

// Niveau actuel : meilleure valeur des 90 derniers jours, ou dernière valeur (poids)
export function levelNow(pts, today, { low, last } = {}) {
  const rec = pts.filter(p => p.t >= +kdate(today) - 90 * DAY), vs = (rec.length ? rec : pts.slice(-1)).map(p => p.v);
  return !vs.length ? null : last ? vs.at(-1) : low ? Math.min(...vs) : Math.max(...vs);
}
// Où en est un objectif. pts : mesures triées ; g : { v, v0, d0, by, low, last }
export function goalState(pts, g, today) {
  const base = g.v0 ?? pts.find(p => dkey(p.t) >= g.d0)?.v ?? null, dir = base === null ? (g.low ? -1 : 1) : g.v < base ? -1 : 1;
  const hit = pts.find(p => dkey(p.t) >= g.d0 && dir * (p.v - g.v) >= -1e-9);
  const now = +kdate(today), rec = pts.filter(p => p.t >= now - 90 * DAY), cur = levelNow(pts, today, { low: dir < 0, last: g.last });
  const out = { cur, pct: hit ? 1 : cur === null || base === null || base === g.v ? 0 : Math.max(0, Math.min(1, (cur - base) / (g.v - base))) };
  if (hit) return { ...out, st: 'done', on: dkey(hit.t) };
  if (g.by < today) return { ...out, st: 'late' };
  // tendance : droite des moindres carrés sur 90 jours, avec au moins 3 mesures étalées sur 2 semaines
  if (rec.length < 3 || rec.at(-1).t - rec[0].t < 14 * DAY) return { ...out, st: 'wait' };
  const mt = rec.reduce((n, p) => n + p.t, 0) / rec.length, mv = rec.reduce((n, p) => n + p.v, 0) / rec.length;
  const k = rec.reduce((n, p) => n + (p.t - mt) * (p.v - mv), 0) / rec.reduce((n, p) => n + (p.t - mt) ** 2, 0);
  const left = (g.v - (mv + k * (now - mt))) / k;
  if (k * dir <= 0 || left > 1095 * DAY) return { ...out, st: 'flat' };
  const eta = addDays(today, Math.max(1, Math.ceil(left / DAY)));
  return { ...out, st: eta <= g.by ? 'ok' : 'slow', eta };
}

// Durée saisie : « 47 » minutes, « 47:30 », « 1:02:10 » ou « 1h05 ». Renvoie des minutes.
export function readDur(s) {
  const t = String(s).trim().toLowerCase(), h = t.match(/^(\d+)\s*h\s*(\d{1,2})?/); if (h) return +h[1] * 60 + +(h[2] || 0);
  const x = t.replace(/\s/g, '').split(':'); if (x.length === 1) return num(x[0]);
  return Math.round((x.length === 3 ? num(x[0]) * 60 + num(x[1]) + num(x[2]) / 60 : num(x[0]) + num(x[1]) / 60) * 100) / 100;
}
export const pace = (s, km, min) => !km || !min ? '' : s.pace === 'h' ? `${nf(km / min * 60)} km/h` : s.pace === '100' ? `${clock(min * 6 / km)} /100 m` : `${clock(min * 60 / km)} /km`;
export const fmtKm = (s, km) => s.m ? `${nf(km * 1000, 0)} m` : `${nf(km, km < 100 ? 2 : 0)} km`;
// Un total : au dixième de km, mais au mètre près pour les sports en mètres
export const somKm = (s, km) => fmtKm(s, s.m ? km : Math.round(km * 10) / 10);
// Score « nous-eux » : 1 gagné, 0 nul, -1 perdu, null illisible
export const won = r => { const x = String(r || '').match(/(\d+)\s*[-–/]\s*(\d+)/); return x ? Math.sign(x[1] - x[2]) : /^victoire/i.test(r || '') ? 1 : /^défaite/i.test(r || '') ? -1 : /^nul\b/i.test(r || '') ? 0 : null; };

// Supersets : des exercices qui se suivent, dont chacun sauf le dernier porte ss
export const groups = items => items.reduce((g, it, i) => { if (i && items[i - 1].ss) g.at(-1).push(it); else g.push([it]); return g; }, []);
export function superset(items, idx, rest) {
  const pick = idx.map(i => items[i]), first = Math.min(...idx), at = groups(items).findIndex(g => g.includes(items[first])), out = [];
  groups(items).forEach((g, k) => { if (k === at) out.push(pick); const r = g.filter(x => !pick.includes(x)); if (r.length) out.push(r); });
  out.forEach(g => g.forEach((x, i) => { x.ss = i < g.length - 1; })); if (rest !== undefined) pick.forEach(x => { x.rest = rest; });
  items.splice(0, items.length, ...out.flat()); return items;
}
export const unlink = (items, n) => { groups(items).find(g => g.includes(items[n]))?.forEach(x => { x.ss = false; }); return items; };

// Annuler une action sans toucher à ce qui a été fait depuis : was et did encadrent l'action, now est l'état actuel
export function undo(was, did, now) {
  const j = JSON.stringify, L = Array.isArray, ids = l => l.every(x => x && typeof x === 'object' && x.id);
  if (j(was) === j(did)) return now; if (j(now) === j(did)) return was;
  if (![was, did, now].every(x => x && typeof x === 'object') || L(was) !== L(did) || L(was) !== L(now)) return now;
  if (!L(was)) { const out = { ...now }; for (const k of new Set([...Object.keys(was), ...Object.keys(did)])) { const v = undo(was[k], did[k], now[k]); if (v === undefined) delete out[k]; else out[k] = v; } return out; }
  if ([was, did, now].every(ids)) {
    const w = new Map(was.map(x => [x.id, x])), d = new Map(did.map(x => [x.id, x])), l = now.filter(x => !d.has(x.id) || w.has(x.id)).map(x => w.has(x.id) && d.has(x.id) ? undo(w.get(x.id), d.get(x.id), x) : x);
    was.forEach((x, n) => { if (!d.has(x.id)) l.splice(Math.min(n, l.length), 0, x); }); return l;
  }
  if (was.length === did.length && did.length === now.length) return now.map((x, n) => undo(was[n], did[n], x));
  if (now.length < did.length) return now; let a = 0, z = 0; // retrait ou ajout : on ne remet que la partie changée
  while (a < Math.min(was.length, did.length) && j(was[a]) === j(did[a])) a++;
  while (z < Math.min(was.length, did.length) - a && j(was.at(-1 - z)) === j(did.at(-1 - z))) z++;
  return [...now.slice(0, a), ...was.slice(a, was.length - z), ...now.slice(did.length - z)];
}

// Valeurs qui ressemblent à une faute de frappe : renvoie la question à poser, ou une chaîne vide
export function oddLog(s, { km = 0, min = 0 }) {
  const v = km && min ? km / min * 60 : 0, top = s.pace === '100' ? 9 : s.pace === 'h' ? 90 : ['trail', 'rando', 'marche'].includes(s.id) ? 22 : 25;
  if (min > 1440) return `${dur(min)}, c’est bien ça ?`; if (km && v > top) return `${fmtKm(s, km)} en ${dur(min)}, c’est bien ça ?`;
  return s.k !== 'dist' && min > 600 ? `${dur(min)}, c’est bien ça ?` : '';
}
export function oddMeas(q, v, last) {
  if (q.k === 'poids' && (v < 30 || v > 250)) return true; if (!(last > 0)) return false; const r = v / last;
  return q.body ? r > 1.15 || r < .85 : r > 1.6 || r < .6;
}
// best : la plus grosse valeur déjà faite sur cet exercice
export function oddSet(type, { a, b }, best = {}) {
  if (['kg', 'pc', 'secl'].includes(type) && (a > 500 || (best.a > 0 && a > best.a * 1.6 && a > best.a + 20))) return 'a';
  if (['sec', 'secl'].includes(type) ? b > 3600 : ['kg', 'pc', 'rep'].includes(type) && (b > 300 || (best.b > 0 && b > best.b * 4 && b > 60))) return 'b'; return '';
}
