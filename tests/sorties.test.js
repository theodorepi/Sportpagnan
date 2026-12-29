import test from 'node:test';
import assert from 'node:assert/strict';
import { deflateRawSync, gzipSync } from 'node:zlib';
import * as R from '../js/sorties.js';
import * as L from '../js/logic.js';
import * as M from '../js/matchs.js';
import { SPORTS, sportOf } from '../js/sports.js';

const run = SPORTS.find(s => s.id === 'running'), nat = SPORTS.find(s => s.id === 'natation'), velo = SPORTS.find(s => s.id === 'velo');
let n = 0; const uid = () => 'u' + n++;
// 1 km vers le nord en 5 min, une pause de 2 min au milieu
const pt = (i, wait) => `<trkpt lat="${48 + i * 100 / 111195}" lon="2"><ele>${100 + i * 2}</ele><time>${new Date(Date.UTC(2026, 4, 18, 5, 35) + i * 30000 + wait).toISOString()}</time></trkpt>`;
const pts = [...[0, 1, 2, 3, 4, 5].map(i => pt(i, 0)), ...[5, 6, 7, 8, 9, 10].map(i => pt(i, 120000))];
const GPX = `<?xml version="1.0"?><gpx creator="StravaGPX"><metadata><time>2026-05-18T05:35:00Z</time></metadata><trk><name>Footing &amp; c&#39;est tout</name><type>running</type><trkseg>${pts.join('')}</trkseg></trk></gpx>`;
const TCX = '<TrainingCenterDatabase><Activities><Activity Sport="Biking"><Id>2026-05-18T05:35:00Z</Id><Lap StartTime="x"><TotalTimeSeconds>1800</TotalTimeSeconds><DistanceMeters>15000</DistanceMeters><Track><Trackpoint><DistanceMeters>4</DistanceMeters></Trackpoint></Track></Lap><Lap StartTime="y"><TotalTimeSeconds>1800</TotalTimeSeconds><DistanceMeters>14000.5</DistanceMeters><Track></Track></Lap></Activity></Activities></TrainingCenterDatabase>';
const FRH = "ID de l'activité,Date de l'activité,Nom de l'activité,Type d'activité,Description de l'activité,Temps écoulé,Distance,Fréquence cardiaque max.,Mesure d'effort relatif,Déplacement-transport,Note privée,Équipement,Nom de fichier,Poids de l'athlète,Poids du vélo,Temps écoulé,Durée de déplacement,Distance,Vitesse max.,Vitesse moyenne,Dénivelé positif";
const FR = `${FRH}\n1,"18 mai 2026, 05:35:05","Course, matin",Course à pied,,893,"4,97",,,false,,,activities/1.fit.gz,,,893.0,880.0,4970.0,4.1,3.2,42.0\n2,"3 août 2026, 17:00:00",Muscu,Entraînement aux poids,,3600,"0,00",,,false,,,,,,3600.0,3600.0,0.0,0,0,0\n3,"24 déc. 2026, 10:00:00",Bassin,Natation,,2400,"1 500",,,false,,,,,,2400.0,2100.0,1500.0,0,0,0\n`;
const zip = files => { // petite archive ZIP compressée
  const parts = [], cd = []; let at = 0;
  for (const [name, data] of files) {
    const nb = Buffer.from(name), z = deflateRawSync(Buffer.from(data)), h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(8, 8); h.writeUInt32LE(z.length, 18); h.writeUInt16LE(nb.length, 26);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(8, 10); c.writeUInt32LE(z.length, 20); c.writeUInt16LE(nb.length, 28); c.writeUInt32LE(at, 42);
    parts.push(h, nb, z); cd.push(c, nb); at += 30 + nb.length + z.length;
  }
  const c = Buffer.concat(cd), e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(files.length, 10); e.writeUInt32LE(c.length, 12); e.writeUInt32LE(at, 16); return Buffer.concat([...parts, c, e]);
};
function fitFile() {
  const defs = [[253, 4, 0x86], [2, 4, 0x86], [7, 4, 0x86], [8, 4, 0x86], [9, 4, 0x86], [5, 1, 0], [6, 1, 0], [22, 2, 0x84]], d = Buffer.alloc(6 + defs.length * 3); d[0] = 0x40; d[3] = 18; d[5] = defs.length; defs.forEach((f, i) => d.set(f, 6 + i * 3));
  const r = Buffer.alloc(1 + 24), t = Date.UTC(2026, 4, 18, 5, 35) / 1000 - 631065600; [t + 3000, t, 3100000, 3000000, 1000000].forEach((v, i) => r.writeUInt32LE(v, 1 + i * 4)); r[21] = 1; r[22] = 0; r.writeUInt16LE(85, 23);
  const h = Buffer.alloc(14); h[0] = 14; h.writeUInt32LE(d.length + r.length, 4); h.write('.FIT', 8); return Buffer.concat([h, d, r, Buffer.alloc(2)]);
}
const F = (name, data) => new File([data], name);

