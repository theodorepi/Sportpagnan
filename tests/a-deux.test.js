import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../js/a-deux.js';
import { readFileSync, readdirSync } from 'node:fs';
import { historyOf, nextStep, recordsIn, suggest, superset, undo, volume } from '../js/logic.js';
import { vue } from '../js/geant.js';
import { packFait, open, unpack } from '../js/partage.js';
import { isBackup, S as VIDE } from '../js/store.js';
import { EXOS } from '../js/exos.js';

const DC = 'developpe-couche-barre', SQ = 'squat-barre', T = 1.8e12, exo = id => EXOS.find(e => e.id === id) || (id === 'xperso' ? { id, name: 'Mon tirage', cat: 'muscu', group: 'Dos', equip: [], type: 'kg', cue: '' } : { id, name: '?', type: 'kg' });
let S;
const mk = i => { const last = historyOf(D.logs(), i.ex).at(-1)?.work; return { ex: i.ex, lo: i.lo, hi: i.hi, rest: i.rest, ss: !!i.ss, sets: Array.from({ length: i.sets }, (_, k) => { const s = last?.[Math.min(k, last.length - 1)]; return { a: s?.a || 0, a0: s?.a || 0, b: s?.b || i.lo, ok: false }; }) }; };
const it = (ex, sets, x = {}) => ({ ex, sets, lo: 8, hi: 10, rest: 90, ...x });
function debut(items, { lea = true, logs = [{ id: 'l1', t: 1, name: 'x', min: 1, items: [{ ex: DC, sets: [{ a: 80, b: 8 }] }, { ex: SQ, sets: [{ a: 100, b: 5 }] }] }], duos = [] } = {}) {
  S = { set: { me: 'Théo', rir: true }, logs, duos, live: null }; D.init({ S: () => S, mk, exo });
  const v = S.live = { id: 'seance1', name: 'Push', start: T, last: 0, cur: 0, restEnd: 0, restDur: 0, hold: 0, items: items.map(mk) }; if (lea) D.ajoute(v, 'lea', 'Léa', T); return v;
}
// Comme A.valid : valide la série en cours et dit qui passe ensuite, et où
let H = T;
const fait = (v, o = {}) => { const i = v.items[v.cur], s = i.sets.find(x => !x.ok); Object.assign(s, o); const re = s.re; delete s.re; s.ok = true; H += 1000; if (!D.tour(v, s, re, H)) { const r = nextStep(v.items, v.cur); v.cur = r.i; if (r.rest) v.restEnd = H + 90000; } return `${v.duo.w}${v.cur}`; };
const suite = v => { const l = []; while (!D.fini(v)) { l.push(`${v.duo.w}${v.cur}`); fait(v); assert.ok(l.length < 99); } return l.join(' '); };

