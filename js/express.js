// « C'est fait » en un appui : la séance prévue est enregistrée telle quelle, le ressenti vient après, s'il vient.
// Le haut du fichier est du calcul pur, `expressUI` écrit les lignes et répond aux appuis.
import { addDays, dkey, evDone } from './logic.js';

export const JOURS_OUBLI = 14; // au-delà, un cours oublié reste au calendrier et dans le bilan de sa semaine
// Une rencontre a un score, une sortie a une distance : elles gardent leur formulaire
export const rapide = (e, s) => e.kind === 'entr' && s.k !== 'dist' && e.min > 0;
// Avant l'heure prévue, un appui est sans doute une erreur, ou un cours avancé : le formulaire s'ouvre
export const tropTot = (e, now) => { const d = new Date(now); return e.date === dkey(now) && !!e.h && e.h > [d.getHours(), d.getMinutes()].map(x => String(x).padStart(2, '0')).join(':'); };
export const oublis = (evs, now) => { const k = dkey(now), a = addDays(k, -JOURS_OUBLI); return evs.filter(e => e.date < k && e.date >= a && !evDone(e)).sort((x, y) => x.date + (x.h || '') < y.date + (y.h || '') ? 1 : -1); };
// Le mot juste pour un groupe : cours, entraînements, matchs, sinon séances
export function motDe(l, spOf) {
  const s = l.map(e => spOf(e.sp || 'volley')), n = l.length > 1 ? 's' : '';
  if (l.every(e => e.kind === 'match')) return s.every(x => x.g === 'Match') ? 'match' + n : 'compétition' + n;
  if (l.some(e => e.kind === 'match')) return 'activité' + n;
  return s.every(x => x.f === 'com' || ['yoga', 'danse'].includes(x.id)) ? 'cours' : s.every(x => x.k === 'club') ? 'entraînement' + n : 'séance' + n;
}
// La saison coupée en trois : à venir dans l'ordre, à noter (deux semaines), passées de la plus récente à la plus ancienne
export function couper(ms, k) {
  const l = [...ms].sort((a, b) => a.date + (a.h || '') < b.date + (b.h || '') ? -1 : 1), av = l.filter(m => m.date >= k && !evDone(m)), no = l.filter(m => m.date < k && m.date >= addDays(k, -JOURS_OUBLI) && !evDone(m) && !m.res);
  return { av, no: no.reverse(), pa: l.filter(m => !av.includes(m) && !no.includes(m)).reverse() };
}