test('GPX : distance, temps sans la pause, dénivelé, nom', () => {
  const [o] = R.gpx(GPX); assert.equal(o.sp, 'running'); assert.equal(o.km, 1); assert.equal(o.min, 5); assert.ok(o.dp >= 17 && o.dp <= 20); assert.equal(o.name, "Footing & c'est tout"); assert.equal(o.t, Date.UTC(2026, 4, 18, 5, 35));
  assert.deepEqual(R.gpx('<gpx><trk><trkseg><trkpt lat="1" lon="1"/></trkseg></trk></gpx>'), []);
});
test('TCX et FIT', () => {
  const [o] = R.tcx(TCX); assert.deepEqual([o.sp, o.km, o.min], ['velo', 29, 60]);
  const b = fitFile(), [f] = R.fit(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); assert.deepEqual([f.sp, f.km, f.min, f.dp, f.t], ['running', 10, 50, 85, Date.UTC(2026, 4, 18, 5, 35)]);
  assert.deepEqual(R.fit(new ArrayBuffer(40)), []);
});
test('CSV de Strava en français et en anglais, CSV de Garmin', () => {
  const l = R.csv(FR); assert.equal(l.length, 3); assert.deepEqual([l[0].sp, l[0].km, l[0].min, l[0].dp, l[0].name], ['running', 4.97, 14.67, 42, 'Course, matin']); assert.equal(l[0].t, Date.UTC(2026, 4, 18, 5, 35, 5)); assert.equal(l[1].sp, null); assert.deepEqual([l[2].sp, l[2].km, l[2].min], ['natation', 1.5, 35]);
  assert.equal(R.stravaDate('May 18, 2026, 5:35:05 PM'), Date.UTC(2026, 4, 18, 17, 35, 5)); assert.equal(R.stravaDate('Dec 1, 2026, 12:05:00 AM'), Date.UTC(2026, 11, 1, 0, 5)); assert.equal(R.stravaDate('3 juil. 2026, 07:00:00'), Date.UTC(2026, 6, 3, 7)); assert.equal(R.stravaDate('3 juin 2026, 07:00:00'), Date.UTC(2026, 5, 3, 7)); assert.equal(R.stravaDate('10 févr. 2026, 07:00:00'), Date.UTC(2026, 1, 10, 7));
  const g = R.csv('Type d\'activité,Date,Favori,Titre,Distance,Calories,Durée,Ascension totale\nCourse à pied,2026-12-24 18:10:00,false,Paris,"10,02",600,00:52:10,"1.050"\nNatation en piscine,2026-12-25 08:00:00,false,Bassin,"1,500",300,00:30:00,--\n');
  assert.deepEqual([g[0].km, g[0].min, g[0].name], [10.02, 52.17, 'Paris']); assert.equal(g[1].km, 1.5);
});
test('Archive Strava complète, fichiers compressés, doublons', async () => {
  const z = zip([['activities.csv', FR], ['media/photo.jpg', 'x'.repeat(5000)], ['activities/1.gpx', GPX]]), r = await R.readFiles([F('export.zip', z)]);
  assert.equal(r.list.length, 2); assert.equal(r.skip, 1);
  const g = await R.readFiles([F('a.gpx.gz', gzipSync(GPX)), F('b.gpx', GPX), F('c.fit', fitFile()), F('photo.jpg', 'rien')]); assert.equal(g.list.length, 1); assert.deepEqual(g.bad, ['photo.jpg']);
});
test('Fusion : pas de doublon, une sortie prévue est complétée, le volley n’est jamais touché', () => {
  const t = Date.UTC(2026, 4, 18, 10), date = L.dkey(t), ev = [{ id: 'a', date, kind: 'entr', min: 120, feel: 4 }, { id: 'b', sp: 'running', date, kind: 'entr', min: 45, km: 10, feel: 0 }], o = { sp: 'running', t, km: 10.2, min: 52, dp: 60, name: 'X' }, before = structuredClone(ev[0]);
  assert.deepEqual(R.merge(ev, [o], uid), { add: 0, upd: 1, tra: 0 }); assert.equal(ev.length, 2); assert.equal(ev[1].km, 10.2); assert.ok(L.evDone(ev[1])); assert.deepEqual(ev[0], before);
  assert.deepEqual(R.merge(ev, [{ ...o, t: t + 60000 }], uid), { add: 0, upd: 0, tra: 0 }); assert.deepEqual(R.merge(ev, [{ ...o, t: t + 6 * 36e5, km: 3 }], uid), { add: 1, upd: 0, tra: 0 });
});
test('Types, allures, durées et scores', () => {
  for (const [a, b] of [['Trail Run', 'running'], ['Course à pied', 'running'], ['Virtual Ride', 'velo'], ['Sortie à vélo', 'velo'], ['Randonnée', 'rando'], ['Ski de randonnée', 'ski'], ['Tennis de table', 'ping'], ['Weight Training', null], ['Vélo elliptique', 'elliptique'], ['Swim', 'natation']]) assert.equal(sportOf(a), b, a);
  assert.equal(L.pace(run, 10, 50), '5:00 /km'); assert.equal(L.pace(velo, 30, 60), '30 km/h'); assert.equal(L.pace(nat, 1.5, 30), '2:00 /100 m'); assert.equal(L.pace(run, 0, 50), '');
  assert.equal(L.readDur('47'), 47); assert.equal(L.readDur('47:30'), 47.5); assert.equal(L.readDur('1:02:30'), 62.5); assert.equal(L.readDur('1h05'), 65);
  assert.equal(L.won('78-65'), 1); assert.equal(L.won('2-2'), 0); assert.equal(L.won('9-10'), -1); assert.equal(L.won(''), null);
});
test('Calendrier d’un autre sport : scores à plusieurs chiffres, volley inchangé', () => {
  const txt = 'Date;Domicile;Visiteur;Score\n12/10/2026;Nous;Eux;78-65\n19/10/2026;Eux;Nous;80-71\n', l = M.forTeam(M.parseMatches(txt, 'basket'), 'Nous'); assert.deepEqual(l.map(m => m.res), ['78-65', '71-80']);
  const ev = [{ id: 'v', kind: 'match', date: '2026-10-12', feel: 0, min: 90 }]; M.merge(ev, l, uid, 'basket'); assert.equal(ev.length, 3); assert.equal(ev[0].opp, undefined); assert.equal(ev[1].sp, 'basket');
});
test('Données d’avant le choix des sports : volley gardé, événements intacts', async () => {
  const st = await import('../js/store.js'), ev = [{ id: 'e1', date: '2026-10-12', kind: 'match', min: 90, feel: 4, opp: 'Lyon', res: '3-1' }], old = { v: 1, tpls: [], logs: [], plan: [], custom: [], events: structuredClone(ev), season: null, set: {} };
  assert.ok(st.isBackup(old)); st.replaceState(old); assert.deepEqual(st.S.sports, ['volley']); assert.deepEqual(st.S.events, ev);
  st.replaceState({ ...old, events: [] }); assert.equal(st.S.sports, null);
  assert.ok(!st.isBackup({ ...old, events: [{ ...ev[0], url: 'javascript:alert(1)' }] })); assert.ok(!st.isBackup({ ...old, sports: ['<b>'] }));
});

