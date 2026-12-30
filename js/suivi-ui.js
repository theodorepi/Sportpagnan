// Écrans « Photos de suivi » (#suivi) et prise de vue (#suivi-photo). d : outils fournis par app.js. Rangement et calculs dans suivi.js
import * as SV from './suivi.js';
import * as PH from './photos.js';
import { DEMO } from './mode.js';

const P = { oeil: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', tourne: 'M4 10V8a2 2 0 0 1 2-2h11l-3-3M20 14v2a2 2 0 0 1-2 2H7l3 3', calque: 'M12 4 3 9l9 5 9-5zM3 14l9 5 9-5', galerie: 'M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 9v.01', tire: 'M9 8l-4 4 4 4M15 8l4 4-4 4' };
export function suiviUI(d) {
  const { ic, ico, btn, seg, head, esc, pl, nf, top, open, close, toast, render, route, uid, today, dcourt, revient, apres } = d;
  const pi = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`, nom = v => SV.VUES.find(x => x[0] === v)[1], $ = s => document.querySelector(s);
  let L = null, vue = '', montre = false, A = '', B = '', cut = 50, C = null, inc = false, partis = null, charge = null, panne = false, voulu = false;
  const urls = new Map(), oublie = () => { urls.forEach(u => URL.revokeObjectURL(u)); urls.clear(); };
  const url = async x => { if (!urls.has(x.id)) { const b = await SV.image(x); if (!urls.has(x.id)) urls.set(x.id, URL.createObjectURL(b)); } return urls.get(x.id); };
  const lit = () => charge ||= SV.liste().then(l => { L = l; panne = false; urls.forEach((u, id) => { if (!l.some(x => x.id === id)) { URL.revokeObjectURL(u); urls.delete(id); } }); }, () => { L = []; panne = true; }).finally(() => { charge = null; });
  const relit = async () => { if (charge) await charge; return lit(); }; // après un changement : une lecture commencée avant ne compte pas
  const n = () => L?.length || 0, mo = l => { const b = l.reduce((s, x) => s + (x.blob?.size || 0), 0); return b ? `${nf(Math.max(.1, b / 1e6), 1)}\u00a0Mo` : ''; };
  // Les images ne sont mises dans la page qu'une fois demandées
  const pose = box => box.querySelectorAll('img[data-sv]:not([src])').forEach(async i => { const x = L?.find(q => q.id === i.dataset.sv); try { i.src = await url(x); } catch { i.alt = 'Photo illisible'; } });
  const img = (x, cls = '') => `<img class="${cls}" data-sv="${x.id}" ${urls.has(x.id) ? `src="${urls.get(x.id)}"` : ''} alt="${nom(x.v)}, ${dcourt(x.d)}" draggable="false">`;

  // ---------- Comparer
  const quand = (x, l, a, nm) => `<label><span class="vh">${nm}</span>${l.length > 2 ? `<select data-c="${a}">${l.map(o => `<option value="${o.id}" ${o === x ? 'selected' : ''}>${dcourt(o.d)}</option>`).join('')}</select>` : `<b>${dcourt(x.d)}</b>`}</label>`;
  function compare() {
    if (!n()) return top('Photos de suivi', '', 'hist~corps') + (panne ? '<p>Tes photos ne peuvent pas être lues ici. Ce navigateur bloque peut-être le stockage.</p>' : `<section class="svi"><p>Une photo de temps en temps, au même endroit et à la même lumière. La précédente s’affiche en transparence pour te replacer.</p><p class="sub">Tes photos restent sur ce téléphone : jamais dans une image partagée, un lien ou une rétrospective. Pour ne pas les perdre avec lui, ajoute-les à une sauvegarde.</p></section><div class="bar">${btn('svCam', `${ic('cam')}Prendre une photo`, 'main')}</div>`);
    const l = L.filter(x => x.v === vue), p = SV.paire(L, vue, A, B); apres(() => pose(document));
    return top('Photos de suivi', ico('svList', 'list', 'Toutes les photos'), 'hist~corps') + seg('svVue', vue, SV.VUES) + (p.length ? `<div class="svs${montre ? ' vu' : ''}" style="--c:${cut}%">
      ${montre ? img(p.at(-1)) + (p[1] ? img(p[0], 'avt') + `<div class="svh" role="slider" tabindex="0" aria-label="Avant ou après" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${cut}">${pi('tire')}</div>` : '') : btn('svVoir', `${pi('oeil')}Afficher`, 'soft')}
      <div class="svd">${quand(p[0], l, 'svA', p[1] ? 'Avant' : 'Date')}${p[1] ? quand(p[1], l, 'svB', 'Après') : ''}</div></div>${p[1] ? '' : '<p class="sub">La prochaine se prendra par-dessus celle-ci, pour garder le même cadrage.</p>'}` : `<p class="sub svn">Pas encore de photo de ${nom(vue).toLowerCase()}.</p>`) + `<div class="bar">${btn('svCam', `${ic('cam')}Prendre une photo`, 'main')}</div>`;
  }
  const coupe = v => { cut = Math.round(Math.min(100, Math.max(0, v))); $('.svs')?.style.setProperty('--c', cut + '%'); $('.svh')?.setAttribute('aria-valuenow', cut); };
  // Pas de menu « Partager l'image » ou « Télécharger » en gardant le doigt sur une photo
  document.addEventListener('contextmenu', e => { if (e.target.closest?.('.svs,.svl,.svf')) e.preventDefault(); });
  document.addEventListener('keydown', e => { const k = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (k && e.target.matches?.('.svh')) { e.preventDefault(); coupe(cut + k); } });

  // ---------- Prendre une photo. C.m : cam (appareil photo), cadre (placer l'image), non (appareil photo refusé ou absent)
  const avant = () => L.filter(x => x.v === C.v).at(-1), stop = () => { if (!C) return; C.jeton = (C.jeton || 0) + 1; C.fin = 0; clearInterval(C.h); C.flux?.getTracks().forEach(t => t.stop()); C.flux = null; if (C.vid) C.vid.srcObject = null; };
  const quitte = () => { stop(); if (C?.src) URL.revokeObjectURL(C.src); C = null; };
  function camera() {
    if (!C) { const x = L.at(-1); C = { v: vue || 'f', m: 'cam', t: x?.m ?? 10, c: x?.c || 'user', ghost: true }; }
    apres(() => { pose(document); if (C?.m === 'cam') filme(); if (C?.m === 'cadre') place(); });
    const g = avant(), jour = C.d || today(), deja = C.m === 'cadre' && L.some(x => x.v === C.v && x.d === jour), mir = C.m === 'cam' && C.c === 'user' ? ' mir' : '';
    const file = (cls, t) => `<label class="${cls}" aria-label="Choisir une image">${pi('galerie')}${t}<input type="file" class="vh" accept="image/*" data-c="svFile"></label>`, calque = g ? `<button class="icb" data-a="svGhost" aria-label="Photo précédente en transparence" aria-pressed="${C.ghost}">${pi('calque')}</button>` : '<i></i>';
    return `<div class="svc"><header><h1 class="vh">Photo de suivi</h1>${ico('back', 'x', 'Fermer', 'data-to="suivi"')}${seg('svV', C.v, SV.VUES)}${C.m === 'non' ? '<i></i>' : calque}</header>
      <div class="svf${mir}">${C.m === 'cam' ? '' : C.m === 'cadre' ? `<img class="svm" src="${C.src}" alt="Ta photo" draggable="false">` : `<div class="svx"><p>${C.err}</p></div>`}${C.m !== 'non' && g && C.ghost ? img(g, 'gh') : ''}${C.m === 'cam' && !g ? '<div class="svg" aria-hidden="true"><span>Tête</span><span>Pieds</span></div>' : ''}<b class="svt" aria-live="assertive"></b></div>
      <footer>${C.m === 'cam' ? `${seg('svT', C.t, [[0, 'Tout de suite'], [3, '3 s'], [10, '10 s']]).replace('role="group"', 'role="group" aria-label="Minuteur"')}<div class="svb">${file('icb', '')}<button class="svo" data-a="svTire" aria-label="Prendre la photo" ${C.vid?.videoWidth && C.flux ? '' : 'disabled'}><i></i></button>${C.deux ? `<button class="icb" data-a="svTourne" aria-label="Changer de caméra">${pi('tourne')}</button>` : '<i></i>'}</div>`
        : C.m === 'non' ? `<div class="stack">${file('btn main', 'Choisir une image')}${btn('svEncore', 'Réessayer', 'soft')}</div>`
        : `<div class="svz">${C.own ? `<label>Prise le<input type="date" id="svdt" value="${jour}" max="${today()}" data-c="svDate"></label>` : ''}<label>Zoom<input type="range" id="svk" min="50" max="400" value="${Math.round(C.k * 100)}"></label></div><p class="sub" id="svz" role="alert">${C.dit || (deja ? 'Elle remplacera la photo déjà prise ce jour-là.' : g ? 'Glisse l’image pour la poser sur celle en transparence.' : 'Glisse l’image pour la cadrer.')}${C.own ? ' L’original reste dans ta galerie.' : ''}</p><div class="two">${btn('svRefait', C.own ? 'Annuler' : 'Refaire', 'soft')}${btn('svGarde', deja ? 'Remplacer' : 'Garder', 'main')}</div>`}</footer></div>`;
  }
  const refus = e => e?.name === 'NotAllowedError' || e?.name === 'SecurityError' ? 'L’appareil photo est bloqué pour l’appli. Autorise-le dans les réglages de ton navigateur, ou choisis une image de ta galerie.' : e?.name === 'NotReadableError' ? 'L’appareil photo est déjà pris par une autre appli. Ferme-la, ou choisis une image de ta galerie.' : 'Aucun appareil photo n’est disponible ici. Choisis une image de ta galerie.';
  async function filme() {
    const me = C, box = $('.svf'); if (!box) return;
    // La même vidéo sert à chaque nouveau dessin de l'écran : l'image ne saute pas et le bouton reste prêt
    if (!me.vid) { const v = me.vid = document.createElement('video'); v.playsInline = v.muted = v.autoplay = true; v.addEventListener('loadeddata', () => { if (C === me && me.flux) { const b = $('.svo'); if (b) b.disabled = false; } }); }
    box.prepend(me.vid); if (me.flux?.active) { me.vid.play().catch(() => {}); return; } if (me.att || document.hidden) return;
    const j = me.jeton = (me.jeton || 0) + 1, encore = () => C === me && me.m === 'cam' && me.jeton === j; me.att = true;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw 0;
      const f = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: me.c, width: { ideal: 1920 }, height: { ideal: 1440 } } }); me.att = false;
      if (!encore()) { f.getTracks().forEach(t => t.stop()); if (C === me && me.m === 'cam') filme(); return; }
      me.flux = f; f.getVideoTracks()[0].onended = () => { if (C === me && me.flux === f) { me.flux = null; me.m = 'non'; me.err = refus({ name: 'NotReadableError' }); render(); } };
      const deux = (await navigator.mediaDevices.enumerateDevices().catch(() => [])).filter(x => x.kind === 'videoinput').length > 1; if (!encore()) return;
      me.vid.srcObject = f; if (deux !== !!me.deux) { me.deux = deux; render(); }
    } catch (e) { me.att = false; if (encore()) { me.m = 'non'; me.err = refus(e); render(); } }
  }
  function decompte() {
    if (C.fin) { C.fin = 0; clearInterval(C.h); dit(''); return; } if (!C.flux) return; if (!C.t) return tire(); d.audio(); let vu = 0; C.fin = Date.now() + C.t * 1000;
    const pas = () => { if (!C?.fin) return; const r = Math.ceil((C.fin - Date.now()) / 1000); if (r <= 0) { clearInterval(C.h); C.fin = 0; dit(''); return tire(); } if (r !== vu) { vu = r; dit(r); d.beep([r < 4 ? 880 : 660]); } }; C.h = setInterval(pas, 100); pas();
  }
  const dit = t => { const b = $('.svt'); if (b) b.textContent = t; $('.svo')?.classList.toggle('on', !!t); $('.svo')?.setAttribute('aria-label', t ? 'Arrêter le minuteur' : 'Prendre la photo'); };
  // L'image gardée n'est jamais en miroir, quelle que soit la caméra : deux dates restent comparables
  async function tire() {
    const me = C, v = me.vid, w = v?.videoWidth, h = v?.videoHeight; if (!w || !me.flux) return; d.beep([1175]); const k = Math.min(w / 3, h / 4), c = document.createElement('canvas'); c.width = Math.round(k * 3); c.height = Math.round(k * 4);
    c.getContext('2d').drawImage(v, (w - c.width) / 2, (h - c.height) / 2, c.width, c.height, 0, 0, c.width, c.height); stop(); await prend(me, PH.jpeg(c, .92), '');
  }
  async function prend(me, blob, jour) {
    const src = URL.createObjectURL(blob); let i; try { i = await PH.image(src); } catch (e) { URL.revokeObjectURL(src); throw e; } if (C !== me) return URL.revokeObjectURL(src);
    if (me.src) URL.revokeObjectURL(me.src); Object.assign(me, { m: 'cadre', src, i, k: 1, x: 0, y: 0, d: jour, own: !!jour, dit: '' }); me.ghost = !!jour; render();
  }
  const place = () => { const i = $('.svm'); if (!i) return; Object.assign(C, SV.borne(C.i.naturalWidth, C.i.naturalHeight, C)); const r = SV.cadre(C.i.naturalWidth, C.i.naturalHeight, C), s = i.style; s.left = r.x / 3 * 100 + '%'; s.top = r.y / 4 * 100 + '%'; s.width = r.w / 3 * 100 + '%'; s.height = r.h / 4 * 100 + '%'; };
  const taille = k => { const q = Math.min(4, Math.max(.5, k)) / C.k; C.k *= q; C.x *= q; C.y *= q; place(); };
  async function garde(b) {
    const me = C; if (me.pris) return; const jour = me.d || today(); if (!/^\d{4}-/.test(jour) || jour > today()) { me.dit = 'Choisis une date passée ou aujourd’hui.'; return render(); }
    me.pris = true; b.disabled = true;
    try {
      const { naturalWidth: w, naturalHeight: h } = me.i, r = SV.cadre(w, h, me), u = Math.round(Math.min(1080, Math.max(480, w / r.w * 3)) / 3), c = document.createElement('canvas'); c.width = u * 3; c.height = u * 4;
      const g = c.getContext('2d'); g.fillStyle = '#14151c'; g.fillRect(0, 0, c.width, c.height); g.drawImage(me.i, r.x * u, r.y * u, r.w * u, r.h * u);
      const x = { id: uid(), d: jour, v: me.v, blob: PH.jpeg(c, .85), ...(me.own ? {} : { c: me.c, m: me.t }) }, vieux = L.filter(q => q.v === x.v && q.d === x.d); await SV.range([x], vieux.map(q => q.id)); await relit();
      const rend = vieux.length ? reprise(vieux, [x.id]) : ''; vue = x.v; montre = !document.hidden; cut = 50; A = B = ''; if (L.some(q => q.v === vue && q.d < x.d)) B = x.id;
      const suite = !me.own && SV.apres(L, x.d); if (C !== me) return;
      if (suite) { quitte(); vue = suite; voulu = true; C = { v: suite, m: 'cam', t: me.t, c: me.c, deux: me.deux, ghost: true }; render(); toast(`${nom(x.v)} : photo ${rend ? 'remplacée' : 'gardée'}. Maintenant, ${nom(suite).toLowerCase()}.`, rend); }
      else { toast(rend ? 'Photo remplacée.' : 'Photo gardée.', rend); revient('suivi'); }
    } catch { me.pris = false; me.dit = 'La photo n’a pas pu être gardée. Il manque peut-être de la place sur ce téléphone.'; if (C === me) render(); }
  }
  // Un doigt déplace, deux doigts agrandissent. Sur la comparaison, le doigt tire le curseur
  const doigts = new Map(); let ecart = 0;
  const loin = () => { const [a, b] = [...doigts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  document.addEventListener('pointerdown', e => {
    const s = e.target.closest?.('.svs.vu'), f = C?.m === 'cadre' && e.target.closest?.('.svf'); if (e.button || e.target.closest?.('select,label,button')) return;
    if (s && s.querySelector('.svh')) { const r = s.getBoundingClientRect(), va = ev => coupe((ev.clientX - r.left) / r.width * 100), fin = () => { s.removeEventListener('pointermove', va); }; try { s.setPointerCapture(e.pointerId); } catch {} va(e); s.addEventListener('pointermove', va); s.addEventListener('pointerup', fin, { once: true }); s.addEventListener('pointercancel', fin, { once: true }); }
    if (f) { try { f.setPointerCapture(e.pointerId); } catch {} doigts.set(e.pointerId, [e.clientX, e.clientY]); if (doigts.size === 2) ecart = loin(); }
  });
  document.addEventListener('pointermove', e => {
    const o = doigts.get(e.pointerId), f = $('.svf'); if (!o || C?.m !== 'cadre' || !f) return; doigts.set(e.pointerId, [e.clientX, e.clientY]);
    if (doigts.size === 2) { const l = loin(); if (ecart) taille(C.k * l / ecart); ecart = l; const k = $('#svk'); if (k) k.value = C.k * 100; }
    C.x += (e.clientX - o[0]) / f.clientWidth / doigts.size; C.y += (e.clientY - o[1]) / f.clientHeight / doigts.size; place();
  });
  ['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, e => { doigts.delete(e.pointerId); ecart = 0; }));
  document.addEventListener('input', e => { if (e.target.id === 'svk' && C?.i) taille(e.target.value / 100); });

  // Quitter l'écran ou l'appli cache tout et coupe l'appareil photo
  const cache = () => { montre = false; oublie(); };
  addEventListener('hashchange', () => { const [r, id] = route(); if (r !== 'suivi' || id !== 'photo') { quitte(); voulu = false; } if (r !== 'suivi') { cache(); A = B = ''; cut = 50; L = null; } });
  document.addEventListener('visibilitychange', () => {
    if (route()[0] !== 'suivi') return; $('.svc')?.classList.toggle('abs', document.hidden);
    // Pendant une prise de vue, l'écran n'est pas redessiné : la galerie ouverte rend son image au bouton d'origine
    if (!document.hidden) { if (C) setTimeout(() => { if (C?.m === 'cam') filme(); }, 500); else if (!d.feuille()) lit().then(() => { if (route()[0] === 'suivi' && !C) render(); }); return; }
    if (C) { stop(); dit(''); } else if (montre) { if (d.feuille()) close(); cache(); render(); }
  });
  addEventListener('pagehide', stop);

  // ---------- Toutes les photos
  const tout = () => head('Toutes les photos') + `<ul class="svl">${[...L].sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0).map(x => `<li>${montre ? img(x) : ''}<span><b>${dcourt(x.d)}</b><span>${nom(x.v)}</span></span>${ico('svDel', 'trash', `Supprimer ${nom(x.v)}, ${dcourt(x.d)}`, `data-id="${x.id}"`)}</li>`).join('')}</ul><p class="sub">${[pl(n(), 'photo'), mo(L)].filter(Boolean).join(', ')}, seulement sur ce téléphone.</p><div class="${DEMO ? 'stack' : 'two'}">${btn('svVide', 'Tout supprimer', 'soft')}${DEMO ? '' : btn('svSauve', 'Sauvegarder', 'soft')}</div>`;
  const sur = () => head('Supprimer tes photos de suivi ?') + `<p>${n() > 1 ? `Les ${n()} photos seront effacées` : 'La photo sera effacée'} de ce téléphone pour de bon. Seuls restent les fichiers de sauvegarde et les originaux de ta galerie.</p><div class="bar">${btn('close', 'Annuler', 'soft')}${btn('svVideOk', 'Supprimer', 'main')}</div>`;
  // « Annuler » remet l et retire ce qui l'avait remplacé. Après sept secondes, plus aucune trace en mémoire
  let oubli = 0; const reprise = (l, x = []) => { partis = { l, x }; clearTimeout(oubli); oubli = setTimeout(() => { partis = null; }, 7000); return '<button data-a="svRend">Annuler</button>'; };
  const ote = async (l, msg) => { try { await SV.range([], l.map(x => x.id)); } catch { return toast('La suppression n’a pas marché. Réessaie.'); } await relit(); const rend = reprise(l);
    if (l.length === 1 && !L.some(x => x.v === vue)) vue = L.at(-1)?.v || ''; close(); render(); toast(msg, rend); };

  const view = id => {
    // Appli rouverte ou touche « avancer » sur la prise de vue : elle montrerait la photo précédente sans qu'on l'ait demandé
    if (id === 'photo' && !C && !voulu) { setTimeout(() => location.replace('#suivi')); return top('Photos de suivi', '', 'hist~corps'); }
    if (!L) { lit().then(() => { if (route()[0] === 'suivi') render(); }); return top('Photos de suivi', '', 'hist~corps'); }
    vue ||= L.find(x => x.d === L.at(-1).d)?.v || 'f'; return id === 'photo' ? camera() : compare();
  };
  return {
    view, occupe: () => !!C,
    // La ligne de l'écran Corps : jamais d'image, seulement leur nombre
    porte: () => { const t = () => n() ? `${pl(n(), 'photo')}, la dernière le ${dcourt(L.at(-1).d)}` : 'Seulement sur ce téléphone, jamais partagées'; if (!L) lit().then(() => { const e = $('#svn'); if (e) e.textContent = t(); }); return `<section class="pan"><ul class="rows"><li><button data-a="go" data-to="suivi"><b>Photos de suivi</b><span id="svn">${L ? t() : ' '}</span>${ic('cam')}</button></li></ul></section>`; },
    // Réglages, « Tes données » : dit qu'elles ne partent pas avec le reste
    note: () => { const t = () => n() ? ' Tes photos de suivi n’y sont que si tu les ajoutes.' : ''; if (!L) lit().then(() => { const e = $('#svr'); if (e) e.textContent = t(); }); return `<span id="svr">${t()}</span>`; },
    // Sauvegarde par fichier : seulement si la case est cochée, à chaque fois
    pour: async oui => { inc = oui; await lit(); if (!inc || !n()) return null; const s = [], l = L; for (const x of l) s.push(`${JSON.stringify(x.id)}:${JSON.stringify(await PH.toText(await SV.image(x)))}`); return { suivi: SV.meta(l), photos: s }; },
    choix: () => n() ? `<label class="sw"><span>Ajouter ${n() > 1 ? `mes ${n()} photos` : 'ma photo'} de suivi${mo(L) ? ` (${mo(L)})` : ''}</span><input type="checkbox" data-c="svInc" ${inc ? 'checked' : ''}></label><p class="sub">${inc ? 'Toute personne qui ouvre ce fichier pourra les voir.' : 'Elles n’y sont pas : si tu perds ce téléphone, tu perds ces photos.'}</p>` : '',
    ok: SV.okSuivi, avis: o => o.suivi?.length ? `<p class="sub">${o.suivi.length > 1 ? `Les ${o.suivi.length} photos de suivi du fichier seront ajoutées` : 'La photo de suivi du fichier sera ajoutée'} à celles de ce téléphone.</p>` : '', reprend: async o => { const k = await SV.reprend(o); await lit(); return k; },
    acts: {
      svCam: () => { voulu = true; d.go('suivi-photo'); }, svVoir: () => { montre = true; render(); }, svVue: b => { vue = b.v; A = B = ''; cut = 50; render(); }, svList: () => { open(tout); pose($('#sheet')); }, svDel: b => ote(L.filter(x => x.id === b.id), 'Photo effacée de ce téléphone.'), svVide: () => open(sur), svSauve: () => d.sauver(true), svVideOk: async () => { await relit(); ote(L, 'Photos effacées de ce téléphone.'); },
      svRend: async () => { const { l, x } = partis || {}; partis = null; if (!l) return; try { await SV.range(l, x); toast(l.length > 1 ? 'Photos remises.' : 'Photo remise.'); } catch { toast('La photo n’a pas pu être remise.'); } await relit(); if (route()[0] === 'suivi' || route()[0] === 'corps') render(); },
      svV: b => { C.v = b.v; vue = b.v; if (C.m === 'cam') { C.fin = 0; clearInterval(C.h); } render(); }, svT: b => { C.fin = 0; clearInterval(C.h); C.t = +b.v; render(); }, svGhost: () => { C.ghost = !C.ghost; render(); }, svTire: decompte, svTourne: () => { stop(); C.c = C.c === 'user' ? 'environment' : 'user'; render(); },
      svEncore: () => { C.m = 'cam'; render(); }, svRefait: () => { if (C.src) URL.revokeObjectURL(C.src); Object.assign(C, { m: 'cam', src: '', i: null, d: '', own: false, ghost: true, dit: '' }); render(); }, svGarde: (_, b) => garde(b),
    },
    chg: {
      svA: el => { A = el.value; if (A === B) B = ''; const p = SV.paire(L, vue, A, B); A = p[0]?.id; B = p[1]?.id; render(); }, svB: el => { B = el.value; const p = SV.paire(L, vue, A, B); A = p[0]?.id; B = p[1]?.id; render(); }, svDate: el => { C.d = el.value || today(); C.dit = ''; render(); }, svInc: el => d.sauver(el.checked),
      svFile: async el => { const f = el.files[0], me = C; if (!f || !me) return; stop(); try { const t = d.jour(f.lastModified || Date.now()), k = today(); await prend(me, await PH.shrink(f, 2000), t > k ? k : t); } catch { me.m = 'non'; me.err = 'Cette image n’a pas pu être ouverte. Essaies-en une autre.'; render(); } },
    },
  };
}
