// Écrans de la sauvegarde Google Drive. Rien ne s'affiche tant que CLIENT est vide dans drive.js.
// x : ce que l'appli prête (voir driveUI dans app.js), pour garder ce module à part
import * as DR from './drive.js';

export const nomOf = (ua = navigator.userAgent) => /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) || DR.IOS ? 'iPad' : /Android/.test(ua) ? 'Android' : 'Ordinateur';
export const ERR = { net: 'Pas de réseau. Réessaie quand tu en as.', auth: 'La connexion à Google a expiré. Reconnecte-toi.', full: 'Ton espace Google est plein. Libère de la place, puis réessaie.', gone: 'Cette sauvegarde n’existe plus.', drive: 'Google Drive ne répond pas bien. Réessaie plus tard.', access_denied: 'Connexion annulée. Rien n’a été envoyé.', scope: 'Il manque ton accord pour le dossier de l’appli. Reconnecte-toi et accepte-le.', state: 'La connexion à Google n’a pas abouti. Réessaie.' };
export function driveUI(x) {
  const { head, btn, ic, esc, pl, when, open, close, toast, toastIn, redraw } = x;
  let err = '', list = null, timer = 0, wait = false;
  const say = e => ERR[e?.code || e] || ERR.drive;
  const paint = () => { const b = document.getElementById('drv'); if (b) b.innerHTML = inner(); redraw(mgSheet); };
  const last = () => DR.on() ? DR.state().last || 0 : 0;
  const status = () => DR.busy() ? 'Envoi en cours…' : err ? err : DR.state().again && !DR.live() ? 'Google demande de te reconnecter.' : !last() ? 'Pas encore de sauvegarde.' : `Dernière sauvegarde : ${when(last())}.${DR.dirty(x.pack()) ? ' Des changements restent à envoyer.' : ''}`;
  const inner = () => DR.on() ? `<h3>Google Drive</h3><p class="sub">${status()}</p>${btn('drMg', 'Gérer la sauvegarde Google Drive', 'soft')}` : `<h3>Google Drive</h3><p class="sub">Une sauvegarde qui se fait toute seule, photos comprises.</p>${btn('drAsk', 'Connecter Google Drive', 'soft')}`;
  const box = () => DR.CLIENT ? `<div id="drv" class="stack">${inner()}</div>` : '';
  const ios = () => DR.IOS ? '<p class="sub">Pas encore essayé sur iPhone. Si la connexion échoue, garde la sauvegarde par fichier dans iCloud Drive.</p>' : '';
  const askSheet = () => head('Connecter Google Drive') + `<p>Tes activités, tes mesures (poids et fréquence cardiaque compris), tes réglages et tes photos seront copiés dans ton Google Drive.</p><ul class="how" style="list-style:disc"><li>La copie va dans un dossier réservé à l’appli. Il n’apparaît pas parmi tes fichiers.</li><li>L’appli ne peut pas voir le reste de ton Drive.</li><li>Personne d’autre que toi n’y a accès, pas même l’éditeur.</li><li>Tu peux tout arrêter ou tout effacer quand tu veux.</li></ul>${ios()}<p class="sub" id="zn"></p><div class="bar">${btn('close', 'Annuler', 'soft')}${btn('drOn', 'Continuer avec Google', 'main')}</div>`;
  const mgSheet = () => head('Google Drive') + `${DR.state().mail ? `<p>${esc(DR.state().mail)}</p>` : ''}<p class="sub">${status()}</p><p class="sub">L’envoi se fait après tes séances. La connexion à Google expire au bout d’une heure : l’appli la renouvelle à l’ouverture${DR.IOS ? ', ou te propose de le faire' : ', ce qui peut afficher Google un court instant'}.</p>${ios()}<p class="sub" id="zn"></p>
    <div class="stack">${btn('drNow', DR.live() ? 'Sauvegarder maintenant' : 'Se reconnecter et sauvegarder', 'main', DR.busy() ? 'disabled' : '')}${btn('drList', 'Reprendre une sauvegarde', 'soft')}${btn('drOff', 'Déconnecter', 'soft')}${btn('drWipe', 'Effacer mes sauvegardes de Google Drive', 'soft')}</div>`;
  const listSheet = () => head('Sauvegardes Google Drive') + (wait ? '<p>Lecture de ton Drive…</p>' : !list?.length ? `<p>${list ? 'Aucune sauvegarde Sportpagnan sur ce compte Google.' : 'Impossible de lire ton Drive pour l’instant.'}</p>` : `<ul class="ags">${list.map((s, i) => `<li class="ag"><button data-a="drPick" data-i="${i}"><span><b>${when(s.t)}</b><span>${esc(s.nom)}${s.mine ? ', cet appareil' : ''}, ${pl(s.a, 'activité')}</span></span>${ic('right')}</button></li>`).join('')}</ul>`) + '<p class="sub" id="zn"></p>';
  const wipeSheet = () => head('Effacer de Google Drive ?') + `<p>Toutes les sauvegardes Sportpagnan de ce compte seront effacées, y compris celles de tes autres appareils. Ce qui est sur ce téléphone ne bouge pas.</p><p class="sub" id="zn"></p><div class="bar">${btn('drMg', 'Annuler', 'soft')}${btn('drWipeOk', 'Tout effacer', 'main')}</div>`;

  async function send(loud) {
    if (!DR.live()) { if (loud) DR.login({ back: 'reglages-donnees' }); return; }
    if (!x.ready()) return;
    err = ''; if (!DR.state().mail) DR.who().catch(() => {}); const p = DR.sync({ txt: x.pack(), n: x.count(), day: x.day(), nom: nomOf(), ids: x.photoIds(), read: x.photo, write: x.putPhoto }); paint();
    try { const r = await p; if (loud) toast('Sauvegardé dans Google Drive.'); if (r.got) x.render(); } catch (e) { err = say(e); if (loud) toast(err); }
    paint();
  }
  const later = (ms = 15000) => { if (!DR.on()) return; clearTimeout(timer); timer = setTimeout(() => { if (x.calm() && DR.live() && DR.dirty(x.pack())) send(); }, ms); };
  async function load() { wait = true; list = null; open(listSheet); try { list = DR.saves(await DR.files()); } catch (e) { toast(say(e)); } wait = false; redraw(listSheet); }
  async function quiet() {
    if (!x.idle() || !DR.canQuiet() || !DR.dirty(x.pack())) return; let touched = false; const t = () => { touched = true; }; addEventListener('pointerdown', t, { once: true });
    const ok = await DR.net(); removeEventListener('pointerdown', t); if (ok && !touched && x.idle() && DR.canQuiet()) DR.login({ silent: true, back: x.here() });
  }
  // À appeler avant le premier affichage : lit le retour de Google
  const land = DR.landing();
  async function boot() {
    if (!DR.CLIENT) return;
    if (land?.f === 'cal' && !land.quiet) { later(4000); } // la réponse est pour l'agenda, voir agenda-sync.js
    else if (land?.err) { if (!land.quiet) { err = say(land.err); toast(err); } }
    else if (land?.ok && !land.quiet) {
      DR.who().catch(() => {}).then(paint);
      if (!x.ready()) return load(); // premier lancement : on vient chercher ses données
      let l = []; try { if (land.first) l = DR.saves(await DR.files()); } catch {}
      if (!x.count() && l.length) { list = l; wait = false; open(listSheet); } else { await send(true); if (!err && l.some(s => !s.mine)) toast('Connecté. Tes sauvegardes d’avant sont dans Réglages, Google Drive.'); }
    } else if (land?.ok) send(); else if (DR.live()) later(4000); else quiet();
    let hid = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) { hid = Date.now(); if (x.calm() && DR.live() && DR.dirty(x.pack())) send(); } else if (Date.now() - hid > 18e5) quiet(); });
  }
  const acts = {
    drAsk: () => open(askSheet), drMg: () => open(mgSheet), drOn: () => navigator.onLine ? DR.login({ back: x.ready() ? 'reglages-donnees' : '' }) : toastIn(ERR.net),
    drNow: () => navigator.onLine ? send(true) : toastIn(ERR.net), drGo: () => send(true), drList: () => DR.live() ? load() : navigator.onLine ? DR.login({ back: 'reglages-donnees' }) : toastIn(ERR.net),
    drPick: async d => { const s = list[+d.i]; toastIn('Téléchargement…'); let o; try { o = JSON.parse(await DR.text(s.id)); } catch (e) { return toastIn(e.code ? say(e) : 'Cette sauvegarde est illisible.'); } x.restore(o, `la sauvegarde du ${when(s.t)}`); },
    drOff: async () => { await DR.off(); err = ''; close(); x.render(); toast('Google Drive déconnecté. Tes sauvegardes y restent.'); },
    drWipe: () => DR.live() ? open(wipeSheet) : navigator.onLine ? DR.login({ back: 'reglages-donnees' }) : toastIn(ERR.net),
    drWipeOk: async () => { toastIn('Effacement…'); try { await DR.wipe(); await DR.off(); close(); x.render(); toast('Sauvegardes effacées de Google Drive, et compte déconnecté.'); } catch (e) { toastIn(say(e)); } },
  };
  // Accueil : seulement quand l'envoi automatique est bloqué depuis une semaine
  const note = () => DR.on() && !DR.live() && Date.now() - last() > (DR.state().again ? 864e5 : DR.WEEK) && DR.dirty(x.pack()) ? { ic: `<i class="sp rec">${ic('dl')}</i>`, t: 'Google Drive attend ton accord', s: 'Un appui pour envoyer tes dernières activités', a: 'drGo', d: '' } : null;
  const welcome = () => DR.CLIENT ? btn('drAsk', 'Retrouver mes données sur Google Drive', 'soft') : '';
  return { box, note, welcome, acts, boot, later, last, land };
}
