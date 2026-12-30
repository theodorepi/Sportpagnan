// État de l'appli, gardé dans le navigateur.
import { DEMO, box } from './mode.js';
import { demo } from './demo.js';
import { okTr } from './traces.js';
import { EXOS, TEMPLATES, TESTS } from './exos.js';
import { okSeq } from './seances.js';
import { PROGS, okProg } from './programmes.js';
import { okCo, okPlan } from './plans.js';
import { okHr } from './cardio.js';
import { okObj } from './bilans.js';
import { okPause } from './pause.js';
import { okDefi } from './defis.js';
import { okRdv } from './rdv.js';
import { okMat } from './forme.js';
import { okCfg, okEau } from './eau.js';
import { okBut } from './course.js';
import { ZONES, okGene } from './gene.js';
import { okRc } from './recu.js';
import { okAmi, okLive, place, plat, seule } from './a-deux.js';
import { CIRC, METRICS, dkey, okEf, undo } from './logic.js';

const KEY = 'elan.v1';
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fresh = () => ({
  v: 1, tpls: structuredClone(TEMPLATES), logs: [], plan: [], custom: [], skills: {}, live: null,
  events: [], season: null, meas: [], ex: {}, // volley, mesures et tests, réglages par exercice (note, barre, favori)
  sports: null, mine: [], seasons: {}, // sports choisis (null : pas encore demandé), sports ajoutés à la main, saisons hors volley
  prog: [], pgs: [], // programmes en cours, programmes créés
  seqs: [], run: null, // séances des autres sports, séance guidée en cours
  obj: [], // objectifs par sport et par période
  defis: [], // défis entre amis, voir defis.js
  rc: [], // liens acceptés, voir recu.js
  mat: [], // sommeil, courbatures et énergie du jour, voir forme.js
  eau: [], // eau bue chaque jour, voir eau.js
  gene: [], // gênes et blessures signalées, voir gene.js : ne quitte jamais le téléphone hors sauvegarde
  paus: [], // pauses déclarées et ce qu'elles ont retiré du planning, voir pause.js
  duos: [], // partenaires de séance et leurs séries, voir a-deux.js : jamais dans les calculs
  goals: [], tv: 2, // version des séances modèles
  set: { sound: true, vib: true, step: 2.5, equip: null, bar: 20, plates: [25, 20, 15, 10, 5, 2.5, 1.25], reach: 0, team: '', rir: true, eauR: true, voice: false, vol: 1, fcm: 0, bg: 'mix' }, saved: 0,
});
// Remet d'aplomb un état abîmé : un champ illisible reprend sa valeur de départ, et seul l'élément illisible est écarté. Une copie de l'original est gardée.
const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), text = x => typeof x === 'string', jour = d => text(d) && /^\d{4}-\d\d-\d\d$/.test(d);
// Valeurs mises à la place d'un champ absent ou illisible, qui sinon empêcheraient d'afficher la page entière
const DEF = { tpls: { name: 'Séance' }, logs: { name: 'Séance', min: 0 }, events: { kind: 'entr', min: 0, feel: 0 }, custom: { name: 'Exercice', group: 'Autre', type: 'kg', cat: 'muscu', cue: '', equip: [] }, seqs: { name: 'Séance' }, mine: { name: 'Sport', k: 'temps' }, pgs: { name: 'Mon programme', n: 8, wk: [], up: 0, light: 0, cut: 40, ov: {} }, defis: { sp: '', to: '', r: [] } };
const fill = (x, d) => { for (const f in d) if (typeof x[f] !== typeof d[f] || x[f] === null) x[f] = structuredClone(d[f]); };
const work = l => (Array.isArray(l) ? l : []).filter(i => obj(i) && text(i.ex));
// Séance de muscu en cours, ou mise de côté pendant l'échauffement : de quoi l'afficher et la finir, même abîmée
const enCours = v => {
  v.items = work(v.items).filter(i => Array.isArray(i.sets)); if (!Number.isFinite(v.start)) v.start = Date.now();
  if (!Number.isInteger(v.cur) || v.cur < 0 || v.cur >= v.items.length) v.cur = 0; ['restEnd', 'restDur', 'hold', 'last'].forEach(k => { if (!Number.isFinite(v[k])) v[k] = 0; });
  v.items.forEach(i => { fill(i, { lo: 8, hi: 12, rest: 90 }); if (i.p !== undefined && !Array.isArray(i.p)) { delete i.p; delete i.w; } i.sets = i.sets.filter(obj); [...i.sets, ...(i.p || [])].forEach(x => obj(x) && fill(x, { a: 0, b: 0 })); });
};
export function mend(s) {
  const d = fresh(); let lost = 0;
  const keep = (k, ok) => { const l = s[k].filter(ok); lost += s[k].length - l.length; s[k] = l; };
  for (const k in d) {
    if (Array.isArray(d[k])) { if (!Array.isArray(s[k])) { lost++; s[k] = d[k]; } keep(k, obj); if (k !== 'mat') s[k].forEach(x => { if (!text(x.id) || !x.id) x.id = uid(); }); }
    else if (obj(d[k]) && !obj(s[k])) { lost++; s[k] = d[k]; }
  }
  for (const k in d.set) if (d.set[k] !== null && typeof s.set[k] !== typeof d.set[k] || Array.isArray(d.set[k]) && !Array.isArray(s.set[k])) s.set[k] = d.set[k];
  if (!obj(s.live) || !Array.isArray(s.live.items)) s.live = null; else enCours(s.live);
  if (s.live && !okLive(s.live)) { lost++; seule(s.live); } keep('duos', okAmi);
  if (!obj(s.run) || !Array.isArray(s.run.b)) s.run = null; else if (s.run.ech) { const v = s.run.suite; if (obj(v) && Array.isArray(v.items)) { enCours(v); if (!okLive(v)) { lost++; seule(v); } } else if (!obj(v) || !Array.isArray(v.b)) s.run = null; } if (s.run) { const r = s.run, t = Date.now(); if (!Number.isInteger(r.n) || r.n < 0) r.n = 0; for (const [k, v] of [['from', t], ['start', t], ['lost', 0], ['pausedAt', 0]]) if (!Number.isFinite(r[k])) r[k] = v; if (!Array.isArray(r.laps)) r.laps = []; } // échauffement en cours : la séance attend dedans
  if (!obj(s.season) || !obj(s.season.days)) s.season = null;
  keep('logs', l => typeof l.t === 'number'); keep('plan', p => jour(p.date)); keep('events', e => jour(e.date)); keep('meas', m => jour(m.d) && typeof m.v === 'number');
  keep('paus', p => (p.pl ??= [], p.ev ??= [], p.mv ??= [], p.pf ??= {}, okPause(p))); s.paus.forEach(p => p.ev.forEach(e => fill(e, DEF.events)));
  for (const k in DEF) s[k].forEach(x => fill(x, DEF[k]));
  s.events.forEach(e => { if (e.but !== undefined && !okBut(e.but)) delete e.but; ['km', 'dp', 'rk', 'of', 'nb'].forEach(k => { if (e[k] !== undefined && !Number.isFinite(e[k])) delete e[k]; }); }); if (s.set.me !== undefined && !text(s.set.me)) delete s.set.me; if (!Array.isArray(s.set.equip)) s.set.equip = null;
  [...s.plan, ...s.events].forEach(x => { if (x.rv !== undefined && !okRdv(x.rv)) delete x.rv; }); if (s.garde !== undefined && !(obj(s.garde) && [s.garde.de, s.garde.a, s.garde.r].every(Array.isArray))) delete s.garde;
  keep('seqs', q => Array.isArray(q.b) && q.b.every(b => obj(b) && Array.isArray(b.st) && b.st.every(obj))); keep('obj', okObj); keep('rc', okRc); keep('defis', okDefi); keep('gene', g => Object.hasOwn(ZONES, g.z) && jour(g.d)); keep('mat', m => jour(m.d)); keep('eau', okEau); if (s.set.eau !== undefined && !okCfg(s.set.eau)) delete s.set.eau;
  keep('goals', g => text(g.key) && jour(g.by) && Number.isFinite(g.v) && (g.v0 === null || g.v0 === undefined || Number.isFinite(g.v0)) && (g.kind === 'meas' ? TESTS.some(q => q.k === g.key) : Object.hasOwn(METRICS, g.m))); keep('prog', x => jour(x.from) && [...PROGS, ...s.pgs].some(p => p.id === x.p));
  s.logs.forEach(l => { l.items = work(l.items); l.items.forEach(i => { i.sets = (Array.isArray(i.sets) ? i.sets : []).filter(obj); i.sets.forEach(x => fill(x, { a: 0, b: 0 })); }); });
  s.tpls.forEach(t => { t.items = work(t.items); t.items.forEach(i => fill(i, { sets: 3, lo: 8, hi: 12, rest: 90 })); if (t.fin) t.fin.items = work(t.fin.items); });
  s.pgs.forEach(p => { if (!okCo(p.co)) delete p.co; const ok = l => (Array.isArray(l) ? l : []).filter(x => obj(x) && text(x.k) && text(x.sp)); p.wk = ok(p.wk); Object.values(p.ov).forEach(o => { if (o?.l) o.l = ok(o.l); }); });
  // Une saisie sans sport a existé : elle garde un nom de sport générique
  if (!Array.isArray(s.sports)) s.sports = null; else s.sports = s.sports.filter(x => text(x) && x); s.events.forEach(e => { if (e.sp === '') e.sp = 'sport'; }); if (s.seasons['']) { s.seasons.sport ??= s.seasons['']; delete s.seasons['']; }
  return lost;
}
// Complète un état plus ancien ; les séances modèles ajoutées depuis n'arrivent qu'une fois
let cut = false;
function load(o) {
  const s = { ...fresh(), ...o, set: { ...fresh().set, ...o.set } };
  if (mend(s)) cut = true;
  if (!o.tv) s.tpls = [...s.tpls, ...structuredClone(TEMPLATES).filter(t => t.circ && !s.tpls.some(x => x.id === t.id))];
  // Avant le choix des sports, l'appli ne suivait que le volley : ceux qui l'utilisent déjà le gardent sans rien avoir à faire
  if (o.sports === undefined) s.sports = [s.logs, s.plan, s.events, s.meas, s.custom].some(l => l.length) || s.live || s.season ? ['volley'] : null;
  s.events = s.events.filter(e => !e.tmp || e.feel || e.ok);
  return s;
}
export let S = fresh();
export let durable = true;
let raw = null;
try { raw = box.get(KEY); } catch { durable = false; }
export let broken = false;
// En démo, l'état est refabriqué s'il manque, s'il est abîmé, ou s'il date d'hier. Une séance de démo en cours est gardée.
if (DEMO) { let o = null; try { o = JSON.parse(raw); } catch {} S = load(o && (o.demoJour === dkey(Date.now()) || o.live || o.run) ? o : { ...demo(), demoJour: dkey(Date.now()) }); }
else if (raw) {
  try { S = load(JSON.parse(raw)); } catch { broken = true; }
  if (broken || cut) try { box.set(KEY + '.abime', raw); } catch {} // copie de l'original avant de repartir de zéro, ou sans les éléments illisibles
}
export const mended = cut && !broken;

