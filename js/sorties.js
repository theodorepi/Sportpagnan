// Lecture des sorties exportées par Strava, Garmin ou une montre : GPX, TCX, FIT, CSV, et l'archive ZIP complète de Strava.
// Résultat : [{ sp, t, km, min, dp, name, tr, el, hr }], t = début en millisecondes, tr et el = tracé et altitudes (js/traces.js). Sans sp mais avec ask : sport à demander. Tout se passe sur le téléphone.
import { SPORTS, baseOf, fitSport, kindOf } from './sports.js';
import { dkey, evDone } from './logic.js';
import { shape } from './traces.js';
import { heart } from './cardio.js';
const r2 = n => Math.round(n * 100) / 100, p2 = n => String(n).padStart(2, '0');
const unx = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&amp;/g, '&').trim();
const RX = {}, tag = (x, n) => { const m = x.match(RX[n] ||= new RegExp(`<(?:\\w+:)?${n}(?:\\s[^>]*)?>([\\s\\S]*?)</(?:\\w+:)?${n}>`)); return m ? unx(m[1]) : ''; };
// Dénivelé positif, sans compter les petites variations du capteur
const climb = es => { let up = 0, ref = es[0]; for (const e of es) { if (e - ref >= 3) { up += e - ref; ref = e; } else if (e < ref) ref = e; } return Math.round(up); };
const dist = (a, b) => { const R = Math.PI / 180, x = Math.sin((b.la - a.la) * R / 2) ** 2 + Math.cos(a.la * R) * Math.cos(b.la * R) * Math.sin((b.lo - a.lo) * R / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(x))); };

