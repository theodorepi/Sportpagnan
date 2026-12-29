// Écrans de la rétrospective : le lecteur plein écran, la carte qui y mène et la fenêtre de partage. d : outils fournis par app.js
import * as RE from './retro.js';
import * as TR from './traces.js';
import * as PH from './photos.js';
import { dessine } from './retro-images.js';
import { FONTS } from './images.js';
import { barre, solSvg } from './sols.js';
import { plates } from './logic.js';

export function retroUI(d) {
  const { store, acts, today, ic, ico, btn, seg, head, esc, pl, open, render, route, sheet, toastIn, saveBlob, chip } = d, S = () => store.S;
  let R = null, SH = null, jeton = 0, dernier = '';
  const imgs = {}, img = (k, src) => imgs[k] ||= PH.image(src()).catch(() => { delete imgs[k]; return null; });
  const sig = y => { const s = S(); return [y, s.logs.length, s.events.length, s.set.rtr, s.set.rph, today(), acts().reduce((n, a) => n + a.min + (a.e?.km || 0), 0)].join(); };
  function fait(y) {
    const s = S(), k = sig(y); if (R?.k === k) return R;
    const ids = new Set(), ex = RE.extras(acts(), y), x = { ...d.x, logs: s.logs, sol: id => { const v = d.x.sol(id); ids.add(v); return v; } };
    // Le départ et l'arrivée de chaque parcours restent cachés. Un parcours trop court pour l'être n'apparaît pas
    const tr = s.set.rtr ? ex.tr.map(a => { const p = TR.decode(a.e.tr); return { c: d.x.tint(a.sp), parts: p.length > 1 ? TR.hide(p) : [] }; }).filter(q => q.parts.length) : [];
    const l = RE.build(acts(), y, today(), x, { tr, ph: s.set.rph ? ex.ph : [] }), i = R?.y === y ? Math.min(R.i, (l?.length || 1) - 1) : 0;
    return R = { k, y, l, i, ids: [...ids], ex, res: null, vu: -1, blobs: {} };
  }
  async function charge(r) {
    if (r.res) return r.res; try { await Promise.all(FONTS.map(f => document.fonts.load(f))); } catch {}
    const sol = {}; await Promise.all(r.ids.map(async id => { sol[id] = await img('s' + id, () => 'data:image/svg+xml,' + encodeURIComponent(solSvg(id, 1600))); }));
    const b = r.l.find(p => p.bar)?.bar, t = b && plates(b, S().set.bar, S().set.plates), bi = t && !t.under && t.out.length && await img('b' + b, () => 'data:image/svg+xml,' + encodeURIComponent(barre(t.out).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1488" height="416" ')));
    const ids = r.l.find(p => p.k === 'photos')?.ids || [], ph = (await Promise.all(ids.map(async id => { const u = await PH.url(id); return u && PH.image(u).catch(() => null); }))).filter(Boolean);
    if (ids.length && !ph.length) { r.l = r.l.filter(p => p.k !== 'photos'); r.i = Math.min(r.i, r.l.length - 1); }
    return r.res = { sol, barre: bi || null, ph };
  }
  // Dessine l'image en cours. Elle ne s'anime qu'à sa première apparition
  async function monte() {
    const r = R, res = await charge(r), cv = document.querySelector('#rtcv'), n = ++jeton; if (!cv || R !== r || route()[0] !== 'retro') return;
    const p = r.l[r.i], w = Math.min(1080, Math.round((cv.clientWidth || 360) * Math.min(3, devicePixelRatio || 1))), neuf = r.vu !== r.i && !matchMedia('(prefers-reduced-motion: reduce)').matches; r.vu = r.i;
    cv.setAttribute('aria-label', p.alt); document.querySelectorAll('.rtp i').forEach((e, i) => e.classList.toggle('on', i <= r.i)); document.querySelector('.rtl').disabled = !r.i; document.querySelector('.rtr').disabled = r.i === r.l.length - 1; document.querySelector('#rtn').textContent = `Image ${r.i + 1} sur ${r.l.length}. ${p.alt}`;
    if (r.i === r.l.length - 1) { const s = RE.season(acts(), today()); if (s?.y === r.y && S().set.retro !== s.k) { S().set.retro = s.k; store.save(); } }
    if (!neuf) return dessine(cv, p, res, 1, w);
    const t0 = performance.now(), pas = t => { if (n !== jeton || !cv.isConnected) return; const q = Math.min(1, Math.max(0, (t - t0) / 1000)); dessine(cv, p, res, q, w); if (q < 1) requestAnimationFrame(pas); }; pas(t0);
  }
  const va = n => { if (!R?.l || route()[0] !== 'retro' || sheet.open) return; const i = Math.max(0, Math.min(R.l.length - 1, R.i + n)); if (i !== R.i) { R.i = i; monte(); } };
  addEventListener('keydown', e => { if (e.key === 'ArrowRight') va(1); else if (e.key === 'ArrowLeft') va(-1); });
  let x0 = null; document.addEventListener('touchstart', e => { x0 = e.touches.length === 1 && e.target.closest('.rts') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  document.addEventListener('touchend', e => { if (!x0) return; const a = e.changedTouches[0].clientX - x0[0], b = e.changedTouches[0].clientY - x0[1]; x0 = null; if (Math.abs(a) > 40 && Math.abs(a) > Math.abs(b)) { if (e.cancelable) e.preventDefault(); va(a < 0 ? 1 : -1); } });

  const view = id => {
    const y = /^\d{4}$/.test(id || '') ? id : today().slice(0, 4), h = location.hash; if (dernier !== h) { dernier = h; if (R) { R.i = 0; R.vu = -1; } } const r = fait(y);
    if (!r.l) return `<header class="top">${ico('back', 'left', 'Retour', 'data-to="hist"')}<h1>Rétrospective ${y}</h1></header><p class="sub">Rien de noté en ${y}.</p>`;
    d.apres(monte);
    return `<div class="rts"><div class="rtp" aria-hidden="true">${r.l.map((_, i) => `<i class="${i <= r.i ? 'on' : ''}"></i>`).join('')}</div><header><h1>Rétrospective ${y}</h1>${ico('back', 'x', 'Fermer', `data-to="hist~annee-${y}"`)}</header>
      <div class="rtv"><canvas id="rtcv" width="360" height="640" role="img"></canvas><button class="rtl" data-a="rtPrev" aria-label="Image précédente"></button><button class="rtr" data-a="rtNext" aria-label="Image suivante"></button></div><p class="vh" id="rtn" aria-live="polite"></p>
      <footer>${btn('rtShare', `${ic('share')}Partager`, 'main')}</footer></div>`;
  };
  addEventListener('hashchange', () => { if (route()[0] !== 'retro') dernier = ''; });
  // La carte de l'accueil et du bilan annuel
  const card = (y, sub) => `<button class="rtc" data-a="go" data-to="retro-${y}"><span class="rtb" aria-hidden="true">${[...new Set(acts().filter(a => a.date.startsWith(y)).map(a => a.sp))].slice(0, 5).map(i => chip(i)).join('')}</span><span><b>${y}</b><span>${sub}</span></span>${ic('right')}</button>`;
  const home = () => { const s = RE.season(acts(), today(), S().set.retro); return s ? card(s.y, s.end ? 'Ton année en images' : 'Ton année en images, jusqu’à aujourd’hui') : ''; };

  // ---------- Partage
  const pret = () => SH.t === 'une' ? R.blobs[R.i] : R.l.every((_, i) => R.blobs[i]);
  const shareSheet = () => { const s = S(), e = R.ex; return head('Partager la rétrospective') + `${seg('rtT', SH.t, [['une', 'Cette image'], ['tout', `Les ${R.l.length} images`]])}
    ${e.tr.length ? `<label class="sw"><span>Ajouter mes parcours</span><input type="checkbox" data-c="rtTr" ${s.set.rtr ? 'checked' : ''}></label>${s.set.rtr ? `<p class="sub">${R.l.some(p => p.k === 'traces') ? 'Seule leur forme apparaît, sans carte. Le départ et l’arrivée sont coupés.' : 'Tes parcours restent trop près de leur départ : ils n’apparaissent pas.'}</p>` : ''}` : ''}
    ${e.ph.length ? `<label class="sw"><span>Ajouter mes photos</span><input type="checkbox" data-c="rtPh" ${s.set.rph ? 'checked' : ''}></label>` : ''}
    <p class="sub">Ton cœur, ton poids, ton ressenti et les noms de tes activités n’y figurent jamais.</p><p class="sub" id="zn"></p><div class="bar">${btn('rtSave', 'Enregistrer', 'soft', pret() ? '' : 'disabled')}${btn('rtGo', `${ic('share')}Partager`, 'main', pret() ? '' : 'disabled')}</div>`; };
  // Les images sont prêtes avant l'appui : le menu de partage du téléphone refuse d'attendre
  async function prepare() {
    const r = R, me = SH, n = me.n = (me.n || 0) + 1, ok = () => R === r && SH === me && me.n === n && sheet.open;
    try { const res = await charge(r); for (const i of me.t === 'une' ? [r.i] : r.l.map((_, i) => i)) { if (r.blobs[i]) continue; await new Promise(z => setTimeout(z, 10)); if (!ok()) return; r.blobs[i] = PH.jpeg(dessine(document.createElement('canvas'), r.l[i], res), .92); } if (ok()) sheet.querySelectorAll('[data-a=rtSave],[data-a=rtGo]').forEach(b => { b.disabled = false; }); } catch { if (ok()) toastIn('Les images n’ont pas pu être préparées.'); }
  }
  const files = () => (SH.t === 'une' ? [R.i] : R.l.map((_, i) => i)).map(i => new File([R.blobs[i]], `sportpagnan-${R.y}-${String(i + 1).padStart(2, '0')}.jpg`, { type: 'image/jpeg' }));
  const refait = () => { store.save(); const p = R.l[R.i]?.k; fait(R.y); R.i = Math.max(0, R.l.findIndex(q => q.k === p)); open(shareSheet); prepare(); };
  const garde = async () => { const l = files(); try { for (const f of l) { await saveBlob(f, f.name); if (l.length > 1) await new Promise(z => setTimeout(z, 350)); } toastIn(l.length > 1 ? `${pl(l.length, 'image')} dans tes téléchargements. Ton navigateur peut te demander d’accepter.` : 'Image enregistrée dans les téléchargements.'); return true; } catch { toastIn('L’enregistrement n’a pas marché.'); } };
  return {
    view, card, home,
    acts: {
      rtPrev: () => va(-1), rtNext: () => va(1), rtShare: () => { SH = { t: 'une' }; open(shareSheet); prepare(); }, rtT: b => { SH.t = b.v; open(shareSheet); prepare(); }, rtSave: garde,
      rtGo: async () => { const f = files(); if (!navigator.canShare?.({ files: f })) { if (await garde()) toastIn(`Ce navigateur ne partage pas ${f.length > 1 ? 'ces images. Elles sont' : 'cette image. Elle est'} dans tes téléchargements.`); return; } try { await navigator.share({ files: f }); } catch (e) { if (e.name !== 'AbortError') toastIn('Le partage n’a pas marché. Essaie « Enregistrer ».'); } },
    },
    chg: { rtTr: el => { S().set.rtr = el.checked; refait(); }, rtPh: el => { S().set.rph = el.checked; refait(); } },
  };
}
