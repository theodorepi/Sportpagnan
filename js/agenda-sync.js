// Synchro à sens unique du planning vers un agenda « Sportpagnan » à part, dans le Google Agenda de la personne. Sans serveur.
// Dort comme la sauvegarde Drive tant que CLIENT est vide dans drive.js. L'appli ne voit que l'agenda qu'elle a créé.
// L'identifiant de l'agenda est dans S.set.gcal (il suit les sauvegardes), ce qui a été envoyé est propre à l'appareil.
import * as DR from './drive.js';
import { box as mem } from './mode.js';
import { addDays } from './logic.js';
import { ALARMS, len, local, okH, zone } from './agenda.js';

const KEY = 'sportpagnan.agenda', API = 'https://www.googleapis.com/calendar/v3/calendars';
export const AHEAD = 60; // jours envoyés à l'avance
// Google n'accepte que 0-9 et a-v : l'identifiant de la séance est écrit en hexadécimal
export const evId = id => 'sp' + [...new TextEncoder().encode(id)].map(b => b.toString(16).padStart(2, '0')).join('');
export function body(i, alarm, tz = zone()) {
  const t = okH(i.h);
  return { summary: i.name, description: i.desc || '', location: i.place || '', status: 'confirmed',
    start: t ? { dateTime: local(i.date, i.h), timeZone: tz } : { date: i.date }, end: t ? { dateTime: local(i.date, i.h, len(i)), timeZone: tz } : { date: addDays(i.date, 1) },
    reminders: { useDefault: false, overrides: alarm ? [{ method: 'popup', minutes: t ? alarm : 360 }] : [] } };
}
/* Ce qu'il faut envoyer ou retirer.
   todo : séances à venir, non faites, forme d'agenda. ids : toutes celles qui existent encore. sent : { id: { d, s } } déjà envoyées.
   Une séance faite ou passée reste dans l'agenda, une séance retirée du planning en part. */
export function diff(todo, ids, sent, today, alarm, tz) {
  const end = addDays(today, AHEAD), put = [], del = Object.keys(sent).filter(id => !ids.has(id));
  for (const i of todo) { const was = sent[i.id]; if (!was && (i.date < today || i.date > end) || was && i.date < today && was.d === i.date) continue; const b = body(i, alarm, tz), s = DR.sign(JSON.stringify(b)); if (was?.s !== s) put.push({ id: i.id, d: i.date, b, s, was: !!was }); }
  return { put, del };
}