const hrOf = l => { const hr = heart(l); return hr ? { hr } : {}; };
export function gpx(txt) {
  return txt.split(/<trk[\s>]/).slice(1).map(trk => {
    let m = 0, s = 0, first = 0, last = 0; const es = [], pts = [], hs = [], hasH = /<(?:\w+:)?hr>/.test(trk);
    for (const seg of trk.split(/<trkseg[\s>]/).slice(1)) {
      let a = null;
      for (const x of seg.matchAll(/<trkpt([^>]*)>([\s\S]*?)<\/trkpt>/g)) {
        const la = +x[1].match(/lat=["']([^"']+)/)?.[1], lo = +x[1].match(/lon=["']([^"']+)/)?.[1], t = Date.parse(tag(x[2], 'time')), e = tag(x[2], 'ele');
        if (!isFinite(la) || !isFinite(lo)) continue; if (e !== '' && isFinite(+e)) es.push(+e); pts.push([la, lo, e === '' ? NaN : +e]);
        const b = { la, lo, t }; if (a) { const d = dist(a, b), dt = (t - a.t) / 1000; m += d; if (dt > 0 && d / dt >= .4) s += dt; }
        if (t) { first ||= t; last = t; if (hasH) hs.push([t, +tag(x[2], 'hr') || 0]); } a = b;
      }
    }
    const hd = trk.split(/<trkseg/)[0], ty = tag(hd, 'type');
    return first && m > 0 ? { ...(ty && !/^\d+$/.test(ty) ? kindOf(ty, tag(hd, 'name')) : { sp: 'running' }), t: first, km: r2(m / 1000), min: r2((s || (last - first) / 1000) / 60), dp: es.length ? climb(es) : 0, name: tag(hd, 'name'), ...shape(pts), ...hrOf(hs) } : null;
  }).filter(Boolean);
}
export function tcx(txt) {
  return [...txt.matchAll(/<Activity\s+Sport="([^"]*)"[^>]*>([\s\S]*?)<\/Activity>/g)].map(([, sp, x]) => {
    let s = 0, m = 0; for (const [, l] of x.matchAll(/<Lap\s([\s\S]*?)<\/Lap>/g)) { const lap = l.replace(/<Track>[\s\S]*<\/Track>/, ''); s += +tag(lap, 'TotalTimeSeconds') || 0; m += +tag(lap, 'DistanceMeters') || 0; }
    const es = [...x.matchAll(/<AltitudeMeters>([^<]+)</g)].map(e => +e[1]).filter(isFinite);
    const pts = [...x.matchAll(/<Trackpoint>([\s\S]*?)<\/Trackpoint>/g)].map(([, q]) => [tag(q, 'LatitudeDegrees'), tag(q, 'LongitudeDegrees'), tag(q, 'AltitudeMeters')]).filter(q => q[0] && q[1]).map(q => [+q[0], +q[1], q[2] ? +q[2] : NaN]);
    return { ...(sp ? kindOf(/^other$/i.test(sp) ? 'Autre activité' : sp) : { sp: 'running' }), t: Date.parse(tag(x, 'Id')), km: r2(m / 1000), min: r2(s / 60), dp: es.length ? climb(es) : 0, name: '', ...shape(pts), ...hrOf([...x.matchAll(/<Trackpoint>([\s\S]*?)<\/Trackpoint>/g)].map(([, q]) => [Date.parse(tag(q, 'Time')), +tag(tag(q, 'HeartRateBpm'), 'Value') || 0])) };
  }).filter(o => o.t && o.min > 0);
}
// FIT : le message « session » (18) contient les totaux, les messages « record » (20) qui le précèdent contiennent les positions
export function fit(buf) {
  const v = new DataView(buf), ses = [], defs = {}; let pts = [], hs = [], nm = '', now = 0; if (buf.byteLength < 14 || v.getUint32(8, true) !== 0x5449462e) return [];
  let p = v.getUint8(0); const end = Math.min(buf.byteLength, p + v.getUint32(4, true));
  try {
    while (p < end) {
      const h = v.getUint8(p++), id = h & 128 ? (h >> 5) & 3 : h & 15;
      if (!(h & 128) && h & 64) {
        const le = v.getUint8(p + 1) === 0, d = { le, g: v.getUint16(p + 2, le), f: [], size: 0 }, n = v.getUint8(p + 4); p += 5;
        for (let i = 0; i < n; i++, p += 3) { const size = v.getUint8(p + 1); d.f.push([v.getUint8(p), size, d.size]); d.size += size; }
        if (h & 32) { const k = v.getUint8(p++); for (let i = 0; i < k; i++, p += 3) d.size += v.getUint8(p + 1); }
        defs[id] = d; continue;
      }
      const d = defs[id]; if (!d) break;
      // Heure du message : écrite en entier, ou en décalage de 5 bits dans l'en-tête
      const ts = d.f.find(x => x[0] === 253 && x[1] === 4); if (ts) now = v.getUint32(p + ts[2], d.le); else if (h & 128) now += ((h & 31) - (now & 31)) & 31;
      const str = n => { const f = d.f.find(x => x[0] === n); return f ? new TextDecoder().decode(new Uint8Array(buf, p + f[2], f[1])).split('\0')[0].trim() : ''; };
      if (d.g === 12) nm = str(3) || nm;
      if (d.g === 20) {
        const at = n => d.f.find(x => x[0] === n), c = at(3); if (now && c) { const b = v.getUint8(p + c[2]); if (b !== 255) hs.push([now * 1000, b]); }
        const a = at(0), b = at(1), e = at(78) || at(2);
        if (a?.[1] === 4 && b?.[1] === 4) { const la = v.getInt32(p + a[2], d.le), lo = v.getInt32(p + b[2], d.le), h = !e ? NaN : e[1] === 4 ? v.getUint32(p + e[2], d.le) : v.getUint16(p + e[2], d.le); if (la !== 2147483647 && lo !== 2147483647) pts.push([la * 180 / 2 ** 31, lo * 180 / 2 ** 31, h === 65535 || h === 4294967295 ? NaN : h / 5 - 500, now * 1000]); }
      }
      if (d.g === 18) {
        const g = (n, k = 1) => { const f = d.f.find(x => x[0] === n); if (!f) return 0; const [, size, at] = f, max = { 1: 255, 2: 65535, 4: 4294967295 }[size], x = size === 1 ? v.getUint8(p + at) : size === 2 ? v.getUint16(p + at, d.le) : size === 4 ? v.getUint32(p + at, d.le) : max; return x === max || x === undefined ? 0 : x / k; };
        const t = g(2), kd = fitSport(g(5), g(6), str(110) || nm);
        ses.push({ at: t * 1000, pts, hs, o: t && kd && { ...kd, t: (t + 631065600) * 1000, km: r2(g(9, 1e5)), min: r2((g(8, 1000) || g(7, 1000)) / 60), dp: g(22), name: '' }, hr: g(16) && g(17) ? { hr: { a: g(16), x: g(17) } } : {} }); pts = []; hs = []; nm = '';
      }
      p += d.size;
    }
  } catch {}
  // Triathlon : la montre écrit parfois tous les totaux à la fin. Chaque sport reprend alors sa part des mesures, d'après l'heure
  if (ses.length > 1 && ses.slice(1).every(x => !x.pts.length && !x.hs.length)) { const [{ pts, hs }] = ses, l = ses.sort((a, b) => a.at - b.at); l.forEach((x, i) => { const inn = t => (!i || t >= x.at) && !(t >= l[i + 1]?.at); x.pts = pts.filter(p => inn(p[3])); x.hs = hs.filter(h => inn(h[0])); }); }
  return ses.filter(x => x.o?.min > 0).map(x => { const hr = heart(x.hs); return { ...x.o, ...shape(x.pts), ...(hr ? { hr } : x.hr) }; });
}

function rows(txt) {
  const f = txt.slice(0, txt.indexOf('\n')), sep = f.split(';').length > f.split(',').length ? ';' : ',', out = [[]]; let cur = '', q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"') { if (txt[i + 1] === '"') { cur += c; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true; else if (c === sep) { out.at(-1).push(cur); cur = ''; } else if (c === '\n') { out.at(-1).push(cur); cur = ''; out.push([]); } else if (c !== '\r') cur += c;
  }
  out.at(-1).push(cur); return out.filter(r => r.length > 1);
}
const MONTHS = [/^jan/, /^f[eé][bv]/, /^m(ar|är|rz)/, /^a[pvb]r/, /^ma[iy]/, /^jui?n/, /^jui?l/, /^ao|^au|^ag/, /^sep/, /^o[ck]t/, /^nov/, /^d[eéi][czs]/];
// « 18 mai 2026, 05:35:05 » ou « May 18, 2026, 5:35:05 AM ». Strava écrit l'heure universelle.
export function stravaDate(s) {
  const y = s.match(/\b(20\d\d)\b/)?.[1], h = s.match(/(\d{1,2}):(\d\d)(?::(\d\d))?\s*([ap]\.?m)?/i), w = s.toLowerCase().match(/[a-zéûäçà]{3,}/)?.[0], d = s.replace(/20\d\d|\d{1,2}:\d\d(:\d\d)?/g, ' ').match(/\b\d{1,2}\b/)?.[0], m = w ? MONTHS.findIndex(r => r.test(w)) : -1;
  if (!y || !h || !d || m < 0) return 0;
  return Date.UTC(+y, m, +d, +h[1] % (h[4] ? 12 : 24) + (/^p/i.test(h[4] || '') ? 12 : 0), +h[2], +(h[3] || 0));
}
const nb = s => { s = String(s ?? '').replace(/[\s\u202f\u00a0]/g, ''); const c = s.lastIndexOf(','), d = s.lastIndexOf('.'); s = c > d ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, ''); const n = parseFloat(s); return isFinite(n) ? n : 0; };
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\uFEFF]/g, '').trim();
export const hms = s => { const x = String(s).trim().split(':').map(nb); return x.length > 1 ? x.reduce((n, v) => n * 60 + v, 0) / 60 : 0; };
export function csv(txt) {
  const [h, ...ls] = rows(txt), hs = h.map(plain);
  // Les titres suivent la langue du compte : on se repère à l'ordre des colonnes, « Distance » y figure deux fois (km puis mètres)
  if (hs.length > 15 && stravaDate(ls[0]?.[1] || '')) {
    const k = hs.indexOf(hs[6], 7);
    return ls.map(r => { const { sp, ...kd } = kindOf(r[3], r[2]), m = k > 0 ? nb(r[k]) : nb(r[6]) * (sp === 'natation' ? 1 : 1000); return { sp, ...kd, t: stravaDate(r[1] || ''), km: r2(m / 1000), min: r2((k > 0 && nb(r[k - 1]) || nb(r[5])) / 60), dp: k > 0 ? Math.round(nb(r[k + 3])) : 0, name: r[2] || '', ...(/\.(gpx|tcx|fit)(\.gz)?$/i.test(r[12] || '') && { file: r[12] }) }; }).filter(o => o.t && o.min > 0);
  }
  const at = (...n) => hs.findIndex(x => n.includes(x)), T = at("type d'activite", 'activity type', 'type'), D = at('date', 'start time'), K = at('distance'), M = at('duree', 'time', 'temps', 'moving time', 'duration'), U = at('ascension totale', 'total ascent', 'elev gain'), N = at('titre', 'title', 'nom');
  if (T < 0 || D < 0 || M < 0) return [];
  return ls.map(r => { const { sp, ...kd } = kindOf(r[T], r[N]), x = (r[D] || '').match(/(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)/); return { sp, ...kd, t: x ? +new Date(+x[1], x[2] - 1, +x[3], +x[4], +x[5]) : 0, km: r2(sp === 'natation' ? nb((r[K] || '').replace(/[.,](?=\d{3}\b)/, '')) / 1000 : nb(r[K])), min: r2(hms(r[M])), dp: Math.round(nb((r[U] || '').replace(/[.,](?=\d{3}\b)/, ''))), name: r[N] || '' }; }).filter(o => o.t && o.min > 0);
}