let onFail = () => {};
export const onSaveFail = f => { onFail = f; };
let after = () => {};
export const onSave = f => { after = f; };
// Une autre fenêtre de l'appli (onglet, écran d'accueil) a pu enregistrer entre-temps : ses changements et ceux d'ici sont réunis, au lieu d'écraser les siens
export function join() {
  if (DEMO) return false;
  try { const now = box.get(KEY); if (!now || !raw || now === raw) return false; const lis = t => { const o = JSON.parse(t); plat(o.live); plat(o.run?.suite); return o; }; S = load(undo(lis(snapshot()), lis(raw), lis(now))); place(S.live); place(S.run?.suite); raw = now; return true; } catch { return false; }
}
export function save() {
  join();
  try { const t = JSON.stringify(S); box.set(KEY, t); raw = t; durable = true; } catch { durable = false; onFail(); }
  after();
}
export function replaceState(o) { S = load(o); save(); }
// Identifiants de toutes les photos utilisées
export const photoIds = () => [...S.logs, ...S.events].flatMap(x => x.ph || []);
// Les vraies données telles qu'elles sont gardées, même pendant une démo : pour la copie faite avant une mise à jour. Lecture seule.
export const real = () => { try { return DEMO ? localStorage.getItem(KEY) : JSON.stringify(S); } catch { return null; } };
export const snapshot = () => JSON.stringify(S);
// Ce qui part en sauvegarde Google Drive : ni exemples, ni séance en cours, ni date de la dernière sauvegarde par fichier
export const pack = () => JSON.stringify({ ...S, live: null, run: null, saved: 0, ...Object.fromEntries(OLD.map(k => [k, S[k].filter(x => !x.demo)])) });