test('chacun son tour, exercice par exercice', () => { assert.equal(suite(debut([it(DC, 2), it(SQ, 1)])), '00 10 00 10 01 11'); });
test('un superset se finit avant de passer la main', () => { const v = debut([it(DC, 2, { ss: true }), it(SQ, 2)]); assert.equal(suite(v), '00 01 10 11 00 01 10 11'); });
test('celui qui a plus de séries continue seul, avec un vrai repos', () => {
  const v = debut([it(DC, 3), it(SQ, 1)]); v.items[0].p.length = 1; const l = []; fait(v); fait(v); assert.equal(fait(v), '00'); assert.ok(v.restEnd > H); v.restEnd = 0; assert.equal(fait(v), '11');
});
test('la première fois, le partenaire part de mes charges ; ensuite, des siennes', () => {
  let v = debut([it(DC, 2)]); assert.equal(v.items[0].p[0].a, 80); fait(v); fait(v, { a: 40, b: 12, r: 2 }); assert.equal(v.items[0].sets[1].a, 80); fait(v); fait(v, { a: 42.5, b: 10 });
  D.moi(v); D.garde(v, { id: v.id, name: v.name, t: T, min: 50 }); const { duos, logs } = S;
  v = debut([it(DC, 3), it(SQ, 1)], { duos, logs }); assert.deepEqual(v.items[0].p.map(s => [s.a, s.b]), [[40, 12], [42.5, 10], [42.5, 10]]); assert.equal(v.items[1].p[0].a, 100); assert.equal(v.items[0].sets[0].a, 80); assert.equal(S.duos.length, 1);
});
test('ses séries ne sont jamais les miennes, qui que ce soit à l’écran', () => {
  const v = debut([it(DC, 2), it(SQ, 2)]); let k = 0; while (!D.fini(v)) { fait(v, { a: v.duo.w ? 20 : 90 }); if (++k === 2) D.voir(v, 1 - v.duo.w); assert.ok(D.miens(v).filter(s => s.ok).every(s => s.a === 90)); assert.ok(D.siens(v).filter(s => s.ok).every(s => s.a === 20)); }
  D.moi(v); assert.ok(v.items.every(i => i.sets.every(s => s.a === 90) && i.p.every(s => s.a === 20))); D.garde(v, { id: v.id, name: 'P', t: T, min: 9 }); assert.equal(S.logs.length, 1); assert.ok(S.duos[0].it.every(i => i.sets.every(s => s.a === 20)));
});
test('l’historique lu à l’écran suit la personne', () => { const v = debut([it(DC, 1)]); assert.equal(D.logs(), S.logs); D.passe(v, 1); assert.deepEqual(D.logs(), []); D.arrete(v); assert.equal(D.logs(), S.logs); });
test('corriger une série rend ensuite la main à qui c’était', () => {
  const v = debut([it(DC, 3)]); fait(v); assert.equal(v.duo.w, 1); D.voir(v, 0); const s = v.items[0].sets[0]; s.ok = false; s.re = 1; assert.equal(fait(v, { b: 7 }), '10'); assert.equal(v.items[0].p.filter(x => x.ok).length, 1);
  fait(v); const q = v.items[0].sets[0]; q.ok = false; q.re = 1; assert.equal(fait(v), '00'); // sa propre série, pendant son tour : il garde la main
});
test('l’autre peut commencer', () => { const v = debut([it(DC, 1), it(SQ, 1)]); D.voir(v, 1); assert.equal(suite(v), '10 00 11 01'); });
test('ajouté en route : il ne refait pas ce qui est fini, et prend le tour pendant mon repos', () => {
  const v = debut([it(DC, 1), it(SQ, 3)], { lea: false }); v.items[0].sets[0].ok = true; v.items[1].sets[0].ok = true; v.cur = 1; v.last = T; v.restDur = 90; v.restEnd = T + 60000; D.ajoute(v, 'lea', 'Léa', T + 30000);
  assert.equal(v.duo.w, 1); assert.equal(v.restEnd, 0); assert.equal(suite(v), '11 01 11 01');
});
test('arrêter à deux garde ses séries, et la séance reprend normalement', () => {
  const v = debut([it(DC, 2)]); fait(v); fait(v, { a: 30 }); fait(v); D.arrete(v); assert.equal(D.on(v), false); assert.equal(D.fini(v), true); assert.equal(D.miens(v).length, 2); D.garde(v, { id: v.id, name: 'P', t: T, min: 9 }); assert.equal(S.duos[0].der.items[0].sets.length, 1);
  const w = debut([it(DC, 2)]); D.arrete(w); assert.equal(w.duo, undefined); assert.equal(w.items[0].p, undefined);
});
test('il part en plein superset : ma prochaine série revient, avec le repos qu’il me restait', () => {
  const v = debut([it(DC, 2, { ss: true }), it(SQ, 2)]); fait(v); fait(v); const fin = v.duo.l[0]; assert.equal(fait(v), '11'); D.arrete(v, fin + 30000); assert.equal(v.cur, 0); assert.equal(v.restEnd, fin + 90000); assert.equal(v.restDur, 90);
  const w = debut([it(DC, 2)]); fait(w); D.arrete(w, w.duo.l[0] + 95000); assert.equal(w.restEnd, 0); // repos déjà fini
});
test('exercice nouveau pour tous les deux : il part de la charge que je viens de mettre', () => {
  const v = debut([it(DC, 2)], { logs: [] }); fait(v, { a: 60 }); assert.deepEqual(v.items[0].sets.map(s => s.a), [60, 60]); fait(v, { a: 30 }); fait(v, { a: 65 }); assert.equal(v.items[0].sets[0].a, 30); assert.equal(v.items[0].sets[1].a, 60);
  const w = debut([it(DC, 1)], { logs: [], duos: [{ id: 'lea', n: 'Léa', t: 1, it: [{ ex: DC, t: 1, sets: [{ a: 0, b: 8 }] }] }] }); fait(w, { a: 60 }); assert.equal(w.items[0].sets[0].a, 0);
});
test('changer de partenaire garde les séries du premier', () => {
  const v = debut([it(DC, 2)]); fait(v); fait(v, { a: 30 }); D.arrete(v); D.ajoute(v, 'max', 'Max', T); assert.equal(v.duo.n, 'Max'); assert.equal(D.siens(v).length, 1); assert.equal(D.avec(v.id)[0].n, 'Léa'); assert.equal(S.duos.length, 2);
  D.arrete(v); D.ajoute(v, 'zz', 'léa', T); assert.equal(S.duos.length, 2); assert.equal(v.duo.id, 'lea');
});
test('remplacer un exercice : l’autre garde ce qu’il a fait et continue sur le nouveau', () => {
  const v = debut([it(DC, 3)]); D.voir(v, 1); fait(v, { a: 30 }); const o = v.items[0], n = mk(it(SQ, 3)); assert.equal(D.coupe(v, o, n), true); assert.equal(o.p.length, 1); assert.equal(n.p.length, 2);
});
test('annuler après un changement de tour ne mélange pas les séries', () => {
  const v = debut([it(DC, 1), it(SQ, 1)]), copie = x => JSON.parse(JSON.stringify(x)), was = copie(v); v.items.splice(1, 1); const did = copie(v); D.passe(v, 1); v.items[0].sets[0].a = 33; const u = undo(was, did, copie(v)); S.live = u; D.cale(u);
  assert.equal(u.items.length, 2); D.moi(u); assert.deepEqual(u.items.map(i => i.sets[0].a), [80, 100]); assert.equal(u.items[0].p[0].a, 33);
});
test('disques : l’écart avec la charge restée sur la barre', () => { const v = debut([it(DC, 2)]), P = [20, 10, 5, 2.5, 1.25]; assert.equal(D.ecart(v, DC, 60, 20, P), 0); fait(v); assert.equal(D.ecart(v, DC, 60, 20, P), -10); assert.equal(D.ecart(v, SQ, 60, 20, P), 0); });
test('mode géant : le prénom, puis la série', () => { const v = debut([it('gainage', 1)]), m = () => vue('live', v, H, { exo: () => ({ name: 'Gainage', type: 'sec' }) }); assert.equal(m().ph, 'Théo'); assert.equal(m().info, 'Série 1 sur 1'); assert.equal(m().act[0].a, 'hold'); const k = m().k; D.passe(v, 1); assert.notEqual(m().k, k); assert.match(m().ton, /lui/); });
test('envoi : ses séries font l’aller-retour dans un lien, et rien d’autre n’est accepté', async () => {
  const d = { log: 'seance1', name: 'Push', t: T, min: 61, items: [{ ex: DC, sets: [{ a: 20, b: 8, k: 'w' }, { a: 42.5, b: 10, r: 0 }], ef: { k: 'exc', t: [4, 0, 1, 0] } }, { ex: 'xperso', sets: [{ a: 0, b: 12 }] }] }, real = Date.now; Date.now = () => T;
  const r = unpack(await open(await packFait(d, exo))); assert.equal(r.k, 'l'); assert.deepEqual(r.l.items, d.items); assert.equal(r.x.xperso.name, 'Mon tirage'); assert.equal(r.l.min, 61); assert.ok(isBackup({ ...VIDE, logs: [r.l] }));
  const code = o => unpack(btoa(JSON.stringify(o)).replace(/=+$/, '')), ok = { v: 1, k: 'l', id: 'a', n: 'P', t: T, m: 5, i: [{ ex: DC, sets: 1, lo: 1, hi: 1, rest: 0, s: [[10, 5, -1, 0]] }] }; assert.ok(code(ok));
  for (const x of [{ t: T * 2 }, { t: 'a' }, { id: '<b>' }, { i: [] }, { i: [{ ...ok.i[0], s: [] }] }, { i: [{ ...ok.i[0], s: [[-1, 5, 0]] }] }, { i: [{ ...ok.i[0], s: [['<b>', 5, 0]] }] }, { i: [{ ...ok.i[0], ex: 'inconnu' }] }]) assert.equal(code({ ...ok, ...x }), null, JSON.stringify(x)); Date.now = real;
});
test('sauvegarde : les partenaires sont contrôlés, et facultatifs', () => {
  const v = debut([it(DC, 1)]); fait(v); fait(v); D.garde(v, { id: v.id, name: 'P', t: T, min: 9 }); const { duos, ...vieux } = VIDE; assert.ok(isBackup(vieux)); assert.ok(isBackup({ ...VIDE, duos: S.duos, live: v })); assert.ok(!isBackup({ ...VIDE, duos: [{ id: 'a', n: 'x', t: 1, it: [{ ex: 'a', t: 1, sets: [{ a: 'x', b: 1 }] }] }] })); assert.ok(!isBackup({ ...VIDE, live: { ...v, duo: { ...v.duo, w: 4 } } }));
});
test('le texte à envoyer se lit sans l’appli', () => assert.equal(D.texte({ items: [{ ex: DC, sets: [{ a: 20, b: 8, k: 'w' }, { a: 40, b: 10 }, { a: 40, b: 9 }] }] }, exo), `${exo(DC).name} : 40 kg × 10, 9`));
test('un échauffement seul ne laisse pas de séance à envoyer', () => { const v = debut([it(DC, 2)]); v.items[0].p[0].k = 'w'; v.items[0].p[0].ok = true; D.garde(v, { id: v.id, name: 'P', t: T, min: 9 }); assert.equal(D.avec(v.id).length, 0); });
// L'appli entière lit S.logs : une séance à deux doit laisser le même journal, à la virgule près, que la même séance faite seul
test('aucun calcul ne voit le partenaire : records, volume, charge conseillée', () => {
  const joue = lea => { const v = debut([it(DC, 3), it(SQ, 2), it('gainage', 1)], { lea }); let k = 0; while (!D.fini(v)) { const lui = lea && v.duo.w, s = v.items[v.cur].sets.find(x => !x.ok); if (lui) Object.assign(s, { a: 300, b: 40 }); if (lea) fait(v); else { s.ok = true; v.cur = nextStep(v.items, v.cur).i; } assert.ok(++k < 99); }
    D.moi(v); const l = { id: v.id, tpl: '', name: v.name, t: T, min: 50, feel: 3, note: '', items: v.items.map(i => ({ ex: i.ex, sets: i.sets.filter(s => s.ok).map(s => ({ a: s.a, b: s.b })) })) }; S.logs.push(l); D.garde(v, l); return S; };
  const seul = structuredClone(joue(false)), deux = structuredClone(joue(true)), e = id => exo(id), LG = seul.logs; assert.deepEqual(deux.logs, LG); assert.equal(deux.duos[0].der.items[0].sets[0].a, 300);
  const st = logs => ({ rec: recordsIn(logs, logs.at(-1), e), vol: logs.map(l => volume(l, e)), charge: suggest('kg', { n: 3, lo: 8, hi: 10 }, historyOf(logs, DC).at(-1), 2.5) });
  assert.deepEqual(st(deux.logs), st(LG)); assert.ok(!JSON.stringify(deux.logs).includes('300'));
});
test('aucun autre fichier ne lit les séries du partenaire', () => {
  const dir = new URL('../js/', import.meta.url); for (const f of readdirSync(dir)) if (!['a-deux.js', 'a-deux-ui.js', 'store.js'].includes(f)) assert.ok(!/\bduos\b/.test(readFileSync(new URL(f, dir), 'utf8').replace(/DX\.\w+/g, '')), f);
});
test('série notée au mauvais nom : elle passe à l’autre, et reste à faire pour le premier', () => {
  const v = debut([it(DC, 2)]); fait(v, { a: 40, b: 12 }); D.voir(v, 0); const s = v.items[0].sets[0]; s.ok = false; s.re = 1; assert.ok(D.donne(v)); assert.deepEqual([D.siens(v)[0].a, D.siens(v)[0].b, D.siens(v)[0].ok], [40, 12, true]); assert.equal(D.miens(v).filter(x => x.ok || x.re).length, 0); assert.equal(D.miens(v)[0].a, 80); assert.equal(suite(v), '00 10 00');
  assert.equal(D.siens(v).length, 2); const w = debut([it(DC, 1)]); assert.equal(D.donne(w), false);
});
test('deux fenêtres pendant une séance à deux : les séries restent à leur propriétaire', async () => {
  const mem = new Map(), was = globalThis.localStorage; globalThis.localStorage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => { mem.set(k, String(v)); }, removeItem: k => mem.delete(k) };
  const v0 = debut([it(DC, 3)]), t0 = await import('../js/store.js?d0'); mem.set('elan.v1', JSON.stringify({ ...JSON.parse(t0.snapshot()), duos: S.duos, live: v0 })); const a = await import('../js/store.js?d1'), b = await import('../js/store.js?d2');
  D.init({ S: () => a.S, mk, exo }); fait(a.S.live, { a: 81 }); a.save(); // a : à lui le tour. b, restée sur mon tour, valide aussi
  D.init({ S: () => b.S, mk, exo }); Object.assign(b.S.live.items[0].sets[1], { a: 82, ok: true }); b.save(); const v = b.S.live; assert.deepEqual(D.miens(v).filter(s => s.ok).map(s => s.a), [81, 82]); assert.equal(D.siens(v).filter(s => s.ok).length, 0); assert.equal(v.items[0].w || 0, v.duo.w);
  // état abîmé : la séance continue seule, un partenaire illisible est écarté
  const o = JSON.parse(b.snapshot()); o.live.duo.w = 7; o.duos.push({ id: 'x' }); mem.set('elan.v1', JSON.stringify(o)); const c = await import('../js/store.js?d3'); assert.equal(c.S.live.duo, undefined); assert.deepEqual(c.S.live.items[0].sets.filter(s => s.ok).map(s => s.a), [81, 82]); assert.equal(c.S.duos.length, 1); assert.ok(isBackup(JSON.parse(c.snapshot()))); globalThis.localStorage = was;
});