const inflate = (blob, how) => new Response(blob.stream().pipeThrough(new DecompressionStream(how))).blob();
// Lit la table des matières à la fin du ZIP, puis seulement les fichiers utiles : une archive avec des photos peut être énorme
async function unzip(f) {
  const from = Math.max(0, f.size - 65558), e = new DataView(await f.slice(from).arrayBuffer()); let i = e.byteLength - 22; while (i >= 0 && e.getUint32(i, true) !== 0x06054b50) i--;
  if (i < 0) return []; const n = e.getUint16(i + 10, true), size = e.getUint32(i + 12, true), at = e.getUint32(i + 16, true), buf = await f.slice(at, at + size).arrayBuffer(), v = new DataView(buf), out = [];
  for (let p = 0, k = 0; k < n && p + 46 <= size; k++) {
    const nl = v.getUint16(p + 28, true); out.push({ name: new TextDecoder().decode(new Uint8Array(buf, p + 46, nl)), how: v.getUint16(p + 10, true), size: v.getUint32(p + 20, true), at: v.getUint32(p + 42, true) });
    p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
  }
  return out.map(x => ({ name: x.name, get: async () => { const h = new DataView(await f.slice(x.at, x.at + 30).arrayBuffer()), s = x.at + 30 + h.getUint16(26, true) + h.getUint16(28, true), b = f.slice(s, s + x.size); return x.how === 8 ? inflate(b, 'deflate-raw') : b; } }));
}
async function one(name, blob) {
  if (/\.gz$/i.test(name)) return one(name.slice(0, -3), await inflate(blob, 'gzip'));
  const head = new Uint8Array(await blob.slice(0, 12).arrayBuffer()), sig = String.fromCharCode(...head);
  if (head[0] === 0x1f && head[1] === 0x8b) return one(name, await inflate(blob, 'gzip'));
  if (sig.startsWith('PK\x03\x04')) {
    const fs = await unzip(blob), c = fs.find(x => /^[^/]*activ[^/]*\.csv$/i.test(x.name)); if (c) {
      // Archive Strava : le tracé de chaque sortie est dans son propre fichier, lu au moment de l'import
      const root = c.name.replace(/[^/]*$/, ''), by = new Map(fs.map(x => [x.name, x])); return (await one(c.name, await c.get())).map(({ file, ...o }) => { const x = file && by.get(root + file); return x ? { ...o, load: async () => (await one(x.name, await x.get()))[0] } : o; });
    }
    const out = []; for (const x of fs.filter(x => /\.(gpx|tcx|fit|csv)(\.gz)?$/i.test(x.name))) try { out.push(...await one(x.name, await x.get())); } catch {} return out;
  }
  if (sig.slice(8, 12) === '.FIT') return fit(await blob.arrayBuffer());
  const txt = await blob.text(); return /<gpx[\s>]/.test(txt.slice(0, 3000)) ? gpx(txt) : /<TrainingCenterDatabase/.test(txt.slice(0, 3000)) ? tcx(txt) : csv(txt);
}
export async function readFiles(files) {
  const all = [], bad = []; for (const f of files) { let l = []; try { l = await one(f.name || '', f); } catch {} l.length ? all.push(...l) : bad.push(f.name || 'fichier'); }
  // Même activité dans deux fichiers : gardée une fois, avec le tracé et le cardio de l'autre
  const seen = new Map(), once = all.filter(o => { const k = (o.sp || o.ask || '') + Math.round(o.t / 6e4), z = seen.get(k); if (!z) return seen.set(k, o); for (const x of ['tr', 'el', 'hr', 'load']) if (o[x] && !z[x]) z[x] = o[x]; }).sort((a, b) => a.t - b.t);
  return { list: once.filter(o => o.sp), ask: once.filter(o => o.ask), all: once, bad, skip: once.filter(o => !o.sp && !o.ask).length };
}

