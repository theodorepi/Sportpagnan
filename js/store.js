// État de l'appli, gardé dans le navigateur.
import { DEMO, box } from './mode.js';
import { demo } from './demo.js';
import { okTr } from './traces.js';
import { EXOS, TEMPLATES, TESTS } from './exos.js';
import { okSeq } from './seances.js';
import { PROGS, okProg } from './programmes.js';
import { okPlan } from './plans.js';
import { okHr } from './cardio.js';
import { okObj } from './bilans.js';
import { okDefi } from './defis.js';
import { okMat } from './forme.js';
import { okGene } from './gene.js';
import { CIRC, METRICS, dkey, okEf } from './logic.js';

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
  mat: [], // sommeil, courbatures et énergie du jour, voir forme.js
  gene: [], // gênes et blessures signalées, voir gene.js : ne quitte jamais le téléphone hors sauvegarde
  goals: [], tv: 2, // version des séances modèles
  set: { sound: true, vib: true, step: 2.5, equip: null, bar: 20, plates: [25, 20, 15, 10, 5, 2.5, 1.25], reach: 0, team: '', rir: true, voice: false, vol: 1, fcm: 0, bg: 'mix' }, saved: 0,
});
// Complète un état plus ancien ; les séances modèles ajoutées depuis n'arrivent qu'une fois
function load(o) {
  const s = { ...fresh(), ...o, set: { ...fresh().set, ...o.set } };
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
else if (raw) try { S = load(JSON.parse(raw)); } catch {
  broken = true; // on garde une copie avant de repartir de zéro
  try { box.set(KEY + '.abime', raw); } catch {}
}

let onFail = () => {};
export const onSaveFail = f => { onFail = f; };
let after = () => {};
export const onSave = f => { after = f; };
export function save() {
  try { box.set(KEY, JSON.stringify(S)); durable = true; } catch { if (durable) onFail(); durable = false; }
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
  return !!o && o.v === 1 && arr(o.tpls) && arr(o.logs) && arr(o.plan) && arr(o.custom) &&
    o.tpls.every(t => id(t.id) && circ(t.circ) && str(t.name) && its(t.items) && fin(t.fin)) &&
    o.logs.every(l => id(l.id) && circ(l.circ) && circ(l.fin) && str(l.name) && typeof l.t === 'number' && arr(l.items) && l.items.every(i => id(i.ex) && (i.ef === undefined || okEf(i.ef)) && arr(i.sets) && i.sets.every(set))) &&
    o.plan.every(p => id(p.id) && /^\d{4}-\d\d-\d\d$/.test(p.date) && (p.h === undefined || /^(\d\d:\d\d)?$/.test(p.h))) &&
    o.custom.every(e => id(e.id) && str(e.name) && str(e.group) && arr(e.equip) && e.equip.every(id) && ['kg', 'pc', 'rep', 'sec', 'secl', 'cm', 'cht'].includes(e.type)) &&
    (o.events ?? []).every(e => id(e.id) && day(e.date) && ['entr', 'match'].includes(e.kind) && typeof e.min === 'number' && typeof e.feel === 'number' &&
      (e.sp === undefined || id(e.sp)) && [e.km, e.dp, e.src, e.rk, e.of].every(n => n === undefined || num(n)) && [e.name, e.wo, e.ty, e.gr, e.cat, e.aim, e.fm].every(x => x === undefined || str(x)) && (e.nb === undefined || num(e.nb)) && (e.laps === undefined || (arr(e.laps) && e.laps.every(x => !!x && str(x.t) && [x.s, x.ok, x.ko].every(n => n === undefined || num(n))))) && (e.hr === undefined || okHr(e.hr)) && (e.tr === undefined || okTr(e.tr)) && (e.el === undefined || (arr(e.el) && e.el.length > 1 && e.el.length <= 80 && e.el.every(num))) && (e.url === undefined || /^https:\/\//.test(e.url))) &&
    (!o.sports || (arr(o.sports) && o.sports.every(id))) && (o.mine ?? []).every(x => id(x.id) && str(x.name) && ['club', 'dist', 'temps'].includes(x.k)) &&
    [o.season, ...Object.values(o.seasons ?? {})].every(z => !z || (day(z.from) && day(z.to) && arr(z.off) && z.off.every(x => day(x.from) && day(x.to)) && Object.entries(z.days).every(([k, v]) => /^[0-6]$/.test(k) && typeof v.min === 'number' && str(v.h)))) && Object.keys(o.seasons ?? {}).every(id) &&
    Object.values(o.ex ?? {}).every(x => !!x && (x.def === undefined || (!!x.def && ['sets', 'lo', 'hi', 'rest'].every(k => num(x.def[k]))))) &&
    (o.seqs ?? []).every(okSeq) && (o.pgs ?? []).every(okPlan) && (o.prog ?? []).every(x => okProg(x) && [...PROGS, ...(o.pgs ?? [])].some(p => p.id === x.p)) && (o.obj ?? []).every(okObj) && (o.defis ?? []).every(okDefi) && (o.gene ?? []).every(okGene) && (o.mat === undefined || (arr(o.mat) && o.mat.every(okMat))) && [...o.logs, ...(o.events ?? [])].every(x => x.ph === undefined || (arr(x.ph) && x.ph.every(id))) &&
    (o.goals ?? []).every(g => id(g.id) && id(g.key) && ['ex', 'meas'].includes(g.kind) && (g.kind === 'meas' ? TESTS.some(q => q.k === g.key) : Object.hasOwn(METRICS, g.m)) && num(g.v) && (g.v0 === null || num(g.v0)) && day(g.by) && day(g.d0)) &&
    (o.meas ?? []).every(m => id(m.id) && id(m.k) && day(m.d) && typeof m.v === 'number');
};

// Exemples ajoutés aux vraies données par une version d'avant : on sait encore les reconnaître et les retirer. Depuis, la démo est à part (mode.js, demo.js)
const OLD = ['logs', 'plan', 'events', 'meas'];
export const hasDemo = () => OLD.some(k => S[k].some(x => x.demo));
export function clearDemo() { OLD.forEach(k => { S[k] = S[k].filter(x => !x.demo); }); }
