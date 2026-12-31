// Fichier de séance pour montre, au format FIT (« workout »). À copier par câble dans GARMIN/NewFiles.
const EPOCH = 631065600; // 31 décembre 1989, origine des dates FIT
const crcT = [0, 0xCC01, 0xD801, 0x1400, 0xF001, 0x3C00, 0x2800, 0xE401, 0xA001, 0x6C00, 0x7800, 0xB401, 0x5000, 0x9C01, 0x8801, 0x4400];
export const crc = b => { let c = 0; for (const x of b) { let t = crcT[c & 15]; c = (c >> 4) & 0xFFF; c = c ^ t ^ crcT[x & 15]; t = crcT[c & 15]; c = (c >> 4) & 0xFFF; c = c ^ t ^ crcT[(x >> 4) & 15]; } return c; };
const SIZE = { 0: 1, 0x84: 2, 0x86: 4, 0x8C: 4 }, NONE = { 0: 0xFF, 0x84: 0xFFFF, 0x86: 0xFFFFFFFF, 0x8C: 0 };
// Texte coupé sans casser un caractère accentué, avec un zéro final
const text = (t, n) => { const e = new TextEncoder(), out = new Uint8Array(n); let s = String(t || '').replace(/[’]/g, "'").replace(/×/g, 'x'); while (e.encode(s).length > n - 1) s = [...s].slice(0, -1).join(''); out.set(e.encode(s)); return out; };
function table(local, num, fields, rows) {
  const out = [0x40 | local, 0, 0, num & 255, num >> 8, fields.length]; fields.forEach(([k, id, type, n]) => out.push(id, type === 7 ? n : SIZE[type], type));
  for (const r of rows) { out.push(local); for (const [k, , type, n] of fields) { if (type === 7) { out.push(...text(r[k], n)); continue; } let v = r[k] ?? NONE[type]; for (let i = 0; i < SIZE[type]; i++) { out.push(v & 255); v = Math.floor(v / 256); } } }
  return out;
}
export function fit({ name, sport, sub, pool, steps }, now = Date.now()) {
  const body = Uint8Array.from([
    ...table(0, 0, [['type', 0, 0], ['man', 1, 0x84], ['prod', 2, 0x84], ['serial', 3, 0x8C], ['time', 4, 0x86]], [{ type: 5, man: 255, prod: 0, serial: Math.floor(now / 1000) % 0xFFFFFFF || 1, time: Math.floor(now / 1000) - EPOCH }]),
    ...table(1, 26, [['sport', 4, 0], ['cap', 5, 0x8C], ['n', 6, 0x84], ['name', 8, 7, 48], ['sub', 11, 0], ...(pool ? [['pool', 14, 0x84], ['pu', 15, 0]] : [])], [{ sport, cap: 32, n: steps.length, name, sub, pool: pool * 100, pu: 0 }]),
    ...table(2, 27, [['i', 254, 0x84], ['name', 0, 7, 40], ['dt', 1, 0], ['dv', 2, 0x86], ['tt', 3, 0], ['tv', 4, 0x86], ['z', 7, 0], ['notes', 8, 7, 80], ['cat', 10, 0x84], ['kg', 12, 0x84], ['ku', 13, 0x84]], steps.map((s, i) => ({ i, tt: 2, tv: 0, ...s, ...(s.kg && { kg: Math.round(s.kg * 100), ku: 1 }) }))),
  ]);
  const h = new Uint8Array(14), v = new DataView(h.buffer); h[0] = 14; h[1] = 0x20; v.setUint16(2, 2160, true); v.setUint32(4, body.length, true); h.set([46, 70, 73, 84], 8); v.setUint16(12, crc(h.subarray(0, 12)), true);
  const all = new Uint8Array(14 + body.length + 2); all.set(h); all.set(body, 14); new DataView(all.buffer).setUint16(14 + body.length, crc(all.subarray(0, 14 + body.length)), true); return all;
}
const T = 0, D = 1, OPEN = 5, REP = 6, REPS = 29;
const SPORT = { running: [1, 0], trail: [1, 3], velo: [2, 0], vtt: [2, 8], natation: [5, 17], marche: [11, 0], rando: [17, 0], rameur: [15, 14], yoga: [10, 43] };
const unit = x => x.u === 't' ? { dt: T, dv: x.v * 1000 } : x.u === 'd' ? { dt: D, dv: x.v * 100 } : { dt: OPEN, dv: 0 };
// Séance par étapes. inten : 0 effort, 1 repos, 2 échauffement, 3 retour au calme
export function ofSeq(q, qty) {
  const steps = [], n = q.b.length;
  q.b.forEach((b, i) => { const at = steps.length; b.st.forEach(x => steps.push({ name: x.n, ...unit(x), z: x.z ? /^échauffement/i.test(x.n) ? 2 : 0 : /calme|étirement/i.test(x.n) && i === n - 1 ? 3 : 1, notes: [x.u === 'r' ? qty(x) : '', x.g].filter(Boolean).join(', ') })); if (b.r > 1 && b.st.length) steps.push({ dt: REP, dv: at, tv: b.r }); });
  const [sport, sub] = SPORT[q.sp] || [10, 26]; return { name: q.name, sport, sub, ...(sport === 5 && { pool: 25 }), steps };
}
// Famille d'exercice reconnue par la montre, d'après l'identifiant. Pas de (?<…) dans une expression : avant iOS 16.4, l'appli entière ne s'ouvrirait pas
const CAT = [[/hip-thrust|pont-fessier/, 10], [/curl/, 7], [/leg-curl/, 15], [/developpe-(couche|incline|decline)|developpe-au-sol/, 0], [/ecarte|pec-deck/, 9], [/souleve-de-terre/, 8], [/developpe-(militaire|epaules|arnold)|push-press|landmine/, 24], [/elevations|oiseau/, 14], [/rowing|face-pull/, 23], [/traction|tirage-vertical|muscle-up/, 21], [/pompes|dips/, 22], [/triceps|barre-au-front|kickback/, 30], [/fente|step|montee-sur-box/, 17], [/squat|presse-a-cuisses/, 28], [/mollets/, 1], [/shrugs/, 26], [/planche|gainage|hollow/, 19], [/crunch/, 6], [/releve-de|leg-raise/, 16], [/saut|jump|box/, 20], [/marche-du-fermier/, 3]];
const cat = id => /leg-curl/.test(id) ? 15 : CAT.find(([re]) => re.test(id))?.[1] ?? 65534;
// Séance de muscu : items { ex id, name, type, sets, lo, hi, rest, sec, kg, ef } ; groupes = supersets
export function ofGym(name, groups, circ) {
  const steps = [], one = i => ({ name: i.name, ...(i.sec ? { dt: T, dv: i.sec * 1000 } : { dt: REPS, dv: i.lo }), z: 0, cat: cat(i.id), kg: i.kg, notes: [i.name, !i.sec && i.hi > i.lo ? `${i.lo} à ${i.hi} reps` : '', i.uni ? 'par côté' : '', i.ef].filter(Boolean).join(', ') }), rest = s => ({ name: 'Repos', dt: T, dv: s * 1000, z: 1 });
  if (circ) { groups.flat().forEach(i => { steps.push({ ...one(i), dt: T, dv: circ.on * 1000 }); if (circ.off) steps.push(rest(circ.off)); }); if (circ.pause) steps.push(rest(circ.pause)); steps.push({ dt: REP, dv: 0, tv: circ.rounds }); }
  else for (const g of groups) { const at = steps.length, n = Math.max(...g.map(i => i.sets)), r = g.at(-1).rest; g.forEach(i => steps.push(one(i))); if (r) steps.push(rest(r)); if (n > 1) steps.push({ dt: REP, dv: at, tv: n }); }
  return { name, sport: 10, sub: 20, steps };
}
