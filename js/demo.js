// Données inventées du mode démo : un an de sport, calé sur la date du jour. Rien n'est embarqué, tout est calculé à l'ouverture.
// Toujours les mêmes tirages pour une même date. Aucun nom de personne ni de vrai club, et les parcours sont posés au milieu de l'océan.
import { TEMPLATES } from './exos.js';
import { addDays, dkey, kdate, monday } from './logic.js';
import { build, typeOf } from './seances.js';
import { PROGS, make } from './programmes.js';
import { shape } from './traces.js';
import { heart } from './cardio.js';

const WEEKS = 54, PG = 5; // semaines d'historique ; semaines déjà passées dans le programme en cours
// Charge de départ et d'arrivée (kg, cm ou secondes), pas, et facteur selon les répétitions visées
const LIFT = {
  'developpe-couche-barre': [60, 82.5, 2.5], 'developpe-incline-halteres': [20, 28, 2], 'developpe-epaules-halteres': [16, 22, 2], 'elevations-laterales-halteres': [8, 12, 1], 'extension-triceps-a-la-poulie': [20, 30, 2.5],
  'tractions-pronation': [0, 10, 2.5], 'rowing-barre': [50, 72.5, 2.5], 'tirage-vertical-prise-neutre': [50, 67.5, 2.5], 'face-pull': [17.5, 25, 2.5], 'curl-halteres': [10, 15, 1],
  'back-squat': [75, 112.5, 2.5], 'souleve-de-terre-roumain': [65, 95, 2.5], 'squat-bulgare-halteres': [12, 20, 2], 'leg-curl-allonge': [32.5, 47.5, 2.5], 'mollets-debout': [60, 90, 5],
  'souleve-de-terre': [95, 140, 2.5], 'developpe-militaire-barre': [37.5, 52.5, 2.5], 'fente-arriere-halteres': [14, 22, 2], dips: [0, 15, 2.5],
  'countermovement-jump': [46, 56, 1], 'box-jump': [65, 85, 5], 'sprint-10-metres': [2.02, 1.86, .01], 'lancer-de-medecine-ball-au-dessus-de-la-tete': [4, 6, 1],
};
const CLUBS = ['Volley Club du Phare', 'Les Tilleuls', 'AS Bois-Joli', 'Entente des Deux Rives', 'Smash Club du Moulin', 'US Grand-Pré', 'Les Hirondelles', 'VB Coteaux'];

