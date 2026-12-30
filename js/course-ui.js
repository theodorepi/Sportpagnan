// Écrans de « Ma course » : fiche d'une épreuve de distance à venir, temps visé à la saisie, accueil, résultat. Les calculs sont dans course.js.
// x : ce que l'appli prête (voir courseUI dans app.js), pour garder ce module à part
import * as CR from './course.js';
import { clock, evDone, fmtKm, num } from './logic.js';

export function courseUI(x) {
  const { S, today, spOf, epreuve, esc, btn, head, chip, ic, fdate } = x;
  let ed = '', memo = null; // ed : course dont le formulaire est ouvert
  const sp = e => spOf(e.sp || 'volley'), is = e => epreuve(e) && sp(e).k === 'dist', get = id => S().events.find(e => e.id === id);
  const nom = e => String(e.opp || '').trim() || x.titre(e), $ = q => document.querySelector(q), kmV = (s, km) => km ? String(s.m ? Math.round(km * 1000) : km).replace('.', ',') : '', kmDe = (s, t) => Math.max(0, num(t)) / (s.m ? 1000 : 1);
  const vaut = (s, km) => CR.vaut(x.acts(), today(), s, km);
  const court = d => fdate(d, { day: 'numeric', month: 'short' }).replace(/\.$/, '');
  const source = (s, v) => `${v.act.e.kind === 'match' ? 'ta course' : 'ta sortie'} de ${fmtKm(s, Math.round(v.act.e.km * 10) / 10)} du ${court(v.act.date)}`;

  // Le temps visé face au niveau du jour. Une estimation ne se dit jamais à la seconde
  const dit = (f, v) => v.k === 'rec' ? f.k === 'loin' ? `${CR.ecart(f.d)} de mieux que ton record` : '' : f.k === 'flou' ? '' : f.k === 'loin' ? `Environ ${CR.ecart(f.d)} à gagner` : f.k === 'portee' ? 'À ta portée aujourd’hui' : 'Tu as de la marge aujourd’hui';

  // Sous les champs distance et temps : l'allure de ce qui est écrit, ou l'estimation à reprendre d'un appui
  function aide(s, km, txt, id = '') {
    const t = CR.lire(txt, km, s), v = km ? vaut(s, km) : null;
    if (String(txt).trim() && km && !t) return `Ce temps ne va pas avec ${fmtKm(s, km)}. Écris-le comme 45:00 ou 1 h 45.`;
    if (t && km) { const m = v && dit(CR.face(v, t), v); return `${[CR.temps(t), CR.allure(s, km, t)].filter(Boolean).join(', soit ')}${m ? `. ${m}` : ''}.`; }
    if (!v) return '';
    return `${v.k === 'est' ? v.dur ? `Aujourd’hui, tu ferais environ ${CR.temps(v.t)}` : `Aujourd’hui, tu ferais ${CR.temps(v.t)} ou mieux` : `Ton record sur cette distance : ${CR.temps(v.t)}`}.${v.k === 'est' && !v.dur ? '' : ` <button class="lk in" data-a="crViser" data-id="${id}" data-v="${CR.temps(v.t)}">Viser ce temps</button>`}`;
  }
  const champs = (s, km, txt, id = '', d = `data-id="${id}"`) => `<div class="two"><label class="fld">Distance (${s.m ? 'm' : 'km'})<input id="crk" inputmode="decimal" data-i="crk" ${d} value="${esc(km)}" autocomplete="off"></label><label class="fld">Temps visé<input id="crt" data-i="crt" ${d} value="${esc(txt)}" placeholder="Facultatif" autocomplete="off"></label></div><p class="sub crn" id="crn">${aide(s, kmDe(s, km), txt, id)}</p>`;
  function vise(e, txt) {
    const s = sp(e), b = CR.poser(CR.lire(txt, e.km, s), e.km); if (CR.but(e, s)?.txt) delete e.aim;
    if (b) { e.but = b; e.min = b.t; } else delete e.but; e.own = true;
  }

  const passages = (s, b, ouvert) => { const l = b ? CR.passages(s, b.km, b.t) : []; return !l.length ? '' : `<details class="crp" ${ouvert ? 'open' : ''}><summary>Temps de passage${ic('down')}</summary><ul>${l.map(p => `<li><span>${p.n}</span><b>${clock(p.t)}</b></li>`).join('')}</ul></details>`; };
  function fiche(e) {
    const s = sp(e), b = CR.but(e, s), r = CR.reste(today(), e.date), v = r.j < 0 ? null : vaut(s, e.km), d = `data-id="${e.id}"`, fc = b && v && CR.face(v, b.t), st = !fc || (fc.k === 'loin' && r.j < 8) /* la dernière semaine, plus rien ne se gagne */ ? '' : dit(fc, v), m = !v && e.km && r.j > 1 ? CR.manque(s, e.km) : 0, al = b && CR.allure(s, b.km, b.t);
    const note = v?.k === 'est' ? `Estimé d’après ${source(s, v)}${v.dur ? '' : ', sans doute pas à fond'}.` : m ? `Note une sortie d’au moins ${m} km avec sa durée pour connaître ton temps estimé du jour.` : '';
    return head(esc(nom(e))) + `<p class="sub">${esc([e.km && (!b || v || al) && fmtKm(s, e.km), x.cap(fdate(e.date)), e.h, e.place].filter(Boolean).join(' · '))}</p>
      <div class="crh">${chip(s.id)}<div><b>${r.txt || 'À noter'}</b>${st ? `<span>${st}</span>` : ''}</div></div>
      ${b ? `<div class="crv"><div><span>Temps visé</span><b>${CR.temps(b.t)}</b>${al && v ? `<span>${al}</span>` : ''}</div>${v ? `<div><span>${v.k === 'est' ? v.dur ? 'Aujourd’hui, environ' : 'Aujourd’hui' : 'Ton record'}</span><b>${CR.temps(v.t)}</b><span>${v.k === 'est' ? v.dur ? `de ${CR.temps(v.de)} à ${CR.temps(v.a)}` : 'ou mieux' : CR.allure(s, e.km, v.t)}</span></div>` : al ? `<div><span>${s.pace === 'h' ? 'Vitesse moyenne' : 'Allure'}</span><b>${al.replace(/ (.*)/, ' <small>$1</small>')}</b></div>` : e.km ? `<div><span>Distance</span><b>${fmtKm(s, e.km).replace(/ ([a-z]+)$/, ' <small>$1</small>')}</b></div>` : ''}</div>`
        : e.km ? `<div class="crs"><label class="fld">Temps visé<input id="crt" data-i="crt" data-c="crt" ${d} value="" placeholder="${v ? CR.temps(v.t) : s.id === 'running' ? '45:00 ou 1 h 45' : '1 h 45'}" autocomplete="off"></label><p class="sub crn" id="crn">${aide(s, e.km, '', e.id)}</p></div>`
        : `<p class="sub">Ajoute la distance pour fixer un temps visé.</p>`}
      ${e.aim && !b?.txt ? `<p>Objectif : ${esc(e.aim)}</p>` : ''}${note ? `<p class="sub">${note}</p>` : ''}${r.j < 0 ? '' : x.veille(e)}${r.j < 0 ? '' : passages(s, b, r.j < 8)}
      <div class="stack">${x.prepa(e)}${r.j > 0 ? '' : btn('logEv', `${ic('check')}C’est fait`, 'main', d)}${btn('crEd', e.km ? `${ic('edit')}Modifier` : 'Ajouter la distance', e.km ? 'soft' : 'main', d)}${x.agenda(e)}</div>`;
  }
  function form(e) {
    const s = sp(e), b = CR.but(e, s), d = `data-id="${e.id}"`, f = (k, l, ph = '') => `<label class="fld">${l}<input id="ev${k}" data-i="evf" data-f="${k}" ${d} value="${esc(e[k] || '')}" placeholder="${ph}" autocomplete="off"></label>`;
    return head(esc(nom(e))) + `${f('opp', 'Nom')}${champs(s, kmV(s, e.km), b ? CR.temps(b.t) : '', e.id)}
      <div class="two"><label class="fld">Heure<input type="time" id="evh" data-i="evf" data-f="h" ${d} value="${esc(e.h || '')}"></label><label class="fld">Date<input type="date" id="evd" data-c="evd" ${d} value="${e.date}"></label></div><p class="sub" id="evb">${x.occupe(e)}</p>
      ${f('place', 'Lieu')}${e.aim && !b?.txt ? f('aim', 'Objectif') : ''}
      <div class="stack">${btn('crOk', 'Terminé', 'main')}${btn('evDel', 'Supprimer', 'soft', d)}${e.serie && S().events.some(o => o.serie === e.serie && o.date > e.date) ? btn('evDel', 'Supprimer celle-ci et les suivantes', 'soft', `${d} data-all="1"`) : ''}</div>`;
  }
  // Même endroit que l'accueil montre déjà « demain » : la prochaine épreuve prend la moitié de la ligne, jamais une ligne de plus
  const PRES = 140; // vingt semaines : le plan le plus long de « Me préparer »
  return {
    is, nom, but: e => CR.but(e, sp(e)), allure: id => CR.cible(S().events, today(), spOf(id)), avec: q => CR.avec(q.b, CR.cible(S().events, today(), spOf(q.sp))),
    // null : la fiche habituelle prend la suite (épreuve déjà faite, autre sport)
    sheet: e => is(e) && !evDone(e) ? ed === e.id ? form(e) : fiche(e) : null, ouvre: () => { ed = ''; },
    plan: (s, Q) => champs(s, Q.km, Q.but || ''),
    // Ce que « Planifier » enregistre : le temps visé, et une durée crédible pour le calendrier
    planifie: (s, Q) => { const km = kmDe(s, Q.km), b = CR.poser(CR.lire(Q.but, km, s), km), v = km ? vaut(s, km) : null; return { ...(b && { but: b }), min: b?.t || v?.t || (km && x.allure(s.id) * km) || Q.min || 60 }; },
    proche: k => CR.prochaine(S().events, k, e => e.date > k && epreuve(e), PRES),
    case: e => `<button class="nxt" data-a="ev" data-id="${e.id}"><b>${CR.reste(today(), e.date).txt}</b><span>${esc(nom(e))}</span></button>`,
    jour: e => { const s = sp(e), b = CR.but(e, s); return [e.h, b ? `${e.h ? 'o' : 'O'}bjectif ${CR.temps(b.t)}` : '', b && CR.allure(s, b.km, b.t), !b && e.km && fmtKm(s, e.km), e.place].filter(Boolean).join(' · '); }, aPassages: e => { const s = sp(e), b = CR.but(e, s); return !!b && CR.passages(s, b.km, b.t).length > 0; },
    // Saisie du résultat : le temps reste à écrire, le temps visé n'est là que pour mémoire
    note: e => { const b = e && CR.but(e, sp(e)); return `Mets ton temps officiel.${b ? ` Tu visais ${CR.temps(b.t)}.` : ''}`; },
    mot: e => CR.bilan(e, sp(e))?.txt || '',
    fini: e => { const s = sp(e), r = CR.bilan(e, s); return r && [r.txt, `${CR.temps(e.min)}, pour un temps visé de ${CR.temps(r.t)}.`]; },
    verdict: e => { const s = sp(e), r = CR.bilan(e, s), b = CR.but(e, s); return r ? `<p class="crb ${r.d < 0 ? 'non' : ''}"><b>${r.txt}</b><span>Temps visé : ${CR.temps(r.t)}</span></p>` : b && !b.txt ? `<p class="sub">Temps visé : ${CR.temps(b.t)}${b.km ? ` sur ${fmtKm(s, b.km)}` : ''}</p>` : ''; },
    A: {
      crEd: d => { ed = d.id; x.redraw(); $('dialog').scrollTop = 0; }, crOk: () => { ed = ''; x.redraw(); $('dialog').scrollTop = 0; },
      crViser: d => { if (d.id) { const e = get(d.id); vise(e, d.v); x.save(); } else x.Q().but = d.v; x.redraw(); },
    },
    I: {
      crk: (el, d) => { const e = d.id && get(d.id), s = e ? sp(e) : spOf(x.Q().sp), t = $('#crt').value; if (e) { e.km = kmDe(s, el.value); vise(e, t); } else x.Q().km = el.value; $('#crn').innerHTML = aide(s, kmDe(s, el.value), t, d.id || ''); },
      crt: (el, d) => { const e = d.id && get(d.id), s = e ? sp(e) : spOf(x.Q().sp), km = e ? e.km : kmDe(s, x.Q().km); if (e) vise(e, el.value); else x.Q().but = el.value; $('#crn').innerHTML = aide(s, km, el.value, d.id || ''); },
    },
    K: { crt: (el, d) => { setTimeout(() => { if (el.isConnected && !ed && get(d.id)?.but) x.redraw(); }, 200); } /* après l'appui en cours : redessiner tout de suite ferait perdre le bouton touché */ },
  };
}
