// Écrans de la mosaïque : l'aperçu de Progrès, l'année entière (#mosaique-2026) et son affiche à partager. d : outils fournis par app.js
import * as MZ from './mosaique.js';
import { reels, span } from './retro.js';
import { addDays, dur, kdate } from './logic.js';
import { image, jpeg } from './photos.js';
import { FONTS } from './images.js';
import { solSvg } from './sols.js';

export function mosaiqueUI(d) {
  const { acts, today, ic, ico, btn, seg, head, top, empty, esc, pl, fdate, chip, name, sol, sheet, toastIn, open, render, route, saveBlob, apres } = d;
  const cap = s => s[0].toUpperCase() + s.slice(1), calme = matchMedia('(prefers-reduced-motion: reduce)');
  const im = {}, prete = {}; let pre = '', ou = '', sp = '', vu = '', P = null, H = null, jeton = 0;
  // Une image par sol, gardée : ensuite tout se dessine d'un trait, sans attendre
  const charge = l => Promise.all([...new Set(l.map(sol))].filter(k => !im[k]).map(k => prete[k] ||= image('data:image/svg+xml,' + encodeURIComponent(solSvg(k, 960))).then(i => { im[k] = i; }).catch(() => { delete prete[k]; })));
  // Le dessin ne connaît que les sols : un sport ajouté à la main a celui de son type
  const lit = (a, from, to) => MZ.jours(a, from, to).map(j => ({ ...j, s: j.l, l: j.l.map(([id, m]) => [sol(id), m]) })), ids = js => [...new Set(js.flatMap(j => j.s.map(s => s[0])))];
  const toile = (cv, w, h) => { const k = Math.min(3, devicePixelRatio || 1); cv.width = Math.round(w * k); cv.height = Math.round(h * k); cv.style.height = h + 'px'; return cv.getContext('2d'); };
  // Les mois en marge, en face de leur frise
  const marge = (p, mot) => p.ms.map((m, i) => `<i style="top:${(i * p.pas + p.R * p.b / 2).toFixed(1)}px">${mot(+m.slice(5) - 1)}</i>`).join('');

  // ---------- Aperçu dans Progrès : ce mois-ci et les deux d'avant
  const apercu = () => {
    const from = addDays(today().slice(0, 8) + '01', -32).slice(0, 8) + '01', l = reels(acts()).filter(a => a.date >= from && a.date <= today()), n = new Set(l.map(a => a.date)).size, debut = l.length && !acts().some(a => a.date < from) ? l.at(-1).date : from, js = lit(l, debut, today());
    apres(async () => { await charge(ids(js)); const cv = document.querySelector('#mzp'); if (!cv?.clientWidth) return; const w = cv.clientWidth, p = MZ.pave(js, w, w * .5), g = toile(cv, w, Math.ceil(p.h)); MZ.dalle(g, p, 0, 0, cv.width / w, { sol: im }); cv.nextElementSibling.innerHTML = marge(p, m => fdate(`2026-${String(m + 1).padStart(2, '0')}-01`, { month: 'short' })); });
    return `<button class="mzb" data-a="go" data-to="mosaique"><span class="mzo"><canvas id="mzp" role="img" aria-label="${pl(n, 'jour actif', 'jours actifs')} depuis le ${fdate(debut, { day: 'numeric', month: 'long' })}"></canvas><span class="mzm" aria-hidden="true"></span></span><b>Toute l’année${ic('right')}</b></button>`;
  };

  // ---------- L'année
  const annees = () => [...new Set(reels(acts()).filter(a => a.date <= today()).map(a => a.date.slice(0, 4)))].sort();
  function fait(y) {
    const l = reels(acts()).filter(a => a.date.startsWith(y) && a.date <= today()).sort((a, b) => a.date < b.date ? -1 : 1); if (!l.length) return null;
    const s = span(l, y, today()), js = lit(l, s.from, s.to); return { y, js, demo: l.some(a => (a.l || a.e).demo), n: js.filter(j => j.l.length).length, sps: ids(js).map(id => [id, js.filter(j => j.s.some(x => x[0] === id)).length]).sort((a, b) => b[1] - a[1]) };
  }
  // ou : date du carreau touché, sp : sport mis en avant
  const vif = () => ou ? t => t.j.d === ou : sp ? t => t.j.s.some(x => x[0] === sp) : null;
  const trace = n => { const cv = document.querySelector('#mzc'); if (cv && P?.p) { const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); MZ.dalle(g, P.p, 0, 0, cv.width / cv.clientWidth, { sol: im, n, vif: vif() }); } };
  // Au toucher, l'image d'avant s'efface sur la nouvelle
  const copie = cv => { const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); return c; };
  const fondu = () => {
    const cv = document.querySelector('#mzc'); if (!cv || !P?.p) return; if (calme.matches) return trace();
    const n = ++jeton, av = copie(cv), g = cv.getContext('2d'); trace(); const ap = copie(cv), t0 = performance.now();
    const pas = t => { if (n !== jeton || !cv.isConnected) return; const q = Math.min(1, Math.max(0, (t - t0) / 160)); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(ap, 0, 0); if (q < 1) { g.globalAlpha = 1 - q; g.drawImage(av, 0, 0); g.globalAlpha = 1; requestAnimationFrame(pas); } }; pas(t0);
  };
  // Le bas de l'écran : les sports, ou le jour touché
  const pied = () => {
    const j = ou && P.js.find(x => x.d === ou); if (!j) return `<div class="chips scroll ico">${P.sps.map(([id, n]) => `<button data-a="mzS" data-v="${esc(id)}" aria-pressed="${id === sp}">${chip(id, 'xs')}${esc(name(id))}${id === sp ? `, ${pl(n, 'jour')}` : ''}</button>`).join('')}</div>`;
    return `<div class="mzj">${ico('mzP', 'left', 'Jour actif précédent', 'data-d="-1"')}<button data-a="day" data-k="${j.d}">${j.s.length ? `<i class="mzi">${j.s.slice(0, 2).map(x => chip(x[0])).join('')}</i>` : ''}<span><b>${cap(fdate(j.d))}</b><span>${j.s.length ? j.s.map(([id, m]) => `${esc(name(id))}${m ? `\u00a0${dur(m).replace(/ /g, '\u00a0')}` : ''}`).join(', ') : j.d === today() ? 'Rien pour l’instant' : 'Repos'}</span></span></button>${ico('mzP', 'right', 'Jour actif suivant', 'data-d="1"')}</div>`;
  };
  const maj = () => { const e = document.querySelector('.mzf'); if (e) e.innerHTML = pied(); fondu(); };
  async function monte() {
    const r = P, n = ++jeton; await charge(r.sps.map(x => x[0])); const cv = document.querySelector('#mzc'); if (!cv || P !== r || n !== jeton || !cv.clientWidth) return;
    const w = cv.clientWidth, z = Math.max(1.3, Math.min(1.75, (innerHeight - cv.getBoundingClientRect().top - scrollY - document.querySelector('.mzf').offsetHeight - 84) / w)), p = r.p = MZ.pave(r.js, w, w * z), g = toile(cv, w, Math.ceil(p.h)), rep = document.querySelector('.mzm'); g.imageSmoothingQuality = 'high';
    if (rep) rep.innerHTML = marge(p, m => 'JFMAMJJASOND'[m]);
    const k = r.y + r.n; if (vu === k || calme.matches || ou || sp) { vu = k; return trace(); } vu = k;
    const t0 = performance.now(), T = Math.min(900, 250 + r.js.length * 5), pas = t => { if (n !== jeton || !cv.isConnected || P !== r) return; const q = Math.min(1, Math.max(0, (t - t0) / T)); trace(ou || sp ? undefined : Math.ceil((1 - (1 - q) ** 2) * p.t.length)); if (q < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas);
  }
  const view = id => {
    const l = annees(), y = /^\d{4}$/.test(id || '') ? id : l.at(-1) || today().slice(0, 4), h = y; if (pre !== h) { pre = h; ou = ''; sp = ''; } P = fait(y); const i = l.indexOf(y), av = l[i < 0 ? l.length - 1 : i - 1], ap = i < 0 ? '' : l[i + 1];
    if (!P) return top(`Mosaïque ${y}`, '', 'hist~progres') + empty(`Rien de noté en ${y}`, 'Chaque jour de sport pose un carreau, dans le sol de ton sport.', av ? btn('mzY', `Voir ${av}`, 'main', `data-v="${av}"`) : btn('add', 'Commencer ou noter', 'main'));
    if (ou && !P.js.some(x => x.d === ou)) ou = ''; if (sp && !P.sps.some(x => x[0] === sp)) sp = ''; apres(monte);
    return top(y, `${l.length > 1 ? `${ico('mzY', 'left', 'Année précédente', `data-v="${av || ''}" ${av ? '' : 'disabled'}`)}${ico('mzY', 'right', 'Année suivante', `data-v="${ap || ''}" ${ap ? '' : 'disabled'}`)}` : ''}${ico('mzX', 'share', 'Partager en image')}`, 'hist~progres')
      + `<p class="mzt"><b>${pl(P.n, 'jour')}</b> de sport${P.n < 2 ? ', ton premier carreau' : P.js[0].d.slice(0, 7) < P.js.at(-1).d.slice(0, 7) ? ', une ligne par mois' : ''}.</p><div class="mzo"><div class="mzm" aria-hidden="true"></div><canvas id="mzc" tabindex="0" role="img" aria-label="${pl(P.n, 'jour')} de sport en ${y}. Touche un carreau pour voir le jour, ou passe de l’un à l’autre avec les flèches."></canvas></div><div class="mzf" aria-live="polite">${pied()}</div>`;
  };
  // De retour dans Progrès, on repart de l'année entière
  addEventListener('hashchange', () => { if (route()[0] === 'progres') ou = sp = ''; });
  // Jour actif voisin
  const voisin = n => { let i = ou ? P.js.findIndex(x => x.d === ou) : n > 0 ? -1 : P.js.length; do i += n; while (P.js[i] && !P.js[i].l.length); if (P.js[i]) { ou = P.js[i].d; maj(); } };
  document.addEventListener('click', e => {
    const cv = e.target; if (cv.id !== 'mzc') { if (route()[0] === 'mosaique' && ou && !sheet.open && !e.target.closest('button,a,dialog')) { ou = ''; maj(); } return; } if (!P?.p) return;
    const b = cv.getBoundingClientRect(), t = MZ.touche(P.p, e.clientX - b.left, e.clientY - b.top); ou = t && t.j.d !== ou ? t.j.d : ''; maj();
  });
  document.addEventListener('keydown', e => { if (e.target.id === 'mzc' && ['ArrowRight', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); voisin(e.key === 'ArrowRight' ? 1 : -1); } });
  // La largeur seule compte : la barre d'adresse qui se replie ne doit rien faire bouger
  let rz, lg = innerWidth; addEventListener('resize', () => { if (lg === innerWidth) return; lg = innerWidth; clearTimeout(rz); rz = setTimeout(() => { if (route()[0] === 'mosaique' && P && !sheet.open) monte(); else if (document.querySelector('#mzp')) render(); }, 200); });

  // ---------- Affiche
  const feuille = () => head('Partager ta mosaïque') + `<div class="shp">${H.url ? `<img src="${H.url}" alt="Aperçu de l’affiche">` : `<p class="sub">${H.err || 'Préparation de l’image…'}</p>`}</div>${seg('mzF', H.fmt, [['post', 'Publication'], ['story', 'Story']])}${seg('mzC', H.c, [['nuit', 'Nuit'], ['clair', 'Clair']])}
    <p class="sub">Juste tes sports et ton année : aucun nom, aucun lieu, rien sur ta santé.</p><p class="sub" id="zn"></p><div class="bar">${btn('mzE', 'Enregistrer', 'soft', H.f ? '' : 'disabled')}${btn('mzG', `${ic('share')}Partager`, 'main', H.f ? '' : 'disabled')}</div>`;
  async function prepare() {
    const me = H, n = me.n = (me.n || 0) + 1, ok = () => H === me && me.n === n; me.f = null;
    try { await Promise.all([charge(me.r.sps.map(x => x[0])), ...FONTS.map(f => document.fonts.load(f).catch(() => 0))]); if (!ok()) return; const b = await jpeg(MZ.affiche(document.createElement('canvas'), me.r.js, { sol: im, year: me.r.y, fmt: me.fmt, c: me.c, sub: me.r.demo ? 'Données d’exemple' : '' }), .93); if (!ok()) return; if (me.url) URL.revokeObjectURL(me.url); me.url = URL.createObjectURL(b); me.f = new File([b], `sportpagnan-mosaique-${me.r.y}.jpg`, { type: 'image/jpeg' }); } catch { me.err = 'L’image n’a pas pu être préparée.'; }
    if (ok() && sheet.open) open(feuille);
  }
  const garde = async () => { try { await saveBlob(H.f, H.f.name); toastIn('Image enregistrée dans les téléchargements.'); return true; } catch { toastIn('L’image n’a pas pu être enregistrée.'); } };
  const change = o => { Object.assign(H, o, { f: null }); open(feuille); prepare(); };
  return {
    view, apercu,
    acts: {
      mzS: b => { sp = sp === b.v ? '' : b.v; ou = ''; const x = document.querySelector('.mzf .chips')?.scrollLeft || 0; maj(); const c = document.querySelector('.mzf .chips'); if (c) c.scrollLeft = x; }, mzP: b => voisin(+b.d), mzY: b => location.replace('#mosaique-' + b.v),
      mzX: () => { H = { r: P, fmt: 'post', c: 'nuit' }; open(feuille); prepare(); }, mzF: b => change({ fmt: b.v }), mzC: b => change({ c: b.v }), mzE: garde,
      mzG: async () => { const f = [H.f]; if (!navigator.canShare?.({ files: f })) { if (await garde()) toastIn('Ce navigateur ne partage pas les images. Elle est dans tes téléchargements.'); return; } try { await navigator.share({ files: f }); } catch (e) { if (e.name !== 'AbortError') toastIn('Le partage n’a pas marché. Essaie « Enregistrer ».'); } },
    },
  };
}
