// « Un truc cloche ? » : la personne écrit une phrase, l'appli ajoute de quoi comprendre, et le tout part par le partage du téléphone. Rien n'est envoyé tout seul.
// Importé en premier dans app.js, pour noter aussi une erreur du démarrage. Jamais de données de l'appli ici : ni séance, ni santé, ni prénom, ni adresse après le nom de l'écran.
const W = globalThis.window, K = 'sportpagnan.err';

// ---------- Ce qui est ajouté au message
// Le texte d'une erreur n'est jamais recopié : le navigateur y cite parfois une saisie, avec ou sans guillemets. On n'écrit que des mots choisis ici, et l'endroit du code suffit pour retrouver le reste.
const NOMS = /^(Type|Reference|Range|Syntax|URI|QuotaExceeded|InvalidState|InvalidAccess|NotFound|NotSupported|Security|Network|Timeout|Unknown|Data|DataClone|Constraint|TransactionInactive|Version|Encoding|Operation)Error$/;
const GENRES = [[/quota/i, 'mémoire du navigateur pleine'], [/JSON/, 'JSON illisible'], [/(fetch|Load failed|dynamically imported|Importing a module)/, 'fichier non chargé'], [/(call stack|too much recursion)/, 'boucle sans fin'], [/^Invalid (time value|date)|date value/i, 'date invalide'],
  [/^Cannot (read|set) propert|^(undefined|null) is not an object|^can't access property|^Cannot destructure|is (undefined|null)$/, 'valeur absente'], [/is not a function/, 'fonction absente'], [/(is not defined$|^Can't find variable|before initialization)/, 'nom inconnu'], [/iterable/, 'liste attendue']];
