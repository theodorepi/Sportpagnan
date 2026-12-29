process.env.TZ = 'Europe/Paris';
import test from 'node:test';
import assert from 'node:assert/strict';
const { gcal, ics, fold, okH } = await import('../js/agenda.js');
const { parseMatches } = await import('../js/matchs.js');
const s = { id: 'abc1', date: '2027-01-04', h: '18:30', min: 75, name: 'Push & co', desc: 'Ligne 1\nCouché : 4 × 8, lourd; fin', place: '' };

test('lien Google : heure locale, durée, répétition', () => {
  const q = new URL(gcal(s, 4, 'Europe/Paris')).searchParams;
  assert.equal(q.get('dates'), '20270104T183000/20270104T194500'); assert.equal(q.get('ctz'), 'Europe/Paris');
  assert.equal(q.get('recur'), 'RRULE:FREQ=WEEKLY;COUNT=4'); assert.equal(q.get('text'), 'Push & co'); assert.equal(q.get('details'), s.desc);
  assert.equal(new URL(gcal({ ...s, h: '23:30' }, 1, 'UTC')).searchParams.get('dates'), '20270104T233000/20270105T004500');
  const d = new URL(gcal({ ...s, h: '' })).searchParams; assert.equal(d.get('dates'), '20270104/20270105'); assert.equal(d.get('recur'), null);
});
test('fichier : UTC selon la saison, rappel, texte protégé', () => {
  const f = ics([s, { ...s, id: 'ete', date: '2027-07-05' }, { ...s, id: 'jour', h: '' }], 60, Date.UTC(2027, 0, 1));
  assert.match(f, /UID:abc1@sportpagnan\r\n/); assert.match(f, /DTSTART:20270104T173000Z\r\nDTEND:20270104T184500Z/); assert.match(f, /DTSTART:20270705T163000Z/);
  assert.match(f, /DTSTART;VALUE=DATE:20270104\r\nDTEND;VALUE=DATE:20270105/); assert.equal(f.match(/TRIGGER:-PT60M/g).length, 2); assert.equal(f.match(/TRIGGER:-PT360M/g).length, 1);
  assert.match(f.replace(/\r\n /g, ''), /DESCRIPTION:Ligne 1\\nCouché : 4 × 8\\, lourd\\; fin/); assert.doesNotMatch(ics([s]), /VALARM/);
});
test('identifiant stable, version qui monte', () => {
  const a = ics([s], 0, Date.UTC(2027, 0, 1)), b = ics([{ ...s, date: '2027-01-06' }], 0, Date.UTC(2027, 0, 2)), g = (x, k) => x.match(new RegExp(`${k}:(.*)\r`))[1];
  assert.equal(g(a, 'UID'), g(b, 'UID')); assert.ok(+g(b, 'SEQUENCE') > +g(a, 'SEQUENCE')); assert.ok(+g(b, 'SEQUENCE') < 2 ** 31);
});
test('lignes de 75 octets au plus, sans rien perdre', () => {
  const t = 'DESCRIPTION:' + 'Développé couché 💪 '.repeat(20), f = fold(t); assert.ok(f.split('\r\n').every(l => Buffer.byteLength(l) <= 75)); assert.equal(f.replace(/\r\n /g, ''), t);
});
test('relu par notre propre lecteur, heures refusées', () => {
  const [m] = parseMatches(ics([{ ...s, name: 'Nous - Eux' }])); assert.deepEqual([m.date, m.h, m.min], ['2027-01-04', '18:30', 75]);
  assert.ok(okH('07:05')); assert.ok(!okH('24:00')); assert.ok(!okH('"><b>')); assert.ok(!okH(undefined));
});
const { evId, body, diff, AHEAD } = await import('../js/agenda-sync.js');
test('synchro : identifiant accepté par Google, corps, rappel', () => {
  assert.match(evId('mz9wxy-1'), /^[0-9a-v]{5,1024}$/); assert.notEqual(evId('a1'), evId('a2'));
  const b = body(s, 60, 'Europe/Paris'); assert.deepEqual(b.start, { dateTime: '2027-01-04T18:30:00', timeZone: 'Europe/Paris' }); assert.equal(b.end.dateTime, '2027-01-04T19:45:00'); assert.deepEqual(b.reminders.overrides, [{ method: 'popup', minutes: 60 }]);
  assert.deepEqual(body({ ...s, h: '' }, 0).end, { date: '2027-01-05' }); assert.deepEqual(body(s, 0).reminders, { useDefault: false, overrides: [] });
});
test('synchro : n’envoie que ce qui change, garde le passé, retire ce qui est supprimé', () => {
  const day = '2027-01-01', all = new Set(['abc1']), go = (l, ids, sent) => { const r = diff(l, ids, sent, day, 60, 'Europe/Paris'); return [r.put.map(p => p.id), r.del]; };
  const [p] = diff([s], all, {}, day, 60, 'Europe/Paris').put, sent = { abc1: { d: p.d, s: p.s } };
  assert.deepEqual(go([s], all, sent), [[], []]); assert.deepEqual(go([{ ...s, date: '2027-01-05' }], all, sent), [['abc1'], []]); assert.deepEqual(go([{ ...s, h: '19:00' }], all, sent), [['abc1'], []]);
  assert.deepEqual(go([], all, sent), [[], []]); assert.deepEqual(go([], new Set(), sent), [[], ['abc1']]); // faite : on garde, supprimée : on retire
  assert.deepEqual(go([{ ...s, date: '2026-12-30' }], all, {}), [[], []]); assert.deepEqual(go([{ ...s, date: '2027-06-01' }], all, {}), [[], []]);
  assert.deepEqual(go([{ ...s, date: '2027-06-01' }], all, sent), [['abc1'], []]); assert.equal(AHEAD, 60); // déplacée loin : elle quitte son ancienne date
});
