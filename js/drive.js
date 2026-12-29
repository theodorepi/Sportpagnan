// Sauvegarde facultative dans le Google Drive de la personne, sans serveur. Tout ce module dort tant que CLIENT est vide.
// Accès demandés, chacun seulement si la personne active la fonction :
// drive.appdata, un dossier caché réservé à l'appli (les autres fichiers du Drive restent hors de portée) ;
// calendar.app.created, les agendas créés par l'appli et rien d'autre (voir agenda-sync.js).
// Chaque appareil écrit ses propres fichiers (dev) : deux téléphones ne peuvent pas s'écraser l'un l'autre.
import { DEMO, box } from './mode.js';
const ID_CLIENT = ''; // identifiant client OAuth « Web application », public
export const CLIENT = DEMO ? '' : ID_CLIENT; // en démo, rien ne part et rien ne se connecte
const KEY = 'sportpagnan.drive', SCOPE = { on: 'https://www.googleapis.com/auth/drive.appdata', cal: 'https://www.googleapis.com/auth/calendar.app.created' }, API = 'https://www.googleapis.com/drive/v3/', UP = 'https://www.googleapis.com/upload/drive/v3/files';
export const DAYS = 5, WEEK = 7 * 864e5;
const rnd = (n = 12) => [...crypto.getRandomValues(new Uint8Array(n))].map(x => (x % 36).toString(36)).join('');
let D = {};
const read = () => { try { D = JSON.parse(box.get(KEY)) || {}; } catch { D = {}; } return D; };
const put = o => { read(); Object.assign(D, o); try { box.set(KEY, JSON.stringify(D)); } catch {} };
read();
export const state = () => read();
export const on = () => !!CLIENT && !!read().on;
// f : 'on' pour la sauvegarde Drive, 'cal' pour l'agenda. Une seule connexion sert aux deux.
export const has = f => !!CLIENT && !!read()[f];
export const live = (f = 'on') => has(f) && !!D.tok && D.exp > Date.now() + 6e4 && (D.sc || SCOPE.on).split(' ').includes(SCOPE[f]);
// Empreinte de l'état, pour ne renvoyer que ce qui a changé
export const sign = t => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };

// ---------- Connexion, par redirection : une fenêtre à part marche mal depuis l'écran d'accueil d'un iPhone
const home = () => location.origin + location.pathname.replace(/index\.html$/, '');
export function login({ silent = false, back = '', f = 'on' } = {}) {
  const ask = rnd(24); put({ ask, askF: f, askT: Date.now(), back, quiet: silent, ...(silent && { silentAt: Date.now() }) });
  const q = new URLSearchParams({ client_id: CLIENT, redirect_uri: home(), response_type: 'token', scope: Object.keys(SCOPE).filter(k => k === f || D[k]).map(k => SCOPE[k]).join(' '), state: ask, ...(silent && { prompt: 'none' }), ...(D.mail && { login_hint: D.mail }) });
  location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + q);
}
// Retour de Google : lit l'adresse, puis l'efface aussitôt. Rend null si l'appli s'ouvre normalement.
export function landing() {
  if (!CLIENT || !/^#(.*&)?(access_token|error)=/.test(location.hash)) return null;
  const q = new URLSearchParams(location.hash.slice(1)); read();
  const good = !!D.ask && q.get('state') === D.ask && Date.now() - D.askT < 36e5, back = good ? D.back || '' : '', quiet = good && !!D.quiet, f = good && D.askF === 'cal' ? 'cal' : 'on';
  history.replaceState(null, '', location.pathname + (back ? '#' + back : ''));
  if (!good) return { err: 'state', quiet: false };
  put({ ask: '', quiet: false }); const err = q.get('error'), first = !D[f];
  if (err) { if (quiet) put({ again: true }); return { err, quiet, f }; }
  const sc = q.get('scope') || ''; if (!sc.split(' ').includes(SCOPE[f])) return { err: 'scope', quiet, f };
  put({ [f]: true, sc, again: false, dev: D.dev || rnd(10), tok: q.get('access_token'), exp: Date.now() + (Number(q.get('expires_in')) || 3600) * 1000 });
  return { ok: true, first, quiet, f };
}
export class Err extends Error { constructor(code) { super(code); this.code = code; } }
export async function call(url, o = {}, f = 'on') {
  if (!live(f)) throw new Err('auth');
  let r; try { r = await fetch(url, { ...o, headers: { ...o.headers, Authorization: 'Bearer ' + D.tok } }); } catch { throw new Err('net'); }
  if (r.ok) return r;
  if (r.status === 401) { put({ tok: '', exp: 0 }); throw new Err('auth'); }
  if (r.status === 403 && /storageQuotaExceeded/.test(await r.text().catch(() => ''))) throw new Err('full');
  throw new Err(r.status === 404 || r.status === 410 ? 'gone' : r.status === 409 ? 'dup' : 'drive');
}
export const setMail = m => put({ mail: m });
export async function who() { const m = (await (await call(API + 'about?fields=user(emailAddress)')).json()).user?.emailAddress; if (m) put({ mail: m }); return m; }

// ---------- Fichiers
export async function files() {
  const out = []; let page = '';
  do { const j = await (await call(`${API}files?${new URLSearchParams({ spaces: 'appDataFolder', pageSize: '1000', fields: 'nextPageToken,files(id,name,createdTime,appProperties)', ...(page && { pageToken: page }) })}`)).json(); out.push(...(j.files || [])); page = j.nextPageToken; } while (page);
  return out;
}
const push = async (id, meta, type, blob) => {
  const b = 'sp' + rnd(20), body = new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(id ? meta : { ...meta, parents: ['appDataFolder'] })}\r\n--${b}\r\nContent-Type: ${type}\r\n\r\n`, blob, `\r\n--${b}--`]);
  return (await call(`${UP}${id ? '/' + id : ''}?uploadType=multipart&fields=id`, { method: id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + b }, body })).json();
};
const del = id => call(API + 'files/' + encodeURIComponent(id), { method: 'DELETE' }).catch(e => { if (e.code !== 'gone') throw e; });
const get = id => call(`${API}files/${encodeURIComponent(id)}?alt=media`);
export const text = async id => (await get(id)).text();
const P = f => f.appProperties || {};
// Sauvegardes disponibles, la plus récente d'abord
export const saves = l => l.filter(f => P(f).k === 'data' && +P(f).t > 0).map(f => ({ id: f.id, day: P(f).day, dev: P(f).dev, nom: P(f).nom || 'Appareil', t: +P(f).t, a: +P(f).a || 0, mine: P(f).dev === D.dev })).sort((a, b) => b.t - a.t);
// À effacer : ce que cet appareil a envoyé au-delà de ses derniers jours, et ses photos retirées depuis plus d'une semaine
export function stale(l, dev, used, now = Date.now()) {
  const old = l.filter(f => P(f).k === 'data' && P(f).dev === dev).sort((a, b) => P(a).day < P(b).day ? 1 : -1).slice(DAYS);
  return [...old, ...l.filter(f => P(f).k === 'photo' && P(f).dev === dev && !used.has(P(f).ph) && now - Date.parse(f.createdTime) > WEEK)];
}
/* Envoie les données, puis les photos qui manquent, et reprend du Drive celles qui manquent ici.
   o : txt (état), n (activités), day, nom, ids (photos utilisées), has(id), read(id), write(id, blob) */
async function run(o) {
  const l = await files(), mine = l.find(f => P(f).k === 'data' && P(f).dev === D.dev && P(f).day === o.day), sig = sign(o.txt);
  if (!mine || D.sig !== sig || !D.last) {
    const meta = { name: `donnees-${D.dev}-${o.day}.json`, appProperties: { k: 'data', dev: D.dev, day: o.day, nom: o.nom, t: String(Date.now()), a: String(o.n) } };
    await push(mine?.id, meta, 'application/json', new Blob([o.txt])); put({ last: Date.now(), sig: '' });
  }
  const there = new Map(l.filter(f => P(f).k === 'photo').map(f => [P(f).ph, f.id])); let got = 0;
  for (const id of new Set(o.ids)) {
    const b = await o.read(id).catch(() => null);
    if (b && !there.has(id)) await push('', { name: `photo-${id}.jpg`, appProperties: { k: 'photo', dev: D.dev, ph: id } }, 'image/jpeg', b);
    else if (!b && there.has(id)) { const x = await (await get(there.get(id))).blob(); await o.write(id, new Blob([x], { type: 'image/jpeg' })); got++; }
  }
  for (const f of stale(l, D.dev, new Set(o.ids))) await del(f.id);
  put({ sig, last: Date.now(), again: false }); return { got };
}
let going = null;
export const busy = () => !!going;
export const sync = o => going ||= (navigator.locks ? navigator.locks.request('sportpagnan-drive', () => run(o)) : run(o)).finally(() => { going = null; });
export const dirty = txt => read().sig !== sign(txt);
// Oublie le compte sur cet appareil. Les sauvegardes restent dans Drive.
export async function off(f = 'on') {
  const t = read().tok, dev = D.dev;
  if (D[f === 'on' ? 'cal' : 'on']) return put(f === 'on' ? { on: false, sig: '', last: 0 } : { cal: false }); // l'autre fonction garde la connexion
  try { box.set(KEY, JSON.stringify({ dev })); } catch {}
  if (t) await fetch('https://oauth2.googleapis.com/revoke', { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ token: t }) }).catch(() => {});
}
export async function wipe() { for (const f of await files()) await del(f.id); put({ sig: '', last: 0 }); }
// Une connexion discrète quitte l'appli un instant : seulement avec du réseau, une fois par demi-journée, et jamais sur iPhone
export const canQuiet = (f = 'on', gap = 12 * 36e5) => has(f) && !live(f) && !D.again && !!D.mail && Date.now() - (D.silentAt || 0) > gap && navigator.onLine && !IOS;
export const IOS = /iPhone|iPad|iPod/.test(globalThis.navigator?.userAgent || '') || (globalThis.navigator?.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const net = () => fetch('https://accounts.google.com/generate_204', { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(1500) }).then(() => true, () => false);