export function propre(e) {
  const nom = NOMS.test(e?.name) ? e.name : 'Erreur', m = `${e?.name} ${e?.message ?? ''}`, g = GENRES.find(([r]) => r.test(String(e?.message ?? '')) || r === GENRES[0][0] && r.test(m));
  return g ? `${nom} : ${g[1]}` : nom;
}
// Les quatre premiers endroits du code, sans l'adresse du site
export const lieux = st => [...String(st || '').matchAll(/\/([\w-]+\.js)(?:\?[^\s:)]*)?:(\d+):(\d+)/g)].filter(m => m[1] !== 'signaler.js').slice(0, 4).map(m => `${m[1]}:${m[2]}:${m[3]}`).join(' < ');
// Ce qui n'est pas une panne : partage annulé, son bloqué, extension du navigateur
export const bruit = (e, stack = '') => !e || /^(AbortError|NotAllowedError)$/.test(e.name) || /ResizeObserver loop|^Script error/.test(e.message || e) || /(chrome|moz|safari-web)-extension:/.test(stack + (e.stack || ''));
export function appareil(ua, o = {}) {
  const v = r => ua.match(r)?.[1]?.replace(/_/g, '.').replace(/(\.0)+$/, ''), ios = /iPhone|iPad|iPod/.exec(ua)?.[0] || (o.tactile && /Macintosh/.test(ua) ? 'iPad' : '');
  const sys = ios ? `${ios}${ios === 'iPad' || !v(/OS (\d+[_\d]*) like/) ? '' : `, iOS ${v(/OS (\d+[_\d]*) like/)}`}` : /Android/.test(ua) ? `Android${o.version ? ` ${o.version.replace(/(\.0)+$/, '')}` : /Android 10; K\)/.test(ua) ? '' : ` ${v(/Android (\d+[.\d]*)/) || ''}`.trimEnd()}` : /Windows/.test(ua) ? 'Windows' : /Macintosh/.test(ua) ? 'Mac' : /Linux|CrOS/.test(ua) ? 'Linux' : 'Appareil inconnu';
  const nav = [['Samsung Internet', /SamsungBrowser\/(\d+)/], ['Edge', /Edg\w*\/(\d+)/], ['Opera', /OPR\/(\d+)/], ['Firefox', /(?:Firefox|FxiOS)\/(\d+)/], ['Chrome', /(?:Chrome|CriOS)\/(\d+)/], ['Safari', /Version\/(\d+[.\d]*).*Safari/]].find(([, r]) => r.test(ua));
  return [sys, o.modele, nav && `${nav[0]} ${v(nav[1])}`, o.l && `${o.l} × ${o.h}`, o.installee ? 'appli installée' : 'dans le navigateur'].filter(Boolean).join(', ');
}
const ECRANS = { aujourdhui: 'Aujourd’hui', planning: 'Calendrier', live: 'Séance en cours', guide: 'Séance guidée en cours', fin: 'Fin de séance', seance: 'Fiche d’une séance de muscu', edit: 'Fiche d’une séance de muscu', sport: 'Fiche d’une séance', modif: 'Fiche d’une séance', seances: 'Séances', exos: 'Exercices', exo: 'Fiche d’un exercice', bilan: 'Bilan d’une séance', historique: 'Journal', ajout: 'Lien reçu', progres: 'Progrès', retro: 'Rétrospective', mosaique: 'Mosaïque de l’année', suivi: 'Photos de suivi', annee: 'Bilan de l’année', defi: 'Défi', rdv: 'Invitation ou réponse d’un ami', objectifs: 'Objectifs et défis', figures: 'Figures', figure: 'Figure', mesure: 'Une mesure', corps: 'Poids et mensurations', records: 'Records', muscles: 'Muscles', programmes: 'Programmes', eau: 'Hydratation', programme: 'Un programme', etape: 'Une semaine de programme', forme: 'Forme', semaine: 'Bilan de la semaine', mois: 'Bilan du mois', reglages: 'Profil et réglages', profil: 'Profil et réglages' };
// Nom de l'écran seulement, jamais ce qui suit dans l'adresse
export const ecran = h => { const r = String(h || '').replace(/^#/, '').split('-')[0]; return !r ? ECRANS.aujourdhui : Object.hasOwn(ECRANS, r) ? ECRANS[r] : 'Autre'; };
export const message = (texte, lignes) => [`Un truc cloche dans Sportpagnan${texte.trim() ? ` :\n${texte.trim()}` : '.'}`, lignes.map(([n, v]) => `${n} : ${v}`).join('\n')].filter(Boolean).join('\n\n');

// ---------- Dernière erreur : notée sans rien afficher, gardée le temps que l'appli est ouverte
// bouton : le nom écrit dans le code (data-a ou data-c) de ce qui vient d'être touché, jamais son texte
let der = null, clic = 0, bouton = '', rate = () => {}; const mem = () => { try { return W.sessionStorage; } catch { return null; } };
export function note(e, stack = '') {
  try {
    if (bruit(e, stack)) return; const m = propre(e), l = lieux(String(e?.stack || stack).replace(String(e?.message || '\n'), '')), t = Date.now();
    if (der?.m === m && der.l === l && t - der.t < 5000) return; // une erreur qui se répète à chaque tic de l'horloge ne remplit rien
    der = { m, l, t, r: ecran(W.location.hash), b: t - clic < 2000 ? bouton : '' }; mem()?.setItem(K, JSON.stringify(der)); return true;
  } catch {} // noter une erreur ne doit jamais en créer une autre
}
const derniere = () => { try { der ||= JSON.parse(mem()?.getItem(K) || 'null'); } catch {} return der && Date.now() - der.t < 864e5 && typeof der.m === 'string' ? der : null; };
const age = t => { const m = Math.floor((Date.now() - t) / 6e4); return m < 1 ? 'à l’instant' : m < 60 ? `il y a ${m} min` : `il y a ${Math.floor(m / 60)} h`; };
const errTxt = () => { const e = derniere(); return e ? `${e.m}${e.l ? ` (${e.l})` : ''}${e.b ? `, bouton « ${e.b} »` : ''}, ${age(e.t)}, écran ${e.r}` : ''; };
let vu = ''; // dernier écran avant les réglages : c'est de lui qu'on vient se plaindre
const regarde = () => { const r = ecran(W.location.hash); if (r !== ECRANS.reglages) vu = r; };
const plante = (boutons, p, t = 'Cet écran ne s’affiche pas') => `<section class="sgx"><h1>${t}</h1><p>C’est un défaut de l’appli. ${p}</p><div class="stack">${boutons}</div></section>`;
// Un bouton qui plante : la personne doit savoir que son geste n'a peut-être rien enregistré
if (W?.document) {
  regarde(); W.addEventListener('hashchange', regarde);
  W.addEventListener('error', e => { if (e.message !== undefined) { const f = `${e.filename || ''}:${e.lineno}:${e.colno}`, x = e.error || { name: 'Error', message: e.message }; const neuve = note(x, f); if (!bruit(x, f)) { secours(); if (neuve && Date.now() - clic < 500) rate(); } } });
  const touche = e => { const d = e.target.closest?.('[data-a],[data-c]')?.dataset; clic = Date.now(); bouton = d?.a || d?.c || ''; }; W.addEventListener('click', touche, true); W.addEventListener('change', touche, true);
  W.addEventListener('unhandledrejection', e => note(e.reason));
}
// L'appli n'a rien pu afficher du tout : une page simple, qui ne dépend de rien d'autre
let aide = false;
function secours() {
  const m = document.querySelector('main'); if (aide || !m || m.firstChild) return; aide = true;
  setTimeout(() => {
    if (m.firstChild) return; const b = (k, n, c) => `<button class="btn ${c}" data-sg="${k}">${n}</button>`; m.innerHTML = plante(b('r', 'Réessayer', 'main') + b('c', 'Copier un message d’alerte', 'soft'), 'Ne la désinstalle pas et n’efface pas les données du navigateur : tes séances y sont.', 'L’appli ne s’ouvre pas') + '<p class="sub" role="status"></p>';
    m.onclick = async e => { const k = e.target.dataset?.sg; if (k === 'r') W.location.reload(); if (k === 'c') { const t = message('L’appli ne s’ouvre pas.', [['Appareil', ici()], ['Dernière erreur', errTxt()]]); try { await navigator.clipboard.writeText(t); m.lastChild.textContent = 'Copié. Colle-le à la personne qui t’a donné l’appli.'; } catch { m.lastChild.textContent = t; } } };
  }, 1500);
}
let hw = {}; // modèle et version d'Android, que Chrome ne donne que sur demande
const ici = () => appareil(navigator.userAgent, { ...hw, tactile: navigator.maxTouchPoints > 1, l: W.innerWidth, h: W.innerHeight, installee: matchMedia('(display-mode:standalone)').matches || !!navigator.standalone });

// ---------- Écrans. x : ce que l'appli prête (voir signalerUI dans app.js)
export function signalerUI(x) {
  const { btn, ic, esc, head, open, close, toast, toastIn, redraw, sheet } = x;
  const D = { t: '', off: new Set(), ph: null, url: '' }; let env = false;
  const recente = () => { const e = derniere(); return e && Date.now() - e.t < 6e5 && e; };
  const infos = () => [['Écran', recente()?.r || vu || ECRANS.reglages], ['Version', `${x.version() || 'inconnue'}${x.DEMO ? ', mode démo' : ''}`], ['Appareil', ici()], ['Dernière erreur', errTxt()]].filter(([, v]) => v);
  const txt = () => message(D.t, infos().filter(([n]) => !D.off.has(n)));
  const feuille = () => head('Un truc cloche ?') + `<p class="sub">Raconte-le, puis envoie-le à la personne qui t’a donné l’appli.</p><label class="fld">Ce qui s’est passé, en une phrase<textarea id="sgt" rows="3" maxlength="1000" placeholder="J’ai touché Terminer et rien n’a bougé">${esc(D.t)}</textarea></label>
    ${D.url ? `<div class="sgp"><img src="${D.url}" alt="Capture ajoutée"><p class="sub">Tout ce qu’on voit dessus sera envoyé.</p><button class="lk" data-a="sgNoPh">Retirer</button></div>` : `<label class="btn soft">${ic('cam')}<span>Ajouter une capture</span><input type="file" class="vh" id="sgf" accept="image/*"></label>`}
    <div class="sgi"><p class="sub">Ajouté au message. Touche une ligne pour la retirer.</p>${infos().map(([n, v]) => `<button data-a="sgOff" data-k="${n}" aria-pressed="${!D.off.has(n)}"><span class="ck">${ic('check')}</span><span><b>${n}</b><span>${esc(v)}</span></span></button>`).join('')}</div>
    <p class="sub">Rien d’autre : ni tes séances, ni ta santé, ni ton prénom.</p><p class="sub" id="zn"></p><div class="bar">${W.navigator.share ? btn('sgCopy', 'Copier', 'soft') + btn('sgGo', `${ic('share')}Envoyer`, 'main') : btn('sgCopy', 'Copier le message', 'main')}</div>`;
  const vide = () => { der = null; try { mem()?.removeItem(K); } catch {} if (D.url) URL.revokeObjectURL(D.url); Object.assign(D, { t: '', ph: null, url: '' }); D.off.clear(); };
  const rien = () => { if (D.t.trim() || D.ph || (recente() && !D.off.has('Dernière erreur'))) return false; toastIn('Écris au moins quelques mots, ou ajoute une capture.'); sheet.querySelector('#sgt')?.focus({ preventScroll: true }); return true; };
  // La copie marche partout ; si même elle échoue, le message s'affiche pour être copié à la main
  const copie = async (dit = D.ph ? 'Message copié. Colle-le, puis ajoute ta capture à côté.' : 'Message copié. Colle-le dans une conversation avec la personne qui t’a donné l’appli.') => { const t = txt(); try { await navigator.clipboard.writeText(t); toastIn(dit); } catch { open(() => head('Message à copier') + `<label class="fld">Touche le texte pour le copier<textarea rows="12" readonly>${esc(t)}</textarea></label>`); } };
  document.addEventListener('input', e => { if (e.target.id === 'sgt') D.t = e.target.value; });
  document.addEventListener('change', async e => {
    if (e.target.id !== 'sgf' || !e.target.files[0]) return;
    try { const b = await x.reduit(e.target.files[0]); if (D.url) URL.revokeObjectURL(D.url); D.ph = new File([b], 'capture.jpg', { type: 'image/jpeg' }); D.url = URL.createObjectURL(b); redraw(feuille); } catch { toastIn('Cette image ne s’ouvre pas. Essaie avec une autre.'); }
  });
  const acts = {
    sgOpen: () => {
      open(feuille); x.version();
      // Version et modèle arrivent un instant plus tard : l'écran se complète, sauf si la personne écrit déjà
      (navigator.userAgentData?.getHighEntropyValues?.(['model', 'platformVersion']) || Promise.resolve({})).then(h => { hw = { modele: h.model || '', version: h.platformVersion || '' }; }).catch(() => {}).then(() => setTimeout(() => { if (!sheet.contains(document.activeElement) || document.activeElement.id !== 'sgt') redraw(feuille); }, 150));
    },
    sgOff: d => { if (!D.off.delete(d.k)) D.off.add(d.k); redraw(feuille); },
    sgNoPh: () => { if (D.url) URL.revokeObjectURL(D.url); D.ph = null; D.url = ''; redraw(feuille); },
    sgCopy: () => rien() || copie(),
    sgGo: async () => {
      if (env || rien()) return; const f = D.ph && { files: [D.ph], text: txt() }, avec = f && navigator.canShare?.(f); env = true;
      try { await navigator.share(avec ? f : { text: txt() }); } catch (e) { if (e.name !== 'AbortError') await copie('Le partage n’a pas marché. Le message est copié : colle-le dans une conversation.'); return; } finally { env = false; }
      if (D.ph && !avec) return toastIn('Ton téléphone n’envoie pas la capture avec le message. Ajoute-la dans la conversation.');
      const t = txt(); vide(); close(); toast(avec ? 'Si le texte n’est pas parti avec la capture, copie-le.' : 'Merci.', avec ? '<button data-a="sgTxt">Copier</button>' : ''); garde = t;
    },
    sgTxt: async () => { try { await navigator.clipboard.writeText(garde); toast('Message copié.'); } catch { toast('La copie n’a pas marché.'); } },
    sgRe: () => W.location.reload(),
  };
  let garde = '';
  rate = () => sheet.open ? toastIn('Ça n’a pas marché. Vérifie ce que tu viens de faire.') : toast('Ça n’a pas marché. Vérifie ce que tu viens de faire.', '<button data-a="sgOpen">Prévenir</button>');
  return {
    acts, lien: () => `<button class="lk" data-a="sgOpen">Un truc cloche dans l’appli ?</button>`,
    // Dessine un écran ; s'il plante, une page le dit et propose de quoi sortir
    tente: f => { try { return f(); } catch (e) { note(e); const r = ecran(W.location.hash) === ECRANS.aujourdhui; const sortie = btn('go', r ? 'Ouvrir les réglages' : 'Revenir à l’accueil', 'soft', `data-to="${r ? 'reglages' : 'aujourdhui'}"`);
      // Si le navigateur n'enregistre rien, recharger perdrait tout : on propose de sauvegarder à la place
      return x.durable() ? plante(btn('sgOpen', 'Prévenir', 'main') + btn('sgRe', 'Réessayer', 'soft') + sortie, 'Tes données sont toujours sur ce téléphone.') : plante(btn('export', 'Sauvegarder mes données', 'main') + btn('sgOpen', 'Prévenir', 'soft') + sortie, 'En plus, ce navigateur n’enregistre plus rien : sauvegarde tes données avant de fermer.'); } },
    // Un graphique qui plante ne doit pas emporter la page
    sur: f => { try { f(); } catch (e) { note(e); } },
  };
}
