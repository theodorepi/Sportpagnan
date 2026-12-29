import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { demo, isDemoPhoto } from '../js/demo.js';
import { isBackup, exo } from '../js/store.js';
import { SPORTS } from '../js/sports.js';
import * as F from '../js/forme.js';
import * as MU from '../js/muscles.js';
import * as BI from '../js/bilans.js';
import { build } from '../js/retro.js';
import { addDays, dkey, evDone, kdate } from '../js/logic.js';

const actsOf = s => [...s.logs.map(l => ({ sp: 'muscu', date: dkey(l.t), o: l.t, min: l.min, l })), ...s.events.filter(evDone).map(e => ({ sp: e.sp || 'volley', date: e.date, o: +kdate(e.date), min: e.min, e }))].sort((a, b) => b.o - a.o);
// Tous les jours d'un an : la démo ne doit dépendre ni de la saison ni du jour de la semaine
test('démo valide et complète quel que soit le jour', () => {
  for (let i = 0; i < 366; i += 3) {
    const day = addDays('2026-12-29', i), s = demo(+kdate(day) + 21 * 36e5), as = actsOf(s), n = m => `${day} ${m}`;
    assert.ok(isBackup({ v: 1, custom: [], live: null, ...s }), n('format'));
    const ids = [...s.logs, ...s.events, ...s.plan, ...s.meas, ...s.seqs, ...s.tpls].map(x => x.id); assert.equal(new Set(ids).size, ids.length, n('identifiants'));
    assert.ok(s.logs.every(l => l.items.length && l.items.every(x => !exo(x.ex).gone)), n('exercices'));
    assert.ok(as.every(a => a.date < day), n('rien de fait aujourd’hui ni après'));
    assert.ok(s.events.every(e => evDone(e) || e.date >= day), n('rien à confirmer'));
    assert.ok(s.plan.some(p => p.date === day && !p.log), n('une séance aujourd’hui')); assert.ok(s.events.some(e => e.kind === 'match' && e.date > day), n('une compétition à venir'));
    assert.ok(F.shape(as, day), n('forme')); assert.ok(F.balance(as, day, s.set.fcm), n('équilibre')); assert.ok(F.races(as, day), n('temps estimés'));
    assert.ok(!MU.bilan(as, day, exo).vide, n('muscles')); const f = BI.fatigue(as, day); assert.ok(!f || f.k !== 'jours', n('jours de suite'));
    assert.ok(JSON.stringify(s).length < 6e5, n('taille')); assert.ok(s.events.flatMap(e => e.ph || []).every(isDemoPhoto), n('photos'));
  }
});
test('rétrospective 2026 : toutes les images', () => {
  const day = '2026-12-29', s = demo(+kdate(day) + 21 * 36e5), as = actsOf(s), sp = id => SPORTS.find(x => x.id === id) || { id, k: 'temps' };
  const r = build(as, '2026', day, { exo, spOf: sp, name: id => sp(id).name || 'Muscu', sol: id => id, tint: () => 1, logs: s.logs, events: s.events, evs: id => s.events.filter(e => (e.sp || 'volley') === id && evDone(e)), recV: b => String(b.v) }).map(x => x.k);
  for (const k of ['une', 'temps', 'jours', 'sports', 'dist', 'muscu', 'records', 'mois', 'rythme', 'match', 'fin']) assert.ok(r.includes(k), k);
});
test('les données ne passent que par mode.js', () => {
  const dir = new URL('../js/', import.meta.url);
  for (const f of readdirSync(dir)) { const t = readFileSync(new URL(f, dir), 'utf8'); if (f !== 'mode.js') assert.equal((t.match(/\blocalStorage\b/g) || []).length, f === 'store.js' ? 1 : 0, f); }
});