// u : S(), spOf, today, agRow, evName, dayTxt, feelBar, btn, esc, head, pl, dur, save, render, open, close, draw, undoable, toast, sans(id) retire du calendrier, log(d) le formulaire, ed(d) pour modifier
export function expressUI(u) {
  let X = null, non = new Set(), feuille = null; // X : { id, own avant l'appui, big carte du jour } ; non : séances décochées
  addEventListener('hashchange', () => { X = null; });
  const sp = e => u.spOf(e.sp || 'volley'), ev = id => u.S().events.find(e => e.id === id), liste = () => oublis(u.S().events, Date.now());
  // Seule la marque « fait » s'en va : une heure ou une note changée entre-temps reste
  const defait = (e, own) => { delete e.ok; e.feel = 0; if (!own) delete e.own; };
  const rang = e => u.agRow({ e, name: u.evName(e), done: evDone(e), late: !evDone(e) }, u.dayTxt(e.date, { weekday: 'long', ...(e.date < addDays(u.today(), -6) && { day: 'numeric', month: 'long' }) }));
  const la = e => !!e && X?.id === e.id && evDone(e) && !e.feel;
  const ouvrir = () => { non = new Set(); u.open(feuille = () => {
    const l = liste(), r = l.filter(e => rapide(e, sp(e))), f = l.filter(e => !r.includes(e)), n = r.filter(e => !non.has(e.id)).length;
    if (!l.length) return u.head('À confirmer') + '<p class="sub">Tout est à jour.</p>';
    return u.head('À confirmer') + (r.length ? `<p class="sub">Décoche ce que tu n’as pas fait : ce sera retiré du calendrier.</p><div class="xl">${r.map(e => `<label class="sw"><span><b>${u.esc(u.evName(e))}</b><span>${u.esc([u.dayTxt(e.date, { weekday: 'long', day: 'numeric', month: 'long' }), e.h, u.dur(e.min)].filter(Boolean).join(' · '))}</span></span><input type="checkbox" data-c="xfT" data-id="${e.id}" ${non.has(e.id) ? '' : 'checked'}></label>`).join('')}</div>` : '')
      + (f.length ? `${r.length ? '<h3>À noter à part</h3>' : ''}<ul class="ags">${f.map(rang).join('')}</ul>` : '')
      + (r.length ? `<div class="bar">${u.btn('xfOk', !n ? 'Rien de fait' : n < r.length || f.length ? `Noter ${u.pl(n, 'séance')}` : n > 1 ? 'Tout est fait' : 'C’est fait', 'main')}</div>` : '');
  }); };
  return {
    rapide: e => rapide(e, sp(e)), couper, ouvrir, la,
    big: its => X?.big && its.find(i => la(i.e)),
    // Sous la ligne qui vient d'être confirmée. big : la carte du jour ne s'ouvre pas, « Préciser » mène au formulaire (type, durée, photos)
    suite: (e, big) => la(e) ? `<div class="xf"><p>Comment c’était ?<span>${big ? `<button class="lk" data-a="xfEd" data-id="${e.id}">Préciser</button>` : ''}<button class="lk" data-a="xfNo">Annuler</button></span></p>${u.feelBar('xfFeel', e.feel)}</div>` : '',
    // Noté par erreur et vu trop tard : une séance prévue, sans ressenti ni photo, peut redevenir à faire
    remet: e => !!e.ok && !e.feel && !e.ph?.length && !e.hr && !!(e.auto || e.serie || e.pg) && rapide(e, sp(e)) && e.date >= addDays(u.today(), -JOURS_OUBLI),
    // vieux : aussi quand le dernier oubli a plus de deux jours
    barre(vieux) {
      const l = liste(), x = X && !X.big && ev(X.id), ici = la(x) && x.date !== u.today() ? x : null; if (!ici && (!l.length || (!vieux && l[0].date < addDays(u.today(), -2)))) return '';
      const n = l.length, lk = (a, t, d = '') => `<button class="lk" data-a="${a}" ${d}>${t}</button>`;
      return `<section class="pan"><h2>${ici ? 'C’est noté' : n > 1 ? `${n} ${motDe(l, u.spOf)} à confirmer` : 'À confirmer'}</h2><ul>${rang(ici || l[0])}</ul>${ici ? n ? `<div class="lks">${lk('late', `Encore ${n} à confirmer`)}</div>` : '' : n > 1 ? `<div class="lks">${l.every(e => rapide(e, sp(e))) ? lk('xfAll', 'Tout est fait') : ''}${lk('late', `Voir les ${n}`)}</div>` : rapide(l[0], sp(l[0])) ? `<div class="lks">${lk('evNo', 'Pas fait', `data-id="${l[0].id}"`)}</div>` : ''}</section>`;
    },
    A: {
      logEv: d => { const e = ev(d.id); if (!e) /* retirée depuis dans une autre fenêtre */ return u.render(); if (!rapide(e, sp(e)) || tropTot(e, Date.now())) return u.log(d); X = { id: e.id, own: e.own, big: !!d.b, t: performance.now() }; e.ok = true; e.own = true; u.save(); u.close(); u.render(); if (!document.querySelector('main .xf')) u.toast('C’est noté.', '<button data-a="xfNo">Annuler</button>'); },
      xfFeel: d => { if (X && performance.now() - X.t < 400) return; /* double appui sur « C'est fait » */ const e = X && ev(X.id); X = null; if (e) { e.feel = +d.v; u.save(); } u.render(); },
      xfNo: () => { const e = X && ev(X.id), vu = document.querySelector('main .xf'); if (e) defait(e, X.own); X = null; u.save(); u.render(); if (!vu) u.toast('Annulé.'); },
      xfEd: d => { X = null; u.render(); u.ed(d); },
      evNo: d => { u.close(); u.undoable('Retiré du calendrier.', () => u.sans(d.id)); },
      xfRe: d => { const e = ev(d.id); u.close(); if (e) u.undoable('Remise à faire.', () => defait(e, true)); },
      xfAll: () => { const l = liste().filter(e => rapide(e, sp(e))); u.undoable(`${u.pl(l.length, 'séance notée', 'séances notées')}.`, () => l.forEach(e => { e.ok = true; e.own = true; })); },
      xfOk: () => { const l = liste().filter(e => rapide(e, sp(e))), oui = l.filter(e => !non.has(e.id)).map(e => e.id), no = l.filter(e => non.has(e.id)).map(e => e.id); u.close(); u.undoable([oui.length && u.pl(oui.length, 'séance notée', 'séances notées'), no.length && u.pl(no.length, 'retirée du calendrier', 'retirées du calendrier')].filter(Boolean).join(', ') + '.', () => { oui.forEach(i => { const e = ev(i); if (e) e.ok = e.own = true; }); no.forEach(u.sans); }); },
    },
    C: { xfT: (el, d) => { if (el.checked) non.delete(d.id); else non.add(d.id); u.draw(); } },
  };
}