const spE = e => e.sp || 'volley', srcOf = o => Math.round(o.t / 6e4);
// Même activité, au début près. Une séance complétée à la main (own) peut porter un autre sport que celui de la montre.
const twin = (e, o) => e.src && Math.abs(e.src - srcOf(o)) <= 5 && (!o.sp || !!e.own || baseOf(spE(e)) === baseOf(o.sp));
export const known = (events, o) => events.some(e => twin(e, o));
// Sortie déjà présente à laquelle ce fichier apporterait un tracé ou le cardio. fx : son fichier a déjà été lu.
export const noTrace = (events, o) => (o.tr || o.hr || o.load) && events.find(e => (o.load ? !e.fx : (o.tr && !e.tr) || (o.hr && !e.hr)) && twin(e, o));
// Séances du même jour que cette activité peut compléter. auto : la plus proche du même sport. opts : toutes celles à proposer, sports voisins compris.
const sport = id => SPORTS.find(s => s.id === id), mn = h => { const x = /^(\d+):(\d+)/.exec(h || ''); return x ? x[1] * 60 + +x[2] : NaN; };
const KIN = ['com', 'sal', 'raq']; // familles où la montre et le carnet peuvent nommer différemment la même séance
export function fits(events, o) {
  const d = new Date(o.t), gap = e => Math.abs(mn(e.h) - d.getHours() * 60 - d.getMinutes()) || 0, same = e => baseOf(spE(e)) === baseOf(o.sp), day = events.filter(e => e.date === dkey(o.t) && !e.src);
  const okKm = e => !evDone(e) || !e.km || !o.km || Math.abs(e.km - o.km) <= o.km * .1, okH = e => !evDone(e) || (e.km && o.km) || gap(e) <= 180, near = l => l.sort((a, b) => gap(a) - gap(b));
  return { auto: near(day.filter(e => same(e) && okKm(e) && okH(e)))[0] || null, opts: near(day.filter(e => !o.sp || (same(e) ? okKm(e) : !sport(spE(e)) || sport(spE(e)).f === sport(o.sp)?.f && KIN.includes(sport(o.sp).f)))) };
}
const ofFile = o => { const d = new Date(o.t); return { src: srcOf(o), h: `${p2(d.getHours())}:${p2(d.getMinutes())}`, min: o.min, ok: true, ...(o.km && { km: o.km }), ...(o.dp && { dp: o.dp }), ...(o.tr && { tr: o.tr }), ...(o.el && { el: o.el }), ...(o.hr && { hr: o.hr }), ...(o.fx && { fx: 1 }) }; };
// Complète une séance. Déjà notée hors endurance, ou choisie depuis sa fiche (soft) : on n'ajoute que ce qui manque, rien n'est remplacé.
export function attach(e, o, soft) {
  const f = ofFile(o); if (soft || (evDone(e) && sport(spE(e))?.k !== 'dist')) for (const k of Object.keys(f)) if (e[k]) delete f[k];
  Object.assign(e, f, { own: true }); delete e.tmp;
}
// Lit les tracés d'une archive, un par un pour ne pas remplir la mémoire
export async function traces(list, step = () => true) { let k = 0; for (const o of list) { if (!step(k++, list.length)) return; if (o.load) { try { const x = await o.load(); for (const k of ['tr', 'el', 'hr']) if (x?.[k]) o[k] = x[k]; o.fx = 1; } catch {} delete o.load; } } }
// Ajoute les sorties absentes. Une sortie prévue ou notée à la main le même jour est complétée au lieu d'être doublée.
export function merge(events, list, uid) {
  let add = 0, upd = 0, tra = 0;
  for (const o of list) {
    const z = o.fx ? events.find(e => !e.fx && twin(e, o)) : noTrace(events, o); if (z) { if ((o.tr && !z.tr) || (o.hr && !z.hr)) tra++; for (const k of ['tr', 'el', 'hr', 'fx']) if (o[k] && !z[k]) z[k] = o[k]; }
    if (known(events, o)) continue;
    // to : séance choisie à la main ; neu : l'utilisateur veut une activité à part
    const e = o.to ? events.find(e => e.id === o.to && !e.src) : !o.neu && fits(events, o).auto, sp = o.sp || spE(events.find(e => e.id === o.to) || {});
    if (e) { attach(e, o); upd++; } else { events.push({ id: uid(), ...(sp !== 'volley' && { sp }), date: dkey(o.t), kind: 'entr', feel: 0, ...ofFile(o), ...(o.name && { name: o.name.slice(0, 80) }) }); add++; }
  }
  return { add, upd, tra };
}