const base = new Map(EXOS.map(e => [e.id, e]));
export const exo = id => base.get(id) || S.custom.find(e => e.id === id) || { id, name: 'Exercice supprimé', cat: 'muscu', group: 'Autre', equip: [], type: 'kg', cue: '', gone: true };
export const allExos = () => [...EXOS, ...S.custom.filter(e => !e.off)];
export const tpl = id => S.tpls.find(t => t.id === id);

export const isBackup = o => {
  const arr = x => Array.isArray(x), str = x => typeof x === 'string', num = x => typeof x === 'number', set = s => s && num(s.a) && num(s.b) && (s.r === undefined || num(s.r));
  const day = d => /^\d{4}-\d\d-\d\d$/.test(d);
  const id = x => str(x) && /^[a-z0-9-]+$/.test(x);
  const circ = c => c === undefined || (!!c && Object.hasOwn(CIRC, c.m) && [c.rounds, c.on, c.off, c.pause].every(n => Number.isInteger(n) && n >= 0 && n <= 600) && c.rounds > 0 && c.on > 0);
  const its = l => arr(l) && l.every(i => id(i.ex) && [i.sets, i.lo, i.hi, i.rest].every(num) && (i.ef === undefined || okEf(i.ef)));
  const fin = f => f === undefined || (!!f && !!f.circ && circ(f.circ) && its(f.items));
  return !!o && o.v === 1 && (o.paus === undefined || (arr(o.paus) && o.paus.every(okPause))) && arr(o.tpls) && arr(o.logs) && arr(o.plan) && arr(o.custom) &&
    o.tpls.every(t => id(t.id) && circ(t.circ) && str(t.name) && its(t.items) && fin(t.fin)) &&
    o.logs.every(l => id(l.id) && circ(l.circ) && circ(l.fin) && str(l.name) && typeof l.t === 'number' && arr(l.items) && l.items.every(i => id(i.ex) && (i.ef === undefined || okEf(i.ef)) && arr(i.sets) && i.sets.every(set))) &&
    [...o.plan, ...(o.paus ?? []).flatMap(p => p.pl)].every(p => id(p.id) && /^\d{4}-\d\d-\d\d$/.test(p.date) && (p.h === undefined || /^(\d\d:\d\d)?$/.test(p.h)) && (p.vm === undefined || day(p.vm)) && (p.rv === undefined || okRdv(p.rv))) &&
    o.custom.every(e => id(e.id) && str(e.name) && str(e.group) && arr(e.equip) && e.equip.every(id) && ['kg', 'pc', 'rep', 'sec', 'secl', 'cm', 'cht'].includes(e.type)) &&
    [...(o.events ?? []), ...(o.paus ?? []).flatMap(p => p.ev)].every(e => id(e.id) && day(e.date) && ['entr', 'match'].includes(e.kind) && typeof e.min === 'number' && typeof e.feel === 'number' &&
      (e.sp === undefined || e.sp === '' || id(e.sp)) && [e.km, e.dp, e.src, e.rk, e.of].every(n => n === undefined || num(n)) && [e.name, e.wo, e.ty, e.gr, e.cat, e.aim, e.fm].every(x => x === undefined || str(x)) && (e.nb === undefined || num(e.nb)) && (e.vm === undefined || day(e.vm)) && (e.but === undefined || okBut(e.but)) && (e.laps === undefined || (arr(e.laps) && e.laps.every(x => !!x && str(x.t) && [x.s, x.ok, x.ko].every(n => n === undefined || num(n))))) && (e.hr === undefined || okHr(e.hr)) && (e.tr === undefined || okTr(e.tr)) && (e.el === undefined || (arr(e.el) && e.el.length > 1 && e.el.length <= 80 && e.el.every(num))) && (e.url === undefined || /^https:\/\//.test(e.url)) && (e.rv === undefined || okRdv(e.rv))) &&
    (!o.sports || (arr(o.sports) && o.sports.every(x => x === '' || id(x)))) && (o.mine ?? []).every(x => id(x.id) && str(x.name) && ['club', 'dist', 'temps'].includes(x.k)) &&
    [o.season, ...Object.values(o.seasons ?? {})].every(z => !z || (day(z.from) && day(z.to) && arr(z.off) && z.off.every(x => day(x.from) && day(x.to)) && Object.entries(z.days).every(([k, v]) => /^[0-6]$/.test(k) && typeof v.min === 'number' && str(v.h)))) && Object.keys(o.seasons ?? {}).every(x => x === '' || id(x)) &&
    Object.values(o.ex ?? {}).every(x => !!x && (x.def === undefined || (!!x.def && ['sets', 'lo', 'hi', 'rest'].every(k => num(x.def[k]))))) &&
    (o.seqs ?? []).every(okSeq) && (o.pgs ?? []).every(okPlan) && (o.prog ?? []).every(x => okProg(x) && [...PROGS, ...(o.pgs ?? [])].some(p => p.id === x.p)) && (o.obj ?? []).every(okObj) && (o.defis ?? []).every(okDefi) && (o.gene ?? []).every(okGene) && (o.rc === undefined || (arr(o.rc) && o.rc.every(okRc))) && (o.duos ?? []).every(okAmi) && okLive(o.live) && okLive(o.run?.suite) && (o.mat === undefined || (arr(o.mat) && o.mat.every(okMat))) && (o.eau === undefined || (arr(o.eau) && o.eau.every(okEau))) && [...o.logs, ...(o.events ?? [])].every(x => x.ph === undefined || (arr(x.ph) && x.ph.every(id))) &&
    (o.goals ?? []).every(g => id(g.id) && id(g.key) && ['ex', 'meas'].includes(g.kind) && (g.kind === 'meas' ? TESTS.some(q => q.k === g.key) : Object.hasOwn(METRICS, g.m)) && num(g.v) && (g.v0 === null || num(g.v0)) && day(g.by) && day(g.d0)) &&
    (o.meas ?? []).every(m => id(m.id) && id(m.k) && day(m.d) && typeof m.v === 'number');
};

// Exemples ajoutés aux vraies données par une version d'avant : on sait encore les reconnaître et les retirer. Depuis, la démo est à part (mode.js, demo.js)
const OLD = ['logs', 'plan', 'events', 'meas'];
export const hasDemo = () => OLD.some(k => S[k].some(x => x.demo));
export function clearDemo() { OLD.forEach(k => { S[k] = S[k].filter(x => !x.demo); }); }