export function demo(now = Date.now()) {
  const today = dkey(now), wk0 = monday(today), y0 = +kdate(today);
  let r = 20260, n = 0; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, id = () => 'demo' + (n++).toString(36), rint = (a, b) => a + Math.floor(rnd() * (b - a + 1)), r2 = v => Math.round(v * 100) / 100;
  const s = { sports: ['running', 'volley', 'muay', 'escalade', 'hyrox'], logs: [], events: [], plan: [], meas: [], mat: [], seqs: [], prog: [], pgs: [], tpls: structuredClone(TEMPLATES) };
  const ago = d => Math.round((y0 - +kdate(d)) / 864e5), prgr = d => Math.min(1, Math.max(0, 1 - ago(d) / (WEEKS * 7))); // 0 au début, 1 aujourd'hui
  // Les cinq dernières semaines : l'avant-veille d'aujourd'hui et les mêmes jours d'avant restent libres, pour garder un vrai repos
  const rest = d => { const a = ago(d); return a > 0 && a < 36 && a % 7 === 2; };
  const at = (w, i) => { const d = addDays(wk0, i - w * 7); return rest(d) ? addDays(d, -1) : d; };
  // Une semaine de coupure au début du printemps, deux semaines de randonnée en août
  const ill = 37, trip = d => d.slice(5) >= '08-08' && d.slice(5) <= '08-21', gene = addDays(today, -164), healed = addDays(gene, 19), hurt = d => d >= gene && d < healed;
  const free = (w, d) => w === ill || trip(d);

  // ---------- Muscu
  const sets = (i, d, f = 1) => {
    const [a, b, st] = LIFT[i.ex] || [0, 0, 1], p = prgr(d), low = b < a, ez = i.hi >= 8 ? 1 : 1.03, x = low ? a + (b - a) * p + (rnd() - .5) * .03 : (a + (b - a) * (p + Math.sin(p * 21) * .025)) * f * ez / st, w = low ? r2(x) : Math.max(0, Math.floor(x) * st), up = low ? .5 : x - Math.floor(x);
    return Array.from({ length: i.sets }, (_, k) => ({ a: r2(low ? w + k * .01 : w), b: Math.max(1, Math.min(i.hi, Math.round(i.lo + (i.hi - i.lo) * (.25 + up * .75) + rnd() * .8 - k * .45))), ...(ago(d) < 120 && b && !low && { r: Math.max(0, 3 - k - (rnd() > .6 ? 1 : 0)) }) }));
  };
  const lift = (t, d, h, o = {}) => {
    const dt = kdate(d); dt.setHours(h, rint(2, 45)); const items = t.items.filter(i => !(hurt(d) && /couche|epaules|militaire|dips|laterales/.test(i.ex)));
    const l = { id: id(), tpl: t.id, name: t.name, t: +dt, min: o.min || rint(50, 72), feel: o.feel || rint(2, 4), note: o.note || (hurt(d) ? 'Épaule sensible, j’ai retiré les poussées.' : ''), items: items.map(i => ({ ex: i.ex, sets: t.circ ? Array.from({ length: t.circ.rounds }, () => ({ a: 0, b: t.circ.on < 60 ? t.circ.on : i.lo })) : sets(i, d, o.f) })), ...(t.circ && { circ: { ...t.circ } }) };
    s.logs.push(l); return l;
  };
  const T = k => s.tpls.find(t => t.id === k), pgFrom = addDays(today, -7 * PG);
  for (let w = WEEKS; w > 0; w--) for (const [i, k] of [[0, 'push'], [2, w > 26 || w % 2 ? 'pull' : 'calif'], [4, w % 5 === 2 ? 'detente' : 'legs']]) {
    const d = at(w, i); if (d >= pgFrom || free(w, d) || rnd() < .13) continue; lift(T(k), d, 18);
    if (k === 'push' && w % 6 === 0) lift(T('tabata'), d, 20, { min: 9, feel: 4 });
  }
  // Programme en cours : une séance aujourd'hui, une dans deux jours, une dans quatre
  const dow = kdate(today).getDay(), force = make(PROGS.find(p => p.id === 'force'), pgFrom, [dow, (dow + 2) % 7, (dow + 4) % 7], id); s.prog.push(force.prog); s.tpls.push(...force.tpls); s.plan.push(...force.plan);
  s.plan.forEach((p, k) => { if (p.date < today && k !== 4) p.log = lift(force.tpls.find(t => t.id === p.tpl), p.date, 18, { f: p.pw < 2 ? .92 : p.pw === 3 ? .85 : 1, min: rint(52, 66), feel: p.pw === 3 ? 2 : rint(3, 4) }).id; });

  // ---------- Séances enregistrées des autres sports
  const seq = (sp, ty, name) => { const q = { id: id(), sp, name, ty, b: build(typeOf({ id: sp }, ty).b) }; s.seqs.push(q); return q; };
  const vma = seq('running', 'vma', '8 × 400 m'), seuil = seq('running', 'seuil', '3 × 10 min au seuil'), bloc = seq('escalade', 'bloc', 'Bloc du samedi'), stat = seq('hyrox', 'stations', 'Stations Hyrox');

  // ---------- Course à pied et randonnée
  const trace = (km, up) => { const a = rnd() * 6, b = rnd() * 6, c = .2 + rnd() * .35, q = km * 1000 / 7.4 / 111195; return shape(Array.from({ length: 240 }, (_, i) => { const t = i / 239 * 2 * Math.PI, z = q * (1 + c * Math.sin(2 * t + a) + .22 * Math.sin(3 * t + b) + .07 * Math.sin(11 * t + b) + .04 * Math.sin(17 * t + a)); return [z * Math.sin(t) * .8 + .01, z * Math.cos(t) * 1.15 - 30, 60 + up * (22 * Math.sin(t + b) + 14 * Math.sin(3 * t + a) + 5 * Math.sin(9 * t))]; })); };
  // Cardio : montée au départ, dérive lente, et des vagues pendant le fractionné
  const pulse = (min, avg, waves) => heart(Array.from({ length: Math.round(min * 4) }, (_, i) => { const t = i * 15, x = t / min / 60, warm = waves ? x < .28 || x > .86 : x < .06, w = waves && !warm ? (Math.sin(x * 58) > -.1 ? 20 : -6) : 0; return [t * 1000, Math.round(avg - (warm ? waves ? 16 : 14 : 0) + w + x * 8 + Math.sin(i * .9) * 2 + rnd() * 3)]; }));
  const run = (d, km, pace, feel, o = {}, hr = [142, 0]) => { const min = r2(km * pace); s.events.push({ id: id(), sp: 'running', date: d, h: o.h || '18:40', kind: 'entr', min, km: r2(km), dp: Math.round(km * (5 + rnd() * 6)), feel, ok: true, ...trace(km, 1), hr: pulse(min, ...hr), ...o }); };
  const race10 = addDays(at(31, 6), 0), semi = at(11, 6), hyrox = at(6, 5), next = at(-7, 6);
  for (let w = WEEKS; w >= 0; w--) {
    const q = at(w, 3), l = at(w, 6), p = prgr(l), ez = 6.15 - p * .75;
    if (q < today && !free(w, q) && rnd() > .2) { const v = w % 2 ? vma : seuil; run(q, 8 + p * 1.6 + rnd(), ez - .35, rint(3, 4), { wo: v.id, ty: v.ty, name: v.name, h: '12:20' }, [w % 2 ? 150 : 154, w % 2]); }
    if (l >= today || free(w, l) || l === race10 || l === semi || rnd() < .05) continue;
    const near = w > 11 && w < 24 ? (24 - w) * .55 : 0; run(l, (w < 6 ? 12 : 9.5) + near + rnd() * 2.2, ez + rnd() * .15, near > 4 ? 4 : rint(2, 3), { h: '09:30', ty: near ? 'long' : 'endu' });
  }
  // Hier : un footing, pour que la semaine en cours ne soit pas vide
  const hier = addDays(today, -1); if (!s.events.some(e => e.date === hier) && !trip(hier)) run(hier, 6.4, 5.75, 2, { ty: 'recup', h: '07:15' }, [132, 0]);
  run(race10, 10.05, 4.98, 5, { kind: 'match', h: '10:00', opp: '10 km des Quais', but: { t: 51, km: 10 }, rk: 214, of: 1250, cat: 'Senior', ph: ['demopiste'] }, [164, 0]);
  run(semi, 21.12, 5.17, 5, { kind: 'match', h: '09:30', opp: 'Semi du Vieux Pont', but: { t: 110, km: 21.1 }, rk: 486, of: 2130, cat: 'Senior', ph: ['demopont'] }, [160, 0]);
  const y = today.slice(5) > '08-20' ? today.slice(0, 4) : String(today.slice(0, 4) - 1);
  [['10', 13.4, 760, 'demomont'], ['13', 17.8, 1140, 'demolac'], ['17', 11.2, 520, ''], ['20', 19.6, 1310, 'demosoir']].forEach(([j, km, dp, ph], i) => s.events.push({ id: id(), sp: 'rando', date: `${y}-08-${j}`, h: '08:30', kind: 'entr', min: Math.round(km * 19), km, dp, feel: i % 2 ? 4 : 3, ok: true, name: ['Tour des crêtes', 'Le grand lac', 'Bois et cascades', 'Refuge et retour'][i], ...trace(km, 9), ...(ph && { ph: [ph] }) }));

  // ---------- Muay-thaï, escalade, Hyrox
  const ev = (sp, d, min, h, feel, o = {}) => s.events.push({ id: id(), ...(sp !== 'volley' && { sp }), date: d, h, kind: 'entr', min, feel, ...(feel && { ok: true }), ...o });
  const GR = ['5B', '5C', '5C+', '6A', '6A+', '6B', '6B+', '6C'];
  for (let w = WEEKS; w >= 0; w--) {
    const m = at(w, 1), c = at(w, 5), p = prgr(c);
    if (m < today && !free(w, m) && !hurt(m) && rnd() > .15) ev('muay', m, 90, '19:30', rint(3, 4), { ty: ['tech', 'paos', 'sac', 'clinch'][w % 4] });
    if (c < today && !free(w, c) && c !== hyrox && w % 2) { const g = GR[Math.max(0, Math.min(7, Math.floor(p * 7.3 + rnd() * 1.2 - .3)))]; ev('escalade', c, rint(90, 130), '14:30', rint(2, 4), { ty: 'bloc', wo: bloc.id, name: bloc.name, gr: g, nb: rint(9, 17), ...(w === 3 && { ph: ['demobloc'] }) }); }
    if (w > 6 && w < 15 && w % 2 === 0) ev('hyrox', at(w, 5), 70, '10:00', 4, { ty: 'stations', wo: stat.id, name: stat.name });
  }
  ev('hyrox', at(24, 5), 88, '11:00', 5, { ty: 'simu', gr: '1:27:40', name: 'Simulation complète' });
  ev('hyrox', hyrox, 80, '11:20', 5, { kind: 'match', opp: 'Hyrox en Open', gr: '1:19:42', rk: 312, of: 1104, cat: 'Open' });
  ev('muay', at(20, 5), 30, '16:00', 5, { kind: 'match', opp: 'Boxing club des Docks', res: 'Victoire aux points' });
  ev('escalade', at(16, 6), 150, '14:00', 4, { kind: 'match', opp: 'Contest de la salle', gr: '5 tops, 8 zones', rk: 7, of: 46, cat: 'Bloc, senior' });

  // ---------- Volley : une saison de septembre à juin, un match un samedi sur deux
  const m0 = today.slice(5), sy = +today.slice(0, 4) - (m0 < '07-01' ? 1 : 0), inS = d => d.slice(5) >= '09-01' || d.slice(5) <= '06-20'; let k = 0;
  s.season = { from: `${sy}-09-01`, to: `${sy + 1}-06-20`, off: [{ from: `${sy}-12-21`, to: `${sy + 1}-01-03` }], days: { 3: { min: 120, h: '20:30' } }, skip: [] };
  const off = d => d.slice(5) >= '12-21' || d.slice(5) <= '01-03';
  for (let w = WEEKS; w >= -4; w--) {
    const d = addDays(wk0, 2 - w * 7), g = at(w, 5);
    if (inS(d) && !off(d) && !(d < today && (w === ill || rnd() < .03 || rest(d)))) ev('volley', d, 120, '20:30', d < today ? rint(2, 4) : 0, d >= s.season.from ? { auto: d } : {});
    if (w % 2 === 0 && inS(g) && !off(g) && w !== ill && g !== hyrox) { const res = ['3-1', '3-2', '1-3', '3-0', '2-3', '3-1', '0-3', '3-1'][k % 8]; ev('volley', g, 100, '20:00', g < today ? rint(3, 5) : 0, { kind: 'match', opp: CLUBS[k % 8], home: k % 2 === 0, place: k % 2 ? 'Gymnase extérieur' : 'Gymnase du club', res: g < today ? res : '', ...(k === 9 && { ph: ['demosalle'] }) }); k++; }
  }

  // Un week-end prolongé sans sport toutes les neuf semaines, avant le programme en cours
  const parti = new Set(); for (let w = 8; w <= WEEKS; w += 9) for (const i of [3, 4, 5, 6]) parti.add(addDays(wk0, i - w * 7));
  s.logs = s.logs.filter(l => !parti.has(dkey(l.t))); s.events = s.events.filter(e => !parti.has(e.date) || e.kind === 'match' || e.sp === 'rando');

  // ---------- À venir
  for (let w = 0; w > -4; w--) {
    const m = at(w, 1), q = at(w, 3), l = at(w, 6), c = at(w, 5);
    if (m >= today) ev('muay', m, 90, '19:30', 0);
    if (q >= today) { const v = w % 2 ? vma : seuil; s.events.push({ id: id(), sp: 'running', date: q, h: '12:20', kind: 'entr', min: 55, feel: 0, wo: v.id, name: v.name, ty: v.ty }); }
    if (l > today) s.events.push({ id: id(), sp: 'running', date: l, h: '09:30', kind: 'entr', min: 78, km: 14 - w, feel: 0, ...(!s.events.some(e => e.rv) && { rv: { id: 'rdvdemo', r: [{ p: 'pbiquette', n: 'Biquette', y: 1, d: l, h: '09:30', at: now }] } }) });
    if (w % 2 && c > today) ev('escalade', c, 105, '14:30', 0, { wo: bloc.id, name: bloc.name, ty: 'bloc' });
  }
  s.events.push({ id: id(), sp: 'running', date: next, h: '09:30', kind: 'match', min: 105, km: 21.1, but: { t: 105, km: 21.1 }, feel: 0, opp: 'Semi des Trois Moulins', home: null, place: '', res: '' });

  // ---------- Mensurations, tests, ressenti du matin
  const meas = (key, a, b, gap, d = 1, amp = 0) => { for (let x = WEEKS * 7 - 6; x >= 0; x -= gap) { const day = addDays(today, -x), p = prgr(day); s.meas.push({ id: id(), k: key, d: day, v: Math.round((a + (b - a) * p + Math.sin(p * 17) * amp + (rnd() - .5) * amp) * 10 ** d) / 10 ** d }); } };
  meas('poids', 78.6, 75.4, 6, 1, .5); meas('gras', 18.2, 14.1, 28, 1, .3); meas('ttaille', 86, 80.5, 28, 1, .3); meas('poitrine', 98, 102.5, 28, 1, .3); meas('epaules', 116, 121, 28, 1, .3); meas('bras', 34, 36.8, 28, 1, .1); meas('cuisse', 56, 58.5, 28, 1, .2);
  meas('detente', 46, 57, 42, 0, 1); meas('attaque', 298, 312, 42, 0, 1); meas('tractions', 7, 14, 42, 0, .5);
  for (let x = 120; x > 0; x--) if (rnd() > .25) { const f = () => rnd() > .3 ? 3 : rnd() > .25 ? 2 : 1; s.mat.push(x % 3 ? { d: addDays(today, -x), g: f() } : { d: addDays(today, -x), s: f(), c: f(), f: f() }); }

  // ---------- Objectifs, défis. La gêne à l'épaule est passée : il n'en reste que des séances allégées et leur note
  const goal = (kind, key, v, v0, by, m) => ({ id: id(), kind, key, ...(m && { m }), v, v0, by: addDays(today, by), d0: addDays(today, -70) });
  s.goals = [goal('ex', 'developpe-couche-barre', 90, 77.5, 75, 'max'), goal('ex', 'back-squat', 120, 102.5, 90, 'max'), goal('meas', 'poids', 75, 76.4, 45), goal('meas', 'detente', 60, 54, 60)];
  s.obj = [{ id: id(), sp: '', m: 'n', per: 'week', v: 5 }, { id: id(), sp: 'running', m: 'km', per: 'week', v: 20 }, { id: id(), sp: 'muscu', m: 'n', per: 'month', v: 10 }];
  const me = 'pdemo', t0 = now - 36e5, f = addDays(today, -17), won = (p, nm, v, h) => ({ p, n: nm, v, at: t0 - h * 36e5 });
  s.defis = [{ id: 'defidemo1', sp: 'running', m: 'km', t: 0, f, to: addDays(f, 30), r: [won('pbiquette', 'Biquette', 52.4, 5), won('ppoulpe', 'Poulpe', 38.1, 20), won('ppatate', 'Patate', 21.5, 44)] },
    { id: 'defidemo2', sp: '', m: 'free', n: '100 burpees le plus vite possible', u: 'temps', lo: 1, t: 0, my: 472, f: addDays(today, -60), to: addDays(today, -46), r: [won(me, 'Alex', 472, 1100), won('ppoulpe', 'Poulpe', 455, 1150), won('pbiquette', 'Biquette', 530, 1120)] }];
  s.pgs = [{ id: id(), name: 'Reprise après la coupure', n: 6, up: 10, light: 4, cut: 40, ov: {}, wk: [[2, 'running', 35, 6], [4, 'running', 30, 5], [6, 'escalade', 90, 0]].map(([d, sp, min, km]) => ({ id: id(), d, k: 'f', sp, min, ...(km && { km }), h: '' })) }];
  s.ex = { 'developpe-couche-barre': { fav: true, note: 'Prise à deux pouces du lisse, pieds bien à plat' }, 'back-squat': { fav: true }, 'tractions-pronation': { fav: true } };
  s.set = { eau: { b: 2000, v: 250, g: 750 }, me: 'Alex', pid: me, fcm: 191, reach: 238, team: 'Notre équipe' }; s.saved = now;
  // Eau : deux mois, l'objectif atteint deux jours sur trois, et la journée en cours
  s.eau = Array.from({ length: 60 }, (_, i) => { const d = addDays(today, i - 59), l = i === 59 ? [250, 750] : [750, ...Array(rint(1, 3)).fill(250), ...(rnd() > .3 ? [750] : [])]; return { id: 'eau' + d.replace(/-/g, ''), d, l, b: 2000 }; });
  s.logs.sort((a, b) => a.t - b.t); s.events.sort((a, b) => a.date + (a.h || '') < b.date + (b.h || '') ? -1 : 1);
  return s;
}