export function agendaSync(x) {
  const { head, btn, chips, esc, pl, open, close, toast, toastIn, redraw, conf } = x;
  let err = '', going = null, timer = 0;
  const read = () => { let o; try { o = JSON.parse(mem.get(KEY)); } catch {} return o && o.cal === conf().gcal ? o : { cal: conf().gcal || '', sent: {}, last: 0 }; };
  const write = o => { try { mem.set(KEY, JSON.stringify(o)); } catch {} };
  const on = () => DR.has('cal'), al = () => conf().agAl ?? 60;
  const todo = () => { const m = read(); return { m, ...diff(x.todo(), x.ids(), m.sent, x.day(), al()) }; };
  const left = () => { const t = todo(); return t.put.length + t.del.length; };
  const ERR = { net: 'Pas de réseau. L’envoi reprendra quand tu en auras.', auth: 'Google demande de te reconnecter.', gone: 'L’agenda Sportpagnan a été supprimé de Google. Reconnecte-le pour le recréer.', scope: 'Il manque ton accord pour créer l’agenda. Reconnecte-toi et accepte-le.', access_denied: 'Connexion annulée. Rien n’a été envoyé.', state: 'La connexion à Google n’a pas abouti. Réessaie.' };
  const say = e => ERR[e?.code || e] || 'Google Agenda ne répond pas bien. Réessaie plus tard.';
  const status = () => { if (going) return 'Envoi en cours…'; if (err) return err; const n = left(); return n ? `${pl(n, 'changement')} à envoyer.` : 'Ton agenda est à jour.'; };
  const inner = () => `<h3>Google Agenda</h3><p class="sub">${on() ? status() : 'Tes séances prévues y apparaissent, avec un rappel, et suivent tes changements.'}</p>${on() ? btn('gaMg', 'Gérer la synchro de l’agenda', 'soft') : btn('gaAsk', 'Connecter Google Agenda', 'soft')}`;
  const box = () => DR.CLIENT ? `<div id="gab" class="stack">${inner()}</div>` : '';
  // Une ligne sous le planning, seulement si des changements attendent un geste
  const lineIn = () => on() && !DR.live('cal') && left() ? `<p class="note">Ton agenda Google n’a pas encore ${pl(left(), 'changement')}. <button class="lk" data-a="gaNow">Envoyer</button></p>` : on() && err ? `<p class="note">${err}</p>` : '';
  const line = () => DR.CLIENT ? `<div id="gal">${lineIn()}</div>` : '';
  const paint = () => { const a = document.getElementById('gab'), b = document.getElementById('gal'); if (a) a.innerHTML = inner(); if (b) b.innerHTML = lineIn(); redraw(mgSheet); };
  const opts = () => `<label class="fld">Heure des séances de muscu sans horaire<input type="time" id="gah" data-c="gaH" value="${esc(conf().agH ?? '18:00')}"></label><div class="fld">Rappel${chips('gaAl', String(al()), ALARMS)}</div>`;
  const askSheet = () => head('Connecter Google Agenda') + `<p>L’appli crée un agenda « Sportpagnan » à part et y met tes séances des ${AHEAD} prochains jours. Si tu en déplaces ou en retires une, l’agenda suit.</p><ul class="how" style="list-style:disc"><li>L’appli ne peut pas voir tes autres agendas.</li><li>Ce que tu changes dans Google Agenda ne revient pas dans l’appli.</li></ul>${opts()}<p class="sub" id="zn"></p><div class="bar">${btn('close', 'Annuler', 'soft')}${btn('gaOn', 'Continuer avec Google', 'main')}</div>`;
  const mgSheet = () => head('Google Agenda') + `<p class="sub">${status()}</p>${opts()}<p class="sub">L’envoi se fait quand l’appli est ouverte. La connexion à Google expire au bout d’une heure : l’appli la renouvelle à l’ouverture${DR.IOS ? ', ou te propose de le faire' : ' s’il reste des changements, ce qui peut afficher Google un court instant'}.</p><p class="sub" id="zn"></p><div class="stack">${btn('gaNow', DR.live('cal') ? 'Envoyer maintenant' : 'Se reconnecter et envoyer', 'main')}${btn('gaOff', 'Arrêter la synchro', 'soft')}</div>`;

  const req = (path, method, b) => DR.call(API + path, { method, ...(b && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }) }, 'cal');
  async function run() {
    if (!conf().gcal) { const c = await (await req('', 'POST', { summary: 'Sportpagnan', timeZone: zone() })).json(); conf().gcal = c.id; x.save(); }
    const { m, put, del } = todo(), at = `/${encodeURIComponent(m.cal)}/events`;
    const upd = p => req(`${at}/${evId(p.id)}`, 'PUT', p.b), add = p => req(at, 'POST', { id: evId(p.id), ...p.b });
    for (const p of put) {
      let r;
      // Déjà là sans qu'on le sache (autre appareil, séance retirée puis remise), ou effacée côté Google
      if (p.was) r = await upd(p).catch(e => { if (e.code === 'gone') return add(p); throw e; });
      else r = await add(p).catch(e => { if (e.code === 'dup') return upd(p); throw e; });
      if (!DR.state().mail) { const u = (await r.json()).creator?.email; if (u) DR.setMail(u); }
      m.sent[p.id] = { d: p.d, s: p.s }; write(m); // noté un par un : une coupure ne fait rien renvoyer
    }
    for (const id of del) { await req(`${at}/${evId(id)}`, 'DELETE').catch(e => { if (e.code !== 'gone') throw e; }); delete m.sent[id]; write(m); }
    for (const id in m.sent) if (m.sent[id].d < addDays(x.day(), -30)) delete m.sent[id];
    m.last = Date.now(); write(m); return put.length + del.length;
  }
  async function send(loud) {
    if (!on() || going) return; if (!DR.live('cal')) { if (loud) DR.login({ f: 'cal', back: 'planning' }); return; }
    err = ''; going = navigator.locks ? navigator.locks.request('sportpagnan-agenda', run) : run(); paint(); let n = 0;
    try { n = await going; if (loud) toast('Ton agenda est à jour.'); } catch (e) {
      if (e.code === 'gone') { conf().gcal = ''; await DR.off('cal'); x.save(); }
      err = say(e); if (loud || e.code === 'gone') toast(err);
    }
    going = null; paint(); if (n && !err && left()) later(500); // changé pendant l'envoi
  }
  const later = (ms = 3000) => { if (!on()) return; clearTimeout(timer); timer = setTimeout(() => { if (DR.live('cal') && x.calm() && left()) send(); else paint(); }, ms); };
  async function quiet() {
    const ok = () => x.idle() && DR.canQuiet('cal', 18e5) && left(); if (!ok()) return; let touched = false; const t = () => { touched = true; }; addEventListener('pointerdown', t, { once: true });
    const net = await DR.net(); removeEventListener('pointerdown', t); if (net && !touched && ok()) DR.login({ silent: true, f: 'cal', back: x.here() });
  }
  function boot(land) {
    if (!DR.CLIENT) return;
    if (land?.f === 'cal' && !land.quiet) { if (land.err) { err = say(land.err); toast(err); paint(); } else send(true); }
    else if (DR.live('cal')) later(1500); else if (!land) quiet();
    let hid = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) { hid = Date.now(); if (x.calm() && DR.live('cal') && left()) send(); } else if (Date.now() - hid > 3e5) quiet(); });
  }
  const acts = {
    gaAsk: () => open(askSheet), gaMg: () => open(mgSheet), gaOn: () => navigator.onLine ? DR.login({ f: 'cal', back: 'planning' }) : toastIn(ERR.net),
    gaNow: () => navigator.onLine ? send(true) : toast(ERR.net), gaAl: d => { conf().agAl = +d.v; x.save(); x.draw(); },
    gaOff: async () => { await DR.off('cal'); err = ''; close(); x.render(); toast('Synchro arrêtée. Tes séances déjà envoyées restent dans Google Agenda.'); },
  };
  return { on, box, line, acts, boot, later, K: { gaH: el => { conf().agH = okH(el.value) ? el.value : ''; } } };
}