test('Tracés : lus, réduits, relus, et le départ reste caché', async () => {
  const T = await import('../js/traces.js'), [o] = R.gpx(GPX); assert.ok(T.okTr(o.tr)); const p = T.decode(o.tr); assert.ok(Math.abs(p[0][0] - 48) < 1e-4 && Math.abs(p[0][1] - 2) < 1e-4); assert.ok(Math.abs(T.meters(p[0], p.at(-1)) - 1000) < 5); assert.equal(o.el.length, 48); assert.ok(o.el[0] < o.el.at(-1));
  const big = Array.from({ length: 30000 }, (_, i) => [45 + .05 * Math.sin(i / 4000) + .001 * Math.sin(i / 50), 6 + i / 3e5, 500 + 300 * Math.sin(i / 5000)]), z = T.shape(big); assert.ok(T.decode(z.tr).length <= 180 && z.tr.length < 1500);
  const l = T.hide(T.decode(z.tr)); assert.ok(l.length && l.flat().every(q => T.meters(q, big[0]) > 390 && T.meters(q, big.at(-1)) > 390));
  assert.deepEqual(T.hide(Array.from({ length: 50 }, (_, i) => [45 + .001 * Math.sin(i), 6 + .001 * Math.cos(i)])), []);
  assert.deepEqual(T.shape([[1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]]), {}); assert.ok(!T.okTr('<svg>')); assert.deepEqual(T.decode('~~~'), []);
});
test('FIT et archive Strava : tracé, y compris pour une sortie déjà importée', async () => {
  const T = await import('../js/traces.js'), D = [[0, 4, 0x85], [1, 4, 0x85], [2, 2, 0x84]], d = Buffer.alloc(6 + 9); d[0] = 0x41; d[3] = 20; d[5] = 3; D.forEach((f, i) => d.set(f, 6 + i * 3));
  const recs = Array.from({ length: 40 }, (_, i) => { const r = Buffer.alloc(11); r[0] = 1; r.writeInt32LE(Math.round((45 + i / 4000) * 2 ** 31 / 180), 1); r.writeInt32LE(Math.round((-3 + Math.sin(i / 6) / 500) * 2 ** 31 / 180), 5); r.writeUInt16LE((100 + i + 500) * 5, 9); return r; });
  const b = fitFile(), body = Buffer.concat([d, ...recs, b.subarray(14, -2)]), h = Buffer.from(b.subarray(0, 14)); h.writeUInt32LE(body.length, 4); const all = Buffer.concat([h, body, Buffer.alloc(2)]);
  const [f] = R.fit(all.buffer.slice(all.byteOffset, all.byteOffset + all.length)); assert.equal(f.km, 10); const p = T.decode(f.tr); assert.ok(Math.abs(p[0][0] - 45) < 1e-4 && Math.abs(p[0][1] + 3) < 1e-4); assert.equal(f.el[0], 100);
  const csv = FR.replace('activities/1.fit.gz', 'activities/1.gpx.gz'), z = zip([['activities.csv', csv], ['activities/1.gpx.gz', gzipSync(GPX)]]), old = [{ id: 'a', sp: 'running', date: '2026-05-18', kind: 'entr', min: 14, km: 4.97, src: Math.round(Date.UTC(2026, 4, 18, 5, 35, 5) / 6e4) }];
  const { list } = await R.readFiles([F('strava.zip', z)]), o = list.find(x => x.sp === 'running'); assert.ok(o.load && R.noTrace(old, o)); await R.traces(list); assert.ok(o.tr); const r = R.merge(old, list, uid); assert.deepEqual([r.add, r.tra], [1, 1]); assert.equal(old[0].tr, o.tr); assert.equal(old[0].km, 4.97); assert.ok(!('load' in old[1]) && !('file' in old[1])); assert.ok(!R.noTrace(old, o));
});