// ---------- Photos de la démo, dessinées à la demande : un décor simple par activité
const SKY = { mont: ['#7fb4d8', '#f3d9b8'], lac: ['#5b9bc9', '#d8ecf2'], soir: ['#3c3a6b', '#f39a63'], pont: ['#8fb0c4', '#f1e3cf'], piste: ['#79b6e0', '#e9f3f7'], bloc: ['#3a3d4a', '#5a5d6c'], salle: ['#c98d4b', '#e9b878'] };
export const isDemoPhoto = id => /^demo[a-z]+$/.test(id) && !!SKY[id.slice(4)];
export function paint(id, c = document.createElement('canvas')) {
  const k = id.slice(4), W = c.width = 1200, H = c.height = 900, g = c.getContext('2d'), sky = g.createLinearGradient(0, 0, 0, H); let r = k.length * 977 + k.charCodeAt(0); const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const poly = (col, p) => { g.fillStyle = col; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.fill(); }, disc = (col, x, y, q) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); };
  sky.addColorStop(0, SKY[k][0]); sky.addColorStop(1, SKY[k][1]); g.fillStyle = sky; g.fillRect(0, 0, W, H); rnd(); rnd();
  const ridge = (col, y, amp, q) => { const a = rnd() * 6; poly(col, [[0, H], ...Array.from({ length: 41 }, (_, i) => [i * 30, y - amp * Math.abs(Math.sin(i * q + a)) - amp * .35 * Math.sin(i * q * 2.7 + a)]), [W, H]]); };
  if (['mont', 'lac', 'soir'].includes(k)) {
    disc(k === 'soir' ? '#ffd28a' : '#fff4d6', 860, k === 'soir' ? 470 : 200, 70); ridge(k === 'soir' ? '#5d4a78' : '#7d97ab', 560, 260, .17); ridge(k === 'soir' ? '#41335c' : '#55755f', 680, 170, .23);
    if (k === 'lac') { poly('#3f7fa8', [[0, 660], [W, 660], [W, H], [0, H]]); for (let i = 0; i < 26; i++) { g.fillStyle = '#ffffff30'; g.fillRect(rnd() * W, 670 + rnd() * 210, 60 + rnd() * 160, 4); } }
    ridge(k === 'soir' ? '#241c38' : '#2f4a39', k === 'lac' ? 880 : 800, 60, .4);
  } else if (k === 'pont') {
    poly('#5f8398', [[0, 600], [W, 600], [W, H], [0, H]]); g.fillStyle = '#b9a184'; g.fillRect(0, 430, W, 230); g.fillStyle = '#8c765d'; g.fillRect(0, 420, W, 22);
    for (let i = 0; i < 4; i++) { g.fillStyle = '#5f8398'; g.beginPath(); g.arc(150 + i * 300, 660, 115, Math.PI, 0); g.fill(); }
  } else if (k === 'piste') {
    poly('#5d8a55', [[0, 430], [W, 430], [W, 520], [0, 520]]); poly('#b5513a', [[0, 510], [W, 510], [W, H], [0, H]]); g.strokeStyle = '#f6ece6'; g.lineWidth = 8;
    for (let i = -5; i < 6; i++) { g.beginPath(); g.moveTo(600 + i * 45, 510); g.lineTo(600 + i * 290, H); g.stroke(); }
  } else if (k === 'bloc') {
    poly('#8b8f9f', [[0, 0], [520, 0], [420, H], [0, H]]); poly('#767a8a', [[520, 0], [W, 0], [W, H], [420, H]]); g.fillStyle = '#2b2d38'; g.fillRect(0, 800, W, 100);
    for (let i = 0; i < 46; i++) { g.save(); g.translate(40 + rnd() * 1120, 40 + rnd() * 710); g.rotate(rnd() * 6); g.fillStyle = ['#e9c23c', '#e0574b', '#4c9be0', '#5fbf78', '#e88bb8'][i % 5]; g.beginPath(); g.ellipse(0, 0, 18 + rnd() * 36, 14 + rnd() * 16, 0, 0, 7); g.fill(); g.restore(); }
  } else {
    poly('#3c5a86', [[0, 0], [W, 0], [W, 470], [0, 470]]); g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(-40, 610, 1280, 400); g.beginPath(); g.moveTo(600, 470); g.lineTo(600, H); g.stroke();
    g.fillStyle = '#ffffffc8'; g.fillRect(0, 250, W, 16); g.lineWidth = 2; g.strokeStyle = '#ffffff80'; for (let i = 0; i < 41; i++) { g.beginPath(); g.moveTo(i * 30, 260); g.lineTo(i * 30, 410); g.stroke(); } for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 260 + i * 30); g.lineTo(W, 260 + i * 30); g.stroke(); }
    disc('#f2d24b', 420, 170, 52); g.strokeStyle = '#3b63a6'; g.lineWidth = 9; g.beginPath(); g.arc(420, 170, 34, .5, 3); g.stroke();
  }
  return c;
}