test('Cardio lu dans un GPX et un TCX', () => {
  const g = GPX.replace(/<\/time><\/trkpt>/g, '</time><extensions><gpxtpx:TrackPointExtension><gpxtpx:hr>150</gpxtpx:hr></gpxtpx:TrackPointExtension></extensions></trkpt>'), [o] = R.gpx(g); assert.equal(o.hr.a, 150);
  const t = Array.from({ length: 60 }, (_, i) => `<Trackpoint><Time>${new Date(Date.UTC(2026, 4, 18, 5, 35, i * 2)).toISOString()}</Time><HeartRateBpm><Value>${140 + i % 2}</Value></HeartRateBpm></Trackpoint>`).join(''), [x] = R.tcx(TCX.replace('<Track></Track>', `<Track>${t}</Track>`)); assert.ok(x.hr.a >= 140 && x.hr.a <= 141);
  const ev = []; R.merge(ev, [R.gpx(GPX)[0]], uid); assert.ok(!ev[0].hr); const r = R.merge(ev, [o], uid); assert.deepEqual([r.add, r.tra, ev.length, ev[0].hr.a], [0, 1, 1, 150]);
});
// Fichier FIT d'une séance en salle : nom du profil, cardio seconde par seconde, sans GPS. packed : heure en décalage dans l'en-tête
function salle({ sport, sub = 0, name = '', t = Date.UTC(2026, 4, 18, 16), min = 10, packed }) {
  const def = (id, g, fs) => { const b = Buffer.alloc(6 + fs.length * 3); b[0] = 0x40 | id; b.writeUInt16LE(g, 3); b[5] = fs.length; fs.forEach((f, i) => b.set(f, 6 + i * 3)); return b; }, t0 = t / 1000 - 631065600, out = [];
  if (name) { const r = Buffer.alloc(1 + 20); r[0] = 2; r.write(name, 1); out.push(def(2, 12, [[3, 20, 7]]), r); }
  out.push(def(1, 20, [[253, 4, 0x86], [3, 1, 2]]), def(3, 20, [[3, 1, 2]]));
  for (let i = 0; i < min * 60; i += 5) { const hr = i < min * 30 ? 120 : 160; if (packed && i) out.push(Buffer.from([0x80 | 3 << 5 | (t0 + i) & 31, hr])); else { const r = Buffer.alloc(6); r[0] = 1; r.writeUInt32LE(t0 + i, 1); r[5] = hr; out.push(r); } }
  const s = Buffer.alloc(1 + 14); s.writeUInt32LE(t0, 1); s.writeUInt32LE(min * 6e4, 5); s.writeUInt32LE(0xffffffff, 9); s[13] = sport; s[14] = sub; out.push(def(0, 18, [[2, 4, 0x86], [8, 4, 0x86], [9, 4, 0x86], [5, 1, 0], [6, 1, 0]]), s);
  const body = Buffer.concat(out), h = Buffer.alloc(14); h[0] = 14; h.writeUInt32LE(body.length, 4); h.write('.FIT', 8); return Buffer.concat([h, body, Buffer.alloc(2)]);
}
const lire = async (...l) => R.readFiles(l.map((b, i) => F(i + '.fit', b)));
test('Montre : la boxe et les autres sports, avec le cardio', async () => {
  const { list: [o] } = await lire(zip([['123_ACTIVITY.fit', salle({ sport: 47 })]])); assert.deepEqual([o.sp, o.min, o.km, o.hr.x], ['boxe', 10, 0, 160]); assert.ok(o.hr.a >= 139 && o.hr.a <= 141); assert.equal(o.hr.b.slice(1).reduce((a, b) => a + b), 595);
  assert.deepEqual((await lire(salle({ sport: 47, packed: 1 }))).list[0].hr, o.hr);
  for (const [sport, sub, sp] of [[80, 0, 'mma'], [64, 85, 'padel'], [64, 97, 'ping'], [10, 43, 'yoga'], [4, 44, 'yoga'], [4, 15, 'elliptique'], [62, 70, 'hiit'], [72, 0, 'rugby'], [1, 3, 'running']]) assert.equal((await lire(salle({ sport, sub }))).list[0].sp, sp);
  const c = await lire(salle({ sport: 10, sub: 26 }), salle({ sport: 0, name: 'Boxe', t: Date.UTC(2026, 4, 19) })); assert.equal(c.list.length, 0); assert.deepEqual(c.ask.map(x => [x.ask, x.gs]), [['Cardio', null], ['Boxe', 'boxe']]);
  const m = await lire(salle({ sport: 10, sub: 20 })); assert.deepEqual([m.list.length, m.ask.length, m.skip], [0, 0, 1]); assert.equal((await lire(salle({ sport: 3 }))).all.length, 0);
  assert.equal(R.tcx(TCX.replace('Biking', 'Other'))[0].ask, 'Autre activité');
  for (const [a, b] of [['Boxing', 'boxe'], ['Kickboxing', 'boxe'], ['Mixed Martial Arts', 'mma'], ['Jiu-jitsu', 'jjb'], ['Horseback Ride', 'equitation'], ['Floor Climbing', null], ['Football américain', null], ['Pickleball', 'pickle'], ['Table Tennis', 'ping']]) assert.equal(sportOf(a), b, a);
});
test('Montre : la séance notée garde ses rounds, son ressenti et sa durée', async () => {
  const t = +new Date(2026, 4, 18, 18), { list: [o] } = await lire(salle({ sport: 47, t })), date = L.dkey(t), noted = { id: 'b', sp: 'boxe', date, kind: 'entr', min: 90, h: '18:10', feel: 4, ok: true, gr: 'x', nb: 3, laps: [{ t: 'Round 1', s: 180 }] };
  let ev = [structuredClone(noted)]; assert.deepEqual(R.merge(ev, [o], uid), { add: 0, upd: 1, tra: 0 }); const { src, hr, own, ...left } = ev[0]; assert.deepEqual(left, noted); assert.equal(hr.x, 160); assert.deepEqual(R.merge(ev, [o], uid), { add: 0, upd: 0, tra: 0 });
  ev = [{ ...noted, h: '09:00' }]; assert.equal(R.fits(ev, o).auto, null); assert.equal(R.fits(ev, o).opts.length, 1); // boxe du matin, montre du soir : on demande
  ev = [{ ...noted, h: '17:00', id: 'a' }, { ...noted }]; assert.equal(R.fits(ev, o).auto.id, 'b'); R.merge(ev, [{ ...o, neu: true }], uid); assert.equal(ev.length, 3);
  // Muay-thaï noté, « Cardio » sur la montre : rattaché à la main, puis reconnu si on reprend le fichier
  const { ask: [c] } = await lire(salle({ sport: 10, sub: 26, t })); ev = [{ ...noted, sp: 'muay' }, { id: 'r', sp: 'running', date, kind: 'entr', min: 30, feel: 2 }]; assert.equal(R.fits(ev, c).opts.length, 2); assert.equal(R.fits(ev, o).opts.length, 1);
  R.merge(ev, [{ ...c, to: 'b' }], uid); assert.equal(ev.length, 2); assert.ok(ev[0].hr && !ev[1].hr); assert.ok(R.known(ev, c) && R.known(ev, o));
  const run = { id: 'k', sp: 'running', date, kind: 'entr', min: 50, km: 9.5, feel: 3 }; R.attach(run, { ...o, min: 52, km: 10 }, true); assert.deepEqual([run.min, run.km, run.hr.x], [50, 9.5, 160]);
});
test('TCX : un tour sans tracé compte aussi ; CSV Garmin anglais : dénivelé au-dessus de 1000 m', () => {
  const lap = (s, m, tr) => `<Lap StartTime="x"><TotalTimeSeconds>${s}</TotalTimeSeconds><DistanceMeters>${m}</DistanceMeters>${tr ? '<Track><Trackpoint><DistanceMeters>4</DistanceMeters></Trackpoint></Track>' : ''}</Lap>`, [o] = R.tcx(`<TrainingCenterDatabase><Activity Sport="Running"><Id>2026-05-18T05:35:00Z</Id>${lap(600, 2000, 1)}${lap(300, 1000)}${lap(600, 2000, 1)}</Activity></TrainingCenterDatabase>`);
  assert.deepEqual([o.km, o.min], [5, 25]); assert.equal(R.csv('Activity Type,Date,Title,Distance,Time,Total Ascent\nTrail Running,2026-07-12 06:00:00,Big day,"42.20",07:12:33,"2,150"\n')[0].dp, 2150);
});
test('Même activité dans un CSV et un GPX : gardée une fois, avec son tracé', async () => {
  const d = new Date(Date.UTC(2026, 4, 18, 5, 35)), p = n => String(n).padStart(2, '0'), when = `${L.dkey(+d)} ${p(d.getHours())}:${p(d.getMinutes())}:00`, r = await R.readFiles([F('a.csv', `Activity Type,Date,Title,Distance,Time\nRunning,${when},Matin,"1.00",00:05:00\n`), F('a.gpx', GPX)]);
  assert.equal(r.list.length, 1); assert.ok(r.list[0].tr);
});
test('FIT de triathlon, totaux écrits à la fin : chaque sport garde son cardio', async () => {
  const t = Date.UTC(2026, 5, 7, 6), one = (sport, at) => { const b = salle({ sport, t: at }), body = b.subarray(14, -2), cut = body.length - 15 - 21; return [body.subarray(0, cut), body.subarray(cut)]; }, l = [one(5, t), one(2, t + 9e5), one(1, t + 18e5)];
  const body = Buffer.concat([...l.map(x => x[0]), ...l.map(x => x[1])]), h = Buffer.alloc(14); h[0] = 14; h.writeUInt32LE(body.length, 4); h.write('.FIT', 8); const { list } = await lire(Buffer.concat([h, body, Buffer.alloc(2)]));
  assert.deepEqual(list.map(o => [o.sp, o.hr?.a, o.hr?.x]), [['natation', 140, 160], ['velo', 140, 160], ['running', 140, 160]]);
});
