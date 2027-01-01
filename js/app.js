import { signalerUI } from './signaler.js';
import { CATS, EQUIP, EXOS, SKILLS, TEMPLATES, TESTS, TOP, slug } from './exos.js';
import * as L from './logic.js';
import * as M from './matchs.js';
import * as R from './sorties.js';
import { SPORTS, FAMS, like, sportOf } from './sports.js';
import * as SQ from './seances.js';
import * as BI from './bilans.js';
import * as PH from './photos.js';
import * as PT from './partage.js';
import * as TR from './traces.js';
import * as H8 from './cardio.js';
import * as VX from './voix.js'; import * as AN from './annonces.js';
import * as PRG from './programmes.js';
import * as PL from './plans.js';
import { SPRITE, hasSol, teintes, barre } from './sols.js';
import * as C from './charts.js';
import * as G3 from './gestes3d.js';
import * as GS from './gestes.js';
import * as MU from './muscles.js';
import * as C3 from './corps3d.js';
import * as FD from './fond.js';
import * as CP from './copies.js';
import { driveUI } from './drive-ui.js';
import { geneUI } from './gene-ui.js'; import { pauseUI } from './pause-ui.js';
import { retroUI } from './retro-ui.js';
import { mosaiqueUI } from './mosaique-ui.js'; import { suiviUI } from './suivi-ui.js';
import { proposeUI } from './propose-ui.js'; import { premiereUI } from './premiere-ui.js'; import * as PM from './premiere.js';
import { recuUI } from './recu-ui.js'; import { textePlan, texteDefi, texteSeance } from './recu.js';
import { echUI } from './echauffement-ui.js';
import * as MT from './montre.js';
import * as CO from './compets.js';
import * as DF from './defis.js';
import { expressUI } from './express.js';
import { veilleUI } from './veille.js';
import { formeUI } from './forme-ui.js';
import { rdvUI } from './rdv-ui.js';
import { reglagesUI } from './reglages.js';
import * as CR from './course.js';
import { courseUI } from './course-ui.js';
import { prepaUI } from './prepa-ui.js';
import * as FI from './fin.js'; import * as OR from './ordre.js'; import { seul } from './propose.js'; import * as KE from './garder.js'; import { hits } from './gene.js';
import { agendaUI } from './agenda.js'; import { agendaSync } from './agenda-sync.js';
import * as GE from './geant.js';
import * as DX from './a-deux.js'; import { deuxUI } from './a-deux-ui.js';
import * as MO from './mode.js';
import * as store from './store.js';
import * as PA from './passage.js';
import { S, save, uid, exo, tpl } from './store.js';
import * as RC from './recherche.js';
import { recordsUI } from './records-ui.js';
import * as EA from './eau.js'; import { eauUI } from './eau-ui.js';
import * as RP from './reprise.js';
import * as TX from './texte.js';
import { installerUI } from './installer.js';

const { nf, clock, dkey, kdate, addDays, monday, fmtSet, fmtTarget, isSec, hasA } = L;
const $ = s => document.querySelector(s), main = $('main'), nav = $('nav'), sheet = $('#sheet'), toastEl = $('#toast');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const today = () => dkey(Date.now());
const fdate = (k, o = { weekday: 'long', day: 'numeric', month: 'long' }) => kdate(k).toLocaleDateString('fr-FR', o).replace(/\b1(?= \p{L})/u, '1er');
const cap = s => s[0].toUpperCase() + s.slice(1);
const pl = (n, w, ws = w + 's') => `${nf(n, 0)} ${n < 2 ? w : ws}`;
const go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };

const PATHS = { eau: 'M12 3.500c3.500 4.200 6 7.300 6 10.500a6 6 0 0 1-12 0c0-3.200 2.500-6.300 6-10.500z', duo: 'M9 5a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM2.500 20c.5-3.600 3-5.500 6.500-5.500s6 1.900 6.500 5.500M15.500 5.300a3.500 3.500 0 0 1 0 6.400M18 15c2 .7 3.200 2.400 3.500 5', user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6',
  poids: 'M8 12h8M8 6v12M4.500 9v6M16 6v12M19.500 9v6', dl: 'M12 4v11M7 11l5 5 5-5M4 20h16', home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z', list: 'M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  watch: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM9 7.500l.500-4.500h5l.500 4.500M9 16.500l.500 4.500h5l.500-4.500M12 9.800V12l1.500 1', flag: 'M6 21V4M6 4.5h11l-2.5 4 2.5 4H6', chart: 'M4 20V10M10 20V4M16 20v-7M21 20H3', gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7',
  grand: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', down: 'm5 9 7 7 7-7', up: 'm5 15 7-7 7 7', check: 'm5 12.5 4.5 4.5L19 7', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', swap: 'M4 8h14l-4-4M20 16H6l4 4',
  star: 'm12 4 2.4 5.1 5.6.7-4.1 3.9 1 5.6L12 16.6l-4.9 2.7 1-5.6L4 9.8l5.6-.7z', play: 'M8 5v14l11-7z', pause: 'M8 5v14M16 5v14', prev: 'M18 6 9 12l9 6zM6 6v12', nextp: 'M6 6l9 6-9 6zM18 6v12', grip: 'M5 9h14M5 15h14',
  vol: 'M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12', mute: 'M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5', body: 'M12 3a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 10.500h12M9 10.500V21M15 10.500V21M9 15h6',
  addsq: 'M4 4h16v16H4zM12 8v8M8 12h8', menu: 'M4 7h16M4 12h16M4 17h16', dotsv: 'M12 5v.01M12 12v.01M12 19v.01', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', share: 'M12 15V4M8 8l4-4 4 4M5 12v8h14v-8', cam: 'M4 8h4l1.5-3h5L16 8h4v11H4zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z', bat: 'M4 8h14v8H4zM18 11h2v2h-2M7 11v2', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', info: 'M12 11v6M12 7.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', x: 'M6 6l12 12M18 6 6 18', dots: 'M5 12h.01M12 12h.01M19 12h.01', edit: 'M4 20h4L19 9l-4-4L4 16z', link: 'M9 15l6-6M10 7l2-2a4 4 0 0 1 6 6l-2 2M14 17l-2 2a4 4 0 0 1-6-6l2-2',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATHS[n]}" ${n.startsWith('dots') ? 'stroke-width="3.5"' : ''}/></svg>`;
const vm = (m, v) => `${nf(v, L.METRICS[m].d ?? 1)} ${L.METRICS[m].unit}`;
const xs = id => S.ex[id] || {}, setX = (id, o) => { S.ex[id] = { ...xs(id), ...o }; };
const play = (a, label, data) => `<button class="play" data-a="${a}" aria-label="${label}" ${data}>${ic('play')}</button>`;
// Sol de chaque sport : une vignette pour le reconnaître, une teinte pour les graphiques
document.body.insertAdjacentHTML('afterbegin', SPRITE);
let tnK = '', tnV = {}, tnOk = false; // tnOk : liste des sports déjà relue pour ce dessin
const spN = id => { if (!tnOk || !(id in tnV)) { tnOk = true; const l = ['muscu', ...allSp().map(s => s.id)], k = l.join(); if (k !== tnK) { tnK = k; tnV = teintes(l); } } return tnV[id] ?? 8; }, col = id => `var(--c${spN(id)})`;
const solId = id => hasSol(id) ? id : spOf(id)?.k || 'temps';
const chip = (id, cls = '') => `<i class="sol ${cls}"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#sol-${solId(id)}"/></svg></i>`;
const spName = id => id === 'muscu' ? 'Muscu' : spOf(id).name;
const unit = (v, u) => `${v}<small> ${u}</small>`;
const btn = (a, label, cls = '', data = '') => `<button class="btn ${cls}" data-a="${a}" ${data}>${label}</button>`;
const ico = (a, name, label, data = '', cls = '') => `<button class="icb ${cls}" data-a="${a}" aria-label="${label}" ${data}>${ic(name)}</button>`;
const seg = (a, cur, opts, data = '') => `<div class="seg" role="group">${opts.map(([v, n]) => `<button ${data} data-a="${a}" data-v="${v}" aria-pressed="${v === cur}">${n}</button>`).join('')}</div>`;
const chips = (a, cur, opts) => `<div class="chips scroll">${opts.map(([v, n]) => `<button data-a="${a}" data-v="${esc(v)}" aria-pressed="${v === cur}">${esc(n)}</button>`).join('')}</div>`;
const top = (t, right = '', back = '') => `<header class="top">${back ? ico('back', 'left', 'Retour', `data-to="${back}"`) : ''}<h1>${t}</h1>${right}</header>`;
const empty = (t, d, b = '') => `<div class="empty"><h2>${t}</h2><p>${d}</p>${b}</div>`;

// ---------- Fenêtres et annulation
let PQ = null; // brouillon de « Planifier »
let sheetFn = null, undoSnap = null, toastT, toastAt = 0;
const drawSheet = () => { tnOk = false; const y = sheet.scrollTop; sheet.innerHTML = sheetFn(); sheet.scrollTop = y; pics(sheet); sheet.querySelectorAll('.chips.scroll').forEach(c => { const b = c.querySelector('[aria-pressed=true]'); if (b && b.offsetLeft - c.offsetLeft + b.offsetWidth > c.clientWidth) c.scrollLeft = b.offsetLeft - c.offsetLeft - 40; }); };
const open = f => { sheetFn = f; drawSheet(); if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; };
const close = () => sheet.open && sheet.close();
sheet.addEventListener('close', () => {
  if ((sheetFn === pickSheet || sheetFn === gearSheet && gearBack) && P?.back) { const f = P.back; P = null; return f(); } // choix ouvert depuis une autre fenêtre
  if (sheetFn === exoSheet && X && !X.edit && !X.sv && X.name.trim()) toast('Exercice non enregistré.', '<button data-a="xBack">Reprendre</button>');
  if (sheetFn === logSheet && B && B0 && JSON.stringify(B) !== B0) { setDraft({ b: B, t: Date.now() }); toast('Brouillon gardé.', '<button data-a="drOpen">Reprendre</button>'); } B0 = '';
  if (sheetFn === bodySheet && Object.values(bdV).some(Boolean)) toast('Mesures non enregistrées.', '<button data-a="bodyNew">Reprendre</button>');
  if (sheetFn === planSheet && Q && Q0 && JSON.stringify(Q) !== Q0) { PQ = structuredClone(Q); toast('Brouillon gardé.', '<button data-a="plOpen">Reprendre</button>'); } Q0 = '';
  if (S.events.some(e => e.tmp)) { S.events = S.events.filter(e => !e.tmp || L.evDone(e)); S.events.forEach(e => { delete e.tmp; }); save(); } // sortie ouverte puis fermée sans rien saisir
  render();
});
sheet.addEventListener('click', e => { if (e.target === sheet) close(); });
const head = t => `<header class="sh"><h2>${t}</h2>${ico('close', 'x', 'Fermer')}</header>`;
function toast(msg, act = '') {
  toastAt = Date.now(); clearTimeout(toastT); toastEl.innerHTML = `<span>${msg}</span>${act}`; toastEl.hidden = false;
  toastT = setTimeout(() => { toastEl.hidden = true; }, act ? 7000 : 3000);
}
// Message à l'intérieur d'une fenêtre ouverte
const toastIn = m => { const p = sheet.querySelector('#zn'); if (p) { p.textContent = m; p.setAttribute('role', 'alert'); p.scrollIntoView({ block: 'center' }); } };
// Valeur improbable : on demande une fois, un deuxième appui sur le même bouton confirme
let sureK = '';
const odd = (q, key, say = toastIn) => { if (!q || sureK === key) { sureK = ''; return false; } sureK = key; say(`${q} Si oui, touche encore le bouton.`); return true; };
const undoable = (msg, f) => { const was = store.snapshot(); f(); undoSnap = [was, store.snapshot()]; save(); render(); toast(msg, '<button data-a="undo">Annuler</button>'); };

let majW = null; // nouvelle version prête
// Version installée, demandée au service worker qui sert la page
let ver = null;
const askVer = () => { const w = navigator.serviceWorker?.controller; if (!w || ver) return; const c = new MessageChannel(); c.port1.onmessage = e => { ver = e.data; if (route()[0] === 'reglages') render(); }; w.postMessage('version', [c.port2]); };
const verTxt = () => { askVer(); return ver ? `Version du ${new Date(ver.t).toLocaleString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} (${ver.v})` : 'Version en cours de lecture'; };
const majBar = () => majW && !S.live && !S.run ? `<section class="pan maj"><h2>Nouvelle version prête</h2><p class="sub">Tes données ne bougent pas : une copie est faite juste avant.</p>${btn('majGo', 'Mettre à jour', 'main')}</section>` : '';
// Copies de sécurité et restauration
let cpL = [], RB = null;
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const cpDay = t => new Date(t).toLocaleString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
const cpSheet = () => head('Copies sur ce téléphone') + `<p class="sub">L’appli en fait une chaque jour où tu l’utilises, et une avant chaque mise à jour. Elles aident après une erreur, mais disparaissent avec le téléphone : garde aussi une sauvegarde ailleurs. Les photos n’y sont pas copiées.</p>${cpL.length ? `<ul class="ags">${cpL.map(c => `<li class="ag"><button data-a="cpBack" data-t="${c.t}"><span><b>${cpDay(c.t)}</b><span>${{ maj: 'Avant une mise à jour', rest: 'Avant une restauration' }[c.why] || 'Copie du jour'}, ${pl(c.n?.a || 0, 'activité')}</span></span>${ic('right')}</button></li>`).join('')}</ul>` : '<p>Aucune copie pour l’instant.</p>'}<p class="sub" id="zn"></p>`;
const actN = o => o.logs.length + o.events.filter(L.evDone).length, seaN = o => (o.tpls?.length || 0) + (o.seqs?.length || 0);
const lastAct = o => [...o.logs.map(l => dkey(l.t)), ...(o.events || []).filter(L.evDone).map(e => e.date)].sort().pop() || '';
const sureBack = (o, from) => { RB = o; const a = lastAct(S), b = lastAct(o), d = k => k ? fdate(k, { day: 'numeric', month: 'short' }) : 'Aucune'; return head('Remplacer tes données ?') + `${a > b ? '<p><b>Attention, ce téléphone a des activités plus récentes.</b> Elles ne sont pas dans cette sauvegarde.</p>' : ''}<table class="tbl"><thead><tr><th></th><th>Maintenant</th><th>Après</th></tr></thead><tbody><tr><td>Activités</td><td>${actN(S)}</td><td>${actN({ events: [], ...o })}</td></tr><tr><td>Séances créées</td><td>${seaN(S)}</td><td>${seaN(o)}</td></tr><tr><td>Dernière activité</td><td>${d(a)}</td><td>${d(b)}</td></tr></tbody></table><p class="sub">Tout ce qui est dans l’appli sera remplacé par ${from}. Une copie de l’état actuel est gardée sur ce téléphone.</p>${AV.avis(o)}<div class="bar">${btn('close', 'Annuler', 'soft')}${btn('backOk', 'Remplacer', 'main')}</div>`; };

// ---------- Accueil
// Sport d'un événement : sans indication, c'est du volley (données d'avant le choix des sports)
const MUSCU = { id: 'muscu', name: 'Muscu', k: 'temps', g: 'Compétition', min: 180 };
const spOf = id => id === 'muscu' ? MUSCU : SPORTS.find(s => s.id === id) || { g: 'Compétition', ...(S.mine.find(s => s.id === id) || { id, name: 'Sport', k: 'temps', min: 60 }) };
const evSp = e => spOf(e.sp || 'volley'), spF = id => id === 'volley' ? {} : { sp: id }, low = n => n[0].toLowerCase() + n.slice(1);
const mySp = () => (S.sports || []).map(spOf), spLabel = () => mySp().length === 1 ? mySp()[0].name : 'Sport';
const allSp = () => [...new Set([...(S.sports || []), ...S.events.map(e => e.sp || 'volley')])].filter(x => x !== 'muscu').map(spOf);
const evTitle = e => { const s = evSp(e), ty = e.kind === 'entr' && e.ty && SQ.typeOf(s, e.ty); if (e.wo && e.name) return e.name; if (ty) return `${s.name} · ${low(ty.name)}`; if (e.kind === 'match') { const g = CO.gOf(s, e); return s.id === 'muscu' || (s.id !== 'volley' && mySp().filter(x => x.g === s.g).length > 1) ? `${g} ${low(s.name)}` : g; } return s.k === 'club' ? `Entraînement ${low(s.name)}` : s.name; };
const evName = e => { const s = evSp(e); return e.kind === 'match' && e.opp ? low(e.opp).startsWith(low(CO.gOf(s, e))) ? e.opp : `${CO.gOf(s, e)} : ${e.opp}` : e.km && !e.wo ? `${evTitle(e)} ${L.fmtKm(s, e.km)}` : evTitle(e); };
const evDur = e => e.min ? L.dur(e.min) : '';
const evInfo = e => [e.h, e.home === true ? 'à domicile' : e.home === false ? 'à l’extérieur' : ''].filter(Boolean).join(', ');
const dayItems = k => {
  const linked = new Set(S.plan.map(p => p.log).filter(Boolean));
  return [
    ...S.plan.filter(p => p.date === k && tpl(p.tpl)).map(p => ({ p, name: tpl(p.tpl).name, done: p.log, late: !p.log && k < today() })),
    ...S.events.filter(e => e.date === k).map(e => ({ e, name: evName(e), done: L.evDone(e), late: !L.evDone(e) && k < today() })),
    ...S.logs.filter(l => dkey(l.t) === k && !linked.has(l.id)).map(l => ({ name: l.name, done: l.id })),
  ];
};
// Un circuit dure un temps exact, une séance classique est estimée
const finOf = t => !t.circ && t.fin?.items.length ? t.fin : null;
const mins = t => t.circ ? Math.ceil(L.circLen(t.circ, t.items.length) / 60) : L.estimate(t.items) + (finOf(t) ? Math.ceil(L.circLen(t.fin.circ, t.fin.items.length) / 60) : 0);
const summary = t => `${pl(t.items.length, 'exercice')}${finOf(t) ? ` + ${L.CIRC[t.fin.circ.m].name}` : ''} · ${t.circ ? `${L.CIRC[t.circ.m].name}, ` : 'environ '}${L.dur(mins(t))}`;
const ago = t => { const d = Math.round((kdate(today()) - kdate(dkey(t))) / L.DAY); return d < 1 ? 'faite aujourd’hui' : d === 1 ? 'faite hier' : d < 14 ? `faite il y a ${d} jours` : d < 60 ? `faite il y a ${Math.floor(d / 7)} semaines` : `faite il y a ${Math.floor(d / 30)} mois`; };
// Séances faites ces 60 derniers jours d'abord, la plus fréquente en tête
const byUse = () => { const all = S.tpls.filter(t => !t.pg), u = new Map(all.map(t => [t, L.usage(S.logs, t.id, Date.now())])), used = all.filter(t => u.get(t).n).sort((a, b) => u.get(b).n - u.get(a).n || u.get(b).t - u.get(a).t); return { u, used, rest: all.filter(t => !used.includes(t)) }; };
const circTxt = c => `${L.CIRC[c.m].name}, ${pl(c.rounds, 'tour')} · ${c.on} s ${c.m === 'emom' ? 'par exercice' : 'd’effort'}${c.off ? `, ${c.off} s de repos` : ''}`;
const demoLk = () => MO.DEMO ? '' : '<button class="lk" data-a="demo">Voir l’appli avec des données d’exemple</button>';
const demoBar = () => store.hasDemo() ? `<p class="note">Tu vois des données d'exemple. <button class="lk" data-a="demoOff">Les effacer</button></p>` : '';

// Tout ce qui a été fait, séances et sports confondus, du plus récent au plus ancien
const hm = h => { const [a, b] = String(h || '12:00').split(':'); return (a * 60 + +b) * 6e4; };
const acts = () => [...S.logs.map(l => ({ sp: 'muscu', date: dkey(l.t), o: l.t, min: l.min, l })), ...S.events.filter(L.evDone).map(e => ({ sp: e.sp || 'volley', date: e.date, o: +kdate(e.date) + hm(e.h), min: e.min || 0, e }))].sort((a, b) => b.o - a.o);
const dayTxt = (d, o = { weekday: 'long', day: 'numeric', month: 'short' }) => d === today() ? 'Aujourd’hui' : d === addDays(today(), -1) ? 'Hier' : d === addDays(today(), 1) ? 'Demain' : cap(fdate(d, o));
// Une ligne d'agenda : le sport, ce qui est prévu ou fait, et le geste utile à droite
function agRow(i, d = '', short) {
  const e = i.e, l = i.done && !e && S.logs.find(x => x.id === i.done), t = i.p && tpl(i.p.tpl), date = e?.date || i.p?.date || today(), id = e ? e.sp || 'volley' : 'muscu', now = date <= today();
  const sub = e ? [e.h, e.home === true ? 'à domicile' : e.home === false ? 'à l’extérieur' : '', evDur(e), e.wo && e.km && L.fmtKm(evSp(e), e.km), i.done && L.pace(evSp(e), e.km, e.min), i.done && e.gr, i.done && e.feel && FEEL[e.feel - 1]] : l ? [L.dur(l.min), pl(L.countSets(l), 'série'), l.feel && FEEL[l.feel - 1]] : t ? [i.p.h, pl(t.items.length, 'exercice'), L.dur(mins(t))] : [];
  const act = e && !i.done && date === today() && S.run && S.run.ev === e.id ? '' : e && !i.done && date === today() && seqOf(e) ? `<button class="icb playb" data-a="runEv" data-id="${e.id}" aria-label="Commencer ${esc(i.name)}">${ic('play')}</button>` : i.done ? e?.kind === 'match' && CO.resOf(evSp(e), e) ? `<em class="${CO.duel(evSp(e), e) ? L.won(e.res) > 0 ? '' : 'pc' : e.rk <= 3 ? '' : 'pc'}">${esc(e.rk ? CO.nth(e.rk) : CO.resOf(evSp(e), e))}</em>` : `<span class="okd">${ic('check')}</span>` : e ? now ? btn('logEv', short ? 'Fait' : 'C’est fait', 'mini', `data-id="${e.id}" aria-label="C’est fait"`) : '' : date === today() ? `<button class="icb playb" data-a="start" data-id="${t.id}" data-plan="${i.p.id}" aria-label="Commencer ${esc(t.name)}">${ic('play')}</button>` : '';
  const xf = e ? XP.suite(e) : '';
  return `<li class="ag ${i.done ? 'done' : ''} ${xf ? 'agx' : ''}"><button data-a="${e ? 'ev' : i.done ? 'go' : 'plan'}" ${e ? `data-id="${e.id}"` : i.done ? `data-to="bilan-${i.done}"` : `data-id="${i.p.id}"`}>${chip(id)}<span><b>${esc(i.name)}</b><span>${d ? `${esc(d)} · ` : ''}${i.late && !e ? 'Pas faite · ' : ''}${esc([sub[0], RV.who(e || i.p, i.done), ...sub.slice(1)].filter(Boolean).join(' · '))}</span></span></button>${act}${xf}</li>`;
}
// ---------- Photos : l'activité garde les identifiants, les images sont dans js/photos.js
const pic = (id, cls = '') => `<img class="${cls}" data-ph="${id}" ${PH.ready(id) ? `src="${PH.ready(id)}"` : ''} alt="Photo de la séance">`;
const pics = box => box.querySelectorAll('img[data-ph]:not([src])').forEach(async i => { const u = await PH.url(i.dataset.ph).catch(() => ''); if (u) i.src = u; else { i.alt = 'Photo absente'; i.classList.add('no'); } });
const phOf = ref => ref === 'b' ? B : ref[0] === 'l' ? S.logs.find(l => l.id === ref.slice(2)) : S.events.find(e => e.id === ref.slice(2));
const phBox = (ref, l = []) => `<div class="phs">${l.map(id => `<button data-a="${ref === 'b' ? 'phDel' : 'phOpen'}" data-ref="${ref}" data-v="${id}" aria-label="${ref === 'b' ? 'Retirer la photo' : 'Voir la photo'}">${pic(id)}${ref === 'b' ? `<i>${ic('x')}</i>` : ''}</button>`).join('')}<label class="${l.length ? '' : 'wide'}">${ic('cam')}<span>${l.length ? 'Ajouter' : 'Ajouter des photos'}</span><input type="file" class="vh" id="ph-${ref}" accept="image/*" multiple data-c="phAdd" data-ref="${ref}"></label></div>`;
const phView = (ref, id) => () => head('Photo') + pic(id, 'phv') + `<div class="two">${btn('phDel', 'Supprimer', 'soft', `data-ref="${ref}" data-v="${id}"`)}${btn('shAct', `${ic('share')}Partager`, 'main', `data-ref="${ref}" data-v="${id}"`)}</div>`;
async function addPhotos(ref, files) {
  const o = phOf(ref); let bad = 0; if (!o || !files.length) return;
  for (const f of files.slice(0, 12)) try { const id = uid(); await PH.put(id, await PH.shrink(f)); await PH.url(id); (o.ph ||= []).push(id); } catch { bad++; }
  save(); if (sheet.open) drawSheet(); if (ref !== 'b') render(); if (bad) { const m = bad === files.length ? 'La photo n’a pas pu être ajoutée. Il manque peut-être de la place sur ce téléphone.' : `${pl(bad, 'photo')} n’${bad > 1 ? 'ont' : 'a'} pas pu être ajoutée${bad > 1 ? 's' : ''}.`; if (sheet.open && $('#zn')) toastIn(m); else toast(m); }
}
// Records battus par une sortie ou une séance, hors muscu
const spEvs = id => S.events.filter(e => (e.sp || 'volley') === id && L.evDone(e)).sort((a, b) => a.date + (a.h || '') < b.date + (b.h || '') ? -1 : 1);
const recV = (b, s) => b.u === 'km' ? L.fmtKm(s, b.v) : b.u === 's' ? clock(b.v) : b.u === 'dp' ? `${nf(b.v, 0)} m` : b.u === 'gr' ? esc(b.e.gr) : L.dur(b.v);
// Une activité faite, avec ses trois chiffres
const facts = a => { if (a.l) { const v = L.volume(a.l, exo); return [[L.dur(a.min), 'Durée'], [nf(L.countSets(a.l), 0), L.countSets(a.l) < 2 ? 'Série' : 'Séries'], v ? [`${nf(v, 0)} kg`, 'Soulevé'] : [nf(a.l.items.length, 0), a.l.items.length < 2 ? 'Exercice' : 'Exercices']]; }
  const e = a.e, s = evSp(e); if (e.kind === 'match' && !CO.duel(s, e)) { const c = { ...e, ...CO.old(e) }; return [e.km && [clock(Math.round(e.min * 60)), 'Temps'], c.rk && [CO.nth(c.rk), c.of ? `sur ${nf(c.of, 0)}` : 'Classement'], e.km && e.min && [L.pace(s, e.km, e.min), s.pace === 'h' ? 'Vitesse' : 'Allure'], !e.km && !c.gr && a.min && [L.dur(a.min), 'Durée'], c.gr ? [esc(c.gr), CO.scoreOf(s)[0]] : e.feel && [FEEL[e.feel - 1], 'Ressenti']].filter(Boolean).slice(0, 3); } return [e.km && [L.fmtKm(s, e.km), 'Distance'], e.km && e.min && [L.pace(s, e.km, e.min), s.pace === 'h' ? 'Vitesse' : 'Allure'], e.gr && [esc(e.gr), s.mark === 'Meilleure cotation' ? 'Cotation' : s.mark || 'Résultat'], e.nb && [nf(e.nb, 0), 'Réussis'], e.kind === 'match' && e.res && [esc(e.res), /^[vdn]/i.test(e.res) ? 'Résultat' : L.won(e.res) > 0 ? 'Victoire' : L.won(e.res) < 0 ? 'Défaite' : 'Résultat'], a.min && [L.dur(a.min), 'Durée'], e.feel && [FEEL[e.feel - 1], 'Ressenti']].filter(Boolean).slice(0, 3); };
const actCard = a => { const e = a.e, r = a.l ? L.recordsIn(S.logs, a.l, exo).length : BI.beaten(spEvs(a.sp), e, spOf(a.sp)).length, ph = (a.l || e).ph; return `<li><button class="act" data-a="${e ? 'ev' : 'go'}" ${e ? `data-id="${e.id}"` : `data-to="bilan-${a.l.id}"`}><span class="ah">${chip(a.sp)}<span><b>${esc(a.l ? a.l.name : e.kind === 'match' ? evName({ ...e, km: 0 }) : e.name || evTitle(e))}</b><span>${dayTxt(a.date)}</span></span>${r ? `<em>${pl(r, 'record')}</em>` : ''}${ph?.length ? pic(ph[0], 'pht') : e?.tr ? `<i class="trm c${spN(a.sp)}">${TR.mapSvg(e.tr, 44, 44, 5)}</i>` : ''}</span><span class="fc">${facts(a).map(([v, n]) => `<span><b>${v}</b><span>${n}</span></span>`).join('')}</span></button></li>`; };
// Ce qui presse, du plus au moins urgent. L'accueil n'en montre qu'un à la fois
function notes(k) {
  const out = [], sv = needSave(k), dn = DU.note(), gn = GU.note(k), ft = BI.fatigue(acts(), k), m = S.events.filter(e => e.kind === 'match' && e.date > k && !L.evDone(e)).sort((a, b) => a.date < b.date ? -1 : 1)[0], j = m && Math.round((kdate(m.date) - kdate(k)) / L.DAY);
  if (dn) out.push(dn); else if (sv) out.push({ ic: `<i class="sp rec">${ic('dl')}</i>`, t: 'Pense à sauvegarder', s: sv, a: 'export', d: '' });
  if (gn) out.push(gn);
  if (m && j < 8) out.push({ ic: chip(m.sp || 'volley'), t: esc(evName(m)), s: `${j === 1 ? 'Demain' : `Dans ${j} jours`}, ${fdate(m.date, { weekday: 'long' })}${m.h ? ` à ${esc(m.h)}` : ''}`, a: 'ev', d: `data-id="${m.id}"`, on: m.date });
  if (ft) { const [t, s] = fatTxt(ft); out.push({ ic: `<i class="sp fat">${ic('bat')}</i>`, t, s, a: 'go', d: 'data-to="forme"' }); }
  return out;
}
// Sports de distance où l'allure monte : quatre semaines contre les quatre d'avant
const faster = k => allSp().filter(s => s.k === 'dist').flatMap(s => {
  const es = S.events.filter(e => (e.sp || 'volley') === s.id && L.evDone(e) && e.km && e.min), of = (a, b) => es.filter(e => e.date > addDays(k, a) && e.date <= addDays(k, b)), x = of(-28, 0), y = of(-56, -28), sp = l => sum(l, 'km') / sum(l, 'min');
  return x.length > 2 && y.length > 2 && sp(x) / sp(y) > 1.01 ? [{ ic: chip(s.id), t: `${esc(s.name)} : tu vas plus vite`, s: `${L.pace(s, sum(x, 'km'), sum(x, 'min'))} en moyenne ces 4 semaines, contre ${L.pace(s, sum(y, 'km'), sum(y, 'min'))} juste avant`, a: 'spGo', d: `data-v="${s.id}"` }] : [];
});
const noteRow = n => `<li class="ag"><button data-a="${n.a}" ${n.d}>${n.ic}<span><b>${n.t}</b><span>${n.s}</span></span>${ic('right')}</button></li>`;
// Rappel : dix activités jamais sauvegardées, ou un mois et au moins cinq activités depuis la dernière sauvegarde
const needSave = k => { if (MO.DEMO || store.hasDemo()) return ''; const at = Math.max(S.saved || 0, DU.last()), l = acts(), n = l.filter(a => a.date > (at ? dkey(at) : '')).length; return !at ? n >= 10 ? `${pl(n, 'activité')} ne ${n > 1 ? 'sont' : 'est'} que sur ce téléphone` : '' : n >= 5 && dkey(at) < addDays(k, -30) ? `${pl(n, 'activité')} depuis la dernière sauvegarde` : ''; };
// Signal de fatigue : une phrase sur ce qui a été mesuré, une sur ce qui peut aider
const fatTxt = f => ({ dur: () => ['Tes séances te paraissent plus dures', `Ressenti moyen de ${nf(f.now)} sur 5 cette semaine, contre ${nf(f.was)} d’habitude, sans en faire plus. C’est souvent un signe de fatigue`], charge: () => ['Semaine bien plus chargée que d’habitude', `+${nf(f.pct, 0)} % sur 7 jours. Une séance légère ou un jour de repos aide à encaisser`], suite: () => ['Trois séances épuisantes de suite', 'Un jour facile avant la prochaine grosse séance peut faire du bien'], jours: () => [`${f.n} jours de suite sans repos`, 'Un jour off aide à progresser'] }[f.k]());
// La semaine, sport par sport : fait, sur ce qui est prévu, sinon sur la moyenne des quatre semaines d'avant
function weekPanel(k) {
  const wk = monday(k), nx = addDays(wk, 7), as = acts(), cur = as.filter(a => a.date >= wk && a.date < nx), old = as.filter(a => a.date < wk && a.date >= addDays(wk, -28)), us = old.reduce((n, a) => n + a.min, 0) / 4, tot = cur.reduce((n, a) => n + a.min, 0);
  const rows = rang(1).map(id => {
    const s = id === 'muscu' ? { k: 'temps' } : spOf(id), c = cur.filter(a => a.sp === id), o = old.filter(a => a.sp === id), todo = id === 'muscu' ? S.plan.filter(p => !p.log && tpl(p.tpl) && p.date >= k && p.date < nx) : S.events.filter(e => (e.sp || 'volley') === id && !L.evDone(e) && e.date >= k && e.date < nx);
    const km = s.k === 'dist' && [...c, ...o].some(a => a.e?.km), f = l => km ? l.reduce((n, a) => n + (a.e.km || 0), 0) : l.length, v = f(c), pk = km ? sum(todo, 'km') : todo.length, u = f(o) / 4, ob = S.obj.find(x => x.sp === id && x.per === 'week' && x.m === (km ? 'km' : 'n')), goal = ob ? ob.v : pk ? v + pk : u;
    if (!c.length && !o.length && !todo.length && !ob) return '';
    const n = x => km ? L.somKm(s, x) : nf(x, x % 1 ? 1 : 0);
    const m = x => !km ? nf(x, x % 1 ? 1 : 0) : `${s.m ? nf(x * 1000, 0) : nf(x, 1)}${goal ? '' : `<small> ${s.m ? 'm' : 'km'}</small>`}`;
    return `<li><button data-a="spGo" data-v="${id}"><span class="fil" style="--f:${goal ? Math.round(Math.min(100, v / goal * 100)) : 100}%">${chip(id)}${chip(id)}</span><b>${m(km && !s.m ? Math.round(v * 10) / 10 : v)}${goal ? `<small> / ${km ? L.fmtKm(s, s.m ? goal : Math.round(goal)) : nf(goal, goal % 1 ? 1 : 0)}</small>` : ''}</b><span>${esc(spName(id))}</span></button></li>`;
  }).join('');
  return rows && `<section class="pan"><button class="ph2" data-a="go" data-to="semaine-${wk}"><h2>Cette semaine</h2><span>${tot ? L.dur(tot) : '0 min'}</span></button><ul class="wk3">${rows}</ul></section>`;
}
// Accueil : la journée seulement. Ressenti, séance du jour, le reste du jour, puis un message au plus
const XP = expressUI({ S: () => S, spOf, today, agRow: (...a) => agRow(...a), evName, dayTxt, feelBar: (...a) => feelBar(...a), btn, esc, head, pl, dur: L.dur, save, render: () => render(), open, close, draw: () => drawSheet(), undoable, toast, sans: id => evSans(id), ed: d => A.evEd(d), log: d => openLog(S.events.find(e => e.id === d.id).sp || 'volley', { id: d.id }) });
function homeBar(k, nx, vx, rc = '') {
  const maj = majBar(), ve = n => !S.live && !S.run && VE.accueil(k, vx, n); if (maj) return maj;
  const v2 = ve(1); if (v2) return v2; // aujourd'hui ou demain : avant les séances à confirmer
  const l = XP.barre(); if (l) return l; // un oubli de plus de deux jours attend derrière le reste
  const v7 = ve(7) || rc /* séance ou programme reçu, pas encore lancé */; if (v7) return v7;
  const s1 = PS.barre(k, nx.some(Boolean)); if (s1.startsWith('<section')) return s1;
  const n = notes(k).find(x => !x.on || !nx.includes(x.on)) /* la suite, juste en dessous, l'annonce déjà */; return n ? `<section class="pan"><h2 class="vh">À savoir</h2><ul>${noteRow(n)}</ul></section>` : XP.barre(1) || weekCard(k) + s1;
}
// Rien de fait ni de prévu : une première semaine déjà composée, ou une séance tout de suite (premiere-ui.js)
const vFirst = () => `${PS.accueil()}${majBar()}${defiSec(false)}
    <section class="pan"><h2>Tu as déjà un historique ?</h2><p class="sub">Importe-le de Strava, Garmin ou d’une montre : tes progrès s’affichent tout de suite.</p>${btn('sorImp', `${ic('dl')}Importer`, 'soft')}${demoLk()}</section>`;
// sauf : la prochaine épreuve, qui a sa propre case
const nxtDay = (k, sauf) => [...S.plan.filter(p => p.date > k && !p.log && tpl(p.tpl)).map(p => p.date), ...S.events.filter(e => e.date > k && !L.evDone(e) && e !== sauf).map(e => e.date)].sort()[0];
const nxtRow = (k, nx, t = '', sauf) => nx ? `<button class="nxt" data-a="go" data-to="planning"><b>${t ? t : nx === addDays(k, 1) ? 'Demain' : cap(fdate(nx, { weekday: 'long', ...(nx > addDays(k, 6) && { day: 'numeric', month: 'long' }) }))}</b><span>${dayItems(nx).filter(i => !i.done && (!sauf || i.e !== sauf)).map(i => esc([i.name, low(RV.who(i.p || i.e) || ' ').trim()].filter(Boolean).join(' '))).join(', puis ')}</span></button>` : '';
function vHome() {
  if (!S.sports) return vWelcome();
  const k = today(), hd = `<section class="hd"><header><h1 class="${fdate(k).length > 17 ? 'lng' : ''}">${cap(fdate(k))}</h1>${meBtn()}</header></section>`, v = S.live, r = S.run;
  if (!v && !r && PO.now()) { const l = dayItems(k); return hd + PO.home(l.some(i => !i.done) || nxtDay(k) <= PO.now().to) + (l.length ? `<section class="pan also"><h2 class="vh">Aujourd’hui</h2><ul>${l.map(i => agRow(i)).join('')}</ul></section>` : '') + HY.accueil() + majBar() + nxtRow(k, nxtDay(k), nxtDay(k) === addDays(PO.now().to, 1) && 'Au retour') + demoBar(); }
  if (!v && !r && !S.logs.length && !S.events.length && !S.plan.length) return hd + IN.carte(true) + (RQ.premier() || vFirst()) + (EA.suivi(S) ? HY.accueil() : '');
  const its = dayItems(k), todo = its.filter(i => !i.done), one = v || r ? null : XP.big(its) || todo.find(i => i.e && CU.is(i.e)) || todo.find(i => i.p) || todo.find(i => seqOf(i.e)) || todo[0], now = todo.find(i => v ? i.p && (v.plan ? i.p.id === v.plan : i.p.tpl === v.tpl) : r?.suite?.plan ? i.p?.id === r.suite.plan : r?.ev && i.e?.id === r.ev), rest = its.filter(i => i !== one && i !== now); // la séance en cours est déjà en haut
  const box = (id, b, c, e = '') => `${id ? `<p class="kk">${chip(id, 'xs')}${esc(spName(id))}</p>` : ''}<div class="nw"><div><h2 class="${b.length > 9 ? b.length > 18 ? 'xl' : 'lg' : ''}">${b}</h2><p>${c}</p>${RV.who(one?.p || one?.e) ? `<p>${esc(RV.who(one.p || one.e))}</p>` : ''}</div></div>${e}`;
  let h, libre = '';
  if (v) h = box('muscu', esc(v.name), `En cours, ${v.circ ? circTxt(v.circ) : pl(DX.miens(v).filter(s => s.ok).length, 'série validée', 'séries validées')}`, `<div class="ha">${btn('go', `${ic('play')}Reprendre`, 'go', 'data-to="live"')}</div>`);
  else if (r) h = box(r.sp, esc(r.name), `${r.ech ? 'Échauffement' : 'En cours'}, ${r.done ? 'terminée, à noter' : `étape ${Math.min(r.n + 1, SQ.flat(r).length)} sur ${SQ.flat(r).length}`}`, `<div class="ha">${btn('go', `${ic('play')}Reprendre`, 'go', 'data-to="guide"')}</div>`);
  else if (one?.done) h = box(one.e.sp || 'volley', esc(one.name), `C’est noté · ${evDur(one.e)}`, XP.suite(one.e, 1));
  else if (one?.p) {
    const t = tpl(one.p.tpl);
    h = box('muscu', esc(t.name), [one.p.h, summary(t).replace(/ · (environ )?/, ', ')].filter(Boolean).join(' · '), `<ul class="xo">${t.items.slice(0, 3).map(i => `<li><span>${esc(exo(i.ex).name)}</span><span>${itemTxt(t, i, exo(i.ex)).split(' · ')[0].replace(/(\d) à (\d)/, '$1-$2')}</span></li>`).join('')}</ul>${t.items.length > 3 ? `<p class="mr">${t.items.length > 4 ? `et ${t.items.length - 3} autres` : 'et un autre'}</p>` : ''}<div class="ha">${btn('start', `${ic('play')}Commencer`, 'go', `data-id="${t.id}" data-plan="${one.p.id}"`)}${btn('plan', 'Voir', 'ghost', `data-id="${one.p.id}"`)}</div>`);
  } else if (one && seqOf(one.e)) { const e = one.e, q = seqOf(e); h = box(q.sp, esc(q.name), esc([e.h, seqSum(q)].filter(Boolean).join(' · ')), `${prof(q)}<ul class="xo">${blRows(q).slice(0, 3).map(([n, x]) => `<li><span>${esc(n)}</span><span>${esc(x)}</span></li>`).join('')}</ul><div class="ha">${btn('runEv', `${ic('play')}Commencer`, 'go', `data-id="${e.id}"`)}${btn('ev', 'Voir', 'ghost', `data-id="${e.id}"`)}</div><button class="lk" data-a="logEv" data-b="1" data-id="${e.id}">Je l’ai déjà faite</button>`);
  } else if (one && CU.is(one.e)) { const e = one.e; h = box(e.sp, esc(CU.nom(e)), esc(CU.jour(e)), `<div class="ha">${btn('logEv', `${ic('check')}C’est fait`, 'go', `data-id="${e.id}"`)}${btn('ev', CU.aPassages(e) ? 'Passages' : 'Voir', 'ghost', `data-id="${e.id}"`)}</div>`); }
  else if (one) { const e = one.e; h = box(e.sp || 'volley', esc(evName(e)), esc([e.h, evDur(e), e.home === true ? 'à domicile' : e.home === false ? 'à l’extérieur' : '', e.place].filter(Boolean).join(' · ')), `<div class="ha">${btn('logEv', `${ic('check')}C’est fait`, 'go', `data-b="1" data-id="${e.id}"`)}${btn('ev', 'Voir', 'ghost', `data-id="${e.id}"`)}</div>`); }
  else h = its.length ? box('', ...(its.map(i => i.e && CU.fini(i.e)).find(Boolean) || ['C’est fait', 'Plus rien de prévu aujourd’hui.'])) : (libre = RQ.carte()) ? '' : box('', 'Rien de prévu', 'La journée est libre.', `<div class="ha">${btn('ppOpen', 'Propose-moi une séance', 'go')}${btn('add', 'Choisir', 'ghost')}</div>`);
  const cr = CU.proche(k), crS = cr ? CU.case(cr) : ''; // la prochaine épreuve a sa case à côté de la suite, et n'y est pas répétée
  const nx = nxtDay(k, cr), cr1 = crS && nx && cr.date < nx;
  const vx = one && (one.p || one.e), vj = vx ? VE.jour(vx) : '';
  return hd + (v || r || (its.length && !todo.length && !one) ? '' : FU.home(GU.link())) + (libre || `<section class="now1">${h}${vj}</section>`) +
    `${rest.length ? `<section class="pan also"><h2 class="vh">Aussi aujourd’hui</h2><ul>${rest.map(i => agRow(i)).join('')}</ul></section>` : ''}${HY.accueil()}
    ${v || r || !its.length ? '' : PO.beside('<button class="lk" data-a="add">Faire autre chose</button>', todo.length)}${one?.done || vj ? '' : homeBar(k, [nx, cr?.date], vx, libre || v || r ? '' : RQ.rangs()) /* un seul message à la fois */}${v || r ? '' : S.defis.some(d => !dOver(d)) ? defiSec(false) : `<button class="lk" data-a="dfNew">${ic('flag')}Défier un ami</button>`}
    ${crS && nx ? '<div class="nxs">' : ''}${cr1 ? crS : ''}${nxtRow(k, nx, '', cr)}${cr1 ? '' : crS}${crS && nx ? '</div>' : ''}${demoBar()}`;
}
const weeksOf = (es, n, f, wk = monday(today())) => Array.from({ length: n }, (_, i) => { const a = addDays(wk, (i - n + 1) * 7), b = addDays(a, 7); return { t: +kdate(a), v: f(es.filter(e => e.date >= a && e.date < b)) }; });
const sum = (es, f) => es.reduce((n, e) => n + (e[f] || 0), 0);
// ---------- Choix des sports
let W = null;
// Ouvert par un raccourci ou un lien, l'appli n'est pas passée par l'accueil : les sports se choisissent alors dans les réglages
const spList = () => S.sports || (document.body.classList.contains('inwel') ? W.on : S.sports = []);
const spPick = on => Object.entries(FAMS).map(([k, n]) => `<div class="fld">${n}<div class="wrap">${[...SPORTS, ...S.mine].filter(s => (s.f || 'aut') === k).map(s => `<button data-a="spTog" data-v="${s.id}" aria-pressed="${on.includes(s.id)}">${esc(s.name)}</button>`).join('')}</div></div>`).join('') + btn('spNew', 'Ajouter un autre sport', 'soft');
const vWelcome = () => { W ||= { on: [], me: '' }; return `${IN.carte()}<section class="welc"><h1>Quels sports tu pratiques ?</h1><p>Un, plusieurs ou aucun : la muscu et la préparation physique sont déjà incluses.</p></section>
  <section class="t wsp">${PS.sports(W.on)}</section>
  <section class="t"><label class="fld">Ton prénom, si tu veux<input id="wme" data-i="wme" value="${esc(W.me)}" autocomplete="given-name"></label><p class="sub">Pas de compte ni de mot de passe : tout reste sur ce téléphone.</p></section>
  ${DU.welcome()}<label class="btn soft" for="imp">J’ai déjà une sauvegarde</label><input type="file" id="imp" class="vh" accept=".json,.txt,application/json,text/plain" data-c="import">${demoLk()}
  <div class="bar">${btn('welOk', W.on.length ? `Continuer avec ${pl(W.on.length, 'sport')}` : 'Continuer avec la muscu seule', 'main')}</div>`; };
const spSheet = () => head('Mes sports') + `<p class="sub">Retirer un sport le cache dans les choix. Ce que tu as déjà noté reste là.</p>${spPick(S.sports || [])}<div class="bar">${btn('gearDone', 'Terminé', 'main')}</div>`;
let N = null;
const spNewSheet = () => head('Nouveau sport') + `<label class="fld">Nom<input id="nname" data-i="nname" value="${esc(N.name)}" autocomplete="off"></label><div class="fld">Ce que tu notes${seg('nk', N.k, [['club', 'Matchs'], ['dist', 'Distance'], ['temps', 'Durée']])}</div>
  <p class="sub">${{ club: 'Entraînements et matchs, avec adversaire, score et ressenti.', dist: 'Distance, durée et vitesse de chaque sortie.', temps: 'Durée et ressenti de chaque séance.' }[N.k]}</p><p class="sub" id="zn"></p><div class="bar">${btn('nok', 'Ajouter', 'main')}</div>`;
// ---------- Le bouton + : une seule feuille, commencer ou noter
const rang = tous => { const l = OR.ordre(S.sports || [], acts(), today(), allSp().map(s => s.id)); return tous ? l : l.filter(x => x === 'muscu' || S.sports?.includes(x)); };
// Une séance à lancer : toucher la ligne la démarre
const goRow = ({ t, q, at }) => { const o = t || q, a = `data-a="${t ? 'start' : 'runGo'}" data-id="${o.id}"`; return `<li class="ag"><button ${a}>${chip(t ? t.circ ? 'circ' : hasSol(t.cat) ? t.cat : 'muscu' : q.sp)}<span><b>${esc(o.name)}</b><span>${L.dur(t ? mins(t) : seqTot(q).min)}${at ? ` · ${ago(at).replace(/^faite /, '')}` : ''}</span></span></button><button class="icb playb" ${a} aria-label="Commencer ${esc(o.name)}">${ic('play')}</button></li>`; };
const goAll = () => [...S.tpls.filter(t => !t.pg && t.items.length).map(t => ({ t, sp: 'muscu', at: Math.max(0, ...S.logs.filter(l => l.tpl === t.id).map(l => l.t)) })), ...S.seqs.filter(q => !q.pg && SQ.flat(q).length).map(q => { const e = lastWo(q.id)[0]; return { q, sp: q.sp, at: e ? +kdate(e.date) : 0 }; })].sort((a, b) => b.at - a.at);
// Séance type d'un autre sport : toucher la ligne la démarre aussi
const tyGoRow = ({ s, ty }) => { const a = `data-a="tyGo" data-sp="${s.id}" data-v="${ty.id}"`; return `<li class="ag"><button ${a}>${chip(s.id)}<span><b>${esc(ty.name)}</b><span>${esc(s.name)} · ${L.dur(tyMin(s, ty))}</span></span></button><button class="icb playb" ${a} aria-label="Commencer ${esc(ty.name)}">${ic('play')}</button></li>`; };
// Jamais de muscu, ni notée ni préparée : elle ne prend pas la place du sport pratiqué
const sansGym = () => !!mySp().length && !acts().some(a => a.sp === 'muscu') && S.tpls.every(t => TEMPLATES.some(x => x.id === t.id));
// Séances types : celles qu'on fait seul, une seule pour un sport d'équipe. Pour lui, la muscu complète avec ce qui aide tout sportif ; un coureur a déjà de quoi choisir
const goNear = (skip, max, vus) => {
  const l = goAll().filter(x => !skip.includes((x.t || x.q).id) && !(x.q && neuve(x.q))), f = l.filter(x => x.at > Date.now() - 60 * L.DAY), rg = rang(), sans = sansGym(), AIDE = ['detente', 'full', 'mobil'], aide = x => (AIDE.indexOf(x.t.id) + 9) % 9;
  const ty = id => { const s = spOf(id), a = tyNew(s), k = a.filter(t => seul(s, t.id)); return (k.length ? k : a.slice(0, 1)).map(ty => ({ sp: id, s, ty, eq: !k.length })); }, mes = id => l.filter(x => x.sp === id && !f.includes(x));
  const pour = id => id !== 'muscu' ? [...mes(id), ...ty(id)] : !sans ? mes(id) : pour(rg[0]).length < 3 ? mes(id).sort((a, b) => aide(a) - aide(b)) : [];
  return OR.portee(f, rg, pour, max, vus).map(x => x.ty ? tyGoRow(x) : goRow(x));
};
const adRows = l => `<ul class="ags">${l.map(([a, i, t]) => `<li class="ag"><button data-a="${a}" data-k="${today()}"><i class="sp nt">${ic(i)}</i><span><b>${t}</b></span>${ic('right')}</button></li>`).join('')}</ul>`;
const addSheet = () => {
  const v = S.live || S.run, due = v ? [] : dayItems(today()).filter(i => !i.done && (i.p || seqOf(i.e))), skip = due.map(i => i.p ? i.p.tpl : i.e.wo), dr = [...(DR ? [['drOpen', 'edit', `Reprendre ton brouillon : ${esc(drTxt(DR.b))}`]] : []), ...(PQ ? [['plOpen', 'edit', 'Reprendre ce que tu prévoyais']] : [])];
  return head('Commencer ou noter') + (dr.length ? adRows(dr) : '') + (v ? btn('go', `${ic('play')}Reprendre : ${esc(v.name)}`, 'go', `data-to="${S.live ? 'live' : 'guide'}"`)
    : btn('ppOpen', 'Propose-moi une séance', 'main') + `<ul class="ags">${due.map(i => agRow(i, 'Prévue')).join('')}${goNear(skip, Math.max(1, 3 - due.length), due.map(i => i.p ? 'muscu' : i.e.sp)).join('')}</ul><div class="lks"><button class="lk" data-a="goSeqs">Toutes mes séances</button><button class="lk" data-a="free">Séance libre</button></div>`) +
    `<h3>Déjà fait ? Note-le</h3><div class="pk p4">${rang().map(id => `<button data-a="${id === 'muscu' ? 'gym' : 'log'}" data-v="${id}">${chip(id)}<span>${esc(spName(id))}</span></button>`).join('')}</div>
    <div class="lks"><button class="lk" data-a="sorImp">${ic('dl')}Importer d’une montre</button><button class="lk" data-a="bodyNew">${ic('body')}Mon poids</button><button class="lk" data-a="dfNew">${ic('flag')}Défier un ami</button><button class="lk" data-a="recu">${ic('link')}Lien reçu</button></div>`;
};
const gymSheet = () => head('Quelle séance as-tu faite ?') + `<p class="sub">Tes dernières charges sont reprises, tu corriges ensuite.</p><ul class="ags">${allByUse().filter(t => t.items.length && !t.circ).map(t => `<li class="ag"><button data-a="gymPast" data-id="${t.id}"><span><b>${esc(t.name)}</b><span>${summary(t)}</span></span>${ic('plus')}</button></li>`).join('')}</ul><div class="bar">${btn('gymComp', 'C’était une compétition', 'soft')}</div>`;
// Saisie d'une activité : tout est prérempli avec le prévu ou la dernière fois, il reste à ajuster et enregistrer
let B = null, B0 = '', DR = null, bdV = {}; // B0 : état à l'ouverture, DR : brouillon gardé
try { const x = JSON.parse(MO.box.get('elan.draft')); if (x?.b && Date.now() - x.t < 1728e5) DR = x; } catch {}
const setDraft = x => { DR = x; try { x ? MO.box.set('elan.draft', JSON.stringify(x)) : MO.box.del('elan.draft'); } catch {} };
const keepDraft = () => { if (sheet.open && sheetFn === logSheet && B && B0 && JSON.stringify(B) !== B0) setDraft({ b: B, t: Date.now() }); };
addEventListener('pagehide', keepDraft); document.addEventListener('visibilitychange', () => { if (document.hidden) keepDraft(); });
const drTxt = b => { const s = spOf(b.sp); return `${s.name}${s.k === 'dist' && b.km ? `, ${L.fmtKm(s, b.km)}` : b.min ? `, ${L.dur(b.min)}` : ''}`; };
const stepKm = s => s.m ? .1 : s.id === 'velo' ? 5 : .5, kmTxt = (s, km) => String(s.m ? Math.round(km * 1000) : Math.round(km * 100) / 100).replace('.', ',');
function openLog(id, o = {}) {
  const s = spOf(id), ev = o.id && S.events.find(e => e.id === o.id), done = S.events.filter(e => (e.sp || 'volley') === id && L.evDone(e) && e.kind === 'entr').sort((a, b) => a.date < b.date ? 1 : -1), l = done[0], rec = done.filter(e => e.km && e.min).slice(0, 6), dist = s.k === 'dist';
  const v = rec.length ? sum(rec, 'min') / sum(rec, 'km') : 0, q = seqOf(ev), pm = ev?.min || (q ? seqTot(q).min : 0), pk = !dist || !ev || ev.km ? 0 : q ? seqTot(q).km : ev.min && v ? Math.round(ev.min / v * 10) / 10 : ev.min ? SQ.total({ b: [{ r: 1, st: [{ n: '', u: 't', v: ev.min * 60, z: 2 }] }] }, s, v).km : 0, km = dist ? ev?.km || pk || l?.km || (s.m ? 1 : s.id === 'velo' ? 20 : 5) : 0;
  B = { id: '', sp: id, kind: 'entr', km, v, min: dist ? pm || (v ? km * v : s.min || 45) : ev?.min || l?.min || s.min || 60, dp: 0, feel: 0, date: today(), h: '', opp: '', res: '', name: '', url: '', ty: '', wo: '', gr: '', nb: 0, fm: '', rk: 0, of: 0, cat: '', laps: null, ph: ev?.ph ? [...ev.ph] : [], run: false, more: false, est: dist, src: ev ? 'ev' : l ? 'last' : '', ...(ev && { kind: ev.kind, date: ev.date > today() ? today() : ev.date, h: ev.h || '', opp: ev.opp || '', res: ev.res || '', dp: ev.dp || 0, ty: ev.ty || '', wo: ev.wo || '', name: ev.name || '', fm: ev.fm || '', rk: ev.rk || 0, of: ev.of || 0, cat: ev.cat || '' }), ...o }; if (B.kind === 'match' && !CO.duel(s, B)) Object.assign(B, CO.old(B));
  if (ev && CU.is(ev) && !o.min && !o.ed) Object.assign(B, { nt: true, min: 0, v: 0, est: false }); // course à noter : ni le temps visé ni une estimation ne doivent passer pour le vrai temps
  B0 = JSON.stringify(B); open(logSheet);
}
const hms = m => { const x = Math.round(m * 60); return [Math.floor(x / 3600), Math.floor(x / 60) % 60, x % 60]; };
const logHint = s => B.nt ? B.min ? '' : CU.note(S.events.find(e => e.id === B.id)) : B.run ? B.guess ? 'Distance estimée d’après la durée. Corrige-la avec ta montre.' : 'Repris de la séance guidée.' : B.src === 'wo' && B.est ? 'Estimé d’après la séance choisie. Ajuste si besoin.' : B.src === 'ev' && B.est ? 'Repris de ce qui était prévu. Ajuste si besoin.' : B.src === 'last' && B.est ? 'Repris de ta dernière sortie. Ajuste si besoin.' : '';
const cf = (f, l, ph = '', n) => `<label class="fld">${l}<input id="b${f}" data-i="${n ? 'bn' : 'bf'}" data-f="${f}" value="${esc(B[f] || '')}" placeholder="${ph}" ${n ? 'inputmode="numeric"' : ''} autocomplete="off"></label>`;
const compBox = s => { const [l, h] = CO.scoreOf(s); if (CO.duel(s, B)) return s.g === 'Combat' ? `${cf('opp', 'Adversaire')}<div class="fld">Résultat<div class="qs">${['Victoire', 'Défaite', 'Nul'].map(x => `<button data-a="bwin" data-v="${x}" aria-pressed="${B.res.startsWith(x)}">${x}</button>`).join('')}</div></div>${cf('res', 'Précision', 'Victoire par décision')}` : `<div class="two">${cf('opp', 'Adversaire')}${cf('res', 'Score (nous-eux)', s.id === 'volley' ? '3-1' : '2-1')}</div>`;
  return `${cf('opp', 'Nom', s.id === 'running' ? '10 km de la ville' : '')}<div class="two">${cf('rk', 'Classement', '12', 1)}${cf('of', 'Participants', '240', 1)}</div><div class="two">${s.k === 'dist' ? '' : cf('gr', l, h)}${cf('cat', s.id === 'natation' ? 'Épreuve' : 'Catégorie', CO.catHint(s))}</div>`; };
const logSheet = () => {
  const s = spOf(B.sp), dist = s.k === 'dist', [h, m, x] = hms(B.min), t = (id, v, u, w) => `<label><input id="${id}" inputmode="numeric" data-i="bt" value="${B.nt && !B.min ? '' : w ? String(v).padStart(2, '0') : v}" placeholder="${w ? '00' : 0}" aria-label="${{ h: 'Heures', min: 'Minutes', s: 'Secondes' }[u]}" autocomplete="off"><span>${u}</span></label>`, k = today(), y = addDays(k, -1), other = ![k, y].includes(B.date);
  const usual = dist ? [...new Set(S.events.filter(e => (e.sp || 'volley') === B.sp && L.evDone(e) && e.km).slice(-30).map(e => s.m ? Math.round(e.km * 10) / 10 : s.id === 'velo' ? Math.round(e.km / 5) * 5 : Math.round(e.km)))].filter(Boolean).sort((a, b) => a - b) : [60, 75, 90, 120], qs = usual.length > 5 ? [0, 1, 2, 3, 4].map(i => usual[Math.round(i * (usual.length - 1) / 4)]) : usual;
  return head(`${chip(B.sp, 'sm')}${esc(B.nt && B.opp || s.name)}`) + (dist && (!B.id || B.auto) && !B.url ? seg('logSrc', 'man', [['man', 'Saisir'], ['imp', 'Importer un fichier']]) : '') + `${B.url ? `<p class="note">Strava ne donne pas les chiffres dans le lien, recopie-les ici. <a href="${esc(B.url)}" target="_blank" rel="noopener">Ouvrir la sortie</a></p>` : ''}
  ${s.id === 'muscu' ? '' : seg('bkind', B.kind === 'match' && B.fm ? 'tour' : B.kind, CO.kinds(s))}
  ${B.kind === 'match' ? '' : woPick(s)}
  ${B.kind === 'match' && !B.nt ? compBox(s) : ''}
  ${dist ? `<div class="stp">${ico('bkm', 'minus', 'Moins de distance', 'data-d="-1"')}<label><input id="bkm" inputmode="decimal" data-i="bkm" value="${kmTxt(s, B.km)}" aria-label="Distance en ${s.m ? 'mètres' : 'kilomètres'}" autocomplete="off"><span>${s.m ? 'mètres' : 'kilomètres'}</span></label>${ico('bkm', 'plus', 'Plus de distance', 'data-d="1"')}</div>${qs.length > 1 ? `<div class="qs">${qs.map(q => `<button data-a="bset" data-v="${q}" aria-pressed="${q === B.km}">${kmTxt(s, q)}</button>`).join('')}</div>` : ''}` : ''}
  <div class="fld">Durée<div class="hms">${t('bh', h, 'h')}${t('bm', m, 'min', 1)}${dist ? t('bs', x, 's', 1) : ''}</div>${dist ? '' : `<div class="qs">${qs.map(q => `<button data-a="bset" data-v="${q}" aria-pressed="${q === B.min}">${L.dur(q)}</button>`).join('')}</div>`}</div>
  ${dist ? `<p class="pc2"><b id="bp">${L.pace(s, B.km, B.min)}</b><span id="bhint">${logHint(s)}</span></p>` : ''}${B.nt ? compBox(s) : ''}
  ${B.kind !== 'match' && s.mark ? gradeBox(s) : ''}${B.laps?.length ? `<div class="fld">Relevé${lapList(B.laps)}</div>` : ''}
  <div class="fld">Ressenti${feelBar('bfeel', B.feel)}</div>
  <div class="fld">Quand${seg('bday', other ? 'x' : B.date, [[k, 'Aujourd’hui'], [y, 'Hier'], ['x', other ? cap(fdate(B.date, { day: 'numeric', month: 'short' })) : 'Autre jour']])}${other || B.pick ? `<input type="date" id="bdate" data-c="bdate" value="${B.date}" max="${k}" aria-label="Date">` : ''}</div>
  ${B.more ? `<div class="two"><label class="fld">Heure<input type="time" id="bht" data-i="bf" data-f="h" value="${esc(B.h)}"></label>${s.up ? `<label class="fld">Dénivelé (m)<input id="bdp" inputmode="numeric" data-i="bf" data-f="dp" value="${B.dp || ''}" autocomplete="off"></label>` : ''}</div>${B.kind === 'match' ? '' : `<label class="fld">Nom<input id="bnm" data-i="bf" data-f="name" value="${esc(B.name)}" placeholder="Footing du parc" autocomplete="off"></label>`}` : `<button class="lk" data-a="bmore">Ajouter l’heure${s.up ? B.kind === 'match' ? ' ou le dénivelé' : ', le dénivelé' : ''}${B.kind === 'match' ? '' : ' ou un nom'}</button>`}
  ${phBox('b', B.ph)}<p class="sub" id="zn"></p><div class="bar">${B.id && !B.ed ? btn('bnot', 'Pas fait', 'soft') : ''}${btn('bok', 'Enregistrer', 'main')}</div>`;
};
const topEx = logs => [...new Set(logs.flatMap(l => l.items.map(i => i.ex)))].map(id => { const e = exo(id), h = L.historyOf(logs, id), m = L.mainMetric(e.type, h, e.bw); return { e, h, m, s: m ? L.series(h, m) : [] }; }).filter(x => x.m && x.e.cat !== 'mob').sort((a, b) => b.h.length - a.h.length);
const dots = it => it.slice(0, 3).map(i => `<i class="k${spN(i.e ? i.e.sp || 'volley' : 'muscu')} ${i.done ? 'f' : i.late ? 'late' : ''}"></i>`).join('');
const logRow = l => actCard({ sp: 'muscu', date: dkey(l.t), min: l.min, l });

// ---------- Séances, exercices, figures
const acTabs = cur => seg('go2', cur, [['planning', 'Calendrier'], ['seances', 'Séances'], ['programmes', 'Programmes'], ['exos', 'Exercices']]);
// Recherche commune : séances, séances types, figures et exercices
let qa = '';
const qaRows = () => {
  const q = RC.demande(qa), hit = n => { const s = slug(n); return s.includes(slug(qa)) || q.length && q.every(w => `-${s}`.includes('-' + w)); }, row = (d, n, x, to, go) => `<li class="ag"><button data-a="go" data-to="${to}">${chip(d)}<span><b>${esc(n)}</b><span>${x}</span></span></button>${go ? `<button class="icb playb" ${go} aria-label="Commencer ${esc(n)}">${ic('play')}</button>` : ''}</li>`;
  const se = [...S.tpls.filter(t => !t.pg && hit(t.name)).map(t => row(t.circ ? 'circ' : hasSol(t.cat) ? t.cat : 'muscu', t.name, t.items.length ? L.dur(mins(t)) : 'Séance vide', `seance-${t.id}`, t.items.length && `data-a="start" data-id="${t.id}"`)), ...S.seqs.filter(x => !x.pg && hit(x.name)).map(x => row(x.sp, x.name, `${esc(spName(x.sp))} · ${L.dur(seqTot(x).min)}`, `sport-${x.id}`, SQ.flat(x).length && `data-a="runGo" data-id="${x.id}"`))];
  const ty = mySp().flatMap(s => SQ.typesOf(s).filter(t => hit(t.name) || hit(s.name)).map(t => `<li class="ag"><button data-a="seqNew" data-sp="${s.id}" data-v="${t.id}">${chip(s.id)}<span><b>${esc(t.name)}</b><span>${esc(s.name)} · ${esc(t.sub)}</span></span></button><button class="icb playb" data-a="tyGo" data-sp="${s.id}" data-v="${t.id}" aria-label="Commencer ${esc(t.name)}">${ic('play')}</button></li>`));
  const fi = SKILLS.filter(s => hit(s.name)), fr = found(qa), gs = gsHits(qa), sec = (n, h) => h ? `<section class="pan"><h2>${n}</h2><ul>${h}</ul></section>` : '';
  const autre = se.length || ty.length || fi.length || gs.length, ex = autre && fr.far ? [] : fr.l;
  return sec('Séances', se.join('')) + sec('Séances types', ty.slice(0, 8).join('')) + sec('Figures', fi.map(s => `<li class="ag"><button data-a="go" data-to="figure-${s.id}"><span><b>${esc(s.name)}</b><span>Étape par étape</span></span>${ic('right')}</button></li>`).join('')) + (ex.length ? `<section class="pan"><h2>Exercices</h2>${foundTxt(fr)}<ul class="rows">${ex.slice(0, 30).map(e => exoRow(e)).join('')}</ul>${ex.length > 30 ? '<p class="sub">Les 30 plus proches. Précise ta recherche pour les autres.</p>' : ''}</section>` : '') + (gs.length ? `<section class="pan"><h2>Gestes de sport</h2><ul class="rows">${gs.slice(0, 10).map(g => gsRow(g, true)).join('')}</ul></section>` : '') + (autre ? '' : (ex.length ? '' : foundTxt(fr)) + foundNew(fr, qa));
};
const F = { sp: 'muscu', cat: '', group: '', q: '' };
const allByUse = () => { const { used, rest } = byUse(); return [...used, ...rest]; };
function vTpls() {
  // Une carte : le sol de la discipline en bandeau, puis le nom de la séance
  const { u, used, rest } = byUse(), cat = t => t.circ ? 'circ' : CATS[t.cat] ? t.cat : 'muscu', DN = { ...CATS, circ: 'Circuits chronométrés' }, when = t => t ? ` · ${ago(t).replace(/^faite /, '')}` : '';
  const card = (d, lb, name, sub, open, go) => `<li class="cd"><button data-a="go" data-to="${open}">${chip(d)}<span>${lb ? `<small>${esc(lb)}</small>` : ''}<b>${esc(name)}</b><span>${sub}</span></span></button>${go ? `<button class="icb playb" ${go} aria-label="Commencer ${esc(name)}">${ic('play')}</button>` : ''}</li>`;
  const row = lb => t => card(cat(t), lb && (t.circ ? 'Circuit' : DN[cat(t)]), t.name, t.items.length ? L.dur(mins(t)) + (lb ? when(u.get(t).t) : '') : 'Séance vide', `seance-${t.id}`, t.items.length && `data-a="start" data-id="${t.id}"`);
  const sRow = q => { const l = lastWo(q.id)[0], f = SQ.flat(q).length; return card(q.sp, '', q.name, f ? L.dur(seqTot(q).min) + (l ? when(+kdate(l.date)) : '') : 'Séance vide', `sport-${q.id}`, f && `data-a="runGo" data-id="${q.id}"`); };
  const sec = (n, l, all = '') => l.length ? `<section class="pan">${all ? `<button class="ph2" data-a="stab" data-v="${all}"><h2>${n}</h2><span>Tout voir</span></button>` : `<h2>${n}</h2>`}<ul class="cds">${l.join('')}</ul></section>` : '';
  const rg = rang(), ids = ['', ...rg, ...new Set(S.seqs.filter(q => !q.pg).map(q => q.sp).filter(x => !rg.includes(x)))]; if (!ids.includes(stab)) stab = '';
  const head1 = top('Activité', '<button class="lk" data-a="newAny" aria-label="Créer une séance">Créer</button>' + meBtn()) + acTabs('seances') + `<label class="find ${qa ? 'on' : ''}">${ic('search')}<input id="qa" type="search" data-i="qa" value="${esc(qa)}" placeholder="Séance, exercice ou geste" aria-label="Chercher une séance, un exercice, une figure ou un geste" autocomplete="off"></label><div id="qa-l">${qa ? qaRows() : ''}</div>` + (ids.length > 2 ? `<div class="chips scroll ico">${ids.map(id => `<button data-a="stab" data-v="${id}" aria-pressed="${id === stab}">${id ? chip(id, 'xs') + esc(spName(id)) : 'Tout'}</button>`).join('')}</div>` : '');
  if (stab && stab !== 'muscu') return `${head1}<div class="qa-b">${seqPage(spOf(stab))}</div>`;
  // Tout : une partie par sport, dans l'ordre de ce qui est pratiqué. Les deux premiers montrent aussi leurs séances types ; la muscu se replie quand elle ne sert pas
  if (!stab && ids.length > 2) {
    const tCard = s => t => `<li class="cd"><button data-a="seqNew" data-sp="${s.id}" data-v="${t.id}">${chip(s.id)}<span><b>${esc(t.name)}</b><span>${L.dur(tyMin(s, t))}</span></span></button><button class="icb playb" data-a="tyGo" data-sp="${s.id}" data-v="${t.id}" aria-label="Commencer ${esc(t.name)}">${ic('play')}</button></li>`;
    const mod = t => TEMPLATES.some(x => x.id === t.id), mien = rest.filter(t => !mod(t));
    const gym = k => k || !used.length ? sec('Muscu', used.length ? used.slice(0, 4).map(row(true)) : [...mien, ...rest.filter(mod)].slice(0, Math.max(k ? 2 : 4, Math.min(4, mien.length))).map(t => row(cat(t) !== 'muscu')(t)), 'muscu') : sec('Tes habituelles', used.map(row(true)), 'muscu');
    return `${head1}<div class="qa-b">${ids.slice(1).map((id, k) => { if (id === 'muscu') return gym(k); const s = spOf(id), l = seqsMy(id).slice(0, 4).map(sRow); return sec(esc(s.name), k < 2 ? [...l, ...tyNew(s).map(tCard(s))].slice(0, Math.max(l.length, k ? 2 : 4)) : l, id); }).join('')}</div>`;
  }
  return `${head1}<div class="qa-b">` + (S.tpls.length ? sec('Tes habituelles', used.map(row(true))) + (stab || !used.length || modAll ? Object.keys(DN).map(c => sec(DN[c], rest.filter(t => cat(t) === c).map(row()))).join('') : rest.length ? btn('modAll', `Voir ${rest.length > 1 ? `les ${rest.length} autres séances` : 'l’autre séance'}`, 'soft') : '')
      : empty('Aucune séance', 'Crée la tienne en choisissant tes exercices.')) +
    (TEMPLATES.some(t => !tpl(t.id)) && (stab || modAll || !S.tpls.length) ? btn('restore', 'Remettre les modèles', 'soft') : '') + '</div>';
}
// La fiche d'une séance est aussi son éditeur : tout s'enregistre au fur et à mesure, et « Commencer » reste en bas
let cfg = ''; // séance dont le nom et le type sont ouverts
const goBar = (id, a, plan, run) => `<div class="bar">${edRet ? btn('go', 'Revenir au programme', 'main', `data-to="${edRet}"`) : btn(plan, 'Planifier', 'soft', `data-id="${id}"`) + (run ? btn('go', `${ic('play')}Reprendre`, 'go', `data-to="${run}"`) : btn(a, `${ic('play')}Commencer`, 'go', `data-id="${id}"`))}</div>`;
const edTop = (o, id, menu, on, n) => top(esc(o.name), `<button class="icb" data-a="cfg" data-id="${id}" aria-label="Nom et type" aria-expanded="${on}">${ic('edit')}</button>` + (n ? ico('sesSh', 'share', 'Partager', `data-k="${menu[0] === 't' ? 'g' : 's'}" data-id="${id}"`) : '') + ico(menu, 'dots', 'Plus d’actions', `data-id="${id}"`), edRet || 'hist~seances');
function vTpl(id) {
  const t = tpl(id); if (!t) return gone('seances'); named(t, autoTpl); const n = t.items.length, on = cfg === id || !n;
  return edTop(t, id, 'tplMenu', on, n) + (n ? `<p class="sub">${CATS[t.cat] || ''} · ${summary(t)}</p>` : '') +
    (on ? `<section class="cfg"><label class="fld">Nom<input id="tname" data-i="tname" data-id="${id}" value="${esc(t.name)}" placeholder="Ma séance" autocomplete="off"></label>
    <div class="fld">Type${chips('tcat', t.cat, Object.entries(CATS))}</div><div class="fld">Déroulé${seg('tcirc', t.circ?.m || '', [['', 'Séries'], ...CM])}</div></section>` : '') + edList(t) +
    (t.fin && !t.circ && n ? `<section class="finb"><h2>Circuit de fin</h2>${seg('tcirc', t.fin.circ.m, CM, 'data-b="1"')}${edList(t.fin, 1)}<div class="two">${btn('addItems', 'Ajouter au circuit', 'soft', 'data-b="1"')}${btn('finDel', 'Retirer le circuit', 'soft')}</div></section>` : '') +
    (n ? btn('addItems', `${ic('plus')}Ajouter des exercices`, 'soft') + goBar(id, 'start', 'planTpl', S.live?.tpl === id ? 'live' : S.run?.ech && S.run.wo === id && 'guide') : `<div class="bar">${btn('addItems', 'Choisir des exercices', 'main')}</div>`);
}
const itemTxt = (t, i, e) => t.circ ? t.circ.m === 'emom' ? `${i.lo} ${isSec(e.type) ? 's' : 'reps'}${e.uni ? ' par côté' : ''} chaque tour` : `${t.circ.on} s` : `${fmtTarget(e.type, i)}${e.uni ? ' par côté' : ''}${i.ef ? `, ${L.effTxt(i.ef)}` : ''} · ${i.ss ? 'sans repos' : `repos ${clock(i.rest)}`}`;
const gone = to => empty('Introuvable', 'Cet élément a été supprimé.', btn('go', 'Revenir', 'main', `data-to="${to}"`));

// Supersets : choisir des exercices de la séance, dans l'ordre
let U = null; // { live, sel positions, rest }
const ssItems = () => U.live ? S.live.items : eT().items;
const ssTag = (l, n, c) => !c && l[n].ss && !(n && l[n - 1].ss) ? `<p class="sst">${ic('link')}Superset<button data-a="ssOff" data-n="${n}" class="lk">Séparer</button></p>` : '';
const ssSheet = () => head('Créer un superset') + `<p class="sub">Touche les exercices à enchaîner sans repos, dans l’ordre.</p><ul class="rows">${ssItems().map((i, n) => { const k = U.sel.indexOf(n), off = U.live && curSet(i) < 0; return off ? '' : `<li><button data-a="ssPick" data-n="${n}" aria-pressed="${k >= 0}"><b>${esc(exo(i.ex).name)}</b><span>${pl(U.live ? i.sets.length : i.sets, 'série')}</span><i class="ck ${k >= 0 ? 'nb' : ''}">${k >= 0 ? k + 1 : ''}</i></button></li>`; }).join('')}</ul>
  <label class="fld">Repos après le superset<select id="ssr" data-c="ssr">${[0, 30, 45, 60, 75, 90, 120, 150, 180, 240].map(n => `<option value="${n}" ${n === U.rest ? 'selected' : ''}>${n ? clock(n) : 'Aucun'}</option>`).join('')}</select></label><div class="bar">${btn('ssOk', U.sel.length > 1 ? `Enchaîner ces ${U.sel.length} exercices` : 'Choisis au moins deux exercices', 'main', U.sel.length > 1 ? '' : 'disabled')}</div>`;
let openItem = -1, eb = ''; // eb : « data-b » quand on dessine le circuit de fin
const blk = d => d.b ? eT().fin : eT(), itKey = d => d.b ? 'f' + d.n : +d.n;
const step = (f, i, label, val, unit = '') => `<div class="st"><span>${label}</span><div>${ico('itm', 'minus', `${label} : moins`, `${eb} data-f="${f}" data-n="${i}" data-d="-1"`)}<output>${val}${unit}</output>${ico('itm', 'plus', `${label} : plus`, `${eb} data-f="${f}" data-n="${i}" data-d="1"`)}</div></div>`;
const cstep = (f, label, val) => `<div class="st"><span>${label}</span><div>${ico('cst', 'minus', `${label} : moins`, `${eb} data-f="${f}" data-d="-1"`)}<output>${val}</output>${ico('cst', 'plus', `${label} : plus`, `${eb} data-f="${f}" data-d="1"`)}</div></div>`;
const circBox = t => { const c = t.circ, sc = n => n < 60 ? `${n} s` : clock(n); return `<div class="box">${cstep('rounds', 'Tours', c.rounds)}${cstep('on', c.m === 'emom' ? 'Temps par exercice' : 'Effort', sc(c.on))}${c.m === 'emom' ? '' : cstep('off', 'Repos', sc(c.off)) + cstep('pause', 'Pause entre les tours', c.pause ? sc(c.pause) : 'Aucune')}</div>
  <p class="sub">${c.m === 'emom' ? 'Tu fais tes reps au début de chaque intervalle, et le temps restant sert de repos.' : 'Tu fais le plus de reps propres possible pendant l’effort.'} Un tour passe tous les exercices une fois.${t.items.length ? ` Durée totale : ${clock(L.circLen(c, t.items.length))}.` : ''}</p>`; };
function edList(o, b = '') {
  const c = o.circ, it = `${b ? 'data-b="1"' : ''} data-n=`; eb = b ? 'data-b="1"' : '';
  const out = (c ? circBox(o) : '') + `<ol class="rows ed" ${eb}>${o.items.map((i, n) => { const e = exo(i.ex), s = isSec(e.type), u = s ? ' s' : '', on = openItem === (b ? 'f' + n : n); return `<li class="${i.ss && !c ? 'ss' : ''}">${b ? '' : ssTag(o.items, n, c)}<div class="edh"><span class="grip" data-grip="${n}">${ic('grip')}</span><button data-a="openItem" ${it}"${n}" aria-expanded="${on}"><b>${esc(e.name)}</b><span>${itemTxt(o, i, e)}${GU.mark(e)}</span>${ic(on ? 'up' : 'down')}</button></div>
      ${on ? `<div class="box">${c ? c.m === 'emom' ? step('lo', n, s ? 'Durée' : 'Reps par tour', i.lo, u) : '' : `${step('sets', n, 'Séries', i.sets)}${step('lo', n, s ? 'Durée min.' : 'Reps min.', i.lo, u)}${step('hi', n, s ? 'Durée max.' : 'Reps max.', i.hi, u)}${i.ss ? '' : step('rest', n, 'Repos', clock(i.rest))}${L.canEf(e.type) ? `<button class="efb" data-a="eff" ${it}"${n}"><span>Effort et tempo</span><b>${i.ef ? cap(L.effTxt(i.ef)) : 'Classique'}</b>${ic('right')}</button>` : ''}`}
        ${n < o.items.length - 1 && !c ? `<label class="sw"><span>Superset avec le suivant</span><input type="checkbox" data-c="ss" data-n="${n}" ${i.ss ? 'checked' : ''}></label>` : ''}
        <div class="acts">${ico('move', 'up', 'Monter', `${it}"${n}" data-d="-1" ${n ? '' : 'disabled'}`)}${ico('move', 'down', 'Descendre', `${it}"${n}" data-d="1" ${n < o.items.length - 1 ? '' : 'disabled'}`)}${ico('swapItem', 'swap', 'Remplacer', `${it}"${n}"`)}${ico('delItem', 'trash', 'Retirer', `${it}"${n}"`)}${ico('go', 'info', 'Fiche de l’exercice', `data-to="exo-${i.ex}"`)}</div></div>` : ''}</li>`; }).join('')}</ol>`;
  eb = ''; return out;
}
// Type d'effort et tempo : facultatif, dans une fenêtre à part. FX : { i exercice, live }
let FX = null;
const FXT = { '': 'Le mouvement complet, à ta vitesse.', exc: 'Tu freines la phase où le muscle s’allonge, souvent plus lourd ou avec de l’aide pour remonter.', iso: 'Tu tiens la position sans bouger. Une répétition compte pour une tenue.', exp: 'Tu lances la phase concentrique le plus vite possible, avec une charge maîtrisée.', con: 'Tu travailles surtout la phase où tu pousses ou tires, sans freiner le retour.' };
const FXP = [['Phase excentrique', 'Tu freines, le muscle s’allonge'], ['Pause muscle étiré', 'En bas d’un squat, par exemple'], ['Phase concentrique', 'Tu pousses ou tires, X = explosif'], ['Pause muscle contracté', 'En haut d’une traction, par exemple']];
const fxStep = (k, n, sub, v) => `<div class="st"><span>${n}<small>${sub}</small></span><div>${ico('efT', 'minus', `${n} : moins`, `data-k="${k}" data-d="-1"`)}<output>${v}</output>${ico('efT', 'plus', `${n} : plus`, `data-k="${k}" data-d="1"`)}</div></div>`;
const effSheet = () => { const f = FX.i.ef || {}, k = f.k || ''; return head('Type d’effort et tempo') + `<div class="wrap">${[['', 'Classique'], ...Object.entries(L.EFFORTS)].map(([v, n]) => `<button data-a="efK" data-v="${v}" aria-pressed="${k === v}">${n}</button>`).join('')}</div><p class="sub">${FXT[k]}${L.varOf(FX.i) ? ' Ses charges restent à part de tes records habituels.' : ''}</p>
  ${k === 'iso' ? `<div class="box">${fxStep('s', 'Durée de la tenue', 'Pour chaque répétition', `${f.s} s`)}</div>` : `<label class="sw"><span>Régler le tempo</span><input type="checkbox" data-c="efTo" ${f.t ? 'checked' : ''}></label>${f.t ? `<div class="box">${FXP.map(([n, x], i) => fxStep(i, n, x, i === 2 && !f.t[2] ? 'X' : `${f.t[i]} s`)).join('')}</div><p class="sub">Tempo ${L.tempoTxt(f.t)}, soit ${pl(L.repSecs(f), 'seconde')} par répétition.</p>` : ''}`}
  <div class="bar">${btn('gearDone', 'Terminé', 'main')}</div>`; };
const setEf = f => { const i = FX.i, was = L.isIso(i.ef); if (f && (f.k || f.t)) i.ef = f; else delete i.ef; const iso = L.isIso(i.ef); if (iso && !was && i.lo > 5) { FX.r = [i.lo, i.hi]; i.lo = i.hi = 1; if (FX.live) i.sets.forEach(x => { if (!x.ok) x.b = 1; }); } else if (!iso && was && i.hi < 2) { [i.lo, i.hi] = FX.r || [8, 12]; if (FX.live) i.sets.forEach(x => { if (!x.ok) x.b = 8; }); } save(); render(); drawSheet(); };
const CM = Object.entries(L.CIRC).map(([k, c]) => [k, c.name]);
// ---------- Séances des autres sports : blocs répétés et étapes
let modAll = false, stab = '', E = null; // E : étape ouverte dans l'éditeur { id, b, k }
const seq = id => S.seqs.find(q => q.id === id), seqsOf = sp => S.seqs.filter(q => q.sp === sp && !q.pg), seqOf = e => e?.wo && e.kind !== 'match' ? seq(e.wo) : null, stX = () => seq(E.id).b[E.b].st[E.k];
// Allure habituelle, en minutes par kilomètre, si l'on a déjà des sorties
const usualPace = sp => { const r = S.events.filter(e => (e.sp || 'volley') === sp && L.evDone(e) && e.km && e.min && e.kind === 'entr').slice(-8); return r.length > 2 ? sum(r, 'min') / sum(r, 'km') : 0; };
const seqTot = q => SQ.total(q, spOf(q.sp), usualPace(q.sp)), seqSum = q => { const t = seqTot(q), s = spOf(q.sp); return `environ ${L.dur(t.min)}${t.km && !(q.pg && t.est) ? `, ${t.est ? 'près de ' : ''}${L.fmtKm(s, t.km)}` : ''}`; };
const lowr = n => n[0].toLowerCase() + n.slice(1), stTxt = x => { const n = lowr(x.n); if (x.u === 'r' && !x.w) return `${x.v} ${n}`; return x.w && n.startsWith(x.w.replace(/s$/, '')) ? `${x.v} ${n}` : `${SQ.qty(x)} ${n}`; };
const blRows = q => q.b.flatMap(b => b.r > 1 ? b.st.length ? [[b.st.map(x => x.n).join(', '), `${b.r} × ${b.st.slice(0, 2).map(SQ.qty).join(' / ')}`]] : [] : b.st.map(x => [x.n, [SQ.qty(x), x.g].filter(Boolean).join(' · ')]));
// Profil d'intensité : une barre par étape, large comme sa durée
const prof = q => { const s = spOf(q.sp), p = usualPace(q.sp), l = SQ.flat(q); return l.length > 1 ? `<div class="prof c${spN(q.sp)}" aria-hidden="true">${l.map(x => `<i class="z${x.z}" style="flex-grow:${Math.max(20, Math.round(SQ.secs(x, s, p)))}"></i>`).join('')}</div>` : ''; };
const graded = () => ['escalade', 'natation'].includes(seq(E.id).sp); // le détail y est une cotation ou une nage
const stSub = (x, al = '') => [SQ.ZN[x.z], x.g || (al && CR.ALLURE.test(x.n) && al)].filter(Boolean).join(' · ');
const blocs = (q, al = CU.allure(q.sp)) => q.b.filter(b => b.st.length).map(b => `<div class="blk c${spN(q.sp)} ${b.r > 1 ? 'rep' : ''}">${b.r > 1 ? `<p class="bh">${b.r} fois</p>` : ''}<ul>${b.st.map(x => `<li><i class="zb z${x.z}"></i><span><b>${esc(x.n)}</b><span>${esc(stSub(x, al))}</span></span><em>${esc(SQ.qty(x))}</em></li>`).join('')}</ul></div>`).join('');
const lapList = l => `<ul class="laps">${l.map(x => `<li><span>${esc(x.t)}</span><b>${x.ok === undefined ? clock(x.s) : `${pl(x.ok, 'réussi')} sur ${x.ok + x.ko}`}</b></li>`).join('')}</ul>`;
const lastWo = id => S.events.filter(e => e.wo === id && L.evDone(e)).sort((a, b) => a.date < b.date ? 1 : -1);
const seqRow = q => { const l = lastWo(q.id)[0]; return `<li class="ag tp"><button data-a="go" data-to="sport-${q.id}"><span><b>${esc(q.name)}</b><span>${seqSum(q)}${l ? ` · ${ago(+kdate(l.date))}` : ''}</span><span class="xl">${esc(q.b.map(b => `${b.r > 1 ? `${b.r} × ` : ''}${b.st.map(stTxt).join(', ')}`).join(' + ')) || 'Séance vide'}</span></span></button>${SQ.flat(q).length ? `<button class="icb playb" data-a="runGo" data-id="${q.id}" aria-label="Commencer ${esc(q.name)}">${ic('play')}</button>` : ''}</li>`; };
const tyRows = (s, n = 99) => `<ul>${SQ.typesOf(s).slice(0, n).map(t => `<li class="ag ty"><button data-a="seqNew" data-sp="${s.id}" data-v="${t.id}"><span><b>${esc(t.name)}</b><span>${esc(t.sub)} · ${L.dur(SQ.total({ b: SQ.build(t.b) }, s, usualPace(s.id)).min)}</span></span></button><button class="icb playb" data-a="tyGo" data-sp="${s.id}" data-v="${t.id}" aria-label="Commencer ${esc(t.name)}">${ic('play')}</button></li>`).join('')}</ul>`;
// Une séance type seulement ouverte, ni faite ni réglée, reste à sa place parmi les séances types au lieu de passer devant
const tyMin = (s, t) => SQ.total({ b: SQ.build(t.b) }, s, usualPace(s.id)).min, neuve = q => { const t = q.ty && SQ.typeOf(spOf(q.sp), q.ty); return !!t && t.name === q.name && !lastWo(q.id).length && JSON.stringify(SQ.build(t.b)) === JSON.stringify(q.b); };
const seqsMy = sp => seqsOf(sp).filter(q => !neuve(q)), tyNew = s => { const l = seqsMy(s.id); return SQ.typesOf(s).filter(t => !l.some(q => q.ty === t.id && q.name === t.name)); };
// Séance type : on reprend celle déjà créée si elle n'a pas été modifiée, pour ne pas en empiler
const tySeq = (s, v) => { const t = SQ.typeOf(s, v), b = SQ.build(t.b), k = JSON.stringify(b); let q = S.seqs.find(x => x.sp === s.id && x.ty === t.id && !x.pg && x.name === t.name && JSON.stringify(x.b) === k); if (!q) S.seqs.push(q = { id: uid(), sp: s.id, name: t.name, ty: t.id, b }); return q; };
const seqPage = s => { const mine = seqsOf(s.id); return `${mine.length ? `<section class="pan"><h2>Tes séances</h2><ul>${mine.map(seqRow).join('')}</ul></section>` : ''}
  <section class="pan"><h2>Séances types</h2><p class="sub">Lance-les telles quelles, ou touche leur nom pour les régler.</p>${tyRows(s)}</section>${btn('seqNew', 'Partir d’une séance vierge', 'soft', `data-sp="${s.id}" data-v=""`)}`; };
const newAnySheet = () => head('Créer une séance') + `<div class="pk">${[...new Set([...(stab ? [stab] : []), ...rang()])].map(id => `<button data-a="${id === 'muscu' ? 'newTpl' : 'newSp'}" data-v="${id}">${chip(id)}<span>${esc(spName(id))}</span></button>`).join('')}</div><button class="lk" data-a="recu">Ajouter depuis un lien reçu</button><button class="lk" data-a="spEdit">Ajouter un autre sport</button>`;
// Programme reçu : ce qu'il contient, avant de l'ajouter
const vAddPg = r => { const x3 = s => r.s[+s.ref?.slice(1)]?.x || {}, src = s => { const x = r.s[+s.ref?.slice(1)]; return x && (x.k === 'g' ? x.t : x.q); }, nm = s => s.k === 'f' ? s.m?.name || spOf(s.sp).name : src(s).name, day = JOURS.map(([d, n]) => [n, r.p.wk.filter(s => s.d === d)]).filter(x => x[1].length), sps = [...new Set([r.p.wk, ...Object.values(r.p.ov).map(v => v.l || [])].flat().map(s => s.k === 'f' && s.m ? s.m.name : s.k === 's' && r.s[+s.ref.slice(1)].m ? r.s[+s.ref.slice(1)].m.name : spName(s.sp)))];
  // Les jours au même contenu sont réunis
  const jours = new Map(); day.forEach(([n, l]) => { const h = l.map(s => { const x = src(s), t = nm(s), c = t.startsWith(r.p.name + ', ') ? cap(t.slice(r.p.name.length + 2)) : t; return `<span>${esc(c)}</span><small>${!x ? L.dur(s.min) : esc(x.b ? x.b.map(b => `${b.r > 1 ? `${b.r} × ` : ''}${b.st.map(stTxt).join(', ')}`).join(' + ') : x.items.slice(0, 3).map(i => (x3(s)[i.ex] || exo(i.ex)).name).join(', ') + (x.items.length > 3 ? '…' : ''))}</small>`; }).join(''); jours.set(h, [...(jours.get(h) || []), n]); });
  return RQ.page({ r, code: G1, sol: r.p.wk[0]?.sp || 'temps', titre: r.p.name, sport: sps.length === 1 && sps[0], fig: [[nf(r.p.n, 0), r.p.n < 2 ? 'Semaine' : 'Semaines'], [nf(r.p.wk.length, 0), 'Séances par semaine']], corps: `<p class="sub">${esc([sps.length > 1 && sps.join(', '), r.p.up && `+${r.p.up} % par semaine`, r.p.light && `semaine allégée toutes les ${r.p.light}`].filter(Boolean).join(' · '))}</p>
    ${day.length ? `<section class="pan"><h2>La semaine type</h2><ul class="rcw">${[...jours].map(([h, d]) => `<li><b>${cap(d.join(', ').toLowerCase())}</b>${h}</li>`).join('')}</ul></section>` : ''}
    <p class="sub rcm">Pas relu par un coach. Adapte-le à ton niveau, et demande un avis médical en cas de douleur ou de reprise après une blessure.</p>` }); };
const iosNote = () => IOS && !matchMedia('(display-mode:standalone)').matches ? `<p class="note">Tu as déjà l’appli sur ton écran d’accueil ? Copie ce lien, puis ouvre-la et touche + et « Lien reçu ». <button class="lk" data-a="copy">Copier le lien</button></p>` : '';
const recuSheet = () => head('Ajouter depuis un lien') + `<p class="sub">Colle le lien que ton ami t’a envoyé.</p><label class="fld">Lien<textarea id="rcu" rows="3" autocomplete="off"></textarea></label><p class="sub" id="zn"></p><div class="bar">${btn('recuOk', 'Ouvrir', 'main')}</div>`;
// Page ouverte par un lien reçu : on montre la séance avant de l'ajouter
// ---------- Défis entre amis (defis.js) : la page d'un défi, reçu ou en cours
const DV = (d, v) => { if (!v) return { done: 'Pas encore', days: '0 jour' }[d.m] || 'Rien noté'; if (d.m === 'done') { const w = new Date(DF.when(d, v)); return dkey(+w) === today() ? `Fait à ${w.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}` : `Fait le ${dshort(dkey(+w))}`; } if (d.m === 'days') return pl(v, 'jour'); if (DF.isTime(d)) return v < 60 ? `${nf(v, 1)} s` : clock(Math.round(v)); const s = d.sp && spOf(d.sp); return d.m === 'n' ? pl(v, 'séance') : d.m === 'min' ? L.dur(v) : d.m === 'km' ? L.fmtKm(s, v) : d.m === 'dp' ? `${nf(v, 0)} m` : `${nf(v, 2)} ${d.m === 'ex' ? L.METRICS[d.xm].unit : d.u}`; };
const dDist = d => { const s = spOf(d.sp); return { 21.0975: 'semi-marathon', 42.195: 'marathon' }[d.d] || L.fmtKm(s, d.d); };
const DN = d => { const s = d.sp ? ` en ${low(spName(d.sp))}` : ''; if (DF.byHand(d)) return d.n; if (d.m === 'ex') return `${exo(d.ex).name}, ${low(L.METRICS[d.xm].name)}`; if (d.m === 't') return `Meilleur temps sur ${dDist(d)}${s}`; return d.t ? `${DV(d, d.t)}${d.m === 'dp' ? ' de dénivelé' : ''}${s}` : `${{ n: 'Le plus de séances', min: 'Le plus de temps de sport', km: 'Le plus de distance', dp: 'Le plus de dénivelé' }[d.m]}${s}`; };
const ME = () => S.set.pid ||= 'p' + uid(), dOver = d => !!d.to && today() > d.to, dLeft = d => { if (!d.to) return 'Sans date de fin'; const n = Math.round((kdate(d.to) - kdate(today())) / 864e5); return n < 0 ? `Terminé le ${dshort(d.to)}` : d.f > today() ? `Commence le ${dshort(d.f)}` : n ? `Encore ${pl(n + 1, 'jour')}` : 'Dernier jour'; };
const dSync = d => DF.put(d, ME(), (S.set.me || 'Moi').slice(0, 30), DF.mine(d, acts(), S.logs), Date.now());
const dRule = d => d.m === 'done' ? 'Le premier qui le fait gagne' : d.m === 'days' ? `Le plus de jours tenus gagne${d.to ? `, sur ${pl(DF.span(d), 'jour')}` : ''}` : d.t ? ['n', 'min', 'km', 'dp'].includes(d.m) ? 'Le plus avancé est en tête' : `Objectif : ${esc(DV(d, d.t))}` : DF.low(d) ? DF.isTime(d) ? 'Le plus rapide gagne' : 'Le plus petit résultat gagne' : d.c ? 'Le plus gros total gagne' : d.m === 'free' && DF.isTime(d) ? 'Le plus long gagne' : 'Le meilleur résultat gagne';
const dBoard = d => { const l = DF.rank(d), best = l[0]?.v; return `<ol class="dfb">${l.map(x => { const me = x.p === S.set.pid; return `<li class="${me ? 'moi' : ''}"><b class="n">${x.k || ''}</b><span><b>${me ? 'Toi' : esc(x.n)}</b><b>${esc(DV(d, x.v))}</b></span><i class="pb"><u style="width:${DF.part(d, x.v, best) * 100}%"></u></i><span class="os">${DF.reached(d, x.v) ? 'Objectif atteint' : me ? DF.byHand(d) ? 'Noté par toi' : 'Calculé avec tes activités' : `Mis à jour : ${low(dayTxt(dkey(x.at)))}`}</span></li>`; }).join('')}</ol>`; };
const dText = d => d.g ? `<p class="dfg">${esc(d.g)}</p>` : '';
// Noter son résultat à la main : fait, jours cochés, ou valeur
const dNote = d => { const k = today(), at = `data-id="${d.id}"`, tm = DF.isTime(d);
  if (d.f > k || !DF.byHand(d)) return '';
  if (d.m === 'done') return btn('dfDone', d.my ? 'Annuler, pas encore fait' : `${ic('check')}Je l’ai fait`, d.my ? 'soft' : 'go', at);
  if (d.m === 'days') { const on = d.dj || [], n = Math.min(28, Math.round((kdate(k) - kdate(d.f)) / 864e5) + 1), l = Array.from({ length: n }, (_, i) => addDays(k, i - n + 1)); return btn('dfDay', on.includes(k) ? `${ic('check')}Tenu aujourd’hui` : 'Tenu aujourd’hui ?', on.includes(k) ? 'soft' : 'go', `${at} data-k="${k}"`) + (n > 1 ? `<div class="fld">Tes jours<div class="dfd">${l.map(x => `<button data-a="dfDay" ${at} data-k="${x}" aria-pressed="${on.includes(x)}" aria-label="${fdate(x)}">${kdate(x).getDate()}</button>`).join('')}</div></div>` : ''); }
  return `<div class="add"><label class="fld">${d.c ? 'À ajouter' : 'Ton résultat'} (${tm ? 'min:s' : esc(d.u)})<input id="dfv" ${tm ? 'placeholder="12:40"' : 'inputmode="decimal"'} value="${!d.my || d.c ? '' : tm ? clock(d.my) : nf(d.my, 2)}" autocomplete="off"></label>${btn('dfSet', d.c ? 'Ajouter' : 'Noter', 'main', at)}</div>${d.c && d.my ? `<button class="lk in" data-a="dfZero" ${at}>Remettre mon total à zéro</button>` : ''}`; };
function vDefi(id) {
  let d = S.defis.find(x => x.id === id), got = null;
  if (!d) {
    if (id?.startsWith('z1') && opened[id] === undefined) { PT.open(id).then(c => { opened[id] = c; render(); }); return top('Lecture du lien'); }
    const r = PT.unpack(opened[id] ?? (id || '')); if (r?.k !== 'd') return empty('Défi introuvable', 'Le lien est incomplet, vient d’une version plus récente, ou tu as quitté ce défi. Demande à ton ami de te le renvoyer.', btn('go', 'Aller à l’accueil', 'main', 'data-to="aujourdhui"')); d = S.defis.find(x => x.id === r.d.id);
    // Lien d'un défi déjà en cours : on prend les nouveaux résultats, puis on ouvre sa page
    if (d) { const n = DF.merge(d, r.d.r, ME()); save(); setTimeout(() => { location.replace('#defi-' + d.id); toast(n.length ? `Résultat reçu : ${esc(n.slice(0, 3).join(', '))}.` : 'Tu avais déjà ces résultats.'); }); return top(esc(DN(d))); }
    got = r.d; const by = got.r[0], cur = DF.mine(got, acts(), S.logs), mis = got.sp && got.sp !== 'muscu' && !(S.sports || []).includes(got.sp);
    G0 = r; const w = r.w, ws = w && (w.k === 's' ? w.q : w.t); return RQ.tete(got.sp || (ws ? w.k === 's' ? w.m?.k || w.q.sp : 'muscu' : 'athle'), by ? `${esc(by.n)} te défie` : 'On te défie', esc(DN(got))) + `<section class="dfh"><p class="sub">${dRule(got)}<br>${got.to ? `Du ${dshort(got.f)} au ${dshort(got.to)}` : dLeft(got)}</p>${dText(got)}</section>${got.r.length > 1 || by?.v ? dBoard(got) : ''}${ws ? `<ul class="ags pan rcs"><li class="ag">${chip(w.k === 's' ? w.m?.k || w.q.sp : 'muscu')}<span><b>${esc(ws.name)}</b><span>La séance du défi, ${L.dur(w.k === 's' ? SQ.total(w.q, w.m || spOf(w.q.sp), 0).min : mins(w.t))}</span></span></li></ul>` : ''}
      <p class="sub">${DF.byHand(got) ? 'Tu notes ton résultat toi-même.' : `Ton résultat se calcule avec ce que tu notes dans l’appli${cur ? `. Pour l’instant : ${DV(got, cur)}` : ''}.`} ${by ? `${esc(by.n)} le verra seulement si tu lui envoies.` : ''}${mis ? ` ${esc(spName(got.sp))} sera ajouté à tes sports.` : ''}</p>${S.set.me ? '' : `<label class="fld">Ton prénom, montré à tes amis<input id="dme" maxlength="30" autocomplete="given-name"></label>`}${iosNote()}<div class="bar">${btn('dfYes', 'Relever le défi', 'main')}</div>`;
  }
  if (dSync(d)) save(); const over = dOver(d), l = DF.rank(d), w = l.filter(x => x.k === 1), me = l.find(x => x.p === S.set.pid);
  return top(over ? 'Défi terminé' : 'Défi', ico('dfMenu', 'dots', 'Plus d’actions', `data-id="${d.id}"`), 'hist') + `<section class="dfh">${d.sp ? chip(d.sp) : ''}<h2>${esc(DN(d))}</h2><p class="sub">${dRule(d)}<br>${dLeft(d)}</p>${dText(d)}</section>
    ${over && w.length ? `<p class="dfw">${w.some(x => x.p === S.set.pid) ? w.length > 1 ? 'Égalité en tête.' : 'Tu gagnes ce défi.' : `${esc(w.map(x => x.n).join(' et '))} ${w.length > 1 ? 'gagnent' : 'gagne'} ce défi.`}</p>` : ''}${dBoard(d)}
    ${over ? '' : (me?.v ? '' : RQ.lanceur(d, 'go')) + dNote(d)}
    <p class="sub">${l.length < 2 ? 'Personne n’a encore répondu. Envoie le lien, puis ouvre celui que tes amis te renvoient.' : 'Envoie ton résultat pour que tes amis le voient. Quand tu ouvres leur lien, le classement se met à jour.'}</p>
    <div class="stack">${btn('dfSend', `${ic('share')}${l.length < 2 ? 'Envoyer le défi' : 'Envoyer mon résultat'}`, me?.v || l.length < 2 ? 'main' : 'soft', `data-id="${d.id}"`)}${DF.byHand(d) ? '' : btn(d.sp === 'muscu' && d.m === 'ex' ? 'choose' : 'add', 'Noter une activité', 'soft')}</div>${RQ.vient(d.id)}`;
}
const defiRow = d => { dSync(d); const q = !dOver(d) && d.f <= today() && (d.m === 'days' && !(d.dj || []).includes(today()) ? btn('dfDay', 'Tenu ?', 'mini', `data-id="${d.id}" data-k="${today()}"`) : d.m === 'done' && !d.my ? btn('dfDone', 'Fait ?', 'mini', `data-id="${d.id}"`) : ''); const l = DF.rank(d), me = l.find(x => x.p === S.set.pid), top1 = l[0]; return `<li><button data-a="go" data-to="defi-${d.id}">${d.sp ? chip(d.sp) : `<i class="sp nt">${ic('flag')}</i>`}<span class="wr"><span><b>${esc(DN(d))}</b><span><b>${me?.v ? esc(DV(d, me.v)) : DF.byHand(d) ? '' : '0'}</b></span></span><i class="pb"><u style="width:${DF.part(d, me?.v, top1?.v) * 100}%;background:${d.sp ? col(d.sp) : 'var(--c0)'}"></u></i><span class="os">${dLeft(d)}${l.length > 1 && me?.k ? `, ${CO.nth(me.k)} sur ${l.length}` : l.length < 2 ? ', en attente de tes amis' : ''}</span></span></button>${q || ''}</li>`; };
const defiSec = (all = true) => { const l = S.defis.filter(d => all || !d.to || d.to >= addDays(today(), -3)).sort((a, b) => dOver(a) - dOver(b) || ((a.to || '9') < (b.to || '9') ? -1 : 1)); return l.length ? `<section class="pan"><h2>Défis</h2><ul class="wl">${l.slice(0, all ? 30 : 3).map(defiRow).join('')}</ul>${all ? btn('dfNew', 'Défier un ami', 'soft') : ''}</section>` : all ? `<section class="pan"><h2>Défis</h2><p class="sub">Écris ton défi, envoie le lien, et comparez vos résultats.</p>${btn('dfNew', 'Défier un ami', 'soft')}</section>` : ''; };
let D = null; // défi en création
const exM = id => goalMs(id).filter(m => m !== 'bw1' && m !== 'lest');
const dBase = () => { const s = D.sp && spOf(D.sp), ms = DF.metrics(s); if (!ms.includes(D.m)) D.m = ms[0]; if (D.m === 't') { const l = DF.DISTS(s); if (!D.d || D.ds !== D.sp) { D.d = l[Math.min(2, l.length - 1)]; D.ds = D.sp; } } if (D.m === 'ex' && !exM(D.ex).includes(D.xm)) D.xm = exM(D.ex)[0]; };
const defiOf = () => ({ id: D.id, sp: D.sp, m: D.m, f: D.f, to: D.to, t: D.tv ? D.m === 'min' ? L.num(D.tv) * 60 : D.m === 'km' && spOf(D.sp).m ? L.num(D.tv) / 1000 : DF.isTime(D) ? /[:h]/.test(D.tv) ? L.readDur(D.tv) * 60 : D.m !== 'ex' ? L.num(D.tv) * 60 : L.num(D.tv) : L.num(D.tv) : 0, ...(D.m === 't' && { d: D.d }), ...(D.m === 'ex' && { ex: D.ex, xm: D.xm }), ...(D.m === 'free' && { n: D.n.trim().slice(0, 80), u: D.u, ...(D.lo && { lo: 1 }) }), r: [] });
// Défi libre : une page blanche, sans séance ni sport
const dfDur = k => `<div class="fld">Durée<div class="wrap fit">${[['', 'Sans fin'], ['7', '1 semaine'], ['14', '2 semaines'], ['30', '30 jours']].map(([v, n]) => `<button data-a="dfTo" data-v="${v}" aria-pressed="${v === (D.to ? String(Math.round((kdate(D.to) - kdate(k)) / 864e5) + 1) : '')}">${n}</button>`).join('')}</div>${D.to ? `<label class="dfe"><span>Dernier jour</span><input type="date" id="dfto" data-c="dfto" min="${k}" value="${D.to}"></label>` : ''}</div>`;
const dfMe = () => S.set.me ? '' : `<label class="fld">Ton prénom, montré à tes amis<input id="dme" data-i="dfme" maxlength="30" value="${esc(D.me)}" autocomplete="given-name"></label>`;
const WIN = { done: ['Le faire', 'Le premier qui le fait gagne.'], days: ['Jours tenus', 'Chacun coche ses jours. Celui qui en tient le plus gagne.'], num: ['Un nombre', ''], tps: ['Un temps', ''] };
const freeSheet = () => { const k = today(), w = D.w, sg = (l, cur) => `<div class="wrap fit">${l.map(([v, n]) => `<button data-a="dfHow" data-v="${v}" aria-pressed="${v === cur}">${n}</button>`).join('')}</div>`;
  return head('Défier un ami') + `<label class="fld">Ton défi<textarea id="dfn" data-i="dfn" rows="2" maxlength="80" placeholder="Écris ce que tu veux">${esc(D.n)}</textarea></label>
  <div class="chips scroll dfi" aria-label="Idées">${DF.IDEAS.map((x, i) => `<button data-a="dfIdea" data-n="${i}">${x[0]}</button>`).join('')}</div>
  <div class="fld">Comment on gagne${sg(Object.entries(WIN).map(([v, x]) => [v, x[0]]), w)}</div>
  ${WIN[w][1] ? `<p class="sub">${WIN[w][1]}</p>` : ''}${w === 'num' ? `${sg([['sum', 'Plus gros total'], ['max', 'Meilleur essai'], ['min', 'Plus petit']], D.how)}<div class="two"><label class="fld">Unité<input id="dfu" data-i="dfu" maxlength="16" value="${esc(D.un)}" placeholder="pompes" autocomplete="off" autocapitalize="off"></label><label class="fld">Objectif, facultatif<input id="dft" data-i="dft" inputmode="decimal" value="${esc(D.tv)}" autocomplete="off"></label></div>` : ''}${w === 'tps' ? sg([['min', 'Le plus rapide'], ['max', 'Le plus long']], D.how) : ''}
  ${dfDur(k)}${D.gx || D.g ? `<label class="fld">Règle<textarea id="dfg" data-i="dfg" rows="3" maxlength="300" placeholder="Ce qui compte, ce qui ne compte pas, le gage du perdant">${esc(D.g)}</textarea></label>` : '<button class="lk in" data-a="dfGx">Ajouter une règle ou un gage</button>'}
  ${dfMe()}<p class="sub" id="zn"></p><div class="bar">${btn('dfOk', 'Créer et envoyer', 'main')}</div><button class="lk in" data-a="dfAuto">Plutôt un défi calculé avec nos séances</button>`; };
const freeOf = () => { const w = D.w, m = w === 'num' || w === 'tps' ? 'free' : w; return { id: D.id, sp: '', m, f: D.f, to: D.to, t: w === 'num' ? L.num(D.tv) : 0, n: D.n.replace(/\s+/g, ' ').trim().slice(0, 80), ...(D.g.trim() && { g: D.g.trim().slice(0, 300) }), ...(m === 'free' && { u: w === 'tps' ? 'temps' : D.un.trim().slice(0, 16).replace(/^temps$/i, 'points') || 'points', ...(D.how === 'min' && { lo: 1 }), ...(w === 'num' && D.how === 'sum' && { c: 1 }) }), r: [] }; };
const defiSheet = () => { dBase(); const s = D.sp && spOf(D.sp), u = D.m === 'n' ? 'séances' : D.m === 'min' ? 'heures' : D.m === 'km' ? s.m ? 'mètres' : 'km' : D.m === 'dp' ? 'm' : DF.isTime(D) ? D.m === 'ex' ? 'secondes' : 'min:s' : D.m === 'ex' ? L.METRICS[D.xm].unit : D.u, k = today();
  return head('Défier un ami') + `${D.src ? `<p class="sub">Ton ami recevra aussi la séance « ${esc((D.src.k === 's' ? seq : tpl)(D.src.id)?.name || '')} ».</p>` : ''}<div class="chips scroll ico">${['', 'muscu', ...mySp().map(x => x.id)].map(id => `<button data-a="dfSp" data-v="${id}" aria-pressed="${id === D.sp}">${id ? chip(id, 'xs') + esc(spName(id)) : 'Tous sports'}</button>`).join('')}</div>
  <div class="fld">Sur quoi<div class="wrap">${DF.metrics(s).filter(m => m !== 'free' || D.src).map(m => `<button data-a="dfM" data-v="${m}" aria-pressed="${m === D.m}">${DF.M[m]}</button>`).join('')}</div></div>
  ${D.m === 't' ? `<div class="fld">Distance<div class="wrap">${DF.DISTS(s).map(x => `<button data-a="dfD" data-v="${x}" aria-pressed="${x === D.d}">${cap(dDist({ sp: D.sp, d: x }))}</button>`).join('')}</div></div>` : ''}
  ${D.m === 'ex' ? `<div class="fld">Exercice<button class="adv" data-a="dfEx"><span>${esc(exo(D.ex).name)}</span>${ic('right')}</button></div>${exM(D.ex).length > 1 ? seg('dfXm', D.xm, exM(D.ex).map(m => [m, L.METRICS[m].name])) : ''}` : ''}
  ${D.m === 'free' ? `<label class="fld">Le défi<input id="dfn" data-i="dfn" maxlength="80" value="${esc(D.n)}" placeholder="50 burpees le plus vite possible" autocomplete="off"></label><div class="fld">Résultat en<div class="wrap">${DF.UNITS.map(x => `<button data-a="dfU" data-v="${x}" aria-pressed="${x === D.u}">${x}</button>`).join('')}</div></div>${seg('dfL', D.lo ? '1' : '', [['', 'Le plus grand gagne'], ['1', 'Le plus petit gagne']])}` : ''}
  <label class="fld">Objectif (${u}), facultatif<input id="dft" data-i="dft" value="${esc(D.tv)}" ${u === 'min:s' ? 'placeholder="25:00"' : 'inputmode="decimal"'} autocomplete="off"></label><p class="sub">Sans objectif, le meilleur résultat gagne.</p>
  ${dfDur(k)}${dfMe()}<p class="sub" id="zn"></p><div class="bar">${btn('dfOk', 'Créer et envoyer', 'main')}</div>${D.src ? '' : '<button class="lk in" data-a="dfFree">Plutôt un défi libre, écrit par toi</button>'}`; };
let G0 = null, G1 = '', opened = {}; // codes compressés déjà ouverts
function vAdd(code) {
  if (code?.startsWith('z1') && opened[code] === undefined) { PT.open(code).then(c => { opened[code] = c; if (location.hash.slice(7) === code) render(); }); return top('Lecture du lien') + '<p class="sub">Un instant.</p>'; }
  const r = G0 = PT.unpack(G1 = opened[code] ?? (code || '')); if (r?.k === 'p') return vAddPg(r); if (r?.k === 'l') return AD.recue(r); if (!r) return empty('Lien illisible', 'Ce lien est incomplet ou vient d’une version plus récente. Demande à ton ami de te le renvoyer, ou mets l’appli à jour.', btn('go', 'Aller à l’accueil', 'main', 'data-to="aujourdhui"'));
  if (r.k === 's') { const s = r.m ? { ...r.m, id: r.q.sp } : spOf(r.q.sp), t = SQ.total(r.q, s, usualPace(r.q.sp)), n = SQ.flat(r.q).length; return RQ.page({ r, code: G1, sol: r.m ? r.m.k : r.q.sp, titre: r.q.name, fig: [[L.dur(t.min), 'Durée prévue'], ...(t.km ? [[L.fmtKm(s, t.km), 'Distance']] : []), [nf(n, 0), n < 2 ? 'Étape' : 'Étapes']], corps: `${prof(r.q)}<section class="pan"><h2 class="vh">Déroulé</h2>${blocs(r.q)}</section>` }); }
  const all = [...r.t.items.map(i => [i, r.t]), ...(r.t.fin?.items || []).map(i => [i, r.t.fin])];
  return RQ.page({ r, code: G1, sol: r.t.circ ? 'circ' : hasSol(r.t.cat) ? r.t.cat : 'muscu', titre: r.t.name, fig: [[L.dur(mins(r.t)), 'Durée prévue'], [nf(all.length, 0), all.length < 2 ? 'Exercice' : 'Exercices'], r.t.circ ? [nf(r.t.circ.rounds, 0), r.t.circ.rounds < 2 ? 'Tour' : 'Tours'] : [nf(r.t.items.reduce((n, i) => n + i.sets, 0), 0), 'Séries']], corps: `<ol class="rows">${all.map(([i, t]) => { const e = r.x[i.ex] || exo(i.ex); return `<li><div class="rd"><b>${esc(e.name)}</b><span>${itemTxt(t, i, e)}</span></div></li>`; }).join('')}</ol>` });
}
const newSpSheet = id => () => { const s = spOf(id); return head(`${chip(id, 'sm')}${esc(s.name)}`) + btn('seqNew', 'Séance vierge', 'soft', `data-sp="${id}" data-v=""`) + `<h3>Ou pars d’un type</h3>${tyRows(s).replace('<ul>', '<ul class="ags">')}`; };
function vSeq(id) {
  const q = seq(id); if (!q) return gone('seances'); named(q, autoSeq); const s = spOf(q.sp), n = SQ.flat(q).length, t = n && seqTot(q), ty = SQ.typeOf(s, q.ty), l = lastWo(id).slice(0, 5), on = cfg === id || !n, al = CU.allure(q.sp);
  return edTop(q, id, 'seqMenu', on, n) + (n ? `<p class="sub">${esc(s.name)}${ty && ty.name !== q.name ? ` · ${esc(ty.name)}` : ''}</p>${GU.sport(q.sp, S.sports || [], i => low(spName(i)))}` : '') +
    (on ? `<section class="cfg"><label class="fld">Nom<input id="sqn" data-i="sqn" data-id="${id}" value="${esc(q.name)}" autocomplete="off"></label><div class="fld">Types <span class="opt">un ou plusieurs</span>${tyPick('sqTy', s, q.ty)}</div></section>` : '') +
    (!n ? `<section class="pan"><h2>Compose ta séance</h2><p class="sub">Pioche dans les ateliers ${q.ty ? 'de tes types' : 'de ton sport'}, ou écris les tiens.</p>${btn('stAdd', `${ic('plus')}Choisir les étapes`, 'main', 'data-b="0"')}${q.ty ? btn('sqFill', `Reprendre le déroulé type : ${esc(low(ty?.name || 'séance'))}`, 'soft') : ''}</section>${edRet ? goBar(id) : ''}`
    : `<section class="pan c${spN(q.sp)}"><div class="sum"><div><b>${L.dur(t.min)}</b><span>Durée estimée</span></div>${t.km ? `<div><b>${L.fmtKm(s, t.km)}</b><span>${t.est ? 'Distance estimée' : 'Distance'}</span></div>` : ''}</div>${prof(q)}</section>
    ${q.b.map((b, i) => `<section class="pan c${spN(q.sp)}"><div class="bt"><b>${b.r > 1 ? 'Répéter' : q.b.length > 1 ? 'Une fois' : 'Étapes'}</b>${b.r < 2 ? '' : `${ico('blR', 'minus', 'Une répétition de moins', `data-b="${i}" data-d="-1" ${b.r < 2 ? 'disabled' : ''}`)}<input class="rn" inputmode="numeric" data-c="blN" data-b="${i}" value="${b.r}" aria-label="Nombre de répétitions du bloc" autocomplete="off"><span>×</span>${ico('blR', 'plus', 'Une répétition de plus', `data-b="${i}" data-d="1"`)}`}${ico('blMenu', 'dots', 'Actions sur le bloc', `data-b="${i}"`)}</div>
      <div class="blk edb"><ul>${b.st.map((x, k) => `<li><button data-a="stOpen" data-b="${i}" data-k="${k}"><i class="zb z${x.z}"></i><span><b>${esc(x.n)}</b><span>${esc(stSub(x, al))}</span></span><em>${esc(SQ.qty(x))}</em>${ic('right')}</button></li>`).join('')}</ul></div>${b.st.length ? '' : btn('stAdd', 'Ajouter des étapes ici', 'mini', `data-b="${i}"`)}</section>`).join('')}
    <div class="two">${btn('blAdd', 'Ajouter une étape', 'soft', 'data-r="1"')}${btn('blAdd', 'Ajouter des répétitions', 'soft', 'data-r="3"')}</div>${l.length ? `<section class="pan"><h2>Dernières fois</h2><ul class="feed">${l.map(e => actCard({ sp: q.sp, date: e.date, min: e.min, e })).join('')}</ul></section>` : ''}${goBar(id, 'runGo', 'planSeq', S.run?.wo === id && 'guide')}`);
}
// Nom proposé d'après le contenu, tant que la personne n'a pas écrit le sien
const autoTpl = t => { const n = {}; t.items.forEach(i => { const g = exo(i.ex).group; n[g] = (n[g] || 0) + i.sets; }); const g = Object.entries(n).sort((a, b) => b[1] - a[1]).map(x => x[0]); return !g.length ? 'Nouvelle séance' : t.circ ? `${L.CIRC[t.circ.m].name} ${low(g[0])}` : g.length > 1 ? `${g[0]} et ${low(g[1])}` : g[0]; };
const autoSeq = q => { const b = q.b.filter(x => x.st.some(y => y.z)).sort((x, y) => (y.r > 1) - (x.r > 1) || Math.max(...y.st.map(z => z.z)) - Math.max(...x.st.map(z => z.z)))[0], x = b?.st.find(y => y.z); return !x ? q.ty ? (SQ.typeOf(spOf(q.sp), q.ty)?.name || 'Nouvelle séance') : 'Nouvelle séance' : b.r > 1 ? `${b.r} × ${SQ.qty(x)}${x.u === 'r' || spOf(q.sp).k !== 'dist' ? `, ${low(x.n)}` : ''}` : q.ty ? (SQ.typeOf(spOf(q.sp), q.ty)?.name || 'Nouvelle séance') : x.n; };
const named = (o, f) => { if (o.an) { const n = f(o); if (n !== o.name) { o.name = n; save(); } } return o; };
// Types d'une séance : plusieurs à la fois, les moins courants derrière « Voir tous »
let tyAll = false;
const tyPick = (a, s, ty) => { const on = SQ.tyList(s, ty).map(t => t.id), l = SQ.typesOf(s), sh = tyAll || l.length < 8 ? l : l.filter((t, i) => i < 6 || on.includes(t.id)); return `<div class="wrap tyw">${sh.map(t => `<button data-a="${a}" data-v="${t.id}" aria-pressed="${on.includes(t.id)}">${esc(t.name)}</button>`).join('')}${sh.length < l.length ? `<button class="more" data-a="tyAll">Voir tous</button>` : ''}</div>`; };
// ---------- Choix des étapes : on touche les ateliers dans l'ordre, puis on règle tours et repos
let Y = null; // { b bloc visé (-1 : nouveau), sel étapes choisies dans l'ordre, r tours, rest secondes, q recherche }
const RESTY = [[0, 'Sans repos'], [15, '15 s de repos'], [30, '30 s de repos'], [60, '1 min de repos'], [90, '1 min 30 de repos'], [120, '2 min de repos'], [180, '3 min de repos'], [300, '5 min de repos']];
const bare = t => t.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase();
const mineSt = (s, q) => { const known = new Set(SQ.namesOf(s)), by = new Map(); SQ.typesOf(s).forEach(t => SQ.build(t.b).forEach(b => b.st.forEach(x => known.add(x.n)))); S.seqs.filter(x => x.sp === s.id).forEach(z => z.b.forEach(b => b.st.forEach(x => { if (!known.has(x.n) && x.n !== 'Repos') by.set(x.n, x); }))); return [...by.values()].slice(-12); };
const atGroups = () => { const q = seq(rid()), s = spOf(q.sp), mine = [...new Map([...mineSt(s, q), ...Y.own].map(x => [x.n, x])).values()]; return [...(mine.length ? [{ name: 'Les tiennes', st: mine }] : []), ...SQ.libOf(s, q.ty)]; };
const atList = () => { const k = bare(Y.q.trim()), gs = atGroups(), l = gs.map((g, i) => [g, i, g.st.map((x, n) => [x, n]).filter(([x]) => !k || bare(x.n + ' ' + g.name).includes(k))]).filter(z => z[2].length), same = gs.some(g => g.st.some(x => bare(x.n) === k));
  return l.map(([g, i, st]) => `<h3>${esc(g.name)}</h3><div class="atg">${st.map(([x, n]) => { const at = Y.sel.findIndex(z => z.src === x); return `<button data-a="atT" data-g="${i}" data-n="${n}" aria-pressed="${at >= 0}"><b>${esc(x.n)}</b><span>${esc(SQ.qty(x))}${x.g ? ` · ${esc(x.g)}` : ''}</span>${at >= 0 ? `<i>${at + 1}</i>` : ''}</button>`; }).join('')}</div>`).join('') + (k && !same ? btn('atOwn', `${ic('plus')}Créer « ${esc(Y.q.trim())} »`, 'soft') : ''); };
const atSheet = () => { const q = seq(rid()), b = q.b[Y.b], n = Y.sel.length, rep = b && b.r > 1; return head('Choisir les étapes') + `<label class="fld srch"><input id="atq" data-i="atq" value="${esc(Y.q)}" placeholder="Chercher ou écrire la tienne" aria-label="Chercher une étape ou écrire la tienne" autocomplete="off"></label>${rep ? `<p class="sub">Elles iront dans le bloc répété ${b.r} fois.</p>` : ''}<div id="atl">${atList()}</div>
  <div class="bar atb">${n ? `<div class="atr">${rep ? '' : `<div class="stq">${ico('atR', 'minus', 'Un tour de moins', `data-d="-1" ${Y.r < 2 ? 'disabled' : ''}`)}<output>${pl(Y.r, 'tour')}</output>${ico('atR', 'plus', 'Un tour de plus', 'data-d="1"')}</div>`}<select id="atp" data-c="atp" aria-label="Repos entre les étapes">${RESTY.map(([v, t]) => `<option value="${v}" ${v === Y.rest ? 'selected' : ''}>${t}</option>`).join('')}</select></div>` : ''}${btn('atOk', n ? `Ajouter ${pl(n, 'étape')}` : 'Touche les étapes à ajouter', 'main', n ? '' : 'disabled')}</div>`; };
const openPick = (b, n = 3) => { const q = seq(rid()), s = spOf(q.sp), blank = !q.b.some(x => x.st.length); Y = { b: blank ? 0 : b, sel: [], own: [], r: b < 0 ? n : 1, rest: b < 0 && n > 1 && s.f === 'com' ? 60 : 0, q: '' }; open(atSheet); };
const blMenu = i => () => { const q = seq(rid()), n = q.b.length; return head('Bloc') + `<div class="stack">${btn('stAdd', 'Ajouter des étapes ici', 'soft', `data-b="${i}"`)}${q.b[i].r < 2 ? btn('blR', 'Répéter ce bloc', 'soft', `data-b="${i}" data-d="1"`) : ''}${i ? btn('blMv', 'Monter', 'soft', `data-b="${i}" data-d="-1"`) : ''}${i < n - 1 ? btn('blMv', 'Descendre', 'soft', `data-b="${i}" data-d="1"`) : ''}${btn('blDup', 'Dupliquer', 'soft', `data-b="${i}"`)}${btn('blDel', 'Supprimer', 'soft', `data-b="${i}"`)}</div>`; };
const stQuick = (s, x) => SQ.quick(s, x).map(v => [v, x.u === 't' ? v < 120 && v % 60 ? `${v} s` : `${nf(v / 60)} min` : x.u === 'd' ? v < 1000 ? `${v} m` : `${nf(v / 1000)} km` : v]);
const stSheet = () => { const q = seq(E.id), s = spOf(q.sp), x = stX(), b = q.b[E.b], words = SQ.wordsOf(s), det = SQ.stepDet(s, x, q.ty), f = (id, v, u) => `<label><input id="${id}" inputmode="numeric" data-i="st1" value="${v}" autocomplete="off" aria-label="${u}"><span>${u}</span></label>`;
  return head('Étape') + `<label class="fld">Quoi<input id="stn" data-c="stg" data-f="n" value="${esc(x.n)}" autocomplete="off"></label><p class="sub" id="zn"></p>${chips('stN', x.n, SQ.namesOf(s, q.ty).map(n => [n, n]))}
  <div class="fld">Mesurer en${seg('stU', x.u, [['t', 'Durée'], ['d', 'Distance'], ['r', 'Nombre']])}</div>
  ${x.u === 'r' ? chips('stW', x.w || 'répétitions', [...new Set([...words, 'répétitions', ...(x.w ? [x.w] : [])])].map(w => [w, cap(w)])) : ''}
  <div class="hms">${x.u === 't' ? f('s1', Math.floor(x.v / 60), 'min') + f('s2', x.v % 60, 's') : f('s1', x.v, x.u === 'd' ? 'm' : x.w || 'répétitions')}</div><div class="qs">${stQuick(s, x).map(([v, n]) => `<button data-a="stV" data-v="${v}" aria-pressed="${v === x.v}">${n}</button>`).join('')}</div>
  ${det ? `<label class="fld">${det.name}<input id="stg" data-c="stg" data-f="g" value="${esc(x.g || '')}" placeholder="${det.hint}" autocomplete="off"></label>${!det.opts.length ? '' : det.multi ? `<div class="wrap tyw">${det.opts.map(o => `<button data-a="stGm" data-v="${esc(o)}">${esc(o)}</button>`).join('')}${x.g ? `<button class="more" data-a="stGm" data-v="">Effacer</button>` : ''}</div>` : chips('stG', x.g || '', det.opts.map(o => [o, o]))}` : ''}
  <div class="fld">Intensité<div class="feel">${SQ.ZN.map((n, i) => `<button data-a="stZ" data-v="${i}" aria-pressed="${i === x.z}">${n}</button>`).join('')}</div></div>
  <div class="acts">${ico('stMv', 'up', 'Monter', `data-d="-1" ${E.k ? '' : 'disabled'}`)}${ico('stMv', 'down', 'Descendre', `data-d="1" ${E.k < b.st.length - 1 ? '' : 'disabled'}`)}${ico('stDup', 'copy', 'Dupliquer l’étape')}${ico('stDel', 'trash', 'Supprimer l’étape')}</div><div class="bar">${btn('stMore', 'Ajouter après', 'soft')}${btn('gearDone', 'Terminé', 'main')}</div>`; };
// Dans la saisie d'une activité : la séance suivie ou son type
const woPick = s => { const mine = seqsOf(s.id); return `${mine.length ? `<div class="fld">Séance suivie${chips('bwo', B.wo, [['', 'Aucune'], ...mine.map(q => [q.id, q.name])])}</div>` : ''}${B.wo ? '' : `<div class="fld">Type${tyPick('bty', s, B.ty)}</div>`}`; };
const gradeBox = s => { if (s.id !== 'escalade') return `<label class="fld">${s.mark}<input id="bgr" data-i="bgr" value="${esc(B.gr)}" placeholder="${s.hint || ''}" autocomplete="off"></label>`; const det = SQ.detOf(s, '', B.ty); return `<div class="two">${det ? `<label class="fld">Meilleure cotation<input id="bgr" data-i="bgr" value="${esc(B.gr)}" placeholder="${det.opts[5]}" autocomplete="off"></label>` : ''}<label class="fld">Réussis<input id="bnb" inputmode="numeric" data-i="bnb" value="${B.nb || ''}" autocomplete="off"></label></div>${det ? chips('bgrs', B.gr, det.opts.map(o => [o, o])) : ''}`; };
const setWo = id => { const q = seq(id); Q.wo = q ? id : ''; if (q) { const t = seqTot(q), s = spOf(q.sp); Q.min = t.min; Q.km = t.km ? kmTxt(s, t.km) : ''; } };
// ---------- Séance guidée, étape par étape
let runK = -1, runB = 0, saidAt = '';
const voiceB = () => ico('voice', S.set.voice ? 'vol' : 'mute', S.set.voice ? 'Régler la voix' : 'Activer la voix');
// Écran allumé : la voix du téléphone. Écran verrouillé, téléphone sans voix, ou volume au-dessus de 100 % (sa voix ne monte pas plus haut) : les annonces enregistrées, jouées comme les bips
const hush = () => { VX.hush(); AN.hush(); };
const speak = (t, end) => { if (!document.hidden && VX.can() && !(S.set.vol > 1 && AN.whole(t))) { AN.hush(); return VX.say(t, S.set.vol); } VX.hush(); AN.say(t, ac, beepEnd, end, S.set.vol).then(ok => ok || VX.say(t, S.set.vol)); };
const say = t => { if (S.set.voice) speak(t); };
// Volume de la voix et des bips, à part de celui de la musique : 10 à 300 %
const setVol = v => { S.set.vol = Math.round(Math.max(.1, Math.min(3, v)) * 10) / 10; save(); }, volTxt = () => `${Math.round(S.set.vol * 100)} %`;
const volTry = async () => { audio(); if (S.set.vol > 1) await AN.load(); beep([880]); speak('Encore 30 secondes.'); };
const volRow = () => `<div class="fld"><span class="vlh">Volume de la voix et des bips<b data-vol>${volTxt()}</b></span><div class="vlr">${ico('volUp', 'minus', 'Moins fort', 'data-v="-.2"')}<input type="range" min="10" max="300" step="10" value="${Math.round(S.set.vol * 100)}" data-i="vol" data-c="vol" aria-label="Volume de la voix et des bips">${ico('volUp', 'plus', 'Plus fort', 'data-v=".2"')}</div></div>`;
const volSheet = () => head('Voix et volume') + volRow() + `<p class="sub">Ce réglage ne touche pas ta musique. Si elle couvre les annonces, monte-le au-dessus de 100 % : la voix enregistrée prend alors le relais, car celle du téléphone ne va pas plus haut.</p><div class="bar">${btn('voiceOff', 'Couper la voix', 'soft')}${btn('volTry', 'Écouter', 'main')}</div>`;
// « Encore 30 secondes », une seule fois par étape
const left30 = (key, left, dur) => { if (left === 30 && dur >= 60 && saidAt !== key) { saidAt = key; say('Encore 30 secondes.'); } };
const runSay = (v, eau) => { const l = SQ.flat(v), x = l[v.n], n = l[v.n + 1]; if (v.done || !x) return say('Séance terminée. Bravo.'); say(`${eau ? BOIS : ''}${x.of > 1 && x.k > 1 && x.z && !(v.n && l[v.n - 1].k === x.k && l[v.n - 1].of === x.of) ? `Tour ${x.k} sur ${x.of}. ` : ''}${VX.step(x)}.${!x.z && n ? ` Ensuite, ${VX.step(n)}.` : ''}`); };
const BOIS = 'Pense à boire. ', goutte = () => { beep([523, 784]); buzz([60, 80, 60]); }, goutteApres = () => { if (!S.set.voice) setTimeout(goutte, 700); }; // rappel pour boire (eau.js)
const setSay = (v, w) => { const it = v.items[v.cur], s = it?.sets[curSet(it)]; if (!s) return; const e = exo(it.ex); say(`${w} ${e.name}, ${isSec(e.type) ? VX.time(s.b || it.lo) : it.hi > it.lo ? `${it.lo} à ${it.hi} répétitions` : `${it.lo} répétitions`}${s.a && ['kg', 'pc'].includes(e.type) ? `, ${nf(s.a, 2)} kilos` : ''}${it.ef?.k ? `, ${L.EFFORTS[it.ef.k].toLowerCase()}` : ''}${L.isIso(it.ef) ? `, tenue ${it.ef.s} secondes` : ''}.`); };
function startRun(q, ev = '') {
  if (S.live || S.run) return busyGo();
  if (!SQ.flat(q).length) return go('sport-' + q.id);
  ev ||= S.events.find(e => e.wo === q.id && e.date === today() && !L.evDone(e))?.id || ''; audio();
  S.run = SQ.begin({ ...q, b: CU.avec(q) }, Date.now(), { ev }); runK = 0; runB = 0; save(); close(); go('guide'); runSay(S.run);
}
const runEl = (v, now = Date.now()) => ((v.pausedAt || now) - v.from) / 1000;
// La distance n'est demandée que si l'appli ne la connaît pas vraiment
const runAsk = (s, r) => s.k === 'dist' && (r.est || !r.km);
// Bouton 3D d'une étape de séance de sport, quand son geste est animé
const demoStep = (sp, n) => { const g = GS.geste(`${sp}:${slug(n)}`); return !g || !G3.GESTES.has(GS.demoDe(g)) ? '' : `<button class="adv" data-a="${g.exo ? 'geste' : 'gst'}" data-id="${g.exo || g.cle}"><span>Voir le geste en 3D</span>${ic('right')}</button>`; };
function vRun() {
  const v = S.run; if (!v) return empty('Aucune séance en cours', 'Choisis une séance pour commencer.', btn('go', 'Voir mes séances', 'main', 'data-to="seances"')); if (v.ech) return EU.vue(v);
  const s = spOf(v.sp), st = SQ.flat(v), hd = act => `<header class="top live">${ico('go', 'down', 'Réduire', 'data-to="aujourdhui"')}<h1>${esc(v.name)}<small>${esc(s.name)}</small></h1>${voiceB()}${act}</header>`;
  if (v.done || v.n >= st.length) { const r = SQ.result(v, s, usualPace(v.sp), Date.now()); return hd('') + `<h2 class="big1">Séance terminée</h2><section class="pan"><div class="sum"><div><b>${L.dur(r.min)}</b><span>Durée</span></div>${r.km && !runAsk(s, r) ? `<div><b>${L.fmtKm(s, r.km)}</b><span>Distance</span></div>` : ''}${r.gr ? `<div><b>${esc(r.gr)}</b><span>Meilleure cotation</span></div>` : ''}${r.nb ? `<div><b>${r.nb}</b><span>Réussis</span></div>` : ''}</div>${r.laps.length ? lapList(r.laps) : ''}</section>${runAsk(s, r) ? `<label class="fld">${r.km ? 'Distance estimée, corrige-la avec ta montre' : 'Distance'} (${s.m ? 'm' : 'km'})<input id="rkm" inputmode="decimal" data-i="rkm" value="${v.km ? kmTxt(s, v.km) : r.km ? kmTxt(s, r.km) : ''}" autocomplete="off"></label>` : ''}<div class="stack">${btn('runSave', 'Enregistrer la séance', 'main')}${btn('runLog', 'Modifier avant d’enregistrer', 'soft')}${btn('runDrop', 'Ne pas l’enregistrer', 'soft')}</div>`; }
  const x = st[v.n], t = x.u === 't', nx = st.slice(v.n + 1, v.n + 5), cnt = SQ.counts(s, x), el = runEl(v);
  return hd('<button class="lk" data-a="runStop">Terminer</button>') + HY.bande(v) + `<section class="circ ${x.z ? 'work' : 'rest'}"><p class="ph">${SQ.ZN[x.z]}<span>${x.of > 1 ? `Tour ${x.k} sur ${x.of}` : `Étape ${v.n + 1} sur ${st.length}`}</span></p>
    ${t ? `<b class="ct" id="rt">${clock(Math.ceil(x.v - el))}</b>` : `<b class="ct big">${esc(SQ.qty(x))}</b><p class="cr">Temps : <span id="rt">${clock(el)}</span></p>`}<i class="cb"><u id="rb" style="width:${t ? Math.max(0, 1 - el / x.v) * 100 : v.n / st.length * 100}%"></u></i><div><h2>${esc(x.n)}</h2>${x.g ? `<p class="tg">${esc(x.g)}</p>` : ''}</div></section>${EU.offre(v)}${x.z ? demoStep(v.sp, x.n) : ''}
    ${cnt ? `<div class="okko">${btn('runOk', `Raté${v.ko ? ` (${v.ko})` : ''}`, 'soft', 'data-v="ko"')}${btn('runOk', `Réussi${v.ok ? ` (${v.ok})` : ''}`, 'main', 'data-v="ok"')}</div><p class="sub">${v.ok + v.ko} sur ${x.v}. La suite s’affiche quand tout est compté.</p>` : ''}
    <div class="cc">${ico('runPrev', 'prev', 'Étape précédente')}<button class="cp" data-a="runPause" aria-label="${v.pausedAt ? 'Reprendre' : 'Mettre en pause'}">${ic(v.pausedAt ? 'play' : 'pause')}</button>${ico('runNext', 'nextp', 'Étape suivante')}</div>
    ${t || cnt ? '' : btn('runNext', 'C’est fait, étape suivante', 'main')}<p class="sub cr">${v.pausedAt ? 'En pause' : t ? 'La suite s’enchaîne toute seule.' : 'Le chrono relève ton temps.'}</p>${GE.entree()}
    ${nx.length ? `<section class="pan"><h2>Ensuite</h2><ul class="runl">${nx.map(y => `<li><b>${esc(y.n)}</b><span>${esc([SQ.qty(y), y.g].filter(Boolean).join(' · '))}</span></li>`).join('')}</ul></section>` : '<p class="sub cr">Dernière étape</p>'}`;
}
function runTick() {
  const v = S.run, now = Date.now(), here = route()[0] === 'guide', n0 = v.n; if (v.done || v.pausedAt) return;
  if (SQ.sync(v, now)) { if (v.ech && v.done) return EU.fin(); const l = SQ.flat(v), late = (now - (v.done || v.from)) / 1000, x = l[v.n], eau = S.set.eauR && EA.etape(v, x, l[n0], now); save(); if (eau) goutteApres(); if (late < 3) { runSay(v, eau); if (v.done) ring(); else { x.z ? beep([1175], .4) : beep([660, 660]); buzz(x.z ? 400 : [150, 100, 150]); } } runB = 0; if (here) render(); return; }
  const x = SQ.flat(v)[v.n], el = runEl(v, now), t = here && $('#rt'); if (S.set.eauR && EA.enRoute(v, x, now)) { save(); goutte(); say(BOIS); if (here) render(); return; } if (x.u === 't') { const left = Math.ceil(x.v - el); left30('r' + v.from, left, x.v); if (left <= 3 && left > 0 && left !== runB) { runB = left; beep([880]); } if (t) { t.textContent = clock(left); $('#rb').style.width = Math.max(0, 1 - el / x.v) * 100 + '%'; } } else if (t) t.textContent = clock(el);
}
const stopSheet = () => head('Terminer la séance ?') + `<div class="stack">${btn('runEnd', 'Terminer la séance', 'main')}${btn('close', 'Continuer', 'soft')}${btn('runDrop', 'Abandonner sans enregistrer', 'soft')}</div>`;

// Liste filtrable, partagée par la bibliothèque et le sélecteur
const hasGear = e => !S.set.equip || e.equip.every(q => S.set.equip.includes(q));
const use = () => { const n = exUse(); store.allExos().forEach(e => { if (xs(e.id).fav) n[e.id] = (n[e.id] || 0) + 1; }); return n; };
const filtered = f => store.allExos().filter(e => hasGear(e) && (!f.cat || e.cat === f.cat) && (!f.group || e.group === f.group)).sort(RC.tri(use()));
// Même recherche partout où on choisit un exercice : { l, flou, far, hors }, voir js/recherche.js
const found = (q, exos = store.allExos()) => RC.trouve(q, exos, { fait: use(), ok: hasGear });
const foundTxt = r => r.hors ? '<p class="sub">Il faut du matériel que tu n’as pas coché.</p>' : r.far ? `<p class="sub">${r.l.length ? 'Rien d’exact. Voici ce qui s’en rapproche.' : 'Aucun résultat.'}</p>` : '';
const foundNew = (r, q) => r.far && q.trim() ? btn('newExo', `Créer « ${esc(cap(q.trim()))} »`, 'soft crx', `data-n="${esc(q.trim())}"`) : '';
// Les derniers exercices faits, du plus récent au plus ancien
const recent = () => [...new Set([...S.logs].sort((a, b) => b.t - a.t).slice(0, 12).flatMap(l => l.items.map(i => i.ex)))];
const filters = (f, a) => {
  const gs = [...new Set(store.allExos().filter(e => !f.cat || e.cat === f.cat).map(e => e.group))];
  return `<label class="find ${f.q ? 'on' : ''}">${ic('search')}<input id="q-${a}" type="search" data-i="q" data-l="${a}" value="${esc(f.q)}" placeholder="Nom français ou anglais" aria-label="Rechercher un exercice" autocomplete="off"></label>
  ${chips(a + 'Cat', f.cat, [['', 'Tout'], ...Object.entries(CATS)])}${f.cat ? chips(a + 'Grp', f.group, [['', 'Tous les groupes'], ...gs.map(g => [g, g])]) : ''}
  <button class="lk" data-a="gear">Matériel : ${S.set.equip ? pl(S.set.equip.length, 'type choisi', 'types choisis') : 'tout'}</button>`;
};
const enName = e => e.en && slug(e.en) !== slug(e.name) ? esc(e.en) : '';
const exoRow = (e, sel) => `<li class="xr"><button data-a="${sel ? 'pick' : 'go'}" data-id="${e.id}" data-to="exo-${e.id}" ${sel ? `aria-pressed="${sel.includes(e.id)}"` : ''}><b>${esc(e.name)}</b><span>${[sel && P?.has?.includes(e.id) && 'Déjà dans la séance', enName(e), esc(e.group)].filter(Boolean).join(' · ')}${GU.mark(e)}</span>${sel ? `<i class="ck">${ic('check')}</i>` : ''}</button>${sel ? '' : favBtn(e.id)}</li>`;
const favBtn = id => `<button class="icb fav" data-a="fav" data-id="${id}" aria-pressed="${!!xs(id).fav}" aria-label="Favori">${ic('star')}</button>`;
const exoRows = (f, sel) => {
  const ok = e => e.id !== f.not && (!f.ok || f.ok(e)), q = f.q.trim(), r = q ? found(q, store.allExos().filter(ok)) : { l: filtered(f).filter(ok) }, es = r.l, ch = q ? [] : (f.par || []).map(exo).reverse(), rows = l => `<ul class="rows">${l.map(e => exoRow(e, sel)).join('')}</ul>`;
  const fav = q ? [] : es.filter(e => xs(e.id).fav && !ch.includes(e)), rc = q ? [] : recent().map(id => es.find(e => e.id === id)).filter(e => e && !fav.includes(e) && !ch.includes(e)).slice(0, 8);
  const gb = sel && !f.q && f.gx ? GU.best(f.gx, f.has) : [];
  return `${ch.length ? `<h2 class="lh">${f.lab || 'Choisis'}</h2>${rows(ch)}` : ''}${gb.length ? `<h2 class="lh">Pour ménager ${GU.forTxt()}</h2>${rows(gb)}` : ''}${fav.length ? `<h2 class="lh">Favoris</h2>${rows(fav)}` : ''}${rc.length ? `<h2 class="lh">Récents</h2>${rows(rc)}` : ''}${ch.length || fav.length || rc.length || gb.length ? '<h2 class="lh">Tous</h2>' : ''}${q ? foundTxt(r) || `<p class="sub">${pl(es.length, 'exercice')}</p>` : es.length ? `<p class="sub">${pl(es.length, 'exercice')}</p>` : `<p class="sub">Aucun exercice${S.set.equip ? ' avec ton matériel' : ''}.</p>`}${rows(es)}${q && !f.ok ? foundNew(r, q) : ''}`;
};
// La bibliothèque : tous les exercices, rangés par zone. « 3D » ouvre la démonstration sans quitter la liste
const libRow = e => `<li class="xr"><button data-a="go" data-to="exo-${e.id}"><b>${esc(e.name)}</b><span>${[enName(e), F.group ? CATS[e.cat] : ''].filter(Boolean).join(' · ')}${GU.mark(e)}</span></button>${G3.GESTES.has(e.id) ? `<button class="d3" data-a="geste" data-id="${e.id}" aria-label="Voir le geste en 3D : ${esc(e.name)}">3D</button>` : ''}${favBtn(e.id)}</li>`;
const gsRow = (g, sp) => { const d = GS.demoDe(g), u = sp ? esc(spName(g.sp)) : g.exo ? '' : esc(g.c); return `<li class="xr"><button class="${sp ? 'wi' : ''}" ${g.exo ? `data-a="go" data-to="exo-${g.exo}"` : `data-a="gst" data-id="${g.cle}"`}>${sp ? chip(g.sp, 'xs') : ''}<b>${esc(g.nom)}</b>${u ? `<span class="un">${u}</span>` : ''}</button>${G3.GESTES.has(d) ? `<button class="d3" data-a="${g.exo ? 'geste' : 'gst'}" data-id="${g.exo || g.cle}" aria-label="Voir le geste en 3D : ${esc(g.nom)}">3D</button>` : ''}</li>`; };
// Gestes trouvés dans tous les sports, les siens d'abord ; un geste qui est déjà un exercice n'est pas répété
const gsHits = q => { const w = slug(q).split('-').filter(Boolean), mine = S.sports || []; return !w.length ? [] : GS.SPORTS_G.flatMap(sp => { const n = slug(spName(sp)); return GS.gestes(sp).filter(g => !g.exo).map(g => [g, slug(g.nom), n]); }).filter(([, a, n]) => w.every(x => `-${a}-${n}`.includes('-' + x))).sort((a, b) => (F.sp === b[0].sp) - (F.sp === a[0].sp) || mine.includes(b[0].sp) - mine.includes(a[0].sp) || b[1].startsWith(w[0]) - a[1].startsWith(w[0])).map(x => x[0]); };
const libRows = () => {
  const bl = (n, k, mot, h) => `<div class="ph2"><h2>${esc(n)}</h2><span>${pl(k, mot)}</span></div><ul class="rows">${h}</ul>`;
  if (F.q) {
    const r = found(F.q), ex = r.l, gs = gsHits(F.q), E = ex.length && !((r.far || r.flou) && gs.length) ? foundTxt(r) + bl('Exercices', ex.length, r.far ? 'proche' : 'trouvé', ex.map(libRow).join('')) : '', H = gs.length ? bl('Gestes de sport', gs.length, 'trouvé', gs.slice(0, 40).map(g => gsRow(g, true)).join('')) + (gs.length > 40 ? '<p class="sub">Les 40 plus proches. Précise ta recherche pour les autres.</p>' : '') : '';
    return ((F.sp === 'muscu' ? E + H : H + E) || foundTxt({ far: 1, l: [] })) + (gs.length ? '' : foundNew(r, F.q));
  }
  if (F.sp !== 'muscu') return GS.parAtelier(F.sp).filter(x => !F.group || x[0] === F.group).map(([n, l]) => bl(n, l.length, 'geste', l.map(g => gsRow(g)).join(''))).join('');
  const l = filtered(F), ul = l => `<ul class="rows">${l.map(libRow).join('')}</ul>`; if (!l.length) return `<p class="sub">Aucun exercice${S.set.equip ? ' avec ton matériel' : ''}. Tu peux créer le tien.</p>`;
  const fav = F.group ? [] : l.filter(e => xs(e.id).fav), by = new Map(); l.forEach(e => by.set(e.group, [...(by.get(e.group) || []), e]));
  return [...(fav.length ? [['Favoris', fav]] : []), ...libZones().filter(g => by.has(g)).map(g => [g, by.get(g)])].map(([g, x]) => `<div class="ph2"><h2>${esc(g)}</h2><span>${pl(x.length, 'exercice')}</span></div>${ul(x)}`).join('');
};
const libZones = () => [...new Set(store.allExos().filter(e => !F.cat || e.cat === F.cat).map(e => e.group))];
const libTy = () => head('Type d’exercice') + `<ul class="rows">${[['', 'Tous les types'], ...Object.entries(CATS)].map(([v, n]) => `<li><button data-a="libCat" data-v="${v}" aria-pressed="${v === F.cat}"><b>${n}</b>${v === F.cat ? ic('check') : ''}</button></li>`).join('')}</ul>`;
const libAll = () => head('Choisir un sport') + Object.entries(FAMS).map(([k, n]) => { const l = SPORTS.filter(s => (s.f || 'aut') === k && GS.gestes(s.id).length); return l.length ? `<h3 class="lh">${n}</h3><div class="pk">${l.map(s => `<button data-a="libSp" data-v="${s.id}">${chip(s.id)}<span>${esc(s.name)}</span></button>`).join('')}</div>` : ''; }).join('');
const vExos = () => {
  const mu = F.sp === 'muscu', ids = [...new Set(['muscu', ...(S.sports || []).filter(x => GS.gestes(x).length), F.sp])], zs = mu ? libZones() : GS.parAtelier(F.sp).map(x => x[0]);
  return top('Activité', '<button class="lk" data-a="newExo" aria-label="Créer un exercice">Créer</button>' + meBtn()) + acTabs('exos') + `<label class="find ${F.q ? 'on' : ''}">${ic('search')}<input id="q-lib" type="search" data-i="q" data-l="lib" value="${esc(F.q)}" placeholder="Exercice ou geste" aria-label="Chercher un exercice ou un geste dans tous les sports" autocomplete="off"></label>
  <div class="chips scroll ico libs"><button data-a="libAll" aria-label="Choisir parmi tous les sports">${GS.SPORTS_G.length} sports</button>${ids.map(id => `<button data-a="libSp" data-v="${id}" aria-pressed="${id === F.sp}">${chip(id, 'xs')}${esc(spName(id))}</button>`).join('')}</div>
  <div class="zon">${chips('libGrp', F.group, [['', mu ? 'Toutes les zones' : 'Tous les gestes'], ...zs.map(g => [g, g])])}</div>
  ${mu ? `<div class="lks libl"><button class="lk" data-a="libTy">Type : ${F.cat ? esc(low(CATS[F.cat])) : 'tous'}</button><button class="lk" data-a="gear">Matériel : ${S.set.equip ? pl(S.set.equip.length, 'choisi') : 'tout'}</button><button class="lk" data-a="go" data-to="figures">Figures</button></div>` : ''}<div id="list-lib">${libRows()}</div>`;
};

let P = null;
const pickSheet = () => head(P.title) + filters(P, 'pk') + `<div id="list-pk">${exoRows(P, P.sel)}</div><div class="bar wrp">${P.ss && P.sel.length > 1 ? `<label class="sw"><span>En superset, sans repos entre eux</span><input type="checkbox" data-c="pss" ${P.link ? 'checked' : ''}></label>` : ''}${P.ok ? '' : btn('newExo', 'Créer un exercice', 'soft')}${P.multi ? btn('pickOk', P.sel.length ? `Ajouter (${P.sel.length})` : 'Ajouter', 'main', P.sel.length ? '' : 'disabled') : ''}</div>`;
const picker = o => { P = { q: '', cat: '', group: '', sel: [], ...o }; open(pickSheet); };

let metric = null;
function vExo(id) {
  const e = exo(id); if (e.gone && !L.historyOf(S.logs, id).length) return gone('exos');
  const h = L.historyOf(S.logs, id), ms = L.metricsOf(e.type, e.bw).filter(m => L.series(h, m).length), g = goalOf('ex', id), m = ms.includes(metric) ? metric : g && ms.includes(g.m) ? g.m : L.mainMetric(e.type, h, e.bw);
  const oth = ['iso', 'exc'].map(v => [v, L.historyOf(S.logs, id, Infinity, v)]).filter(x => x[1].length);
  if (m) charts.push(() => C.line($('#cx'), L.series(h, m), L.METRICS[m].unit, L.METRICS[m].d, g?.m === m ? goalLine(g) : null));
  if (G3.GESTES.has(id)) charts.push(() => { const g = $('main .g3'); PA.apres(() => G3.monter(g, id)); });
  return top(esc(e.name), (e.gone ? '' : favBtn(id)) + (S.custom.includes(e) ? ico('newExo', 'edit', 'Modifier', `data-id="${id}"`) : ''), 'hist') +
    `${enName(e) ? `<p class="en" lang="en">${esc(e.alt ? e.alt.replace(/ \/ /g, ', ') : e.en)}</p>` : ''}<p class="sub">${CATS[e.cat] || ''} · ${esc(e.group)}${e.uni ? ' · par côté' : ''}</p><p class="cue">${esc(e.cue)}</p>${GU.line(e)}${G3.boite(id)}
    <p class="sub">${e.equip.length ? e.equip.map(q => EQUIP[q]).join(', ') : 'Sans matériel'} · <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.name + ' exercice technique')}" target="_blank" rel="noopener">Voir en vidéo</a></p>
    <label class="fld">Ma note<input id="xnote" data-i="xnote" data-id="${id}" value="${esc(xs(id).note)}" placeholder="Siège cran 4, prise large" autocomplete="off"></label>
    ${e.bw && !L.bodyAt(Date.now()) ? '<button class="adv" data-a="go" data-to="mesure-poids">Note ton poids pour qu’il compte dans cet exercice</button>' : ''}
    ${m ? `<section><h2>Progression</h2>${ms.length > 1 ? seg('metric', m, ms.map(x => [x, L.METRICS[x].name])) : ''}<div class="chart" id="cx"></div>${goalSlot('ex', id)}</section>
    <section class="figs">${ms.slice(0, 2).map(x => `<div><b>${nf(L.bestOf(x, L.series(h, x).map(p => p.v)), L.METRICS[x].d ?? 1)}<small> ${L.METRICS[x].unit}</small></b><span>${L.METRICS[x].name}, record</span></div>`).join('')}</section>
    <section><h2>Historique</h2><ul class="rows">${h.slice(-30).reverse().map(x => `<li><button data-a="go" data-to="bilan-${x.log}"><b>${cap(fdate(dkey(x.t), { day: 'numeric', month: 'long', year: 'numeric' }))}</b><span>${x.work.map(s => fmtSet(e.type, s)).join(', ')}</span>${ic('right')}</button></li>`).join('')}</ul></section>` : `<p class="sub">Tes performances apparaîtront ici après ta première séance avec cet exercice.</p>${goalMs(id).length ? goalSlot('ex', id) : ''}`}${oth.map(([v, l]) => `<section><h2>En ${v === 'iso' ? 'isométrique' : 'excentrique'}</h2><ul class="rows">${l.slice(-10).reverse().map(x => `<li><button data-a="go" data-to="bilan-${x.log}"><b>${cap(fdate(dkey(x.t), { day: 'numeric', month: 'long', year: 'numeric' }))}</b><span>${x.work.map(s => fmtSet(e.type, s)).join(', ')}</span>${ic('right')}</button></li>`).join('')}</ul></section>`).join('')}
    <div class="bar">${btn('toTpl', 'Ajouter à une séance', 'main', `data-id="${id}"`)}</div>`;
}
const goalTxt = ([ex, n, g]) => `${n} × ${g}${isSec(exo(ex).type) ? ' s' : ''}`;
const vSkills = () => top('Figures', '', 'hist~exos') + `<ul class="skills">${SKILLS.map(s => { const { cur } = L.skillStep(s, S.logs, S.skills); return `<li><button data-a="go" data-to="figure-${s.id}"><b>${s.name}</b><span>${cur < s.steps.length ? `Étape en cours : ${esc(exo(s.steps[cur][0]).name)}, ${goalTxt(s.steps[cur])}` : 'Figure acquise'}</span><i class="prog" role="img" aria-label="${cur} étapes sur ${s.steps.length}">${s.steps.map((_, i) => `<u class="${i < cur ? 'on' : ''}"></u>`).join('')}</i></button></li>`; }).join('')}</ul>`;
function vSkill(id) {
  const s = SKILLS.find(x => x.id === id); if (!s) return gone('figures');
  const { ok, cur } = L.skillStep(s, S.logs, S.skills);
  return top(s.name, '', 'hist~figures') + `<p class="cue">${s.goal}.</p><p class="sub">Une étape se valide seule quand tu atteins l'objectif en séance. Tu peux aussi la cocher.</p>
    <ol class="steps">${s.steps.map((st, i) => `<li class="${ok[i] ? 'ok' : ''} ${i === cur ? 'cur' : ''}"><button class="tick" data-a="tick" data-s="${s.id}" data-n="${i}" aria-pressed="${ok[i]}" aria-label="Étape acquise">${ic('check')}</button><button class="stx" data-a="go" data-to="exo-${st[0]}"><b>${esc(exo(st[0]).name)}</b><span>Objectif : ${goalTxt(st)}</span></button></li>`).join('')}</ol>
    ${cur < s.steps.length ? `<div class="bar">${btn('toTpl', 'Ajouter à une séance', 'soft', `data-id="${s.steps[cur][0]}"`)}${btn('trainSkill', 'Travailler l’étape', 'main', `data-id="${id}"`)}</div>` : ''}`;
}

// ---------- Calendrier : la semaine et la suivante, les semaines passées au-dessus à la demande
let mode = 'sem', ref = today(), calP = 0, calF = 1;
const calDay = d => { const k = today(), it = dayItems(d); return `<li class="${d === k ? 'now' : ''} ${it.length ? '' : 'off'}"><div class="dt"><span>${fdate(d, { weekday: 'short' }).replace('.', '')}</span><b>${kdate(d).getDate()}</b></div><div>${it.length ? `<ul>${it.map(i => agRow(i, '', true)).join('')}</ul>` : `<p class="sub">${d < k ? 'Repos' : 'Rien de prévu'}</p>`}${VE.cal(d)}${PO.mark(d)}</div>${d < k ? '' : ico('planOn', 'plus', `Planifier le ${fdate(d)}`, `data-k="${d}"`)}</li>`; };
// Jours de pause sans rien : réunis sur une ligne, sauf aujourd'hui qui garde la sienne
const calRows = days => { let h = ''; for (let i = 0; i < days.length; i++) { const p = PO.on(days[i]), nu = d => PO.on(d) === p && !dayItems(d).length; if (!p || !nu(days[i])) { h += calDay(days[i]); continue; } let n = 1; while (i + n < days.length && days[i + n] !== today() && nu(days[i + n])) n++; h += PO.row(days[i], n); i += n - 1; } return h; };
const calWeek = (w, w0) => {
  const days = Array.from({ length: 7 }, (_, i) => addDays(w, i)).filter(d => w >= w0 || dayItems(d).length || PO.on(d)), it = days.flatMap(d => dayItems(d)), n = it.filter(i => i.done).length; if (!days.length) return '';
  const t = w === w0 ? 'Cette semaine' : w === addDays(w0, 7) ? 'Semaine prochaine' : `Du ${fdate(w, { day: 'numeric', ...(w.slice(0, 7) !== addDays(w, 6).slice(0, 7) && { month: 'short' }) })} au ${fdate(addDays(w, 6), { day: 'numeric', month: 'short' })}`, s = !it.length ? '' : w > w0 ? pl(it.length, 'prévue') : `${pl(n, 'faite')} sur ${it.length}`;
  return `<section class="pan">${w <= w0 && n ? `<button class="ph2" data-a="go" data-to="semaine-${w}" aria-label="Bilan, ${t}"><h2>${t}</h2><span>${s}</span>${ic('right')}</button>` : `<div class="ph2"><h2>${t}</h2><span>${s}</span></div>`}<ul class="days">${calRows(days)}</ul></section>`;
};
function vPlan() {
  if (mode === 'saison' && !allSp().length) mode = 'sem';
  const k = today(), w0 = monday(k), from = addDays(w0, -7 * calP), first = ref.slice(0, 8) + '01', m0 = monday(first), lk = (v, n) => `<button class="lk" data-a="mode" data-v="${v}">${n}</button>`;
  const nW = Math.ceil(((kdate(first).getDay() + 6) % 7 + new Date(+ref.slice(0, 4), +ref.slice(5, 7), 0).getDate()) / 7), old = mode === 'sem' && acts().some(a => a.date < from);
  return top('Activité', `<button class="lk" data-a="planOn" ${mode === 'saison' ? `data-k="${k}" data-sp="${seaSp().id}"` : `data-k="${mode === 'mois' && first > k ? first : k}"`}>Planifier</button>` + meBtn()) + acTabs('planning') +
    `<div class="lks vues">${mode === 'sem' ? (old ? `<button class="lk" data-a="calP">${ic('up')}${calP ? 'Plus ancien' : 'Semaines passées'}</button>` : '') + (calP ? '<button class="lk" data-a="go" data-to="historique">Journal</button>' : '') : lk('sem', `${ic('left')}Semaines`)}<span></span>${mode === 'mois' ? '' : lk('mois', 'Mois')}${mode === 'saison' || !allSp().length ? '' : lk('saison', 'Saison')}</div>` + (mode === 'saison' ? vSeason() :
    mode === 'sem' ? `${Array.from({ length: calP + calF + 1 }, (_, i) => calWeek(addDays(from, i * 7), w0) + (i === calP ? PO.link() : '')).join('')}<button class="lk" data-a="calF">Semaines suivantes</button>${GA.line()}${loadBox(w0, true)}`
      : `<div class="pager">${ico('page', 'left', 'Précédent', 'data-d="-1"')}<button class="lk" data-a="now">${cap(fdate(first, { month: 'long', year: 'numeric' }))}</button>${ico('page', 'right', 'Suivant', 'data-d="1"')}</div><div class="month t">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span>${x}</span>`).join('')}${Array.from({ length: nW * 7 }, (_, i) => addDays(m0, i)).map(d => { const it = dayItems(d); return `<button data-a="day" data-k="${d}" class="${d.slice(0, 7) === ref.slice(0, 7) ? '' : 'out'} ${d === k ? 'now' : ''} ${PO.on(d) ? 'pz' : ''}" aria-label="${fdate(d)}, ${PO.on(d) ? 'pause, ' : ''}${pl(it.length, 'séance')}"><b>${kdate(d).getDate()}</b><span>${dots(it)}</span></button>`; }).join('')}</div>
      <p class="key">${['muscu', ...allSp().map(s => s.id)].map(id => `<span><i class="k${spN(id)} f"></i>${esc(spName(id))}</span>`).join(' ')}</p><p class="sub">Plein : fait. Vide : prévu.</p>`);
}
// Séance jambes prévue le jour ou la veille d'un match : veille.js
const inCirc = o => o.items.map(i => ({ ...i, sets: o.circ.rounds })), allSets = t => t.circ ? inCirc(t) : [...t.items, ...(finOf(t) ? inCirc(t.fin) : [])];
const VE = veilleUI({ esc, btn, ic, chip, fdate, cap, pl, today, tpl, spOf, S: () => S, seqOf: e => seqOf(e), legs: t => L.heavyLegs(allSets(t), exo), nom: x => x.tpl ? tpl(x.tpl).name : evName(x), gOf: CO.gOf, duel: CO.duel, nb: (d, not) => dayItems(d).filter(i => (i.p || i.e)?.id !== (not || '')).length, hors: d => !!PO.on(d) });
const loadBox = (wk, hot) => {
  const { gym, vol } = L.weekLoad(S.logs, S.events, wk), n = gym + vol, us = L.usualLoad(S.logs, S.events, wk); if (!n) return '';
  const r = us && n / us; if (hot && !(r > 1.3)) return ''; // au calendrier, seulement quand elle sort de l'ordinaire
  return `<section class="load"><h2>Charge de la semaine</h2><div class="figs"><div><b>${nf(n, 0)}</b><span>${us ? `Habituelle : ${nf(us, 0)}` : 'Minutes × effort sur 10'}</span></div></div>
    <div class="split" aria-hidden="true">${vol ? `<i class="v" style="flex:${vol}"></i>` : ''}${gym ? `<i class="g" style="flex:${gym}"></i>` : ''}</div><p class="key">${allSp().length ? `<i class="k1 f"></i>${esc(spLabel())} ${nf(vol, 0)}` : ''}<i class="k0 f"></i>Muscu ${nf(gym, 0)}</p>
    ${r > 1.3 ? `<p>C'est nettement plus que d'habitude (+${nf((r - 1) * 100, 0)} %).</p>` : ''}</section>`;
};
// ---------- Agenda du téléphone (agenda.js)
const agApp = () => `Sportpagnan : ${location.origin}${location.pathname}`;
const agItem = x => { const b = { id: x.id, date: x.date, h: x.h || '' };
  if (x.tpl) { const t = tpl(x.tpl), l = o => o.items.map(i => `- ${exo(i.ex).name}${o.circ ? '' : ` : ${fmtTarget(exo(i.ex).type, i)}${exo(i.ex).uni ? ' par côté' : ''}`}`); return { ...b, min: mins(t), name: t.name, place: '', desc: [agApp(), '', ...(t.circ ? [circTxt(t.circ)] : []), ...l(t), ...(finOf(t) ? ['', `Puis ${circTxt(t.fin.circ)}`, ...l(t.fin)] : [])].join('\n') }; }
  const s = evSp(x), q = seqOf(x); return { ...b, min: x.min || (x.km ? x.km * 5.5 : 60), name: evName(x), place: x.place || '', desc: [agApp(), ...(x.home === true ? ['À domicile'] : x.home === false ? ['À l’extérieur'] : []), ...(x.km ? [`Distance : ${L.fmtKm(s, x.km)}`] : []), ...(q ? ['', ...q.b.flatMap(o => [...(o.r > 1 ? [`${o.r} fois :`] : []), ...o.st.map(z => `- ${z.n} : ${SQ.qty(z)}`)])] : [])].join('\n') }; };
const agSame = (x, d) => x.tpl ? S.plan.find(p => p.date === d && p.tpl === x.tpl && !p.log && (p.h || '') === (x.h || '')) : x.kind === 'match' ? null : S.events.find(e => e.date === d && e.kind === 'entr' && !L.evDone(e) && ['sp', 'wo', 'h', 'min', 'km'].every(k => (e[k] || '') === (x[k] || '')));
const AG = agendaUI({ find: id => S.plan.find(p => p.id === id && tpl(p.tpl)) || S.events.find(e => e.id === id), item: agItem, same: agSame, esc, head, btn, chips, ic, pl, day: d => cap(fdate(d)), open: f => open(f), draw: () => drawSheet(), save: () => save(), conf: () => S.set, saveBlob: (b, n) => saveBlob(b, n), note: m => toastIn(m), $ });
const agBtn = x => x.date < today() || GA.on() ? '' : btn('agOne', `${ic('cal')}Ajouter à mon agenda`, 'soft', `data-id="${x.id}"`), rvBtn = x => RV.btn(x) + agBtn(x);
const daySheet = k => () => head(cap(fdate(k))) + `${dayItems(k).length ? `<ul class="ags">${dayItems(k).map(i => agRow(i)).join('')}</ul>` : `<p class="sub">${PO.on(k) ? 'En pause' : 'Rien de prévu'}.</p>`}${PO.mark(k)}<div class="bar">${btn('planOn', 'Planifier une séance', 'main', `data-k="${k}"`)}</div>`;
let Q = null, Q0 = '', planFor = null; // planFor : jour et heure voulus quand on part créer la séance depuis « Planifier »
const wantQ = t => { const q = { ...newQ(planFor?.date || today(), t), h: planFor?.h || '' }; planFor = null; return q; };
const planBase = () => Array.from({ length: Q.rep === 's' ? Math.floor((kdate(seaEnd()) - kdate(Q.date)) / 6048e5 + 1.01) : +Q.rep }, (_, i) => addDays(Q.date, 7 * i)).filter((d, i, l) => l.length < 2 || !PO.on(d)); // une séance qui se répète saute les pauses
const planL = () => { const x = Q.sp ? { kind: Q.kind, sp: Q.sp, ty: seq(Q.wo)?.ty } : { tpl: Q.tpl }, dur = VE.dur(x); return planBase().map(date => ({ date, h: Q.h, dur })); };
const planDates = () => { const ds = planBase(); if (Q.mv && ds.length > 1) VE.conflits(planL()).forEach(c => { if (c.to) ds[c.i] = c.to; }); return ds; };
const planSheet = () => { const sp = Q.sp && spOf(Q.sp); return head('Planifier') + `${mySp().length ? chips('psp', Q.sp === 'muscu' ? '' : Q.sp, rang().map(x => [x === 'muscu' ? '' : x, spName(x)])) : ''}${seg('pkind', !sp ? 'entr' : Q.kind === 'match' && Q.fm ? 'tour' : Q.kind, CO.kinds(sp || MUSCU))}${sp ? `${Q.kind === 'entr' ? `<label class="fld">Séance<select id="pwo" data-c="pwo"><option value="">Sans détail</option>${seqsOf(sp.id).map(q => `<option value="${q.id}" ${Q.wo === q.id ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}<option value="+">Créer une séance…</option></select></label>` : ''}${Q.kind === 'match' ? `<label class="fld">${CO.duel(sp, Q) ? 'Adversaire' : 'Nom'}<input id="popp" data-i="popp" value="${esc(Q.opp)}" autocomplete="off"></label>` : ''}${CU.is(Q) ? `${CU.plan(sp, Q)}<label class="fld">Heure<input type="time" id="ph" data-i="ph" value="${esc(Q.h)}"></label>` : `<div class="two"><label class="fld">Heure<input type="time" id="ph" data-i="ph" value="${esc(Q.h)}"></label><label class="fld">Durée (min)<input id="pmin" inputmode="numeric" data-i="pmin" value="${Q.min}"></label></div>${sp.k === 'dist' ? `<label class="fld">Distance prévue (${sp.m ? 'm' : 'km'})<input id="pkm" inputmode="decimal" data-i="pkm" value="${esc(Q.km)}" autocomplete="off"></label>` : ''}`}` : `<label class="fld">Séance<select id="ptpl" data-c="ptpl">${allByUse().map(t => `<option value="${t.id}" ${t.id === Q.tpl ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select></label><label class="fld">Heure<input type="time" id="ph" data-i="ph" value="${esc(Q.h)}"></label>`}
  <label class="fld">Date<input type="date" id="pdate" data-c="pdate" value="${Q.date}"></label>
  ${Q.date ? busyTxt(planDates()) : ''}${CU.is(Q) ? '' : `<div class="fld">Répéter chaque semaine${chips('prep', Q.rep, [['1', 'Une seule fois'], ['4', '4 semaines'], ['8', '8 semaines'], ['12', '12 semaines'], ...(seaEnd() > Q.date ? [['s', 'Toute la saison']] : [])])}</div>`}
  <div class="bar">${Q.date ? VE.avant(planL(), Q.mv, 'veUn', 'veTout', Q.av) : ''}${btn('planOk', 'Planifier', 'main')}</div>`; };
const newQ = (date, t) => ({ date, tpl: t, rep: '1', sp: '', kind: '', min: 120, h: '', opp: '', km: '', wo: '' });
const hmsTxt = m => m ? m % 1 ? clock(m * 60) : String(m) : '';
// Ce qu'une activité donne à voir : son parcours, sinon le déroulé de sa séance
const evViz = (e, s) => e.tr ? `<figure class="viz c${spN(s.id)}">${TR.mapSvg(e.tr)}${e.el ? `${TR.altSvg(e.el)}<figcaption>Altitude de ${nf(Math.min(...e.el), 0)} à ${nf(Math.max(...e.el), 0)} m</figcaption>` : ''}</figure>` : seqOf(e) && L.evDone(e) ? prof(seqOf(e)) : '';
// Cardio d'une sortie : moyenne, maximum, courbe et temps par zone
const fcMax = () => Math.max(S.set.fcm || 0, 0) || H8.topOf(S.events) || 190, fcTxt = () => S.set.fcm ? `Zones calculées sur ta fréquence maximale, ${S.set.fcm}.` : `Zones calculées sur ${fcMax()} battements, le plus haut relevé dans tes sorties.`;
const zoneRows = z => { const t = z.reduce((a, b) => a + b, 0) || 1, lim = H8.bounds(fcMax()); return `<ul class="zns">${z.map((s, i) => `<li><span><b>${H8.ZN[i]}</b><span>${i ? i < 4 ? `${lim[i]} à ${lim[i + 1] - 1}` : `${lim[4]} et plus` : `moins de ${lim[1]}`}</span></span><i><u class="z${i}" style="width:${s / t * 100}%"></u></i><em>${s ? s < 60 ? `${s} s` : L.dur(s / 60) : '0 min'}</em></li>`).reverse().join('')}</ul>`; };
const fcLink = () => `<p class="sub">${fcTxt()} <button class="lk in" data-a="go" data-to="reglages-toi">Modifier</button></p>`;
const evHr = e => e.hr ? `<div class="fld">Fréquence cardiaque<div class="hrb"><p><b>${e.hr.a}</b> en moyenne, <b>${e.hr.x}</b> au maximum</p>${e.hr.c ? TR.altSvg(e.hr.c) : ''}${e.hr.b ? zoneRows(H8.zones(e.hr, fcMax())) + fcLink() : ''}</div></div>` : '';
const evRec = (e, s) => { const r = BI.beaten(spEvs(s.id), e, s); return r.length ? `<section class="recs"><h2>${r.length > 1 ? `${r.length} records battus` : 'Record battu'}</h2><ul>${r.map(b => `<li><b>${b.name}</b><span>${recV(b.from, s)} → <strong>${recV(b, s)}</strong></span></li>`).join('')}</ul></section>` : ''; };
// Activité faite : on la lit ici, et on la modifie dans le même formulaire que pour la noter
const doneSheet = id => { const e = S.events.find(x => x.id === id), s = evSp(e), d = `data-id="${id}"`, fg = facts({ min: e.min, e }); return head(esc(evTitle(e))) + `<p class="sub">${esc([cap(fdate(e.date)), evInfo(e), e.place].filter(Boolean).join(' · '))}</p>${e.name && !e.wo ? `<p><b>${esc(e.name)}</b></p>` : ''}
  ${/^https:\/\//.test(e.url || '') ? `<p class="sub"><a href="${esc(e.url)}" target="_blank" rel="noopener">Ouvrir la sortie</a></p>` : ''}${e.kind === 'match' && (e.opp || e.res) ? `<p><b>${esc([e.opp, CO.duel(s, e) && e.res].filter(Boolean).join(' : '))}</b></p>` : ''}${e.cat || (e.aim && !CU.mot(e)) || (e.kind === 'match' && s.k === 'dist' && e.km) ? `<p class="sub">${esc([s.k === 'dist' && e.km && e.kind === 'match' && L.fmtKm(s, e.km), e.cat, e.aim && !CU.mot(e) && `Objectif : ${e.aim}`].filter(Boolean).join(' · '))}</p>` : ''}
  <section class="figs f3">${fg.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</section>${CU.is(e) ? CU.verdict(e) : ''}${e.dp ? `<p class="sub">Dénivelé positif : ${nf(e.dp, 0)} m</p>` : ''}${evViz(e, s)}${e.laps?.length ? `<div class="fld">Relevé${lapList(e.laps)}</div>` : ''}
  <div class="fld">Ressenti${feelBar('evFeel', e.feel, d)}</div>${evHr(e) || `<button class="lk" data-a="hrAdd" ${d}>Ajouter le cardio de ma montre</button>`}${evRec(e, s)}${phBox('e-' + id, e.ph)}
  <div class="stack">${btn('evEd', `${ic('edit')}Modifier`, 'main', d)}${seqOf(e) ? btn('runGo', 'Refaire', 'soft', `data-id="${e.wo}"`) : ''}${btn('shAct', `${ic('share')}Partager en image`, 'soft', `data-ref="e-${id}"`)}${XP.remet(e) ? btn('xfRe', 'Pas encore faite', 'soft', d) : ''}${btn('evDel', 'Supprimer', 'soft', d)}${e.serie && S.events.some(x => x.serie === e.serie && x.date > e.date && !L.evDone(x)) ? btn('evDel', 'Supprimer celui-ci et les suivants', 'soft', `${d} data-all="1"`) : ''}</div>`; };
const evSheet = id => () => { if (L.evDone(S.events.find(x => x.id === id))) return doneSheet(id); const e = S.events.find(x => x.id === id), cr = CU.sheet(e); if (cr) return cr; const s = evSp(e), d = `data-id="${id}"`, race = e.kind === 'match', fut = e.date > today(), f = (k, l, ph = '') => `<label class="fld">${l}<input id="ev${k}" data-i="evf" data-f="${k}" ${d} value="${esc(e[k] || '')}" placeholder="${ph}" autocomplete="off"></label>`; return head(esc(evTitle(e))) + `<p class="sub">${esc([cap(fdate(e.date)), evInfo(e), e.place].filter(Boolean).join(' · '))}</p>${RV.line(e)}
  ${e.name && !e.wo ? `<p><b>${esc(e.name)}</b></p>` : ''}${/^https:\/\//.test(e.url || '') ? `<p class="sub">Le lien ne donne pas les chiffres. Recopie la distance et la durée. <a href="${esc(e.url)}" target="_blank" rel="noopener">Ouvrir la sortie</a></p>` : ''}${VE.fiche(e)}${evViz(e, s)}${fut ? mvBar('e', e) : ''}
  ${race ? CO.duel(s, e) ? `${f('opp', 'Adversaire')}<div class="${fut ? '' : 'two'}">${fut ? '' : f('res', 'Score (nous-eux)', s.id === 'volley' ? '3-1' : '2-1')}<label class="fld">Lieu<input id="evpl" data-i="evf" data-f="place" ${d} value="${esc(e.place)}" autocomplete="off"></label></div>` : `${f('opp', 'Nom')}<div class="two">${f('place', 'Lieu')}${f('aim', 'Objectif')}</div>` : ''}
  ${s.k === 'dist' ? `<div class="two"><label class="fld">Distance (${s.m ? 'm' : 'km'})<input id="evkm" inputmode="decimal" data-i="evkm" ${d} value="${e.km ? String(s.m ? Math.round(e.km * 1000) : e.km).replace('.', ',') : ''}" autocomplete="off"></label><label class="fld">Durée<input id="evt" data-i="evt" ${d} value="${hmsTxt(e.min)}" placeholder="47:30 ou 1:02:10" autocomplete="off"></label></div>${fut ? '' : `${s.up ? `<label class="fld">Dénivelé positif (m)<input id="evdp" inputmode="numeric" data-i="evdp" ${d} value="${e.dp || ''}" autocomplete="off"></label>` : ''}<p class="big1" id="evp">${L.pace(s, e.km, e.min)}</p>`}` : ''}
  ${seqOf(e) && !L.evDone(e) ? prof(seqOf(e)) + blocs(seqOf(e)) + btn('runEv', `${ic('play')}Commencer${e.date === today() ? ' la séance guidée' : ''}`, 'go', d) + btn('go', 'Modifier la séance', 'soft', `data-to="sport-${e.wo}"`) : ''}${!fut && (e.gr || e.nb) ? `<p><b>${esc([e.gr && `${e.kind === 'match' ? CO.scoreOf(s)[0] : s.mark || 'Résultat'} : ${e.gr}`, e.nb && pl(e.nb, 'réussi')].filter(Boolean).join(', '))}</b></p>` : ''}${e.laps?.length ? `<div class="fld">Relevé${lapList(e.laps)}</div>` : ''}
  ${L.evDone(e) || e.date > today() ? '' : btn('logEv', `${ic('check')}C’est fait`, seqOf(e) ? 'soft' : 'main', d)}
  ${L.evDone(e) ? `<div class="fld">Ressenti${feelBar('evFeel', e.feel, `data-id="${id}"`)}</div>` : ''}
  ${L.evDone(e) ? evHr(e) + evRec(e, s) + phBox('e-' + id, e.ph) + btn('shAct', `${ic('share')}Partager en image`, 'soft', `data-ref="e-${id}"`) : ''}
  ${L.evDone(e) || fut ? '' : mvBar('e', e)}<div class="two"><label class="fld">Heure<input type="time" id="evh" data-i="evf" data-f="h" data-id="${id}" value="${esc(e.h)}"></label>${s.k === 'dist' ? '' : `<label class="fld">Durée (min)<input id="evmin" inputmode="numeric" data-i="evmin" data-id="${id}" value="${Math.round(e.min)}"></label></div>`}
  <label class="fld">Date<input type="date" id="evd" data-c="evd" data-id="${id}" value="${e.date}"></label>${s.k === 'dist' ? '</div>' : ''}<p class="sub" id="evb">${evBusy(e)}</p>
  <div class="stack">${btn('gearDone', 'Terminé', fut && !seqOf(e) ? 'main' : 'soft')}${rvBtn(e)}${btn('evDel', 'Supprimer', 'soft', `data-id="${id}"`)}${e.serie && S.events.some(x => x.serie === e.serie && x.date > e.date && !L.evDone(x)) ? btn('evDel', 'Supprimer celui-ci et les suivants', 'soft', `data-id="${id}" data-all="1"`) : ''}</div>`; };
// ---------- Programmes : les siens (S.pgs, voir plans.js) et les modèles en test (programmes.js)
const own = id => S.pgs.find(p => p.id === id), PG = id => PRG.PROGS.find(p => p.id === id) || own(id), pgOn = id => S.prog.find(x => x.p === id), pgDone = x => x.tpl ? !!x.log : L.evDone(x), pgList = o => [...S.events, ...S.plan].filter(x => x.pg === o.id).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
const pgFeel = x => x.tpl ? S.logs.find(l => l.id === x.log)?.feel : x.feel, pgName = x => x.tpl ? tpl(x.tpl)?.name || 'Séance' : evName(x);
const pgLen = p => p.wk ? p.n : PRG.weeks(p), perOf = (o, w) => o.c ? o.c[w] || 0 : PG(o.p)?.per || 0, pgSp = p => p.wk ? [...new Set([p.wk, ...Object.values(p.ov).map(v => v.l || [])].flat().map(s => s.sp))] : [p.sp];
// l : séances, nx : prochaine, w : semaine en cours, end : programme fini. Sans séance à venir, on reprend après la dernière faite
const pgNow = o => { const l = pgList(o), nx = l.find(x => !pgDone(x) && x.date >= today()), d = l.map(pgDone).lastIndexOf(true), rc = PG(o.p)?.co, end = !nx && (d === l.length - 1 || !!rc && (S.events.find(e => e.id === rc.e)?.date || rc.d) <= today()) /* un plan de course finit avec la course, même s’il manque des séances */; return { l, nx, end, w: (nx || l[Math.min(d + 1, l.length - 1)])?.pw ?? 0, n: l.filter(pgDone).length }; };
// Une semaine à refaire : deux séances manquées, ou deux séances épuisantes
const pgHard = o => { const { l, w, nx } = pgNow(o); if (nx) for (const k of [w, w - 1]) if (PRG.last(l, o.id, k, perOf(o, k)).filter(x => (!pgDone(x) && x.date < today()) || pgFeel(x) === 5).length > 1) return k; return -1; };
const WARN = `<div class="alrt">${ic('info')}<p><b>Programmes en phase de test.</b> Les résultats ne sont pas garantis et aucun coach ne les a relus. Ils s’adressent à des adultes en bonne santé. En cas de douleur, de maladie, de grossesse ou de reprise après une blessure, demande d’abord un avis médical.</p></div>`;
const pgSub = p => { if (!p.wk) return p.sub; const n = p.wk.length; return `${pl(p.n, 'semaine')}, ${n ? `${pl(n, 'séance')} par semaine` : 'à composer'}`; };
const pgIc = p => { const l = pgSp(p); return l.length ? chip(l[0]) : `<i class="sp k0">${ic('cal')}</i>`; };
const pgRow = p => `<li class="ag"><button data-a="go" data-to="programme-${p.id}">${pgIc(p)}<span><b>${esc(p.name)}</b><span>${pgSub(p)}</span></span>${ic('right')}</button></li>`;
const pgCard = o => { const p = PG(o.p), z = pgNow(o), W = pgLen(p); return `<section class="pan pgc"><button data-a="go" data-to="programme-${p.id}">${pgIc(p)}<span><b>${esc(p.name)}</b><span>${z.end ? 'Terminé' : z.nx ? `Semaine ${z.w + 1} sur ${W}` : 'Interrompu, à reprendre'}</span></span>${ic('right')}</button><i class="cb"><u style="width:${z.n / (z.l.length || 1) * 100}%"></u></i><p class="sub">${z.n} sur ${pl(z.l.length, 'séance faite', 'séances faites')}${z.nx ? `. Prochaine : ${esc(lowr(pgName(z.nx)))}, ${lowr(dayTxt(z.nx.date))}` : ''}</p></section>`; };
function vProgs() {
  const mine = S.pgs.filter(p => !pgOn(p.id)), rd = PRG.PROGS.filter(p => !pgOn(p.id)), none = !S.pgs.length && !S.prog.length;
  return top('Activité', '<button class="lk" data-a="pgMake" aria-label="Créer un programme">Créer</button>' + meBtn()) + acTabs('programmes') + S.prog.map(pgCard).join('') +
    (none ? `<section class="pan"><h2>Crée ton programme</h2><p class="sub">Compose ta semaine avec tes sports, choisis la durée et la progression. L’appli remplit ton calendrier.</p>${btn('pgMake', 'Partir de zéro', 'main')}</section>` : `<section class="pan"><h2>Mes programmes</h2>${mine.length ? `<ul>${mine.map(pgRow).join('')}</ul>` : ''}${btn('pgMake', `${ic('plus')}Créer un programme`, 'soft')}</section>`) +
    (rd.length ? `<section class="pan"><h2>Modèles en test</h2><p class="sub">Non relus par un coach, résultats non garantis.</p><ul>${rd.map(pgRow).join('')}</ul></section>` : '');
}
const pgWeeks = p => `<ul class="rows">${(p.run || p.w).map((w, k) => { const txt = p.wt ? p.wt[k] : [...new Set(w.map(b => { const l = SQ.build(b), t = l.flatMap(x => Array.from({ length: x.r }, () => x.st).flat()).filter(s => s.z === 2).map(s => s.v / 60); return t.length === 1 ? `${nf(t[0], 1)} min de course` : new Set(t).size === 1 ? `${t.length} × ${nf(t[0], 1)} min de course` : `${t.map(n => nf(n, 1)).join(' + ')} min de course`; }))].join(', puis '); return `<li><div class="wkr"><b>Semaine ${k + 1}</b><span>${txt}</span></div></li>`; }).join('')}</ul>`;
const pgProg = (p, o) => {
  const z = pgNow(o), hard = pgHard(o), k = hard >= 0 ? hard : z.w, now = PRG.last(z.l, o.id, z.w, perOf(o, z.w)), d0 = `data-id="${p.id}"`;
  const lab = !z.nx ? `Reprendre à la semaine ${k + 1}` : hard >= 0 || PRG.last(z.l, o.id, k, perOf(o, k)).some(x => pgDone(x) || x.date < today()) ? `Refaire la semaine ${k + 1}` : 'Repousser d’une semaine';
  return `<section class="pan"><h2>${z.end ? 'Programme terminé' : z.nx ? `Semaine ${z.w + 1} sur ${pgLen(p)}` : 'Programme interrompu'}</h2><div class="lead"><b>${z.n} sur ${z.l.length}</b><span>séances faites</span></div><i class="cb"><u style="width:${z.n / (z.l.length || 1) * 100}%"></u></i>
      <ul class="ags">${now.filter(x => !x.tpl || x.log || tpl(x.tpl)).map(x => { const d = pgDone(x); return agRow({ [x.tpl ? 'p' : 'e']: x, name: pgName(x), done: x.tpl ? x.log : d }, `${dayTxt(x.date)}${!d && x.date < today() ? ' · Pas faite' : ''}`); }).join('')}</ul>
      ${hard >= 0 ? `<p class="sub">La semaine ${hard + 1} a été difficile ou incomplète.${p.co ? '' : ' Tu peux la refaire avant de continuer.'}</p>` : ''}${z.end || !z.l.length ? '' : p.co ? PU.refaire(p, hard >= 0 || !z.nx) : btn('pgAgain', lab, hard >= 0 || !z.nx ? 'main' : 'soft', `${d0} data-w="${k}"`)}${btn('pgStop', z.end ? 'Clore le programme' : 'Arrêter le programme', 'soft', d0)}</section>`;
};
function vProgr(id) {
  const p = PG(id); if (!p) return gone('programmes'); if (p.wk) return p.co && pgOn(id) ? PU.page(p, pgOn(id)) : vPgEd(p); const o = pgOn(id);
  return top(p.name, ico('pgLien', 'share', 'Envoyer à un ami', `data-id="${id}"`), 'programmes') + (o ? pgProg(p, o) : WARN) +
    `<section class="pan"><h2>Le programme</h2><p>${p.txt}</p><p class="sub">Il te faut : ${lowr(p.need)}</p>${pgWeeks(p)}</section>
    ${p.t ? `<section class="pan"><h2>Les séances</h2>${Object.values(p.t).filter(([n]) => !/allégée|prise en main/.test(n)).map(([n, l]) => `<h3>${n}</h3><ul class="rcp">${l.map(i => `<li><b>${esc(exo(i.ex).name)}</b><span>${fmtTarget(exo(i.ex).type, i)}</span></li>`).join('')}</ul>`).join('')}<p class="sub">Les semaines allégées gardent les mêmes exercices avec 2 séries.</p></section>` : ''}
    <section class="pan"><h2>D’où ça vient</h2><p><b>Selon la source :</b> ${lowr(p.vu)}</p><p><b>Choix de l’appli, sans preuve directe :</b> ${lowr(p.choix)}</p><ul>${p.src.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></section>
    ${btn('pgCopy', 'En faire une copie à modifier', 'soft', `data-id="${id}"`)}${o ? WARN : `<div class="bar">${btn('pgNew', 'Choisir mes jours et commencer', 'main', `data-id="${id}"`)}</div>`}`;
}
let PN = null; // programme en préparation
const pgMv = o => { const l = VE.liste(o); VE.conflits(l).forEach(c => { if (PN.mv && c.to) l[c.i].x.date = c.to; else l[c.i].x.vm = c.r.m.date; }); return o; }, pgVe = o => VE.avant(VE.liste(o), PN.mv, 'vePg', 'vePg'), pgBusy = o => busyTxt([...pgMv(o).plan, ...o.events].map(x => x.date));
const pgSheet = () => { const p = PG(PN.p); if (p.wk) return pgOwnSheet(p); const n = PN.days.length, bad = p.gap && n === p.per && !PRG.spaced(PN.days); return head(p.name) + WARN + `<label class="fld">Premier jour<input type="date" id="pgf" data-c="pgf" value="${PN.from}" min="${today()}"></label>
  <div class="fld">Tes ${p.per} jours<div class="wrap jj">${JOURS.map(([d, x]) => `<button data-a="pgDay" data-d="${d}" aria-pressed="${PN.days.includes(d)}" aria-label="${x}">${x.slice(0, 3)}</button>`).join('')}</div></div>
  <p class="sub">${n !== p.per ? `Choisis ${p.per} jours, il y en a ${n}.` : bad ? 'Laisse au moins un jour de repos entre deux séances.' : `Du ${fdate(PRG.dates(p, PN.from, PN.days)[0].date)} au ${fdate(PRG.dates(p, PN.from, PN.days).at(-1).date, { day: 'numeric', month: 'long' })}. Tout s’ajoute à ton calendrier.`}</p>${n !== p.per || bad ? '' : pgBusy(PRG.make(p, PN.from, PN.days, uid))}
  <div class="bar">${n !== p.per || bad ? '' : pgVe(PRG.make(p, PN.from, PN.days, uid))}${btn('pgOk', 'J’ai compris, commencer', 'main', n !== p.per || bad ? 'disabled' : '')}</div>`; };
const nextMon = () => addDays(monday(today()), 7);
const pgOwnSheet = p0 => { const n = PL.daysOf(p0).length, bad = PN.days.length !== n, p = bad ? p0 : PL.remap(structuredClone(p0), PN.days), l = PL.plan(p, PN.from, 'x', srcOf, spOf, uid, usualPace), ve = bad ? '' : pgVe(l), all = [...(bad ? l : pgMv(l)).events, ...l.plan].map(x => x.date).sort(); return head(esc(p.name)) + `${p0.test ? WARN : ''}${seg('pgFr', PN.from, [[today(), 'Aujourd’hui'], ...(monday(today()) === today() ? [] : [[nextMon(), 'Lundi prochain']])])}
  <label class="fld">Premier jour<input type="date" id="pgf" data-c="pgf" value="${PN.from}" min="${today()}"></label>${n && n < 7 ? `<div class="fld">Tes ${n > 1 ? `${n} jours` : 'jours'}<div class="wrap jj">${JOURS.map(([d, x]) => `<button data-a="pgDay" data-d="${d}" aria-pressed="${PN.days.includes(d)}" aria-label="${x}">${x.slice(0, 3)}</button>`).join('')}</div></div>` : ''}
  <p class="sub">${bad ? `Choisis ${pl(n, 'jour')}, il y en a ${PN.days.length}.` : all.length ? `${pl(all.length, 'séance')}, du ${fdate(all[0])} au ${fdate(all.at(-1), { day: 'numeric', month: 'long' })}. Tout s’ajoute à ton calendrier.` : 'Ce programme ne contient aucune séance.'}</p>${bad ? '' : busyTxt(all)}<div class="bar">${ve}${btn('pgOk', 'Commencer', 'main', all.length && !bad ? '' : 'disabled')}</div>`; };

// ---------- Créateur de programme
const srcOf = s => s.k === 't' ? tpl(s.ref) : seq(s.ref), sesName = s => s.k === 'f' ? spOf(s.sp).name : srcOf(s)?.name || 'Séance supprimée';
const sesMin = (s, f) => { const x = srcOf(s); return s.k === 'f' ? PL.scaleMin(s.min, f) : !x ? 0 : s.k === 't' ? mins(PL.scaleTpl(x, f)) : SQ.total({ ...x, b: PL.scaleB(x.b, f) }, spOf(s.sp), usualPace(s.sp)).min; };
const sesSub = (s, f) => { const x = srcOf(s); if (!x && s.k !== 'f') return 'Retire-la ou choisis-en une autre'; const d = [s.h, L.dur(sesMin(s, f))]; if (s.k === 'f') d.push(s.km ? L.fmtKm(spOf(s.sp), PL.scaleKm(s.km, f, spOf(s.sp).m)) : ''); else if (s.k === 't') { const t = PL.scaleTpl(x, f); d.push(t.circ ? pl(t.circ.rounds, 'tour') : t.items.length ? pl(t.items.reduce((n, i) => n + i.sets, 0), 'série') : 'séance vide'); } else { const b = PL.scaleB(x.b, f), w = b.find(y => y.r > 1) || b.find(y => y.st.some(z => z.z > 1)); if (w) d.push(w.r > 1 ? `${w.r} × ${w.st.slice(0, 1).map(stTxt).join('')}` : stTxt(w.st.find(z => z.z > 1))); } return esc(d.filter(Boolean).join(' · ')); };
const wkMin = (p, k) => { const f = PL.factor(p, k); return f ? PL.listOf(p, k).reduce((n, s) => n + sesMin(s, f), 0) : 0; };
// Une semaine : sept jours, chacun avec ses séances. w = -1 pour la semaine type
const wkGrid = (p, w, f = 1) => { const l = PL.byDay(w < 0 ? p.wk : PL.listOf(p, w)); return `<ul class="days pgd">${JOURS.map(([d, n]) => { const it = l.filter(s => s.d === d), at = `data-id="${p.id}" data-w="${w}"`; return `<li class="${it.length ? '' : 'off'}"><div class="dt"><b>${n.slice(0, 3)}</b></div><div>${it.length ? `<ul>${it.map(s => `<li class="ag"><button data-a="sesOpen" ${at} data-s="${s.id}">${chip(s.sp)}<span><b>${esc(sesName(s))}</b><span>${sesSub(s, f)}</span></span></button></li>`).join('')}</ul>` : '<p class="sub">Repos</p>'}</div>${ico('sesAdd', 'plus', `Ajouter une séance le ${n.toLowerCase()}`, `${at} data-d="${d}"`)}</li>`; }).join('')}</ul>`; };
const pgSig = p => { const t = JSON.stringify([p, [p.wk, ...Object.values(p.ov).map(v => v.l || [])].flat().map(s => s.k !== 'f' && srcOf(s))]); let h = 0; for (let i = 0; i < t.length; i++) h = h * 31 + t.charCodeAt(i) | 0; return h; };
const UPS = [['0', 'Stable'], ['5', '+5 %'], ['10', '+10 %']];
let wkAll = false;
function vPgEd(p) {
  const id = p.id, d0 = `data-id="${id}"`, o = pgOn(id), some = p.wk.length || Object.values(p.ov).some(v => v.l?.length), m = p.wk.reduce((n, s) => n + sesMin(s, 1), 0), W = Array.from({ length: p.n }, (_, k) => wkMin(p, k)), mx = Math.max(...W, 1), sh = wkAll || p.n < 10 ? p.n : 8;
  return top(o ? esc(p.name) : 'Mon programme', (some ? ico('pgLien', 'share', 'Envoyer à un ami', d0) : '') + ico('pgMenu', 'dots', 'Plus d’actions', d0), 'programmes') + (o ? pgProg(p, o) : '') +
    `<section class="pan"><label class="fld">Nom<input id="pgn" data-i="pgn" ${d0} value="${esc(p.name)}" autocomplete="off"></label><div class="bt"><b>Durée</b>${ico('pgN', 'minus', 'Une semaine de moins', `${d0} data-d="-1" ${p.n < 2 ? 'disabled' : ''}`)}<output class="wide">${pl(p.n, 'semaine')}</output>${ico('pgN', 'plus', 'Une semaine de plus', `${d0} data-d="1" ${p.n >= PL.MAX ? 'disabled' : ''}`)}</div></section>
    <section class="pan"><h2>Ta semaine type</h2><p class="sub">${p.wk.length ? `${pl(p.wk.length, 'séance')}, ${L.dur(m)}` : 'Touche + sur un jour pour y mettre une séance, du sport que tu veux.'}</p>${wkGrid(p, -1)}</section>
    ${some ? `<section class="pan"><h2>Progression</h2><div class="fld">Volume, chaque semaine${seg('pgUp', String(p.up), UPS, d0)}</div><p class="sub">${p.up ? 'En muscu, des séries en plus. Ailleurs, des tours, du temps ou de la distance. Jamais plus du double.' : 'Le volume ne change pas. En muscu, l’appli te conseille quand même de monter les charges.'}</p>
      <div class="fld">Une semaine allégée toutes les${seg('pgLt', String(p.light), [['0', 'Jamais'], ...[3, 4, 5, 6].map(n => [String(n), `${n} sem.`])], d0)}</div>${p.light ? `<div class="fld">Volume retiré ces semaines-là${seg('pgCut', String(p.cut), [['30', '30 %'], ['40', '40 %'], ['50', '50 %']], d0)}</div>` : ''}</section>
    <section class="pan"><h2>Semaine par semaine</h2><p class="sub">Touche une semaine pour changer son volume ou ses séances.</p><ul class="pgw">${W.slice(0, sh).map((v, k) => { const f = PL.factor(p, k), ch = p.ov[k]; return `<li><button data-a="go" data-to="etape-${id}-${k}"><span><b>Semaine ${k + 1}</b><span>${!f || !v ? 'Repos' : [f !== 1 && `${nf(f * 100, 0)} %`, PL.isLight(p, k) && ch?.f === undefined && 'allégée', ch && 'modifiée'].filter(Boolean).join(', ') || 'Semaine type'}</span></span><i class="${PL.isLight(p, k) ? 'lt' : ''}"><u style="width:${v / mx * 100}%"></u></i><em>${v ? L.dur(v) : ''}</em></button></li>`; }).join('')}</ul>${sh < p.n ? btn('wkAll', `Voir les ${p.n} semaines`, 'soft') : ''}</section>` : ''}
    ${!some ? '' : !o ? `<div class="bar">${btn('pgNew', 'Commencer ce programme', 'main', d0)}</div>` : o.sig !== pgSig(p) && !pgNow(o).end ? `<div class="bar">${btn('pgUpd', 'Mettre à jour mon calendrier', 'main', d0)}</div>` : ''}`;
}
// Une semaine en particulier : son volume et ses séances
function vPgWk(x = '') {
  const i = x.lastIndexOf('-'), p = own(x.slice(0, i)), k = +x.slice(i + 1); if (!p || !(k >= 0 && k < p.n)) return gone('programmes');
  const f = PL.factor(p, k), pc = Math.round(f * 100), o = p.ov[k], at = `data-id="${p.id}" data-w="${k}"`, v = wkMin(p, k);
  return top(`Semaine ${k + 1}`, ico('go', 'left', 'Semaine précédente', `data-to="etape-${p.id}-${k - 1}" ${k ? '' : 'disabled'}`) + ico('go', 'right', 'Semaine suivante', `data-to="etape-${p.id}-${k + 1}" ${k < p.n - 1 ? '' : 'disabled'}`), 'programme-' + p.id) +
    `<section class="pan"><div class="bt"><b>Volume</b>${ico('wkF', 'minus', 'Moins de volume', `${at} data-v="${Math.max(0, pc - 10)}" ${pc ? '' : 'disabled'}`)}<output class="wide">${pc} %</output>${ico('wkF', 'plus', 'Plus de volume', `${at} data-v="${Math.min(200, pc + 10)}" ${pc < 200 ? '' : 'disabled'}`)}</div>${seg('wkF', String(pc), [['0', 'Repos'], ['60', 'Allégée'], ['100', 'Normale'], ['120', 'Chargée']], at)}${o?.f !== undefined ? `<button class="lk in" data-a="wkF" ${at} data-v="">Reprendre la progression prévue</button>` : ''}</section>
    ${f ? `<section class="pan"><h2>Séances</h2><p class="sub">${v ? `${L.dur(v)} en tout. ` : ''}${o?.l ? 'Tes changements ne touchent que cette semaine.' : 'Ce que tu changes ici ne touche que cette semaine.'}</p>${wkGrid(p, k, f)}${o?.l && !p.co ? btn('wkBase', 'Revenir à la semaine type', 'soft', at) : ''}</section>` : '<p class="sub">Aucune séance cette semaine-là.</p>'}`;
}
// Ajouter une séance : le sport, puis la séance
let PK = null; // { id programme, w semaine, d jour, sp, all }
const pkList = () => { const p = own(PK.id); if (PK.w < 0) return p.wk; const o = p.ov[PK.w] ||= {}; return o.l ||= structuredClone(p.wk); };
const pkSheet = () => { const day = JOURS.find(x => x[0] === PK.d)[1];
  if (!PK.sp) { const l = PK.all ? ['muscu', ...SPORTS.map(s => s.id), ...S.mine.map(s => s.id)] : rang(); return head(`${day} : quel sport ?`) + `<div class="pk">${l.map(x => `<button data-a="pkSp" data-v="${x}">${chip(x)}<span>${esc(spName(x))}</span></button>`).join('')}</div>${PK.all ? '' : btn('pkAll', 'Voir tous les sports', 'soft')}`; }
  const gym = PK.sp === 'muscu', s = !gym && spOf(PK.sp), row = (a, d, n, x) => `<li class="ag"><button data-a="${a}" ${d}><span><b>${esc(n)}</b><span>${x}</span></span>${ic('plus')}</button></li>`;
  const mine = gym ? [...S.tpls.filter(t => t.pg === PK.id), ...allByUse()] : [...S.seqs.filter(q => q.pg === PK.id && q.sp === PK.sp), ...seqsOf(PK.sp)];
  return head(`${chip(PK.sp, 'sm')}${esc(spName(PK.sp))}`) + (gym ? '' : btn('pkFree', `Juste une durée${s.k === 'dist' ? ' ou une distance' : ''}`, 'soft')) + btn('pkNew', 'Créer une séance vierge', 'soft') +
    (mine.length ? `<h3>${gym ? 'Tes séances' : 'Tes séances déjà créées'}</h3><ul class="ags">${mine.map(x => row('pkRef', `data-v="${x.id}"`, x.name, gym ? summary(x) : seqSum(x))).join('')}</ul>` : '') +
    (gym ? '' : `<h3>Partir d’un type</h3><ul class="ags">${SQ.typesOf(s).map(t => row('pkTy', `data-v="${t.id}"`, t.name, esc(t.sub))).join('')}</ul>`) + btn('pkBack', 'Changer de sport', 'soft'); };
const sesNow = () => (PK.w < 0 ? own(PK.id).wk : PL.listOf(own(PK.id), PK.w)).find(s => s.id === PK.s), sameSes = (a, b) => a.k === b.k && a.sp === b.sp && (a.k === 'f' || a.ref === b.ref);
const sesSheet = () => { const s = sesNow(), p = own(PK.id), sp = s.sp === 'muscu' ? null : spOf(s.sp), l = PK.w < 0 ? p.wk : PL.listOf(p, PK.w);
  return head(`${chip(s.sp, 'sm')}${esc(sesName(s))}`) + `<div class="fld">Jours<div class="wrap jj">${JOURS.map(([d, n]) => `<button data-a="sesDay" data-d="${d}" aria-pressed="${l.some(x => x.d === d && sameSes(x, s))}" aria-label="${n}">${n.slice(0, 3)}</button>`).join('')}</div></div>
    <div class="grid2">${s.k === 'f' ? `<label class="fld">Minutes<input id="sesm" inputmode="numeric" data-i="ses" data-f="min" value="${s.min}" autocomplete="off"></label>${sp.k === 'dist' ? `<label class="fld">${sp.m ? 'Mètres' : 'Kilomètres'} <input id="sesk" inputmode="decimal" data-i="ses" data-f="km" value="${s.km ? kmTxt(sp, s.km) : ''}" autocomplete="off"></label>` : ''}` : ''}${sp ? `<label class="fld">Heure<input type="time" id="sesh" data-i="ses" data-f="h" value="${s.h || ''}"></label>` : ''}</div>
    ${s.k !== 'f' && srcOf(s) ? btn('sesEdit', 'Voir et modifier la séance', 'soft') : ''}${btn('sesDel', 'Retirer', 'soft')}${sesVol(p, s)}<div class="bar">${btn('gearDone', 'Terminé', 'main')}</div>`; };
// Le volume de la semaine s'applique par-dessus ce qui est saisi : on montre le résultat
const sesVol = (p, s) => { const f = PK.w < 0 ? 1 : PL.factor(p, PK.w); return `<p class="sub" id="sesv" ${f === 1 ? 'hidden' : ''}>${f === 1 ? '' : `Cette semaine est à ${Math.round(f * 100)} % du volume. Au calendrier : ${sesSub(s, f)}.`}</p>`; };
// ---------- Saison d'un sport
let sea = '', paO = false; // paO : rencontres passées dépliées
const seaOf = id => id === 'volley' ? S.season : S.seasons[id] || null, setSea = (id, z) => { if (id === 'volley') S.season = z; else if (z) S.seasons[id] = z; else delete S.seasons[id]; };
// Retirer un cours : la saison ne le remettra pas
const evSans = id => { const e = S.events.find(x => x.id === id), z = e && seaOf(e.sp || 'volley'); if (e?.auto && z) (z.skip ||= []).push(e.auto); S.events = S.events.filter(x => x.id !== id); };
const seaEnd = () => [S.season, ...Object.values(S.seasons)].reduce((m, z) => z && z.to > m ? z.to : m, '');
const seaSp = () => { const l = allSp(); if (!l.some(s => s.id === sea)) sea = (l.find(s => s.k === 'club') || l[0])?.id || 'volley'; return spOf(sea); };
const JOURS = [[1, 'Lundi'], [2, 'Mardi'], [3, 'Mercredi'], [4, 'Jeudi'], [5, 'Vendredi'], [6, 'Samedi'], [0, 'Dimanche']];
const dm = d => fdate(d, { day: 'numeric', month: 'short', year: 'numeric' });
function vSeason() {
  const k = today(), sp = seaSp(), club = sp.k === 'club', s = seaOf(sp.id), ms = S.events.filter(e => e.kind === 'match' && (e.sp || 'volley') === sp.id), { av, no, pa } = XP.couper(ms, k), nx = av[0];
  const won = ms.filter(m => L.won(m.res) > 0).length, pl0 = club ? ms.filter(m => L.won(m.res) !== null).length : 0;
  const li = m => `<li><button data-a="ev" data-id="${m.id}"><span class="dt"><span>${fdate(m.date, { weekday: 'short' })}</span><b>${kdate(m.date).getDate()}</b></span><span><b>${esc(m.opp || CO.gOf(sp, m))}</b><span>${esc([evInfo(m), m.place].filter(Boolean).join(' · ')) || 'Horaire à préciser'}</span></span>${CO.resOf(sp, m) ? `<em>${esc(CO.resOf(sp, m))}</em>` : ic('right')}</button></li>`;
  const mois = l => { const by = new Map(); l.forEach(m => { const x = m.date.slice(0, 7); by.set(x, [...(by.get(x) || []), m]); }); return [...by].map(([x, l]) => `<section><h2>${cap(fdate(x + '-01', { month: 'long', year: 'numeric' }))}</h2><ul class="ms">${l.map(li).join('')}</ul></section>`).join(''); };
  const j = nx && Math.round((kdate(nx.date) - kdate(k)) / L.DAY), g = sp.g && low(CO.many(sp.g)), jours = `<section><h2>${club ? 'Entraînements' : 'Jours réguliers'}</h2>${s ? `<p>${JOURS.filter(([d]) => s.days[d]).map(([d, n]) => `${n}${s.days[d].h ? ` ${esc(s.days[d].h)}` : ''}`).join(', ') || 'Aucun jour choisi'}</p><p class="sub">Du ${dm(s.from)} au ${dm(s.to)}${s.off.length ? `, ${pl(s.off.length, 'coupure')}` : ''}</p>` : '<p class="sub">Choisis tes jours une fois, l’appli remplit le calendrier jusqu’à la fin de la saison.</p>'}${btn('season', s ? 'Modifier la saison' : 'Préparer ma saison', s ? 'soft' : 'main')}</section>`;
  const cal = club ? btn('imp', ms.length ? 'Mettre à jour le calendrier' : 'Importer le calendrier', ms.length ? 'soft' : 'main') : '';
  return (allSp().length > 1 ? chips('sea', sp.id, allSp().map(x => [x.id, x.name])) : '') + (!sp.g ? jours : !ms.length ? `${jours}<section><h2>${CO.many(sp.g)}</h2><p class="sub">${club ? `Importe le calendrier de la fédération, ou ajoute tes ${g} avec « Planifier ».` : 'Ajoute tes dates avec « Planifier », puis note ton classement et ton résultat.'}</p>${cal}</section>`
    : `${nx ? `<button class="nxm" data-a="ev" data-id="${nx.id}"><span>${CO.gOf(sp, nx)} ${j ? j === 1 ? 'demain' : `dans ${j} jours` : 'aujourd’hui'}</span><b>${esc(nx.opp || CO.gOf(sp, nx))}</b><span>${esc([cap(fdate(nx.date)), evInfo(nx), nx.place].filter(Boolean).join(' · '))}</span></button>` : ''}${no.length ? `<section><h2>À noter</h2><ul class="ms">${no.map(li).join('')}</ul></section>` : ''}${mois(av.slice(1))}
    ${pa.length ? `<button class="pas" data-a="seaPa" aria-expanded="${paO}"><span>${pl(pa.length, `${low(sp.g)} passé${/^(Course|Épreuve|Compétition|Partie)$/.test(sp.g) ? 'e' : ''}`, `${g} passé${/^(Course|Épreuve|Compétition|Partie)$/.test(sp.g) ? 'es' : 's'}`)}${pl0 ? `<small>${pl(won, 'victoire')} sur ${pl0}</small>` : ''}</span>${ic('down')}</button>${paO ? mois(pa) : ''}` : ''}${cal ? `<section>${cal}</section>` : ''}${jours}`);
}
let Z = null;
const seasonSheet = () => head('Ma saison') + `<div class="two"><label class="fld">Début<input type="date" id="zf" data-c="z" data-f="from" value="${Z.from}"></label><label class="fld">Fin<input type="date" id="zt" data-c="z" data-f="to" value="${Z.to}"></label></div>
  <div class="fld">Jours habituels<div class="wrap jj">${JOURS.map(([d, n]) => `<button data-a="zday" data-d="${d}" aria-pressed="${!!Z.days[d]}" aria-label="${n}">${n.slice(0, 3)}</button>`).join('')}</div></div>
  ${JOURS.filter(([d]) => Z.days[d]).map(([d, n]) => `<div class="jr"><b>${n}</b><label>Heure<input type="time" id="zh${d}" data-i="zd" data-d="${d}" data-f="h" value="${esc(Z.days[d].h)}"></label><label>Minutes<input id="zm${d}" inputmode="numeric" data-i="zd" data-d="${d}" data-f="min" value="${Z.days[d].min}"></label></div>`).join('')}
  <div class="fld">Coupures (vacances, trêve)${Z.off.map((o, i) => `<div class="jr"><label>Du<input type="date" id="zof${i}" data-c="zo" data-n="${i}" data-f="from" value="${o.from}"></label><label>Au<input type="date" id="zot${i}" data-c="zo" data-n="${i}" data-f="to" value="${o.to}"></label>${ico('zdel', 'trash', 'Supprimer la coupure', `data-n="${i}"`)}</div>`).join('')}${btn('zadd', 'Ajouter une coupure', 'soft')}</div>
  <p class="sub" id="zn">${zCount()}</p>
  <div class="bar">${seaOf(sea) ? btn('zoff', 'Tout retirer', 'soft') : ''}${btn('zok', 'Remplir le calendrier', 'main')}</div>`;
const zDates = () => M.seasonDates(Z, today(), addDays, kdate).filter(x => !PO.on(x.date));
const zCount = () => Z.from > Z.to ? 'La fin doit venir après le début.' : `${pl(zDates().length, 'entraînement')} à venir.`;
// Entraînements générés que l'on peut remplacer : à venir, sans ressenti, jamais modifiés à la main
const auto = e => e.auto && (e.sp || 'volley') === sea && !e.own && !L.evDone(e) && e.date >= today();
let G = null;
const impSheet = () => head('Calendrier des matchs') + (G.list ? impList() : `<p>Sur le site de la fédération, ouvre le calendrier de ton championnat.</p>
  <label class="btn main" for="mf">Choisir un fichier CSV ou ICS</label><input type="file" id="mf" class="vh" accept=".csv,.ics,.txt,text/csv,text/calendar,text/plain" data-c="mfile">
  <label class="fld">Ou colle ici les lignes du calendrier copiées sur la page<textarea id="mtxt" rows="5" data-i="mtxt">${esc(G.txt)}</textarea></label>
  ${G.err ? `<p role="alert"><b>${G.err}</b></p>` : ''}<div class="bar">${btn('mread', 'Lire le texte', 'soft')}</div>`);
const impList = () => { const l = M.forTeam(G.list, G.team), on = l.filter(m => !G.no.includes(m.ext)); return `${G.teams.length ? `<label class="fld">Ton équipe<select id="mteam" data-c="mteam">${G.teams.map(t => `<option ${t === G.team ? 'selected' : ''}>${esc(t)}</option>`).join('')}<option value="" ${G.team ? '' : 'selected'}>Tous les matchs</option></select></label>` : ''}
  <p class="sub">Vérifie les dates et décoche ce que tu ne veux pas.</p><ul class="rows">${l.map(m => `<li><button data-a="mno" data-x="${esc(m.ext)}" aria-pressed="${!G.no.includes(m.ext)}"><b>${esc(m.opp || 'Match')}</b><span>${esc([dm(m.date), evInfo(m), m.res].filter(Boolean).join(' · '))}</span><i class="ck">${ic('check')}</i></button></li>`).join('')}</ul>
  <div class="bar">${btn('mback', 'Retour', 'soft')}${btn('mok', `Importer (${on.length})`, 'main', on.length ? '' : 'disabled')}</div>`; };
const teamK = () => sea === 'volley' ? 'team' : 'team_' + sea;
function readCal(txt) {
  const list = M.parseMatches(txt, sea); if (!list.length) { G.err = 'Aucun match trouvé. Il faut au moins une date et une équipe par match.'; return drawSheet(); }
  const ts = M.teams(list); Object.assign(G, { list, teams: ts, team: ts.includes(S.set[teamK()]) ? S.set[teamK()] : ts[0] || '', no: [], err: '' }); open(impSheet);
}
// Aperçu : ce que contient une séance, sans la lancer
const recipe = t => { const es = t.items.map(i => exo(i.ex)), al = [...es, ...(finOf(t)?.items || []).map(i => exo(i.ex))], zones = [...new Set(al.map(e => e.group))], gear = [...new Set(al.flatMap(e => e.equip))];
  return `<ol class="rcp">${t.items.map((i, n) => `<li class="${i.ss && !t.circ ? 'ss' : ''}"><b>${esc(es[n].name)}${!t.circ && i.ss && !(n && t.items[n - 1].ss) ? '<small>Superset</small>' : ''}</b><span>${t.circ ? itemTxt(t, i, es[n]).replace(' chaque tour', '') : fmtTarget(es[n].type, i) + (es[n].uni ? ' par côté' : '') + (i.ef ? `<small>${L.effTxt(i.ef)}</small>` : '')}</span></li>`).join('')}</ol>
  ${finOf(t) ? `<p><b>Puis ${circTxt(t.fin.circ)}</b><br>${t.fin.items.map(i => esc(exo(i.ex).name)).join(', ')}</p>` : ''}${t.circ ? `<p>${circTxt(t.circ)}${t.circ.pause ? `, ${clock(t.circ.pause)} entre les tours` : ''}</p>` : ''}${t.items.length ? `<dl class="rcd"><dt>Zones</dt><dd>${esc(zones.join(', '))}</dd><dt>Matériel</dt><dd>${gear.length ? gear.map(q => EQUIP[q]).join(', ') : 'Aucun'}</dd></dl>` : '<p class="sub">Séance vide.</p>'}`; };
const peekSheet = id => () => { const t = tpl(id); return head(esc(t.name)) + `<p class="sub">${summary(t)}</p>${recipe(t)}<div class="bar">${btn('go', 'Ouvrir la séance', 'soft', `data-to="seance-${id}"`)}${btn('start', 'Commencer', 'main', `data-id="${id}"`)}</div>`; };
// Décaler sans ouvrir le calendrier, et prévenir quand un jour est déjà pris
const mvBar = (k, x) => { const t = today(), l = x.date < t ? [[t, 'Aujourd’hui'], [addDays(t, 1), 'Demain']] : [...(x.date !== addDays(t, 1) && x.date === t ? [[addDays(t, 1), 'Demain']] : [[addDays(x.date, 1), '+1 jour']]), ...(x.date > t ? [[addDays(x.date, -1), '−1 jour']] : [[addDays(x.date, 2), '+2 jours']]), [addDays(x.date, 7), '+1 semaine']]; return `<div class="fld"><span class="pzh2">Décaler${PO.link()}</span><div class="wrap jj3">${l.map(([d, n]) => `<button data-a="mvTo" data-k="${k}" data-id="${x.id}" data-v="${d}">${n}</button>`).join('')}</div></div>`; };
const busy = (d, not) => dayItems(d).filter(i => !i.done && (i.p || i.e).id !== not).map(i => i.name);
const evBusy = e => { const n = L.evDone(e) || e.date < today() ? [] : busy(e.date, e.id); return n.length ? `Ce jour-là, tu as aussi : ${esc(n.join(', '))}.` : ''; };
const busyTxt = ds => { const l = [...new Set(ds)].sort().map(d => [d, busy(d)]).filter(x => x[1].length); return l.length ? `<div class="alrt">${ic('info')}<p><b>${l.length > 1 ? `${l.length} jours ont` : 'Un jour a'} déjà quelque chose de prévu.</b> ${l.slice(0, 3).map(([d, n]) => `${cap(fdate(d, { weekday: 'long', day: 'numeric', month: 'long' }))} : ${esc(n.join(', '))}`).join('. ')}${l.length > 3 ? `. Et ${l.length - 3} de plus` : ''}.</p></div>` : ''; };
const planMenu = id => () => { const p = S.plan.find(x => x.id === id), t = tpl(p.tpl); return head(esc(t.name)) + `<p class="sub">${cap(fdate(p.date))} · ${summary(t)}</p>${RV.line(p)}${VE.fiche(p)}${recipe(t)}
  ${p.log ? '' : mvBar('p', p)}<div class="two"><label class="fld">Déplacer au<input type="date" id="mv" data-c="mv" data-id="${id}" value="${p.date}"></label>${p.log ? '' : `<label class="fld">Heure<input type="time" id="plh" data-i="plh" data-id="${id}" value="${esc(p.h || '')}"></label>`}</div>
  <div class="stack">${btn('start', 'Commencer maintenant', 'main', `data-id="${t.id}" data-plan="${id}"`)}${p.date <= today() && !p.log && !t.circ && t.items.length ? btn('gymPast', 'Déjà faite', 'soft', `data-id="${t.id}" data-plan="${id}"`) : ''}${p.log ? '' : rvBtn(p)}${btn('go', 'Modifier la séance', 'soft', `data-to="seance-${t.id}"`)}${btn('unplan', 'Retirer du calendrier', 'soft', `data-id="${id}"`)}${p.serie && S.plan.some(x => x.serie === p.serie && x.date > p.date && !x.log) ? btn('unplan', 'Retirer celle-ci et les suivantes', 'soft', `data-id="${id}" data-all="1"`) : ''}</div>`; };

// ---------- Séance en cours
const mkSets = (e, n, lo, ex, v = '', logs = S.logs) => { const last = L.historyOf(logs, ex, Infinity, v).filter(h => !h.circ).at(-1)?.work; return Array.from({ length: n }, (_, k) => { const s = last?.[Math.min(k, last.length - 1)]; const a = hasA(e.type) && e.type !== 'cht' && s ? s.a : 0; return { a, a0: a, b: s?.b || lo, ok: false }; }); };
const mkItem = i => ({ ex: i.ex, lo: i.lo, hi: i.hi, rest: i.rest, ss: !!i.ss, ...(i.org !== undefined && { org: i.org }), ...(i.gn && { gn: 1 }), ...(i.sep && { sep: 1 }), ...(i.ef && L.canEf(exo(i.ex).type) && { ef: structuredClone(i.ef) }), sets: mkSets(exo(i.ex), i.sets, i.lo, i.ex, L.varOf(i), DX.logs()).map(s => isSec(exo(i.ex).type) ? { ...s, b: Math.max(i.lo, Math.min(i.hi || i.lo, s.b)) } : s) });
// Réglages habituels d'un exercice : les derniers utilisés, sinon ceux d'une séance qui le contient déjà
const pick4 = ({ sets, lo, hi, rest }) => ({ sets, lo, hi, rest }), keepDef = i => setX(i.ex, { def: pick4(i) });
const defItem = ex => {
  const t = exo(ex).type, d = xs(ex).def || S.tpls.filter(x => !x.circ).flatMap(x => x.items).find(i => i.ex === ex);
  return { ex, sets: 3, lo: isSec(t) ? 20 : t === 'cm' ? 3 : 8, hi: isSec(t) ? 40 : t === 'cm' ? 5 : 12, rest: exo(ex).cat === 'mob' ? 20 : 90, ...(d && pick4(d)), ss: false };
};
const busyGo = () => { close(); go(S.run ? 'guide' : 'live'); setTimeout(() => toast('Cette séance est déjà en cours. Termine-la avant d’en lancer une autre.'), 80); };
function begin(o, ok) {
  if (S.live || S.run) return busyGo();
  if (!ok) o = KE.depart(o, tpl(o.tpl));
  if (!ok && GU.ask(o.items, o.fin?.items, (items, fin) => begin({ ...o, items, ...(o.fin && { fin: fin.length ? { ...o.fin, items: fin } : undefined }) }, 1))) return; // gêne signalée : on propose d'adapter
  S.live = { id: uid(), start: Date.now(), last: 0, cur: 0, restEnd: 0, restDur: 0, hold: 0, ...o, items: o.items.map(o.circ ? mkCirc(o.circ) : mkItem) };
  if (o.circ) { S.live.circ = { ...o.circ }; S.live.c0 = S.live.pausedAt = Date.now(); S.live.sk = []; circK = -1; }
  save(); close(); dockT = Date.now() + 700; go('live'); // un double appui sur « Commencer » ne valide pas la première série
}
// Séance entièrement en durée : efforts, repos et changements s'enchaînent sans toucher le téléphone
const timed = v => !v.circ && !DX.on(v) && v.items.length > 0 && v.items.every(i => isSec(exo(i.ex).type) || L.isIso(i.ef));
function autoNext(v, lead) { const it = v.items[v.cur], c = it ? curSet(it) : -1; v.hold = 0; v.pace = null; if (c < 0) { v.auto = 0; return; } const t = Date.now() + lead * 1000; if (isSec(exo(it.ex).type)) { v.hold = t; holdRang = false; holdB = 0; } else if (L.phases(it.ef).length) { v.pace = { n: v.cur, t: t - 3000, r: it.sets[c].b || it.lo }; paceK = -2; } else v.auto = 0; /* rien à chronométrer : la personne valide */ }
// L'exercice affiché vient de changer : l'effort en cours s'arrête, et l'enchaînement repart sur le nouveau
const relance = v => { v.hold = 0; v.pace = null; v.side = 0; if (v.auto && !v.restEnd) autoNext(v, 5); };
const sideTurn = (v, it) => { if (!exo(it.ex).uni || v.side) { v.side = 0; return false; } v.side = 1; autoNext(v, 5); say('Change de côté.'); return true; };
const curSet = it => it.sets.findIndex(s => !s.ok);
// Séries déjà faites d'un exercice qu'on remplace : celle qu'on était en train de corriger en fait partie
const faites = it => it.sets.filter(s => s.ok || s.re).map(({ re, ...s }) => ({ ...s, ok: true }));
let dockT = 0, repos0 = null; // dockT : le bas de l'écran vient de changer, appuis ignorés jusque-là. repos0 : repos mis de côté pendant une correction
const WHY = { top: 'Objectif atteint la dernière fois : passe à', easy: 'C’était facile la dernière fois : passe à', room: 'Tu avais de la marge la dernière fois : passe à', heavy: 'Trop lourd la dernière fois : descends à', more: 'Il t’en restait 3 ou plus : passe à', less: 'Sous l’objectif et sans marge : descends à' };
// Reprise après une coupure (js/reprise.js) : v.rp et it.rp valent 1 si la baisse est acceptée, 0 si la personne garde sa charge
const rpO = it => ({ exo, step: S.set.step, bar: barOf(it.ex), corps: L.bodyAt(Date.now()), gene: hits(exo(it.ex), S.gene).length > 0 }), rpOf = it => RP.reprise(S.logs, exo(it.ex), it, Date.now(), rpO(it));
const rpRow = (it, e, r, s) => {
  if (r.k === 'pause') return '';
  const m = RP.mots(r, e, nf), fait = s[r.f] === r.v, dit = `<span>${m.sans} : <i>${r.f === 'a' ? `reprends ${m.a}` : 'vise '}${m.v}</i></span>`;
  if (r.k === 'retour') return fait ? '' : `<button class="adv" data-a="rpOk"><span>Reprise faite : ${r.v === r.but ? 'reviens' : 'passe'} à ${m.v}</span>${ic('right')}</button>`;
  if (it.rp === 1) return fait ? `<div class="rpr"><p>Reprise <i>${m.ici}</i></p><button class="lk" data-a="rpNo">Remettre ${m.was}</button></div>` : '';
  return it.rp === 0 || S.live.rp === 0 ? '' : `<div class="rpr"><button class="adv" data-a="rpOk">${dit}</button><button class="lk" data-a="rpNo">Garder ${m.was}</button></div>`;
};
const rirBar = (s, n, q) => `<div class="rir${q ? ` p${q}` : ''}" role="group" aria-label="Répétitions encore possibles sur la série faite"><span>${n ? `<b>${esc(n)}</b>, il` : 'Il'} t’en restait ?</span>${[0, 1, 2, 3].map(n => `<button data-a="rir" data-v="${n}" aria-pressed="${s.r === n}">${n === 3 ? '3+' : n}</button>`).join('')}</div>`;
let cueOn = false, circK = -1, circB = 0;
// ---------- Circuit chronométré
const mkCirc = c => i => { const e = exo(i.ex), last = L.historyOf(S.logs, i.ex).filter(h => h.circ).at(-1)?.work[0]; return { ex: i.ex, lo: i.lo, hi: i.hi, rest: 0, ss: false, sets: [], a: hasA(e.type) && last ? last.a : 0, b: c.m === 'emom' ? i.lo : isSec(e.type) ? c.on : last?.b || i.lo }; };
const circEl = (v, now = Date.now()) => ((v.pausedAt || now) - v.c0) / 1000;
const circTotal = v => L.circLen(v.circ, v.items.length) + L.PREP;
const circCount = v => L.circDone(L.circSteps(v.circ, v.items.length), circEl(v), v.items.length, v.sk);
function vCirc(v) {
  const c = v.circ, steps = L.circSteps(c, v.items.length), el = circEl(v), p = L.circAt(steps, el), hd = act => `<header class="top live">${ico('go', 'down', 'Réduire', 'data-to="aujourdhui"')}<h1>${esc(v.name)}<small>${L.CIRC[c.m].name}</small></h1>${voiceB()}${act}</header>`;
  if (v.done || p.end) {
    const n = circCount(v), any = n.some(Boolean);
    return hd('') + `<h2 class="big1">${p.end ? 'Circuit terminé' : 'Circuit arrêté'}</h2><p class="sub">${any ? 'Vérifie ce que tu as fait à chaque tour, puis enregistre.' : 'Aucun effort terminé pour l’instant.'}</p>
      <ul class="cres">${v.items.map((i, k) => { const e = exo(i.ex), f = (x, l) => `<label class="fld">${l}<input id="c${k}${x}" inputmode="decimal" data-i="cr" data-n="${k}" data-f="${x}" value="${String(i[x]).replace('.', ',')}" autocomplete="off"></label>`; return n[k] ? `<li><p><b>${esc(e.name)}</b><span>${pl(n[k], 'tour')}</span></p><div>${hasA(e.type) ? f('a', L.labelA(e.type)) : ''}${f('b', isSec(e.type) ? 'Secondes par tour' : `Reps par tour${e.uni ? ' et par côté' : ''}`)}</div></li>` : ''; }).join('')}</ul>
      <div class="stack">${any ? btn('circSave', 'Enregistrer la séance', 'main') : ''}${p.end ? '' : btn('circBack', 'Reprendre le circuit', any ? 'soft' : 'main')}${v.main ? btn('finSkip', 'Terminer sans le circuit', 'soft') : btn('abandon', 'Abandonner sans enregistrer', 'soft')}</div>`;
  }
  const s = steps[p.n], idle = !v.go, e = exo(v.items[s.i].ex), nw = steps.slice(p.n + 1).find(x => x.k === 'work'), tgt = i => c.m === 'emom' ? `${i.lo} ${isSec(exo(i.ex).type) ? 's' : 'reps'}${exo(i.ex).uni ? ' par côté' : ''}` : '';
  if (idle) return hd('') + `<h2 class="big1">Prêt ?</h2><p>${circTxt(c)}${c.pause ? `, ${clock(c.pause)} entre les tours` : ''}</p><p class="sub">Durée totale : ${clock(L.circLen(c, v.items.length))}. Tu as ${L.PREP} secondes pour te placer, puis l’appli sonne à chaque changement.</p>${EU.offre(v)}
    <ol class="rows">${v.items.map(i => `<li><button data-a="go" data-to="exo-${i.ex}"><b>${esc(exo(i.ex).name)}</b><span>${tgt(i) || `${c.on} s`}</span>${ic('right')}</button></li>`).join('')}</ol><div class="two">${v.main ? btn('finBack', 'Revenir à la séance', 'soft') + btn('finSkip', 'Terminer sans le circuit', 'soft') : btn('abandon', 'Annuler', 'soft')}</div>${GE.entree()}<div class="dock">${btn('circGo', 'Lancer', 'go')}</div>`;
  return hd('<button class="lk" data-a="circStop">Arrêter</button>') + HY.bande(v) + `<section class="circ ${s.k}"><p class="ph">${{ prep: 'Place-toi', work: 'Effort', rest: 'Repos', pause: 'Pause' }[s.k]}<span>Tour ${s.r} sur ${c.rounds}</span></p>
    <b class="ct" id="ct">${clock(Math.ceil(p.left))}</b><i class="cb"><u id="cb"></u></i>
    <div><p>${s.k === 'work' ? 'Maintenant' : 'À suivre'}</p><h2>${esc(e.name)}</h2><p class="tg">${tgt(v.items[s.i]) || '&nbsp;'}</p></div></section>
    <p class="cnx">${s.k !== 'work' ? esc(e.cue) : nw ? `Ensuite : <b>${esc(exo(v.items[nw.i].ex).name)}</b>` : 'Dernier effort'}</p>
    <div class="cc">${ico('circSkip', 'prev', 'Étape précédente', 'data-d="-1"')}${`<button class="cp" data-a="circPause" aria-label="${v.pausedAt ? 'Reprendre' : 'Mettre en pause'}">${ic(v.pausedAt ? 'play' : 'pause')}</button>`}${ico('circSkip', 'nextp', 'Étape suivante', 'data-d="1"')}</div>
    <p class="sub cr">${v.pausedAt ? 'En pause' : `Encore <span id="cl">${clock(circTotal(v) - el)}</span>`}</p>${GE.entree()}`;
}
function circTick(v, now) {
  if (v.done || v.pausedAt) return;
  const steps = L.circSteps(v.circ, v.items.length), el = circEl(v, now), p = L.circAt(steps, el), here = route()[0] === 'live';
  if (p.end) { v.done = v.last = Math.min(now, v.c0 + circTotal(v) * 1000); if (el - circTotal(v) < 5) { ring(); say('Circuit terminé. Bravo.'); } save(); if (here) render(); return; }
  const s = steps[p.n], left = Math.ceil(p.left);
  if (p.n !== circK) { const late = el - s.from, eau = S.set.eauR && EA.circuit(v, s, now); if (eau) { save(); goutteApres(); } if (late < 2) say((eau ? BOIS : '') + (s.k === 'work' ? `${exo(v.items[s.i].ex).name}. C’est parti.` : `${{ prep: 'Place-toi. Premier exercice', rest: 'Repos. Ensuite', pause: 'Pause. Ensuite' }[s.k]}, ${exo(v.items[s.i].ex).name}.`)); if (circK >= 0 && late < 2) { s.k === 'work' ? beep([1175], .4) : beep([660, 660]); buzz(s.k === 'work' ? 400 : [150, 100, 150]); } circK = p.n; circB = 0; if (here) render(); return; }
  left30('c' + v.c0 + p.n, left, s.dur); if (left <= 3 && left !== circB) { circB = left; beep([880]); }
  const t = $('#ct'); if (!t) return; t.textContent = clock(left); $('#cb').style.width = p.left / s.dur * 100 + '%'; const cl = $('#cl'); if (cl) cl.textContent = clock(circTotal(v) - el);
}
function vLive() {
  const v = S.live; if (v?.circ) return vCirc(v); if (!v) return empty('Aucune séance en cours', 'Choisis une séance pour commencer.', btn('choose', 'Choisir une séance', 'main')); DX.cale(v);
  const it = v.items[v.cur], headr = `<header class="top live">${ico('go', 'down', 'Réduire', 'data-to="aujourdhui"')}<h1>${esc(v.name)}<small id="el"></small></h1>${voiceB()}<button class="lk" data-a="finish">Terminer</button></header>`;
  if (!it) return headr + empty('Séance libre', 'Ajoute ton premier exercice pour démarrer.') + `<div class="dock">${btn('liveAdd', 'Ajouter un exercice', 'go')}</div>`;
  const e = exo(it.ex), t = e.type, last = L.historyOf(DX.logs(), it.ex, Infinity, L.varOf(it)).filter(h => !h.circ).at(-1), c = curSet(it), pc = v.pace && v.pace.n === v.cur;
  const w = n => it.sets.slice(0, n + 1).filter(s => !s.k).length, prev = it.sets.filter(s => s.ok && !s.k).at(-1), tg = { n: it.sets.filter(s => !s.k).length, lo: it.lo, hi: it.hi };
  // charge conseillée : d'après la série précédente, ou d'après la dernière séance avant la première série
  const rp = c < 0 || it.sets[c].k || prev || DX.lui(v) /* sa reprise à lui, on ne la connaît pas */ ? null : rpOf(it), sg = c < 0 || it.sets[c].k || rp ? null : prev ? it.sets[c].a === prev.a ? L.suggestNow(t, tg, prev, S.set.step) : null : L.suggest(t, tg, last, S.set.step), adv = sg && (['heavy', 'less'].includes(sg.why) ? it.sets[c].a > sg.a : it.sets[c].a < sg.a);
  const rpR = rp ? rpRow(it, e, rp, it.sets[c]) : '', rpQ = it.rp === undefined && rpR; // proposée avant la barre : on choisit sa charge, puis on charge les disques
  const asked = DX.tous(v).find(s => s.ask);
  const inp = (f, label, val) => `<div class="big${String(val).length > 4 ? ' lg' : String(val).length > 3 ? ' md' : ''}"><span>${label}</span><div>${ico('ls', 'minus', `${label} : moins`, `data-f="${f}" data-d="-1"`)}<input id="l${f}" data-i="ls" data-f="${f}" inputmode="decimal" value="${String(val).replace('.', ',')}" aria-label="${label}" autocomplete="off">${ico('ls', 'plus', `${label} : plus`, `data-f="${f}" data-d="1"`)}</div></div>`;
  const nx = v.items[v.cur + 1], all = DX.fini(v);
  return headr + HY.bande(v) + DX.bande(v, esc) + `<div class="segs">${v.items.map((i, n) => `<button data-a="jump" data-n="${n}" aria-label="${esc(exo(i.ex).name)}" ${n === v.cur ? 'aria-current="true"' : ''}><i><u style="width:${i.sets.filter(s => s.ok).length / (i.sets.length || 1) * 100}%"></u></i></button>`).join('')}</div>
    ${(g => g.length > 1 ? `<p class="sst">${ic('link')}Superset de ${g.length} exercices<button data-a="ssOff" data-n="${v.cur}" class="lk">Séparer</button></p>` : '')(L.groups(v.items).find(g => g.includes(it)))}<p class="nex"><span class="vh">Exercice </span>${v.cur + 1} sur ${v.items.length}${AD.entree(v)}${GE.entree()}</p><div class="ttl"><h2 class="${e.name.length > 26 ? 'lg' : ''}">${esc(e.name)}</h2>${ico('liveMenu', 'dots', 'Actions sur l’exercice')}</div>
    ${rpQ || ''}${e.bar && c >= 0 ? `<button class="brr" id="plates" data-a="barre">${platesTxt(it.ex, it.sets[c].a)}</button>` : ''}
    <div class="goal"><p>Objectif ${fmtTarget(t, it)}${e.uni ? ' par côté' : ''}${it.ss && nx ? `, puis ${esc(exo(nx.ex).name)}` : ''}</p><button class="lk" data-a="cue" aria-expanded="${cueOn}">Consigne ${ic(cueOn ? 'up' : 'down')}</button></div>
    ${it.ef ? `<button class="efl" data-a="effLive">${ic('body')}<span>${cap(L.effTxt(it.ef))}</span>${ic('right')}</button>` : ''}${cueOn ? `<p class="cue">${enName(e) ? `<span lang="en">${enName(e)}</span>` : ''}${esc(e.cue) || 'Pas de consigne pour cet exercice.'}</p>${G3.GESTES.has(it.ex) ? `<button class="adv" data-a="geste" data-id="${it.ex}"><span>Voir le geste en 3D</span>${ic('right')}</button>` : ''}` : ''}
    ${xs(it.ex).note && !DX.lui(v) ? `<button class="mynote" data-a="exNote">${ic('edit')}<span>${esc(xs(it.ex).note)}</span></button>` : ''}
    ${rpQ ? '' : rpR}${adv ? `<button class="adv" data-a="adv" data-v="${sg.a}" data-w="${sg.why}"><span>${WHY[sg.why]} ${nf(sg.a, 2)} kg</span>${ic('right')}</button>` : ''}
    ${rpQ ? '' /* une proposition à la fois : la reprise d'abord */ : EU.ligne(v, warmFor(it))}
    <div class="sth" aria-hidden="true"><span>Série</span><span>${last ? 'Dernière fois' : ''}</span><span>Aujourd’hui</span></div><ol class="sets">${it.sets.map((s, n) => `<li class="${s.ok ? 'ok' : ''} ${n === c ? 'cur' : ''}"><div class="ln1"><button class="no" data-a="warm" data-n="${n}" aria-label="${s.k ? 'Échauffement' : `Série ${w(n)}`}, changer le type">${s.k ? 'É' : w(n)}</button>
      <span class="was">${s.k ? 'Échauffement' : last?.work[w(n) - 1] ? `<span class="vh">Dernière fois : </span>${fmtSet(t, last.work[w(n) - 1])}` : ''}</span>${s.ok ? `<button class="val" data-a="redo" data-n="${n}" aria-label="${fmtSet(t, s)}, corriger">${s.r === undefined ? '' : `<span>marge ${s.r === 3 ? '3+' : s.r}</span>`}<b>${fmtSet(t, s)}</b></button>` : n === c ? `<b class="val"><span id="curv">${fmtSet(t, s)}</span></b>` : `<span class="val">${last?.work[w(n) - 1] && !s.k ? '·' : fmtSet(t, s)}</span>`}</div></li>`).join('')}</ol>
    <div class="two">${btn('setAdd', 'Ajouter une série', 'soft')}${it.sets.length > 1 ? btn('setDel', 'Enlever une série', 'soft') : ''}</div>
    <div class="dock ${v.restEnd ? 'rest' : ''}">${v.restEnd ? `<div class="rt"><b id="rest">${clock((v.restEnd - Date.now()) / 1000)}</b>${btn('rest', '−15', '', 'data-d="-15" aria-label="15 secondes de moins"')}${btn('rest', '+15', '', 'data-d="15" aria-label="15 secondes de plus"')}${btn('skip', 'Passer', 'go')}<i><u id="restbar"></u></i></div>` : ''}
      ${asked && (v.restEnd || all || asked.r === undefined) ? rirBar(asked, DX.celui(v, asked), DX.qui(v, asked)) : ''}
      ${pc ? '<div class="pace" aria-live="off"><b id="pph">Place-toi</b><strong id="pct">3</strong><span id="prp"></span></div>' : ''}${c >= 0 && !pc && !v.auto ? `<div class="bigs">${hasA(t) ? inp('a', L.labelA(t), it.sets[c].a) : ''}${inp('b', isSec(t) ? 'Secondes' : 'Répétitions', it.sets[c].b)}</div>` : ''}
      ${v.restEnd ? ''
      : c >= 0 && v.auto ? `${v.pace ? '' : '<p class="aut" id="hold">Prépare-toi</p>'}${v.side ? '<p class="sub cr">Deuxième côté</p>' : ''}<div class="duo">${btn('autoStop', 'Pause', 'soft')}${btn('valid', 'Passer à la suite', 'go')}</div>` : c >= 0 && timed(v) && !v.hold && !v.pace ? `<div class="duo">${btn('valid', 'Valider', 'soft')}${btn('autoGo', `${ic('play')}Enchaîner tout seul`, 'go')}</div>` : c >= 0 ? `<div class="duo">${AD.donne(v, it.sets[c])}${L.phases(it.ef).length ? btn('pace', pc ? 'Arrêter' : L.isIso(it.ef) ? 'Chrono' : 'Suivre le tempo', 'soft') : ''}${isSec(t) ? btn('hold', v.hold ? 'Arrêter <span id="hold">0 s</span>' : 'Chrono', 'soft') : ''}${btn('valid', DX.on(v) ? `Valider pour ${esc(AD.pour(v))}` : 'Valider la série', 'go')}</div>` : all ? v.fin ? `<div class="duo">${btn('finish', 'Terminer', 'soft')}${btn('finGo', `Lancer : ${L.CIRC[v.fin.circ.m].name}`, 'go')}</div>` : btn('finish', 'Voir le bilan', 'go') : btn('next', DX.attend(v) ? `Au tour de ${esc(DX.nom(v, 1 - v.duo.w))}` : 'Exercice suivant', 'go')}</div>`;
}
const barOf = id => xs(id).bar ?? S.set.bar;
const platesTxt = (id, w) => { const b = barOf(id), p = L.plates(w || b, b, S.set.plates);
  return barre(p.under ? [] : p.out, !b) + `<p>${!w ? `Barre de ${nf(b, 2)} kg comprise` : p.under ? `Moins que la barre (${nf(b, 2)} kg)` : `${p.out.length ? `${p.out.map(x => nf(x, 2)).join(' + ')} par côté` : 'Barre seule'}${p.left ? `, il manque ${nf(p.left, 2)} kg` : ''}`}${AD.ecart(id, w, b)}</p>`; };
const warmFor = it => { const e = exo(it.ex), s = it.sets[0]; return !s || e.type !== 'kg' || it.nowarm || it.sets.some(x => x.ok || x.k) || !['muscu', 'explo'].includes(e.cat) ? [] : L.warmup(s.a, e.bar ? barOf(it.ex) : 0, S.set.step); };
const noteSheet = id => () => head('Note et réglages') + `<label class="fld">Ma note sur ${esc(exo(id).name)}<textarea id="xnote" data-i="xnote" data-id="${id}" rows="3" placeholder="Siège cran 4, prise large">${esc(xs(id).note)}</textarea></label>
  ${exo(id).bar ? `<div class="fld">Poids de la barre${chips('exBar', String(barOf(id)), BARS)}</div>` : ''}<div class="bar">${btn('gearDone', 'Terminé', 'main')}</div>`;
const BARS = [['20', '20 kg'], ['15', '15 kg'], ['10', '10 kg'], ['8', '8 kg'], ['25', '25 kg'], ['0', 'Sans barre']];
const liveMenu = () => { const v = S.live, n = v.cur, e = exo(v.items[n].ex), lui = DX.lui(v), g = l => `<div class="lmn">${l.filter(Boolean).join('')}</div>`; return head(esc(e.name)) + g([btn('go', 'Fiche et progression', 'soft', `data-to="exo-${v.items[n].ex}"`), !lui && btn('exNote', e.bar ? 'Note et poids de la barre' : 'Ma note', 'soft'), btn('liveSwap', 'Remplacer', 'soft'), !lui && btn('gnLive', 'Ça me gêne quelque part', 'soft'), L.canEf(e.type) && btn('effLive', 'Type d’effort et tempo', 'soft'), n < v.items.length - 1 && btn('liveLater', 'Faire plus tard', 'soft'), btn('liveDel', 'Retirer de la séance', 'soft')]) +
  `<h3>La séance</h3>${g([btn('liveAdd', 'Ajouter un exercice', 'soft'), v.items.filter(i => curSet(i) >= 0).length > 1 && btn('ssNew', 'Créer un superset', 'soft', 'data-live="1"'), EU.menu(v), AD.menu(v)])}`; };
const finSheet = () => { const ss = DX.miens(S.live), left = ss.filter(s => !s.ok && !s.re).length, ok = ss.length - left; return head('Terminer la séance ?') + `<p class="sub">${ok ? `${pl(ok, 'série validée', 'séries validées')}${left ? `, ${pl(left, 'non faite', 'non faites')}` : ''}.` : 'Aucune série validée pour l’instant.'}${AD.reste(S.live, ok)}</p><div class="stack">${S.live.fin && ok ? btn('finGo', 'Passer au circuit de fin', 'main') : ''}${ok ? btn('finishOk', 'Terminer la séance', S.live.fin ? 'soft' : 'main') : ''}${btn('close', 'Continuer', 'soft')}${btn('abandon', 'Abandonner sans enregistrer', 'soft')}</div>`; };
let gardeT = 0;
function finish() {
  const v = S.live, now = Date.now(), end = v.last && now - v.last > 12e5 ? v.last : now; DX.moi(v); // à deux : seules mes séries vont dans le journal
  const items = v.items.map(i => ({ ex: i.ex, sets: i.sets.filter(s => (s.ok || s.re) && s.b).map(s => ({ a: hasA(exo(i.ex).type) ? s.a : 0, b: s.b, ...(s.k && { k: 'w' }), ...(s.r !== undefined && { r: s.r }) })), ...(i.ef && { ef: i.ef }), ...(i.c && { c: 1 }) })).filter(i => i.sets.length);
  if (!items.length) return open(finSheet);
  const l = { id: v.id, tpl: v.tpl || '', name: v.name, ...(v.circ && (v.main ? { fin: v.circ } : { circ: v.circ })), t: v.start, min: Math.max(1, Math.round((end - v.start) / 6e4)), feel: 0, note: '', items };
  S.logs.push(l); DX.garde(v, l);
  if (!l.circ) v.items.filter(i => !i.c && !i.part /* remplacé en route : son nombre de séries ne dit rien */ && i.sets.some(s => s.ok && !s.k)).forEach(i => keepDef({ ...i, sets: i.sets.filter(s => !s.k).length }));
  const p = S.plan.find(x => x.id === v.plan) || S.plan.find(x => x.tpl === v.tpl && x.date === dkey(v.start) && !x.log);
  if (p) p.log = l.id;
  const g = KE.changements(v, tpl(v.tpl), exo, x => hits(exo(x), S.gene).length > 0); if (g) S.garde = { l: l.id, t: v.tpl, ...g }; else delete S.garde;
  S.live = null; save(); close(); edit = false; FI.debut('l-' + l.id); location.replace('#fin-l-' + l.id);
}

// ---------- Bilan
let edit = false;
const feelBar = (a, v, d = '') => `<div class="feel" role="group" aria-label="Ressenti">${FEEL.map((f, i) => `<button data-a="${a}" data-v="${i + 1}" ${d} aria-pressed="${v === i + 1}">${f}</button>`).join('')}</div>`;
const FEEL = ['Facile', 'Correct', 'Soutenu', 'Dur', 'Épuisant'];
const goalBox = l => S.goals.filter(g => { const st = goalNow(g); return st.st === 'done' && st.on === dkey(l.t) && (g.kind === 'meas' ? l.items.some(i => i.ex === TESTS.find(q => q.k === g.key)?.ex) : l.items.some(i => i.ex === g.key)); }).map(g => `<section class="recs"><h2>Objectif atteint</h2><p><b>${esc(goalName(g))}</b> : ${goalVal(g, g.v)}</p></section>`).join('');
// ---------- Fin de séance : voir fin.js. ref : l-… (muscu, circuit) ou e-… (séance guidée)
let finV = { ref: '', th: {}, n: 0 };
// Ce qui a été soulevé d'abord, les estimations ensuite
const finRec = (ref, x) => ref[0] === 'l' ? (l => [...l.filter(r => !/^(e1|bw1)$/.test(r.m)), ...l.filter(r => /^(e1|bw1)$/.test(r.m))])(L.recordsIn(S.logs, x, exo)).map(r => ({ ex: r.ex, n: esc(exo(r.ex).name), m: L.METRICS[r.m].name, de: r.from, a: r.to, f: v => vm(r.m, v) })) : (s => BI.beaten(spEvs(s.id), x, s).map(b => ({ n: b.name, m: '', de: b.from.v, a: b.v, f: v => v === b.from.v ? recV(b.from, s) : b.u === 'gr' ? recV(b, s) : recV({ ...b, v }, s) })))(evSp(x));
function vFin(ref = '') {
  const x = /^[le]-/.test(ref) && phOf(ref); if (!x) return S.run ? empty('Séance non enregistrée', 'Elle est toujours là, tu peux l’enregistrer.', btn('go', 'Reprendre', 'main', 'data-to="guide"')) : gone('historique');
  const l = ref[0] === 'l', o = shObj(ref), date = l ? dkey(x.t) : x.date, rec = finRec(ref, x), rx = new Set(rec.map(r => r.ex)), bl = new Set(l ? x.items.filter(i => i.sets.some(s => !s.k)).flatMap((i, n) => rx.has(i.ex) ? [n] : []) : []), n = acts().filter(a => a.date >= monday(date) && a.date <= date).length, fg = facts(l ? { l: x, min: x.min } : { e: { ...x, feel: 0 }, min: x.min }), gd = l ? KE.bloc(S.garde, x.id, tpl(x.tpl), { nom: i => esc(exo(i).name), pl }) : '', duo = l ? AD.carte(x) : '';
  if (finV.ref !== ref) finV = { ref, th: {}, n: 0 }; charts.push(() => { FI.joue(main, ref, rec); finTh(); });
  return top(esc(o.title), ico('go', 'x', 'Fermer', 'data-to="aujourdhui"')) + `<p class="sub">${cap(fdate(date))}, ${n < 2 ? 'première activité de la semaine' : `${n}<sup>e</sup> activité de la semaine`}</p>` + FI.cadre(ref, `${FI.dessin(o, bl, FI.faites(ref))}<section class="figs f3">${fg.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</section>${FI.records(rec, gd ? 2 : 4)}${l ? goalBox(x) : ''}${gd}`) +
    `<section class="finf"><h2>Ressenti</h2>${feelBar('finF', x.feel, `data-ref="${ref}"`)}</section>${duo}${gd || duo ? '' : RQ.garder(ref) /* une question à la fois */}
    <section class="fins"><h2>Partager en image</h2><div class="ims ${imP().fmt}" role="group" aria-label="Choisir un style">${Object.entries(PT.STYLES).map(([k, [nm]]) => `<button data-a="finS" data-v="${k}" data-ref="${ref}"><span class="${k === 'colle' ? 'dam' : ''}"><img data-fi="${k}" ${finV.th[k] ? `src="${finV.th[k]}"` : ''} alt=""></span>${nm}</button>`).join('')}</div></section>
    ${l ? btn('go', 'Voir le détail', 'soft', `data-to="bilan-${x.id}"`) : btn('ev', 'Voir le détail', 'soft', `data-id="${x.id}"`)}`;
}
// Les vignettes attendent la fin de l'animation, pour ne pas la faire saccader
async function finTh(force) {
  const me = finV; if (!force && (me.n || Object.keys(me.th).length === Object.keys(PT.STYLES).length)) return; const n = ++me.n, ok = () => finV === me && me.n === n && route()[0] === 'fin', x = phOf(me.ref);
  try {
    while (FI.age(me.ref) >= 0 && FI.age(me.ref) < 2200) { await new Promise(r => setTimeout(r, 200)); if (!ok()) return; }
    const o = { ...shObj(me.ref), parts: [] }, u = x.ph?.[0] && await PH.url(x.ph[0]), photo = u ? await PH.image(u) : null;
    for (const k of Object.keys(PT.STYLES)) { await new Promise(r => setTimeout(r, 40)); if (!ok()) return; const v = await PT.vignette(o, { s: k, fmt: imP().fmt, c: imC(k), det: true, hero: 0, cad: .5, photo }); if (!ok()) return; me.th[k] = v; const i = main.querySelector(`[data-fi="${k}"]`); if (i) i.src = v; }
  } catch {} finally { if (me.n === n) me.n = 0; }
}
function vLog(id) {
  const l = S.logs.find(x => x.id === id); if (!l) return gone('progres');
  const rec = L.recordsIn(S.logs, l, exo), vol = L.volume(l, exo);
  const fig = [[L.dur(l.min), 'Durée'], [nf(L.countSets(l), 0), L.countSets(l) < 2 ? 'Série' : 'Séries'], vol ? [`${nf(vol, 0)}<small> kg</small>`, 'Volume soulevé'] : [nf(l.items.length, 0), l.items.length < 2 ? 'Exercice' : 'Exercices']];
  return top(esc(l.name), ico('edlog', edit ? 'check' : 'edit', edit ? 'Terminer la correction' : 'Corriger') + ico('logMenu', 'dots', 'Plus d’actions', `data-id="${id}"`), 'hist') +
    `<p class="sub">${cap(fdate(dkey(l.t), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}${l.circ ? ` · ${circTxt(l.circ)}` : l.fin ? ` · puis ${circTxt(l.fin)}` : ''}</p>
    ${edit ? `<div class="two"><label class="fld">Date<input type="date" id="ldate" data-c="ldate" value="${dkey(l.t)}"></label><label class="fld">Durée (min)<input id="lmin" inputmode="numeric" data-i="lmin" value="${Math.round(l.min)}"></label></div>` : `<section class="figs f3">${fig.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</section>`}
    ${goalBox(l)}${recBox(rec)}
    <section><h2>Exercices</h2><ul class="res">${l.items.map((i, n) => { const e = exo(i.ex), v = L.varOf(i), prev = L.historyOf(S.logs, i.ex, l.t, v).filter(h => h.circ === !!(l.circ || i.c)).at(-1), work = i.sets.filter(s => !s.k);
      const bw = L.bodyAt(l.t), m = (v ? ['max', 'lest', 'reps'].filter(m => m !== (e.type === 'kg' ? 'lest' : 'max')) : L.metricsOf(e.type, e.bw)).find(m => L.METRICS[m].f(work, bw) > 0), pv = prev && m ? L.METRICS[m].f(prev.work, L.bodyAt(prev.t)) : 0, d = pv ? L.METRICS[m].f(work, bw) - pv : 0;
      const rs = work.map(s => s.r).filter(x => x !== undefined);
      return `<li><button data-a="go" data-to="exo-${i.ex}"><b>${esc(e.name)}${i.c ? ' <em>Circuit</em>' : ''}${i.ef ? `<small class="eft">${cap(L.effTxt(i.ef))}</small>` : ''}</b>${ic('right')}</button>${edit ? i.sets.map((s, k) => `<div class="edr"><span>${s.k ? 'É' : k + 1}</span>${hasA(e.type) ? `<label><input id="e${n}-${k}a" inputmode="decimal" data-i="eds" data-n="${n}" data-k="${k}" data-f="a" value="${String(s.a).replace('.', ',')}" aria-label="${L.labelA(e.type)}">${L.unitA(e.type)}</label>` : ''}<label><input id="e${n}-${k}b" inputmode="decimal" data-i="eds" data-n="${n}" data-k="${k}" data-f="b" value="${String(s.b).replace('.', ',')}" aria-label="${isSec(e.type) ? 'Secondes' : 'Répétitions'}">${isSec(e.type) ? 's' : 'reps'}</label>${ico('eddel', 'trash', 'Supprimer la série', `data-n="${n}" data-k="${k}"`)}</div>`).join('') + btn('edadd', `${ic('plus')}Ajouter une série`, 'mini', `data-n="${n}"`) : `<p>${i.sets.map(s => `<span class="${s.k ? 'w' : ''}">${fmtSet(e.type, s)}</span>`).join('')}</p>${m ? `<small>${!prev || !pv ? 'Première fois' : Math.abs(d) < (L.METRICS[m].d === 2 ? .005 : .05) ? `${L.METRICS[m].name} identique à la fois précédente` : `${L.METRICS[m].name} : ${d > 0 ? '+' : '−'}${vm(m, Math.abs(d))} depuis la fois précédente`}</small>` : ''}${rs.length ? `<small>Marge moyenne : ${nf(rs.reduce((a, b) => a + b, 0) / rs.length)} reps</small>` : ''}`}</li>`; }).join('')}</ul>${edit ? btn('edex', 'Ajouter un exercice oublié', 'soft') : ''}</section>
    <section><h2>Ressenti</h2>${feelBar('feel', l.feel)}
    <label class="fld">Note<textarea id="note" data-i="note" rows="3" placeholder="Sommeil, douleur, sensations">${esc(l.note)}</textarea></label></section>
    <section class="pan"><h2>Photos</h2>${phBox('l-' + id, l.ph)}</section>${tpl(l.tpl)?.items.length && !edit ? btn('start', `${ic('play')}Refaire cette séance`, 'soft', `data-id="${l.tpl}"`) : ''}${btn('shAct', `${ic('share')}Partager en image`, 'soft', `data-ref="l-${id}"`)}${AD.carte(l)}`;
}

// ---------- Progrès
let range = '90', wm = 'n', ptab = 'tout', sm = 'km';
const RANGES = [['30', '30 jours'], ['90', '3 mois'], ['365', '1 an'], ['0', 'Tout']];
const nWeeks = first => { const k = monday(today()), a = Math.round((kdate(k) - kdate(monday(first))) / 6048e5) + 1; return Math.max(4, Math.min(52, range === '0' ? a : Math.ceil(range / 7))); };
const factRows = (l, t = 'Repères') => { const x = l.filter(Boolean); return x.length ? `<section class="pan"><h2>${t}</h2><ul class="fr">${x.map(([n, v, sub, a, d]) => `<li>${a ? `<button data-a="${a}" ${d}>` : '<div>'}<span>${n}</span><b>${v}</b>${sub ? `<span class="fs">${sub}</span>` : ''}${a ? `${ic('right')}</button>` : '</div>'}</li>`).join('')}</ul></section>` : ''; };
function vProg() {
  const ids = ['tout', ...rang(1).filter(x => x !== 'muscu' || !sansGym())]; if (!ids.includes(ptab)) ptab = 'tout';
  const h = top('Progrès', meBtn()) + demoBar() + (!acts().length && ptab === 'tout' ? '' : `<div class="chips scroll ico">${ids.map(id => `<button data-a="ptab" data-v="${id}" aria-pressed="${id === ptab}">${id === 'tout' ? '' : chip(id, 'xs')}${id === 'tout' ? 'Tout' : esc(spName(id))}</button>`).join('')}</div>`);
  return h + (ptab === 'tout' ? pAll() : ptab === 'muscu' ? pGym() : vSport(spOf(ptab)));
}
// Tous les sports ensemble, sur la seule mesure qu'ils partagent : le temps
function pAll() {
  const as = acts(); if (!as.length) return `<section class="now1 frst"><h2 class="lg">Tout commence à ta première séance</h2><p>Rien à régler : cette page se remplit toute seule.</p></section><ul class="soon">${[['Dès la 1re', 'Ton temps et tes records', 'Sport par sport'], ['Dès la 1re en muscu', 'Tes muscles travaillés', 'Sur le personnage 3D'], ['En 2 semaines', 'Ta régularité', 'Les semaines d’affilée'], ['En 4 semaines', 'Ta forme et ta fatigue', 'Tous sports confondus']].map(([a, b, c]) => `<li><span>${a}</span><span><b>${b}</b><span>${c}</span></span></li>`).join('')}</ul>${btn('add', 'Commencer ou noter', 'main')}${btn('sorImp', 'Importer mon historique', 'soft')}${demoLk()}`;
  const k = monday(today()), n = nWeeks(as.at(-1).date), from = addDays(k, (1 - n) * 7), ids = ['muscu', ...allSp().map(s => s.id)], inn = as.filter(a => range === '0' || a.date >= from), min = l => l.reduce((x, a) => x + a.min, 0);
  const wks = Array.from({ length: n }, (_, i) => { const a = addDays(from, i * 7), b = addDays(a, 7), l = as.filter(x => x.date >= a && x.date < b); return { t: +kdate(a), parts: ids.map(id => [col(id), min(l.filter(x => x.sp === id))]) }; });
  const full = as.filter(a => a.date < k), w4 = min(full.filter(a => a.date >= addDays(k, -28))) / 4, p4 = min(full.filter(a => a.date >= addDays(k, -56) && a.date < addDays(k, -28))) / 4, avg = n > 1 ? min(inn.filter(a => a.date >= from && a.date < k)) / (n - 1) : 0, st = BI.weekRuns(as.map(a => a.date), today(), PO.spare), d = p4 ? (w4 / p4 - 1) * 100 : 0;
  charts.push(() => C.stack($('#ca'), wks, v => v ? L.dur(v) : '0 min', avg));
  const fa = faster(today())[0];
  return `<section class="pan"><h2 class="vh">Temps d’entraînement</h2><div class="lead"><b>${L.dur(avg || min(inn))}</b><span>${avg ? 'par semaine en moyenne' : 'cette semaine'}</span></div>${p4 && w4 ? `<p class="sub">${Math.abs(d) < 5 ? 'Stable sur les 4 dernières semaines' : `${nf(Math.abs(d), 0)} % de ${d > 0 ? 'plus' : 'moins'} ces 4 dernières semaines`}</p>` : ''}<div class="chart" id="ca"></div>${seg('range', range, RANGES)}</section>
    ${weekPanel(today())}${doors()}${fa ? `<section class="pan"><h2 class="vh">À retenir</h2><ul>${noteRow(fa)}</ul></section>` : ''}
    <section class="pan"><h2>Régularité</h2>${st.best > 1 ? `<div class="lead"><b>${pl(st.cur, 'semaine')}</b><span>d’affilée, record ${st.best}</span></div>` : ''}${MZ.apercu()}</section>
    <ul class="rows"><li><button data-a="go" data-to="objectifs"><b>Objectifs et défis</b><span>${obN()}</span>${ic('right')}</button></li><li><button data-a="go" data-to="eau"><b>Hydratation</b><span>${HY.ligne()}</span>${ic('right')}</button></li><li><button data-a="go" data-to="semaine-${k}"><b>Tes bilans</b><span>Semaine, mois et année</span>${ic('right')}</button></li></ul>`;
}
// ---------- Muscles travaillés : sept derniers jours sur le personnage, muscles négligés sur quatre semaines (js/muscles.js)
let muAll = false;
const muB = () => MU.bilan(acts(), today(), exo), muN = v => nf(v, v % 1 ? 1 : 0), muS = n => `${muN(n)} ${n < 2 ? 'série' : 'séries'}`, muList = l => l.map((m, i) => i ? low(m.nom) : m.nom).join(l.length === 2 ? ' et ' : ', ');
// Les quatre portes de Progrès : un chiffre ou un mot chacune, le détail derrière
const obN = () => { const o = S.obj.length + S.goals.length, d = S.defis.filter(x => !dOver(x)).length; return [o && pl(o, 'objectif'), d && `${pl(d, 'défi')} en cours`].filter(Boolean).join(', ') || 'Un rythme, une charge à atteindre, un ami à battre'; };
const lastRec = () => { for (const a of acts().slice(0, 25)) { if (a.l) { const r = L.recordsIn(S.logs, a.l, exo)[0]; if (r) { const e = exo(r.ex), p = exPeaks(e.cat).find(x => x.d === `data-to="exo-${e.id}"` && x.t === a.l.t); return [p ? p.v : vm(r.m, r.to), `${esc(e.name)}, ${!p && r.m === 'e1' ? '1RM estimé, ' : ''}${dshort(a.date)}`]; } } else { const s = spOf(a.sp), b = BI.beaten(spEvs(a.sp), a.e, s)[0]; if (b) return [recV(b, s), `${esc(s.name)}, ${dshort(a.date)}`]; } } return ['Aucun', 'Ils se remplissent tout seuls']; };
function doors() {
  const b = muB(), top3 = [...b.tous].sort((x, y) => y.n - x.n)[0], p = measPts(TQ('poids')), w = p.at(-1), m = p.length > 1 && since(p, 28), f = FU.door();
  const mu = b.neg.length ? [b.neg[0].nom, b.neg.length > 1 ? `et ${b.neg.length - 1} de plus à renforcer` : 'à renforcer'] : b.vide ? ['Repos', 'rien sur 7 jours'] : [top3.nom, 'le plus travaillé'];
  return `<ul class="doors">${[['forme', 'Forme', ...f], ['muscles', 'Muscles', ...mu], ['records', 'Records', ...lastRec()], ['corps', 'Corps', w ? `${nf(w.v, 1)} kg` : 'Ton poids', w ? m !== null && m !== false ? `${diffTxt(TQ('poids'), m)} en 4 semaines` : `le ${dshort(w.d)}` : 'et tes mensurations']].map(([to, n, v, s]) => `<li><button class="door" data-a="go" data-to="${to}"><small>${n}</small><b>${v}</b><span>${s}</span></button></li>`).join('')}</ul>`;
}
const vObj = () => top('Objectifs et défis', '', 'hist~progres') + goalRows() + defiSec();
function vMus() {
  const b = muB(), l = b.tous.filter(m => m.n >= .5).sort((x, y) => y.n - x.n), mx = Math.max(MU.BIEN, l[0]?.n || 0), neg = b.neg.map(m => m.id);
  charts.push(() => PA.apres(() => C3.monter($('.mu3'), MU.IDS, Object.fromEntries(b.tous.map(m => [m.id, [0, .42, .62, 1][MU.niveau(m.n)]])), neg)));
  return top('Muscles travaillés', '', 'hist') + demoBar() + `<p class="sub">Tes 7 derniers jours.</p>
    <div class="mu3" role="img" aria-label="Personnage de face et de dos. ${b.vide ? 'Aucun muscle sollicité.' : `Les plus sollicités : ${low(muList(l.slice(0, 3)))}.`}${neg.length ? ` Négligés : ${low(muList(b.neg))}.` : ''}"><p>Chargement…</p><canvas></canvas><canvas></canvas></div>
    <p class="mucl"><span>Peu</span><i></i><span>Beaucoup</span>${neg.length ? '<b>Négligé</b>' : ''}</p>
    ${neg.length ? `<section class="pan"><h2>À renforcer</h2><p class="sub">Moins de ${MU.PEU} séries par semaine ${b.sems < 4 ? 'depuis tes débuts' : 'sur les 4 dernières'}.</p><ul>${b.neg.map(m => `<li class="ag"><button data-a="muO" data-v="${m.id}"><span><b>${m.nom}</b><span>${m.moy < .5 ? 'Presque rien' : `${muN(Math.round(m.moy * 2) / 2)} par semaine`}</span></span>${ic('right')}</button></li>`).join('')}</ul></section>` : ''}
    ${l.length ? `<section class="pan"><h2>Séries par muscle</h2><ul class="hb mul">${l.slice(0, muAll ? 99 : 6).map(m => `<li><button data-a="muO" data-v="${m.id}"><span>${m.nom}</span><i><u style="width:${m.s / mx * 100}%"></u><u class="es" style="width:${m.e / mx * 100}%"></u></i><b>${m.e ? '≈ ' : ''}${muN(Math.round(m.n * 2) / 2)}</b></button></li>`).join('')}</ul>${b.estime ? '<p class="sub mues">Estimé d’après tes autres sports</p>' : ''}${l.length > 6 && !muAll ? btn('muAll', 'Voir tous les muscles', 'soft') : ''}</section>` : `<section class="pan"><p class="sub">Rien de noté sur ces 7 jours.</p>${btn('add', 'Noter une activité', 'soft')}</section>`}
    <button class="lk in" data-a="muHow">Comment c’est calculé</button>`;
}
const muSheet = id => () => {
  const m = muB().tous.find(x => x.id === id), done = {}, from = addDays(today(), -6); acts().filter(a => a.l && a.date >= from).forEach(a => a.l.items.forEach(i => { const e = exo(i.ex), x = MU.musclesOf(e), k = x.fort.includes(id) ? 1 : x.aide.includes(id) ? MU.PART : 0; if (k && e.cat !== 'mob') done[i.ex] = (done[i.ex] || 0) + k * i.sets.filter(s => !s.k).length; }));
  const d = Object.entries(done).filter(x => x[1]).sort((a, b) => b[1] - a[1]), use = exUse(), ideas = MU.exosPour(id, store.allExos().filter(e => hasGear(e) && !GU.mark(e) && !done[e.id] && ['muscu', 'cali', 'prev'].includes(e.cat))).sort((a, b) => (use[b.id] || 0) - (use[a.id] || 0)).slice(0, 4), row = (e, t) => `<li><button data-a="go" data-to="exo-${e.id}"><b>${esc(e.name)}</b><span>${t}</span>${ic('right')}</button></li>`;
  return head(m.nom) + `<p class="sub">${m.n >= .5 ? `${m.e ? 'Environ ' : ''}${muS(Math.round(m.n * 2) / 2)} sur 7 jours${m.e ? `, dont ${muN(Math.round(m.e * 2) / 2)} estimées d’après tes autres sports` : ''}.` : 'Rien sur les 7 derniers jours.'}</p>${d.length ? `<h3>Ce qui l’a travaillé</h3><ul class="rows">${d.slice(0, 3).map(([x, n]) => row(exo(x), muS(n))).join('')}</ul>` : ''}${ideas.length && m.n < MU.BIEN ? `<h3>Pour le renforcer</h3><ul class="rows">${ideas.map(e => row(e, esc(e.group))).join('')}</ul>` : ''}`;
};
const exUse = () => { const n = {}; S.logs.forEach(l => l.items.forEach(i => { n[i.ex] = (n[i.ex] || 0) + 1; })); return n; };
const muHow = () => { const x = muB().inconnus.map(spName); return head('Comment c’est calculé') + `<p><b>Muscu.</b> Chaque série compte 1 pour les muscles principaux de l’exercice et 0,5 pour ceux qui aident. L’échauffement et les étirements ne comptent pas.</p><p><b>Repères.</b> Peu : moins de ${MU.PEU} séries par semaine. Beaucoup : ${MU.BIEN} ou plus. Ils viennent d’études sur la prise de muscle, pas d’une règle à suivre.</p><p><b>Autres sports.</b> C’est une estimation : l’appli convertit ta durée en séries, avec un barème fixe par sport, jusqu’à 2 heures par sortie. L’intensité n’est pas prise en compte.</p><p><b>Négligé.</b> Moins de ${MU.PEU} séries par semaine en moyenne sur 4 semaines. Il faut au moins 2 semaines d’historique.</p>${x.length ? `<p>Pas compté, faute de barème : ${esc(x.join(', '))}.</p>` : ''}<p class="sub">Ce n’est pas un avis médical.</p>`; };
let recAll = false;
function pGym() {
  if (!S.logs.length) return empty('Pas encore de séance', 'Tes courbes, tes records et ton volume apparaîtront ici dès ta première séance.', btn('choose', 'Choisir une séance', 'main') + btn('demo', 'Voir avec des données d’exemple', 'soft')) + compSec('muscu');
  const from = range === '0' ? 0 : +kdate(addDays(today(), -range)), logs = S.logs.filter(l => l.t >= from), k = monday(today()), nW = nWeeks(dkey(Math.min(...S.logs.map(l => l.t))));
  const vals = { n: ls => ls.length, min: ls => ls.reduce((n, l) => n + l.min, 0), vol: ls => ls.reduce((n, l) => n + L.volume(l, exo), 0), load: () => 0 };
  const fm = { n: v => pl(v, 'séance'), min: v => v ? L.dur(v) : '0 min', vol: v => `${nf(v, 0)} kg`, load: v => nf(v, 0) };
  const wks = Array.from({ length: nW }, (_, i) => { const a = addDays(k, (i - nW + 1) * 7), b = addDays(a, 7); if (wm === 'load') return { t: +kdate(a), v: L.weekLoad(S.logs, [], a).gym }; return { t: +kdate(a), v: vals[wm](S.logs.filter(l => { const d = dkey(l.t); return d >= a && d < b; })) }; });
  charts.push(() => C.bars($('#cw'), wks, fm[wm]));
  const recs = logs.reduce((n, l) => n + L.recordsIn(S.logs, l, exo).length, 0), grp = {}; logs.forEach(l => l.items.forEach(i => { const g = exo(i.ex).group; grp[g] = (grp[g] || 0) + i.sets.filter(s => !s.k).length; }));
  const gs = Object.entries(grp).sort((a, b) => b[1] - a[1]), gm = gs[0]?.[1], exs = topEx(logs), w = Math.max(1, Math.min(range === '0' ? 1e4 : nW, (Date.now() - Math.min(...logs.map(l => l.t), Date.now())) / 6048e5));
  return seg('range', range, RANGES) + `<section class="pan c0"><h2>Volume</h2><div class="lead"><b>${pl(logs.length, 'séance')}</b><span>${L.dur(vals.min(logs) || 0)} au total, ${pl(recs, 'record battu', 'records battus')}</span></div><div class="chart" id="cw"></div>${seg('wm', wm, [['n', 'Séances'], ['min', 'Durée'], ['vol', 'Kilos'], ['load', 'Charge']])}${wm === 'load' ? '<p class="sub">Durée en minutes multipliée par l’effort ressenti sur 10.</p>' : ''}</section>
    ${(l => l.length ? `<section class="pan"><h2>Records</h2><p class="sub">Tes meilleures performances, depuis le début.</p><ul class="prs">${l.slice(0, recAll ? 999 : 6).map(tile).join('')}</ul>${l.length > 6 && !recAll ? btn('recAll', `Voir les ${l.length} records`, 'soft') : ''}</section>` : '')(['muscu', 'cali', 'explo'].flatMap(exPeaks))}
    ${exs.length ? `<section class="pan"><h2>Exercices les plus faits</h2><p class="sub">Dernière séance, et évolution sur la période.</p><ul class="rows">${exs.slice(0, exAll ? 99 : 6).map(exProg).join('')}</ul>${exs.length > 6 && !exAll ? btn('exAll', `Voir les ${exs.length} exercices`, 'soft') : ''}</section>` : ''}
    ${gs.length ? `<section class="pan"><h2>Séries par semaine et par zone</h2><ul class="hb">${gs.map(([g, n]) => `<li><span>${esc(g)}</span><i><u style="width:${n / gm * 100}%"></u></i><b>${nf(n / w, 1)}</b></li>`).join('')}</ul></section>` : ''}${compSec('muscu')}${goalRows('muscu')}`;
}
let exAll = false;
// Compétitions d'un sport, ou de tous : podiums, meilleure place, derniers résultats
let coAll = false;
const comps = id => S.events.filter(e => e.kind === 'match' && L.evDone(e) && (!id || (e.sp || 'volley') === id) && !CO.duel(evSp(e), e)).sort((a, b) => a.date < b.date ? 1 : -1).map(e => ({ ...e, ...CO.old(e) }));
const compSec = (id, l = comps(id)) => { if (!l.length) return ''; const r = CO.recap(l); return `<section class="pan"><h2>${id ? CO.many(CO.duel(spOf(id)) ? 'Tournoi' : spOf(id).g) : 'Compétitions'}</h2><div class="figs f3"><div><b>${r.n}</b><span>au total</span></div>${r.best ? `<div><b>${r.pod}</b><span>${r.pod < 2 ? 'podium' : 'podiums'}</span></div><div><b>${CO.nth(r.best.rk)}</b><span>${r.best.of ? `sur ${nf(r.best.of, 0)}, ` : ''}meilleure place</span></div>` : ''}</div><ul class="rows">${l.slice(0, coAll ? 999 : 5).map(e => { const s = evSp(e), v = e.km ? clock(Math.round(e.min * 60)) : e.gr; return `<li><button data-a="ev" data-id="${e.id}"><b>${esc(e.opp || evTitle(e))}</b><span>${esc([dshort(e.date), !id && s.name, e.km && L.fmtKm(s, e.km), e.cat, e.rk && v].filter(Boolean).join(' · '))}</span><em class="${e.rk && e.rk <= 3 ? '' : 'pc'}">${esc(e.rk ? CO.nth(e.rk) : v || e.res || '')}</em></button></li>`; }).join('')}</ul>${l.length > 5 && !coAll ? btn('coAll', `Voir les ${l.length}`, 'soft') : ''}</section>`; };
// ---------- Un sport : volume, allure, repères, dernières activités
function vSport(s) {
  const id = s.id, all = S.events.filter(e => (e.sp || 'volley') === id && L.evDone(e)).sort((a, b) => a.date + (a.h || '') < b.date + (b.h || '') ? 1 : -1), from = range === '0' ? '' : addDays(today(), -range), es = all.filter(e => e.date >= from), isD = s.k === 'dist', word = isD ? ['sortie', 'sorties'] : ['séance', 'séances'];
  const add = `<div class="two">${btn('log', isD ? 'Noter une sortie' : 'Noter une séance', 'main', `data-v="${id}"`)}${isD ? btn('sorImp', 'Importer', 'soft') : btn('spSea', 'Saison', 'soft')}</div>`;
  if (!all.length) return empty(esc(s.name), isD ? 'Note ta première sortie, ou importe tout ton historique depuis Strava ou ta montre.' : 'Tes entraînements et tes résultats apparaîtront ici.') + add;
  const m = isD ? sm : sm === 'km' ? 'n' : sm, nW = nWeeks(all.at(-1).date), V1 = { km: x => sum(x, 'km'), min: x => sum(x, 'min'), n: x => x.length }, fm = { km: v => L.somKm(s, v), min: v => v ? L.dur(v) : '0 min', n: v => pl(v, ...word) };
  charts.push(() => C.bars($('#cs'), weeksOf(all, nW, V1[m]), fm[m]));
  const kms = es.filter(e => e.km && e.min), fast = kms.filter(e => e.km >= (s.m ? .2 : s.pace === 'km' ? 3 : 1)).sort((a, b) => b.km / b.min - a.km / a.min)[0], day = e => dshort(e.date), ev = e => ['ev', `data-id="${e.id}"`];
  const px = [...kms].reverse(), pv = e => s.pace === 'h' ? e.km / e.min * 60 : s.pace === '100' ? e.min / e.km / 10 : e.min / e.km;
  if (px.length > 2) charts.push(() => C.line($('#cp'), px.map(e => ({ t: +kdate(e.date), v: pv(e) })), s.pace === 'h' ? 'km/h' : s.pace === '100' ? '/100 m' : '/km', 1, null, s.pace === 'h' ? {} : { inv: true, f: v => clock(v * 60) }));
  const ms = es.filter(e => e.kind === 'match' && CO.duel(s, e)), sc = ms.filter(e => L.won(e.res) !== null), w = sc.filter(e => L.won(e.res) > 0).length, feel = es.filter(e => e.feel), wr = BI.weekRuns(all.map(e => e.date), today(), PO.spare), wk = Math.max(1, Math.min(range === '0' ? 1e4 : nW, (kdate(today()) - kdate(es.at(-1)?.date || today())) / 6048e5));
  return seg('range', range, RANGES) + `<section class="pan c${spN(id)}"><h2>Volume</h2><div class="lead"><b>${isD ? L.somKm(s, sum(es, 'km')) : pl(es.length, ...word)}</b><span>${isD ? `${pl(es.length, ...word)}, ` : ''}${L.dur(sum(es, 'min') || 0)}</span></div><div class="chart" id="cs"></div>${seg('sm', m, [...(isD ? [['km', 'Distance']] : []), ['min', 'Durée'], ['n', isD ? 'Sorties' : 'Séances']])}</section>
    ${px.length > 2 ? `<section class="pan c${spN(id)}"><h2>${s.pace === 'h' ? 'Vitesse' : 'Allure'} à chaque sortie</h2><p class="sub">${s.pace === 'h' ? 'Plus haut veut dire plus rapide.' : 'Vers le haut, tu vas plus vite.'}</p><div class="chart" id="cp"></div></section>` : ''}
    ${sc.length ? `<section class="pan"><h2>Résultats</h2><div class="lead"><b>${w} sur ${sc.length}</b><span>${w < 2 ? 'victoire' : 'victoires'}</span></div><ul class="frm">${sc.slice(0, 8).reverse().map(e => { const r = L.won(e.res); return `<li><button data-a="ev" data-id="${e.id}"><i class="${r > 0 ? 'w' : ''}">${r > 0 ? 'V' : r < 0 ? 'D' : 'N'}</i><span>${/\d/.test(e.res) ? esc(e.res) : ''}</span></button></li>`; }).join('')}</ul></section>` : ''}
    ${compSec(id)}
    ${(l => { if (!l.length) return ''; const z = l.map(e => H8.zones(e.hr, fcMax())).reduce((a, b) => a.map((x, i) => x + b[i])); return `<section class="pan c${spN(id)}"><h2>Fréquence cardiaque</h2><p class="sub">Temps passé dans chaque zone, sur ${pl(l.length, ...word)}.</p>${zoneRows(z)}${fcLink()}</section>`; })(es.filter(e => e.hr?.b))}
    ${factRows(isD ? [fast && [s.pace === 'h' ? 'Plus rapide' : 'Meilleure allure', L.pace(s, fast.km, fast.min), `${L.fmtKm(s, fast.km)}, ${day(fast)}`, ...ev(fast)], kms.length && ['Allure moyenne', L.pace(s, sum(kms, 'km'), sum(kms, 'min')), ''], es.length && ['Par semaine', L.somKm(s, sum(es, 'km') / wk), `${nf(es.length / wk, 1)} ${es.length / wk < 2 ? word[0] : word[1]}`], s.up && sum(es, 'dp') && ['Dénivelé', `${nf(sum(es, 'dp'), 0)} m`, 'au total']] : [es.length && ['Par semaine', L.dur(sum(es, 'min') / wk), 'en moyenne'], feel.length && ['Ressenti habituel', FEEL[Math.round(sum(feel, 'feel') / feel.length) - 1], '']])}
    ${factRows([wr.best > 1 && ['Semaines d’affilée', nf(wr.cur, 0), `record ${wr.best}`], ...BI.bests([...all].reverse(), s).map(b => [b.name, recV(b, s), day(b.e), ...ev(b.e)])], 'Records')}${goalRows(id)}${add}
    ${es.length ? `<section class="pan"><h2>${isD ? 'Dernières sorties' : 'Dernières séances'}</h2><ul class="feed">${es.slice(0, 12).map(e => actCard({ sp: id, date: e.date, min: e.min, e })).join('')}</ul>${es.length > 12 ? btn('go', 'Tout voir dans le journal', 'soft', `data-to="historique"`) : ''}</section>` : `<p class="sub">Rien sur cette période.</p>`}`;
}
// ---------- Import de sorties
let J = null;
const GCO = `<ol class="how"><li>Sur un ordinateur, ouvre connect.garmin.com, puis Activités, puis ton activité.</li><li>Touche la roue dentée en haut à droite, puis <b>Exporter au format original</b>.</li><li>Envoie le fichier ZIP sur ton téléphone, par mail ou avec Drive, et choisis-le ici sans l’ouvrir.</li></ol>`;
const sorPick = t => `<label class="btn main" for="sf">${t}</label><input type="file" id="sf" class="vh" multiple data-c="sfile">
  ${J.err ? `<p role="alert"><b>${esc(J.err)}</b></p>` : ''}<p class="sub" id="zn">${J.wait ? 'Lecture en cours.' : ''}</p>`;
const sorSheet = () => J.to ? hrSheet() : head('Importer des activités') + (J.list ? sorList() : `${J.sp ? seg('logSrc', 'imp', [['man', 'Saisir'], ['imp', 'Importer un fichier']]) : ''}<p>Choisis un ou plusieurs fichiers. Ils sont lus ici, sur ton téléphone, et ne partent nulle part.</p>
  ${sorPick('Choisir des fichiers')}
  <h2>Tout ton historique Strava</h2><ol class="how"><li>Ouvre strava.com dans ton navigateur, pas dans l’appli.</li><li>Va dans Paramètres, puis Mon compte, puis Télécharger ton compte.</li><li>Demande le téléchargement. Strava envoie un lien par mail, parfois après quelques heures.</li><li>Choisis ici le fichier ZIP reçu, sans l’ouvrir.</li></ol>
  <h2>Une activité Garmin, avec le cardio</h2>${GCO}
  <h2>Une seule sortie Strava</h2><p class="sub">Sur strava.com, ouvre la sortie, puis le menu « … » et « Exporter GPX ». Les fichiers GPX, TCX et FIT d’une autre montre marchent aussi. Pour une sortie isolée, taper la distance et la durée va souvent plus vite.</p>`);
// Cardio d'une montre pour une séance déjà notée, choisie depuis sa fiche
const oDay = o => fdate(dkey(o.t), { day: 'numeric', month: 'short', year: 'numeric' }), oH = o => new Date(o.t).toTimeString().slice(0, 5), oTxt = o => [L.dur(o.min), o.hr ? `${o.hr.a} bpm en moyenne` : o.load ? '' : 'sans cardio'].filter(Boolean).join(', ');
const hrSheet = () => { const e = S.events.find(x => x.id === J.to), o = J.acts?.[J.at]; return head('Ajouter le cardio') + `<p class="sub">${esc(evTitle(e))}, ${fdate(e.date)}${e.h ? ` à ${esc(e.h)}` : ''}</p>` + (J.acts ? `<ul class="rows">${J.acts.map((a, i) => `<li><button data-a="hrAt" data-v="${i}" aria-pressed="${i === J.at}"><b>${esc(a.sp ? spOf(a.sp).name : a.ask || 'Muscu')}, ${oDay(a)} à ${oH(a)}</b><span>${oTxt(a)}</span><i class="ck">${ic('check')}</i></button></li>`).join('')}</ul>
  ${o && dkey(o.t) !== e.date ? `<div class="alrt">${ic('info')}<p>Cette activité n’est pas du même jour que ta séance.</p></div>` : ''}<p class="sub">Tes rounds, résultats, durée et ressenti ne changent pas.</p><p class="sub" id="zn"></p><div class="bar">${btn('hrAdd', 'Retour', 'soft', `data-id="${e.id}"`)}${btn('hrOk', 'Ajouter', 'main', o ? '' : 'disabled')}</div>`
  : `<p>Choisis le fichier de ta montre. Il est lu ici, sur ton téléphone, et ne part nulle part.</p>${sorPick('Choisir le fichier')}<h2>Le récupérer chez Garmin</h2>${GCO}<p class="sub">Les fichiers FIT, TCX et GPX d’une autre montre marchent aussi, s’ils contiennent le cardio.</p>`); };
const sorTr = () => (J.old || []).filter(o => !J.no.includes(o.sp)), sorQ = () => J.qs.flatMap(q => !q.to ? [] : q.l.map(o => q.to.startsWith('s:') ? { ...o, sp: q.to.slice(2), neu: J.few } : { ...o, to: q.to.slice(2) })), sorOn = () => [...J.list.filter(o => !J.no.includes(o.sp)), ...sorQ()];
// Type flou, ou plusieurs séances possibles ce jour-là : une seule question par activité, « c'est laquelle ? »
const sorAsk = () => { if (!J.qs.length) return ''; const mine = mySp().map(s => s.id), rest = SPORTS.map(s => s.id).filter(id => !mine.includes(id)), op = (v, t, q) => `<option value="${v}" ${q.to === v ? 'selected' : ''}>${esc(t)}</option>`;
  return J.qs.map((q, n) => { const o = q.l[0], z = q.l.length, sp = l => l.map(id => op('s:' + id, spOf(id).name, q)).join(''); return `<label class="fld">${esc(o.sp ? spOf(o.sp).name : o.ask)}, ${z > 1 ? pl(z, 'activité') : `${oDay(o)} à ${oH(o)}`}${z > 1 ? '' : `<span class="sub">${oTxt(o)}</span>`}<select data-c="sq" data-n="${n}">${op('', q.to ? 'Ne pas importer' : 'Choisis, sinon elle est ignorée', q)}${q.ev.length ? `<optgroup label="Compléter une séance">${q.ev.map(e => op('e:' + e.id, `${evTitle(e)}${e.h ? `, ${e.h}` : ''}${L.evDone(e) ? '' : ' (prévue)'}`, q)).join('')}</optgroup>` : ''}<optgroup label="Nouvelle activité">${o.sp ? op('s:' + o.sp, spOf(o.sp).name, q) : sp(mine)}</optgroup>${o.sp ? '' : `<optgroup label="Autres sports">${sp(rest)}</optgroup>`}</select></label>`; }).join(''); };
const sorList = () => { const by = {}; J.list.forEach(o => (by[o.sp] ||= []).push(o)); return `${sorAsk()}<ul class="rows">${Object.entries(by).sort((a, b) => b[1].length - a[1].length).map(([id, l]) => `<li><button data-a="sno" data-v="${id}" aria-pressed="${!J.no.includes(id)}"><b>${esc(spOf(id).name)}</b><span>${pl(l.length, 'activité')}${sum(l, 'km') ? `, ${L.fmtKm(spOf(id), sum(l, 'km'))}` : ''}, ${l.length > 1 ? `du ${oDay(l[0])} au ${oDay(l.at(-1))}` : `le ${oDay(l[0])}`}</span><i class="ck">${ic('check')}</i></button></li>`).join('')}</ul>
  <p class="sub">${[J.fit && `${pl(J.fit, 'séance déjà prévue ou notée sera complétée', 'séances déjà prévues ou notées seront complétées')}, sans changer ton ressenti. En endurance, l’heure, la durée et la distance du fichier remplacent les tiennes.`, J.dup && J.old?.length ? `${pl(J.old.length, 'activité déjà présente', 'activités déjà présentes')} : le tracé et le cardio du fichier seront ajoutés s’il y en a.` : J.dup && `${pl(J.dup, 'activité déjà présente', 'activités déjà présentes')}, laissée${J.dup > 1 ? 's' : ''} de côté.`, J.skip && `${pl(J.skip, 'séance')} de muscu, laissée${J.skip > 1 ? 's' : ''} de côté.`, J.bad.length && `Illisible : ${esc(J.bad.slice(0, 3).join(', '))}${J.bad.length > 3 ? '…' : ''}.`].filter(Boolean).join(' ')}</p>
  <div class="bar">${btn('sback', 'Retour', 'soft')}${btn('sok', J.go ? 'Import en cours' : sorOn().length || !sorTr().length ? `Importer (${sorOn().length})` : 'Compléter les activités', 'main', !J.go && (sorOn().length || sorTr().length) ? '' : 'disabled')}</div><p class="sub" id="zp"></p>`; };
async function readSor(files) {
  if (!files.length) return; J.wait = true; J.err = ''; drawSheet(); const me = J, r = await (like(S.sports), R).readFiles(files); if (J !== me || !sheet.open) return; J.wait = false;
  if (J.to) {
    const e = S.events.find(x => x.id === J.to), at = +new Date(`${e.date}T${e.h || '12:00'}`), l = r.all.filter(o => o.hr || o.load).sort((a, b) => (dkey(b.t) === e.date) - (dkey(a.t) === e.date) || Math.abs(a.t - at) - Math.abs(b.t - at)).slice(0, 5);
    if (l.length) { J.acts = l; J.at = dkey(l[0].t) === e.date ? 0 : -1; } else J.err = r.all.length ? 'Pas de fréquence cardiaque dans ce fichier. Prends bien l’export au format original.' : 'Aucune activité trouvée. Il faut le fichier FIT, TCX ou GPX de la montre, ou le ZIP de Garmin.';
    drawSheet(); sheet.scrollTop = 0; return;
  }
  const neuf = o => !R.known(S.events, o), found = [...r.list, ...r.ask], ask = r.ask.filter(neuf), list = r.list.filter(neuf), few = ask.length + list.length <= 6, by = new Map(); let l = list;
  if (few) { const q = o => { const { auto, opts } = R.fits(S.events, o), one = opts.length === 1 && evSp(opts[0]).k !== 'dist' && opts[0], e = auto || (o.gs && opts.find(e => evSp(e).id === o.gs)) || (!o.sp && !o.gs && one); return { l: [o], ev: opts, to: e ? 'e:' + e.id : o.sp || o.gs ? 's:' + (o.sp || o.gs) : '' }; }, am = o => { const { auto, opts } = R.fits(S.events, o); return opts.length > (auto ? 1 : 0); }; J.qs = [...ask, ...list.filter(am)].map(q); l = list.filter(o => !am(o)); }
  else { ask.forEach(o => { const k = o.ask + '|' + o.gs; by.has(k) ? by.get(k).l.push(o) : by.set(k, { l: [o], ev: [], to: o.gs ? 's:' + o.gs : '' }); }); J.qs = [...by.values()].sort((a, b) => b.l.length - a.l.length); }
  Object.assign(J, { few, fit: l.filter(o => R.fits(S.events, o).auto).length, bad: r.bad, skip: r.skip, dup: found.length - list.length - ask.length, no: [], old: found.filter(o => !neuf(o) && R.noTrace(S.events, o)) });
  if (l.length || J.qs.length || J.old.length) J.list = l; else J.err = found.length ? 'Toutes ces activités sont déjà dans l’appli.' : r.skip ? 'Ce fichier ne contient que de la muscu, qui se note directement dans l’appli.' : 'Aucune activité trouvée. Il faut un fichier GPX, TCX, FIT, CSV, ou l’archive ZIP de Strava.';
  sheetFn = sorSheet; drawSheet(); sheet.scrollTop = 0;
}
const openSor = (sp, to = '') => { J = { sp: typeof sp === 'string' ? sp : '', to, list: null, qs: [], no: [], bad: [], skip: 0, dup: 0, err: '', wait: false }; open(sorSheet); };
// Contenu reçu par le menu « Partager » d'Android, mis de côté par sw.js
async function shared() {
  if (!('caches' in window)) return; try {
    const c = await caches.open('partage-sportpagnan'), ks = await c.keys(); if (!ks.length) return; if (MO.DEMO) return MO.leave(); // un vrai fichier reçu va dans les vraies données
    const fs = []; let txt = '';
    for (const q of ks) { const r = await c.match(q), n = decodeURIComponent(r.headers.get('x-name') || ''); if (n) fs.push(new File([await r.blob()], n)); else txt = await r.text(); await c.delete(q); }
    if (fs.length) { openSor(); return readSor(fs); }
    const code = PT.codeIn(txt); if (code) { const r = PT.unpack(await PT.open(code)); return go(PT.pageOf(r) + code); }
    const url = txt.match(/https:\/\/[^\s"'<>]+/)?.[0]; if (url) { const s = mySp().find(x => x.k === 'dist') || spOf('running'); openLog(s.id, { url }); }
  } catch {}
}
// ---------- Objectifs
const TQ = k => TESTS.find(q => q.k === k), goalOf = (kind, key) => S.goals.find(g => g.kind === kind && g.key === key);
const goalPts = g => g.kind === 'meas' ? measPts(TQ(g.key)) : L.series(L.historyOf(S.logs, g.key), g.m);
const goalU = g => g.kind === 'meas' ? TQ(g.key) : { ...L.METRICS[g.m], d: L.METRICS[g.m].d ?? 1 };
const goalCur = g => L.levelNow(goalPts(g), today(), { low: goalU(g).low, last: isBody(g.key) });
const goalNow = g => L.goalState(goalPts(g), { ...g, low: goalU(g).low, last: g.kind === 'meas' && isBody(g.key) }, today());
const goalName = g => g.kind === 'meas' ? TQ(g.key).name : `${exo(g.key).name} (${goalU(g).name})`, goalVal = (g, v) => `${nf(v, goalU(g).d)} ${goalU(g).unit}`;
const dl = d => fdate(d, { day: 'numeric', month: 'long', ...(d.slice(0, 4) !== today().slice(0, 4) && { year: 'numeric' }) }).replace(/^1 /, '1er ');
const goalTxt2 = (g, s) => ({ done: () => `Atteint le ${dl(s.on)}`, late: () => 'Échéance passée. Choisis une nouvelle date pour continuer.', ok: () => `Dans les temps : à ce rythme, vers le ${dl(s.eta)}`, slow: () => `En retard : à ce rythme, vers le ${dl(s.eta)}`, flat: () => 'Pas de progression sur les 90 derniers jours', wait: () => 'Encore quelques mesures pour estimer ton rythme' }[s.st]());
const goalCard = g => { const s = goalNow(g); return `<button class="goalc ${s.st}" data-a="goal" data-kind="${g.kind}" data-key="${g.key}"><span><b>Objectif : ${goalVal(g, g.v)}</b><span>avant le ${dl(g.by)}</span></span><i class="cb"><u style="width:${s.pct * 100}%"></u></i><span>${s.cur !== null && s.st !== 'done' ? `Tu es à ${goalVal(g, s.cur)}. ` : ''}${goalTxt2(g, s)}</span></button>`; };
const goalSlot = (kind, key) => { const g = goalOf(kind, key); return g ? goalCard(g) : btn('goal', 'Fixer un objectif', 'soft', `data-kind="${kind}" data-key="${key}"`); };
const goalLine = g => g && g.v0 !== null && { v: g.v, v0: g.v0, t0: +kdate(g.d0), t1: +kdate(g.by) };
// Objectifs réguliers : tant de séances, d'heures ou de kilomètres par semaine, mois ou année
const PER = { week: ['Semaine', 'par semaine', 'cette semaine', 'semaines'], month: ['Mois', 'par mois', 'ce mois-ci', 'mois'], year: ['Année', 'par an', 'cette année', 'années'] };
const obSp = o => o.sp === 'muscu' ? { name: 'Muscu', k: 'temps' } : o.sp ? spOf(o.sp) : { name: 'Tous sports', k: 'temps' };
const obV = (o, v) => o.m === 'km' ? L.somKm(obSp(o), v) : o.m === 'min' ? v ? L.dur(v) : '0 min' : pl(v, obSp(o).k === 'dist' ? 'sortie' : 'séance');
const objRow = o => { const x = BI.progress(acts(), o, today(), PO.count), pz = !x.ok && x.need !== null, rest = o.v - x.cur; return `<li><button data-a="objOpen" data-id="${o.id}">${o.sp ? chip(o.sp, 'sm') : `<i class="sp k0 sm">${ic('chart')}</i>`}<span class="wr"><span><b>${esc(obSp(o).name)}</b><span><b>${obV(o, x.cur)}</b> sur ${obV(o, o.v)}</span></span><i class="pb"><u style="width:${x.pct * 100}%;background:${o.sp ? col(o.sp) : 'var(--c0)'}"></u></i><span class="os">${x.ok ? `Atteint ${PER[o.per][2]}${x.run > 1 ? `, ${x.run} ${PER[o.per][3]} d’affilée` : ''}` : pz && PO.now() ? 'En pause' : pz && x.cur >= x.need - 1e-6 ? 'Rythme tenu, pause comprise' : `Encore ${obV(o, o.m === 'km' && !obSp(o).m ? Math.max(.1, o.v - Math.round(x.cur * 10) / 10) : rest)} ${PER[o.per][2]}${o.per === 'week' ? '' : `, ${pl(x.left, 'jour')} restants`.replace('1 jour restants', '1 jour restant')}`}</span></span></button></li>`; };
const objList = l => `<ul class="wl">${l.map(objRow).join('')}</ul>`;
let T = null;
const objHint = () => { const a = acts().filter(a => !T.sp || a.sp === T.sp), b = BI.bounds(T.per, BI.keyOf(T.per, today())), n = { week: 4, month: 3, year: 1 }[T.per], v = []; let p = b; for (let i = 0; i < n; i++) { p = BI.bounds(T.per, p.prev); if (a.some(x => x.date < p.to)) v.push(BI.progress(a, { ...T, v: 1 }, p.from).cur); } const m = v.length && v.reduce((x, y) => x + y, 0) / v.length; return m ? `Tu en es à ${T.m === 'n' ? nf(m) : obV(T, m)} ${PER[T.per][1]} en moyenne.` : 'Pas encore assez de recul pour te situer.'; };
const objSheet = () => { const s = obSp(T); return head(T.id ? 'Modifier l’objectif' : 'Objectif régulier') + `<div class="chips scroll ico">${['', 'muscu', ...allSp().map(x => x.id)].map(id => `<button data-a="objSp" data-v="${id}" aria-pressed="${id === T.sp}">${id ? chip(id, 'xs') + esc(spName(id)) : 'Tous sports'}</button>`).join('')}</div>
  <div class="fld">Compter${seg('objM', T.m, [['n', s.k === 'dist' ? 'Sorties' : 'Séances'], ['min', 'Heures'], ...(s.k === 'dist' ? [['km', s.m ? 'Mètres' : 'Kilomètres']] : [])])}</div><div class="fld">Chaque${seg('objP', T.per, Object.entries(PER).map(([k, v]) => [k, v[0]]))}</div>
  <div class="stp">${ico('objD', 'minus', 'Moins', 'data-d="-1"')}<label><input id="obv" inputmode="decimal" data-i="obv" value="${String(T.x).replace('.', ',')}" aria-label="Valeur visée" autocomplete="off"><span>${{ n: s.k === 'dist' ? 'sorties' : 'séances', min: 'heures', km: s.m ? 'mètres' : 'kilomètres' }[T.m]} ${PER[T.per][1]}</span></label>${ico('objD', 'plus', 'Plus', 'data-d="1"')}</div>
  <p class="sub">${objHint()}</p><p class="sub" id="zn"></p><div class="bar">${T.id ? btn('objDel', 'Supprimer', 'soft') : ''}${btn('objOk', 'Enregistrer', 'main')}</div>`; };
const objDef = () => { T.x = { n: { week: 3, month: 12, year: 100 }, min: { week: 3, month: 12, year: 150 }, km: obSp(T).m ? { week: 2000, month: 8000, year: 1e5 } : { week: 20, month: 80, year: 1000 } }[T.m][T.per]; };
const goalRows = sp => `<section class="pan"><h2>Objectifs</h2>${S.obj.some(o => sp === undefined || o.sp === sp) ? objList(S.obj.filter(o => sp === undefined || o.sp === sp)) : ''}${sp && sp !== 'muscu' ? `${S.obj.some(o => o.sp === sp) ? '' : '<p class="sub">Par exemple 3 séances par semaine. L’appli suit le compte et tes périodes réussies.</p>'}${btn('objNew', S.obj.some(o => o.sp === sp) ? 'Ajouter un objectif' : 'Fixer un objectif', 'soft', `data-sp="${sp}"`)}</section>` : goalRows2()}`;
const goalRows2 = () => `${S.goals.length ? `<ul class="rows">${S.goals.map(g => { const s = goalNow(g); return `<li><button data-a="go" data-to="${g.kind === 'meas' ? 'mesure' : 'exo'}-${g.key}"><b>${esc(g.kind === 'meas' ? TQ(g.key).name : exo(g.key).name)}</b><span>${s.cur !== null ? `${goalVal(g, s.cur)} sur ${goalVal(g, g.v)}` : goalVal(g, g.v)}. ${goalTxt2(g, s)}</span><em class="${s.st === 'done' ? '' : 'pc'}">${nf(s.pct * 100, 0)} %</em></button></li>`; }).join('')}</ul>` : S.obj.length ? '' : '<p class="sub">Un rythme, comme 3 séances par semaine, ou une valeur à atteindre, comme 100 kg avant mars.</p>'}${btn('goalPick', S.goals.length || S.obj.length ? 'Ajouter un objectif' : 'Fixer un objectif', 'soft')}</section>`;
let O = null;
const goalMs = id => { const e = exo(id); return L.metricsOf(e.type, e.bw).filter(m => !['vol', 'tot', 'tsec'].includes(m) && (m !== 'bw1' || L.bodyAt(Date.now()))); };
const goalSheet = () => { const u = goalU(O), cur = goalCur(O); return head(O.id ? 'Modifier l’objectif' : 'Nouvel objectif') + `<p class="sub">${esc(O.kind === 'meas' ? TQ(O.key).name : exo(O.key).name)}</p>
  ${O.kind === 'ex' && goalMs(O.key).length > 1 ? seg('goalM', O.m, goalMs(O.key).map(m => [m, L.METRICS[m].name])) : ''}
  <div class="two"><label class="fld">À atteindre (${u.unit})<input id="gv" inputmode="decimal" data-i="go" data-f="v" value="${esc(String(O.v).replace('.', ','))}" autocomplete="off"></label><label class="fld">Avant le<input type="date" id="gb" data-i="go" data-f="by" value="${O.by}" min="${addDays(today(), 1)}"></label></div>
  <p class="sub" id="zn">${cur !== null ? `Tu es à ${goalVal(O, cur)}.` : 'Pas encore de mesure pour l’instant.'}</p>
  <div class="bar">${O.id ? btn('goalDel', 'Supprimer', 'soft') : ''}${btn('goalOk', 'Enregistrer', 'main')}</div>`; };
const goalPick = () => head('Quel objectif ?') + `${btn('objNew', 'Un rythme régulier', 'main', `data-sp="${ptab === 'muscu' ? ptab : ''}"`)}<p class="sub">Tant de séances, d’heures ou de kilomètres par semaine, mois ou année.</p>${btn('goalEx', 'Une performance sur un exercice', 'soft')}<h3>Ou une mesure</h3><ul class="rows">${[...bodyT(), ...myTests()].map(q => `<li><button data-a="goal" data-kind="meas" data-key="${q.k}"><b>${q.name}</b>${ic('right')}</button></li>`).join('')}</ul>`;
const exProg = ({ e, m, s }) => { const d = s.at(-1).v - s[0].v; return `<li><button data-a="go" data-to="exo-${e.id}"><b>${esc(e.name)}</b><span>${L.METRICS[m].name} : ${vm(m, s.at(-1).v)}${s.length > 1 && Math.abs(d) >= (L.METRICS[m].d === 2 ? .005 : .05) ? ` (${d > 0 ? '+' : '−'}${nf(Math.abs(d), L.METRICS[m].d ?? 1)})` : ''}</span>${C.spark(s)}</button></li>`; };

// ---------- Bilan de la semaine
const bySp = es => { const o = {}; es.forEach(e => (o[e.sp || 'volley'] ||= []).push(e)); return Object.entries(o).map(([k, l]) => [spOf(k), l]); };
const review = wk => L.weekReview(S.logs, S.events, S.plan.filter(p => p.log || tpl(p.tpl)), wk);
// Sur l'accueil : le dimanche pour la semaine qui finit, le lundi pour celle d'avant
function weekCard(k) {
  const d = kdate(k).getDay(), wk = monday(d === 1 ? addDays(k, -7) : k), w = review(wk);
  const n = +k.slice(8), mo = BI.bounds('month', k.slice(0, 7)).prev, y = String(k.slice(0, 4) - 1), as = acts(), any = x => as.some(a => a.date.startsWith(x)), row = (to, t, s) => `<ul class="rows"><li><button data-a="go" data-to="${to}"><b>${t}</b><span>${s}</span>${ic('right')}</button></li></ul>`;
  const rt = RU.home(), jan = k.slice(5, 7) === '01' && n < 11, big = jan && rt ? rt : jan && any(y) ? row('annee-' + y, `Ton année ${y}`, 'Tout ce que tu as fait, à regarder ou à partager') : n < 4 && any(mo) ? row('mois-' + mo, `Ton bilan ${deM(mo)}`, 'Le mois est fini, voilà ce que ça donne') : '';
  return big || (d > 1 || !(w.logs.length + w.volley.length) ? rt : `<ul class="rows"><li><button data-a="go" data-to="semaine-${wk}"><b>${d ? 'Bilan de la semaine passée' : 'Bilan de ta semaine'}</b><span>${pl(w.logs.length, 'séance')}${w.volley.length ? `, ${bySp(w.volley).map(([x, l]) => `${l.length} × ${esc(low(x.name))}`).join(', ')}` : ''}, ${L.dur(w.min)}</span>${ic('right')}</button></li></ul>`);
}
const recBox = (rec, title = 'records battus', max = 99) => rec.length ? `<section class="recs"><h2>${rec.length > 1 ? `${rec.length} ${title}` : 'Record battu'}</h2><ul>${rec.slice(0, max).map(r => `<li><b>${esc(exo(r.ex).name)}</b><span>${L.METRICS[r.m].name} : ${nf(r.from, L.METRICS[r.m].d ?? 1)} → <strong>${vm(r.m, r.to)}</strong></span></li>`).join('')}</ul>${rec.length > max ? `<p>Et ${rec.length - max} de plus dans le détail des séances.</p>` : ''}</section>` : '';
const deM = m => { const n = fdate(m + '-01', { month: 'long' }); return (/^[aeiou]/.test(n) ? 'd’' : 'de ') + n; };
const perSeg = (per, day) => seg('per', per, Object.entries(PER).map(([k, v]) => [k, v[0]]), `data-k="${day}"`), RT = { week: 'semaine', month: 'mois', year: 'annee' };
const perName = (per, key) => per === 'year' ? key : per === 'month' ? cap(fdate(key + '-01', { month: 'long', year: 'numeric' })) : `${fdate(key, { day: 'numeric', month: 'short' })} au ${fdate(addDays(key, 6), { day: 'numeric', month: 'short' })}`;
// Bilan d'un mois ou d'une année, tous sports confondus
const vRecap = per => id => {
  const k = today(), good = per === 'year' ? /^\d{4}$/ : /^\d{4}-(0[1-9]|1[0-2])$/, key = good.test(id || '') ? id : BI.keyOf(per, k), b = BI.bounds(per, key), as = acts(), r = BI.recap(as, b.from, b.to), old = as.at(-1)?.date <= addDays(BI.bounds(per, b.prev).from, per === 'year' ? 31 : 7), o = old ? BI.before(as, per, key, k) : { min: 0 }, day = b.from <= k && k < b.to ? k : b.from, d = o.min ? (r.min / o.min - 1) * 100 : 0;
  const cut = per === 'year' ? Array.from({ length: 12 }, (_, i) => BI.bounds('month', `${key}-${String(i + 1).padStart(2, '0')}`)) : (() => { const l = []; for (let w = monday(b.from); w < b.to; w = addDays(w, 7)) l.push({ from: w < b.from ? b.from : w, to: addDays(w, 7) < b.to ? addDays(w, 7) : b.to }); return l; })(), min = l => l.reduce((n, a) => n + a.min, 0);
  if (r.n) charts.push(() => C.bars($('#cr'), cut.map(c => ({ t: +kdate(c.from), v: min(r.list.filter(a => a.date >= c.from && a.date < c.to)) })), v => v ? L.dur(v) : '0 min', per === 'year' ? { x: t => fdate(dkey(t), { month: 'narrow' }), tip: t => fdate(dkey(t), { month: 'long' }), all: true } : null, cut.findLastIndex(c => c.from <= k)));
  const gym = r.list.filter(a => a.l), kg = gym.reduce((n, a) => n + L.volume(a.l, exo), 0), recs = recapRecs(r.list), gl = S.goals.filter(g => { const x = goalNow(g); return x.st === 'done' && x.on >= b.from && x.on < b.to; }), ob = per === 'year' ? [] : S.obj.filter(x => x.per === per).map(x => ({ x, p: BI.progress(as, x, day) }));
  return top('Tes bilans', r.n ? ico('shPer', 'share', 'Partager en image', `data-per="${per}" data-k="${key}"`) : '', 'hist') + perSeg(per, day) + `<div class="pager">${ico('go', 'left', 'Période précédente', `data-to="${RT[per]}-${b.prev}"`)}<b>${perName(per, key)}</b>${ico('go', 'right', 'Période suivante', `data-to="${RT[per]}-${b.next}" ${b.to > k ? 'disabled' : ''}`)}</div>` + (r.n ? `${per === 'year' ? RU.card(key, 'L’année en images') : ''}<section class="pan"><h2>Temps d’entraînement</h2><div class="lead"><b>${L.dur(r.min)}</b><span>en ${pl(r.n, 'activité')}</span></div>${o.min ? `<p class="sub">${Math.abs(d) < 5 ? 'Autant' : `${nf(Math.abs(d), 0)} % de ${d > 0 ? 'plus' : 'moins'}`} qu’en ${per === 'year' ? b.prev : `${fdate(b.prev + '-01', { month: 'long' })}`}${o.part ? ' à la même date' : ''}.</p>` : ''}<div class="chart" id="cr"></div></section>
    <section class="pan"><h2>Par sport</h2><ul class="wl">${r.by.map(x => `<li><button data-a="spGo" data-v="${x.sp}">${chip(x.sp, 'sm')}<span class="wr"><span><b>${esc(spName(x.sp))}</b><span><b>${L.dur(x.min)}</b> en ${pl(x.n, 'fois', 'fois')}${x.km ? `, ${L.somKm(spOf(x.sp), x.km)}` : ''}</span></span><i class="pb"><u style="width:${x.min / (r.min || 1) * 100}%;background:${col(x.sp)}"></u></i></span></button></li>`).join('')}</ul></section>
    ${factRows([['Jours actifs', nf(r.days, 0), `sur ${nf(Math.round((Math.min(+kdate(b.to), +kdate(addDays(k, 1))) - kdate(b.from)) / L.DAY), 0)}`], recs && ['Records battus', nf(recs, 0), ''], r.long.min && ['Plus longue activité', L.dur(r.long.min), `${esc(r.long.l ? r.long.l.name : evTitle(r.long.e))}, ${fdate(r.long.date, { day: 'numeric', month: 'short' })}`, r.long.l ? 'go' : 'ev', r.long.l ? `data-to="bilan-${r.long.l.id}"` : `data-id="${r.long.e.id}"`], kg && ['Poids soulevé', kg < 1e4 ? `${nf(kg, 0)} kg` : `${nf(kg / 1000)} t`, '']], 'En bref')}
    ${gl.length || ob.length ? `<section class="pan"><h2>Objectifs</h2><ul class="fr">${gl.map(g => `<li><div><span>${esc(goalName(g))}</span><b>${goalVal(g, g.v)} atteint</b></div></li>`).join('')}${ob.map(({ x, p }) => `<li><div><span>${esc(obSp(x).name)}, ${obV(x, x.v)}</span><b>${p.ok ? 'Atteint' : obV(x, p.cur)}</b></div></li>`).join('')}</ul></section>` : ''}${phWall(r.list)}
    ${btn('shPer', `${ic('share')}Partager en image`, 'main', `data-per="${per}" data-k="${key}"`)}` : '<p class="sub">Rien de noté sur cette période.</p>');
};
const recapRecs = l => { const es = {}; return l.reduce((n, a) => n + (a.l ? L.recordsIn(S.logs, a.l, exo).length : BI.beaten(es[a.sp] ||= spEvs(a.sp), a.e, spOf(a.sp)).length), 0); };
const phWall = l => { const p = l.flatMap(a => ((a.l || a.e).ph || []).map(id => [id, a.l ? 'l-' + a.l.id : 'e-' + a.e.id])); return p.length ? `<section class="pan"><h2>${pl(p.length, 'photo')}</h2><div class="phs">${p.slice(0, 24).map(([id, ref]) => `<button data-a="phOpen" data-ref="${ref}" data-v="${id}" aria-label="Voir la photo">${pic(id)}</button>`).join('')}</div></section>` : ''; };
function vWeek(id) {
  const k = today(), wk = monday(/^\d{4}-\d\d-\d\d$/.test(id) ? id : k), w = review(wk), nx = addDays(wk, 7), best = {};
  // un exercice n'apparaît qu'une fois, avec sa mesure principale, du départ à l'arrivée
  w.logs.flatMap(l => L.recordsIn(S.logs, l, exo)).forEach(r => { const b = best[r.ex]; if (!b) best[r.ex] = { ...r }; else if (b.m === r.m) b.to = r.to; });
  const late = S.events.filter(e => !L.evDone(e) && e.date >= wk && e.date < nx && (e.date < k || L.toRate(e, Date.now())));
  const days = wk <= k && nx >= monday(k) ? Array.from({ length: 7 }, (_, i) => addDays(nx, i)).filter(d => dayItems(d).length) : [];
  const fa = wk === monday(k) && BI.fatigue(acts(), k);
  return top('Tes bilans', w.logs.length + w.volley.length ? ico('shPer', 'share', 'Partager en image', `data-per="week" data-k="${wk}"`) : '', 'hist') + perSeg('week', wk === monday(k) ? k : wk) + `<div class="pager">${ico('week', 'left', 'Semaine précédente', `data-k="${addDays(wk, -7)}"`)}<b>${fdate(wk, { day: 'numeric', month: 'short' })} au ${fdate(addDays(wk, 6), { day: 'numeric', month: 'short' })}</b>${ico('week', 'right', 'Semaine suivante', `data-k="${nx}" ${nx > k ? 'disabled' : ''}`)}</div>` +
    (w.logs.length || w.volley.length || late.length ? `<section class="figs f3"><div><b>${w.logs.length}</b><span>${w.logs.length < 2 ? 'Séance' : 'Séances'}</span></div><div><b>${w.volley.length}</b><span>${mySp().length === 1 ? esc(spLabel()) : w.volley.length < 2 ? 'Autre sport' : 'Autres sports'}</span></div><div><b>${w.min ? L.dur(w.min) : '0 min'}</b><span>Temps total</span></div></section>
      ${w.volley.length && (allSp().length > 1 || sum(w.volley, 'km')) ? `<ul class="rows">${bySp(w.volley).map(([x, l]) => `<li><button data-a="spGo" data-v="${x.id}"><b>${esc(x.name)}</b><span>${[`${l.length} fois`, sum(l, 'km') && L.fmtKm(x, sum(l, 'km')), L.dur(sum(l, 'min'))].filter(Boolean).join(' · ')}</span>${ic('right')}</button></li>`).join('')}</ul>` : ''}
      ${w.planned ? `<p>Séances prévues : ${pl(w.done, 'faite')} sur ${w.planned}.</p>` : ''}
      ${demoBar()}${late.length ? `<section class="pan"><h2>À confirmer</h2><ul>${late.map(e => agRow({ e, name: evName(e), late: true }, dayTxt(e.date, { weekday: 'long' }))).join('')}</ul></section>` : ''}${recBox(Object.values(best), 'exercices en progrès', 5)}${fa ? `<section class="pan"><div class="ah"><i class="sp fat">${ic('bat')}</i><span><b>${fatTxt(fa)[0]}</b><span>${fatTxt(fa)[1]}.</span></span></div></section>` : ''}${loadBox(wk)}
      ${w.logs.length ? `<section class="pan"><h2>Séances</h2><ul class="feed">${w.logs.map(logRow).join('')}</ul></section>` : ''}` : '<p class="sub">Rien de noté cette semaine-là.</p>') + phWall([...w.logs.map(l => ({ l })), ...w.volley.map(e => ({ e }))]) + (w.logs.length + w.volley.length ? btn('shPer', `${ic('share')}Partager en image`, 'main', `data-per="week" data-k="${wk}"`) : '') +
    (days.length ? `<section><h2>${nx > k ? 'La semaine prochaine' : 'Cette semaine'}</h2><ul class="ags pan">${days.map(d => dayItems(d).map(i => agRow(i, dayTxt(d, { weekday: 'long' }))).join('')).join('')}</ul></section>` : nx > k && wk <= k ? `<section><h2>La semaine prochaine</h2><p class="sub">Rien de prévu pour l'instant.</p>${btn('go', 'Ouvrir le calendrier', 'soft', 'data-to="planning"')}</section>` : '');
}
// ---------- Profil : le corps, puis les meilleures performances par discipline
const ava = () => S.set.me ? esc([...S.set.me.trim()][0]?.toUpperCase() || '') : ic('user');
const meBtn = () => `<button class="av" data-a="go" data-to="profil" aria-label="Profil et réglages">${ava()}</button>`;
const BIG3 = ['back-squat', 'developpe-couche-barre', 'souleve-de-terre', 'developpe-militaire-barre', 'tractions-pronation', 'dips-barres-paralleles'];
const dshort = d => fdate(d, { day: 'numeric', month: 'short', ...(d.slice(0, 4) !== today().slice(0, 4) && { year: 'numeric' }) });
// Records d'exercices : { n nom, v valeur, s précision, a action, d données }
const exPeaks = cat => topEx(S.logs).filter(x => x.e.cat === cat).map(x => ({ ...x, p: L.peak(x.e.type, x.h) })).filter(x => x.p).sort((x, y) => (BIG3.indexOf(x.e.id) + 1 || 99) - (BIG3.indexOf(y.e.id) + 1 || 99)).map(({ e, p }) => {
  const t = e.type, sec = v => v >= 60 ? clock(v) : unit(nf(v, 0), 's'), v = t === 'kg' ? unit(nf(p.a, 2), 'kg') : t === 'cm' ? unit(nf(p.a, 0), 'cm') : t === 'cht' ? unit(nf(p.a, 2), 's') : t === 'sec' || t === 'secl' ? sec(p.b) : unit(nf(p.b, 0), p.b > 1 ? 'reps' : 'rep');
  const x = t === 'kg' ? pl(p.b, 'rep') : p.lest ? `avec lest : ${nf(p.lest.a, 2)} kg × ${nf(p.lest.b, 0)}${t === 'secl' ? ' s' : ''}` : '';
  return { n: esc(e.name), v, s: [x, dshort(dkey(p.t))].filter(Boolean).join(' · ') + (t === 'kg' && p.b > 1 && p.e1 ? `<br>1RM estimé ${nf(p.e1, 0)} kg` : ''), a: 'go', d: `data-to="exo-${e.id}"`, t: p.t };
});
const tile = r => `<li>${r.a ? `<button data-a="${r.a}" ${r.d}>` : '<div>'}<span>${r.n}</span><b>${r.v || ic('plus')}</b><small>${r.s}</small>${r.a ? '</button>' : '</div>'}</li>`;
const RCU = recordsUI({ S: () => S, rang: () => rang(1), sansGym: () => sansGym(), exo, CATS, spOf, allSp, spEvs, myTests: () => myTests(), measPts: q => measPts(q), esc, ic, ico, btn, top, chip, unit, fdate, dshort, today, plain: h => plain(h), cap, pl, spare: w => PO.spare(w), head, demoBar, comps: id => compSec(id) });
// Corps : poids et mensurations
const bodyT = () => TESTS.filter(q => q.body), isBody = k => !!TQ(k)?.body, diffTxt = (q, v, n = +v.toFixed(q.d)) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${nf(Math.abs(n), q.d)} ${q.unit}`;
const since = (p, d) => { const l = p.at(-1), o = p.findLast(x => x.d <= addDays(l.d, -d)); return o && kdate(l.d) - kdate(o.d) < (d + 10) * 864e5 ? l.v - o.v : null; };
const bodyRow = (q, p) => { const l = p.at(-1), d = p.length > 1 ? l.v - p[0].v : null; return `<li><button data-a="go" data-to="mesure-${q.k}"><b>${q.name}</b><span>${l ? `${nf(l.v, q.d)} ${q.unit}${d ? `, ${diffTxt(q, d)} depuis le ${dshort(p[0].d)}` : `, le ${dshort(l.d)}`}` : 'Pas encore noté'}</span>${p.length > 1 ? C.spark(p) : ic(l ? 'right' : 'plus')}</button></li>`; };
function vBody() {
  const q = TQ('poids'), p = measPts(q), l = p.at(-1), m = p.length > 1 && since(p, 28); if (p.length > 1) charts.push(() => C.line($('#cb0'), p, q.unit, q.d, goalLine(goalOf('meas', 'poids'))));
  return top('Poids et mensurations', '', 'hist~progres') + `<section class="pan"><h2>Poids</h2>${l ? `<div class="lead"><b>${nf(l.v, 1)} kg</b><span>${m !== null && m !== false ? `${diffTxt(q, m)} en 4 semaines` : p.length > 1 ? `${diffTxt(q, l.v - p[0].v)} depuis le ${dshort(p[0].d)}` : `le ${dshort(l.d)}`}</span></div>${p.length > 1 ? '<div class="chart" id="cb0"></div>' : ''}` : '<p class="sub">Note ton poids une première fois pour lancer la courbe.</p>'}${btn('go', l ? 'Détail et objectif' : 'Fixer un objectif', 'soft', 'data-to="mesure-poids"')}</section>
    ${AV.porte()}<section class="pan"><h2>Mensurations</h2><ul class="rows">${bodyT().filter(x => x.k !== 'poids').map(x => bodyRow(x, measPts(x))).join('')}</ul></section><div class="bar">${btn('bodyNew', 'Noter mes mesures', 'main')}</div>`;
}
const bodySheet = () => head('Noter mes mesures') + `<p class="sub">Remplis seulement ce que tu as mesuré.</p><label class="fld">Date<input type="date" id="bdy" value="${today()}" max="${today()}"></label><div class="grid2">${bodyT().map(q => { const l = measPts(q).at(-1); return `<label class="fld">${q.name} (${q.unit})<input id="bd-${q.k}" data-i="bdv" value="${esc(bdV[q.k] || '')}" inputmode="decimal" autocomplete="off" placeholder="${l ? nf(l.v, q.d) : ''}"></label>`; }).join('')}</div><p class="sub">En gris, ta dernière mesure.</p><p class="sub" id="zn"></p><div class="bar">${btn('bodyOk', 'Enregistrer', 'main')}</div>`;
// Mesures notées à la main, complétées par les meilleures valeurs des séances
const measPts = q => {
  const by = {}, add = (d, v, id) => { const o = by[d]; if (!o || (q.body ? id : q.low ? v < o.v : v > o.v)) by[d] = { d, t: +kdate(d), v, id }; };
  S.meas.filter(m => m.k === q.k).forEach(m => add(m.d, m.v, m.id));
  if (q.ex) L.series(L.historyOf(S.logs, q.ex), q.m).forEach(p => add(dkey(p.t), p.v));
  return Object.values(by).sort((a, b) => a.t - b.t);
};
// Les hauteurs d'attaque et de contre ne concernent que le volley
const myTests = () => TESTS.filter(q => !q.body && (!['attaque', 'contre'].includes(q.k) || ['volley', 'beach'].some(x => S.sports?.includes(x)) || S.meas.some(m => m.k === q.k)));
function vMeas(k) {
  const q = TESTS.find(x => x.k === k); if (!q) return gone('records');
  const p = measPts(q), best = p.length && (q.low ? Math.min : Math.max)(...p.map(x => x.v)), l = p.at(-1);
  if (p.length > 1) charts.push(() => C.line($('#cm'), p, q.unit, q.d, goalLine(goalOf('meas', k))));
  return top(q.name, '', q.body ? 'hist~corps' : 'hist~records') + `<p class="cue">${q.how}</p>` +
    `<div class="add"><label class="fld">Valeur (${q.unit})<input id="mval" inputmode="decimal" autocomplete="off"></label><label class="fld">Date<input type="date" id="mday" value="${today()}" max="${today()}"></label>${btn('measAdd', 'Noter', 'main', `data-k="${k}"`)}</div>
    ${p.length > 1 ? '<section><div class="chart" id="cm"></div></section>' : ''}${goalSlot('meas', k)}${p.length ? `<section class="figs"><div><b>${nf(l.v, q.d)}<small> ${q.unit}</small></b><span>Dernière valeur</span></div>${q.body ? [[28, 'En 4 semaines'], [84, 'En 12 semaines']].map(([n, t]) => { const d = since(p, n); return d === null ? '' : `<div><b>${diffTxt(q, d).replace(/ (\S+)$/, '<small> $1</small>')}</b><span>${t}</span></div>`; }).join('') : `<div><b>${nf(best, q.d)}<small> ${q.unit}</small></b><span>Record</span></div>`}${(k === 'attaque' || k === 'contre') && S.set.reach && best > S.set.reach ? `<div><b>${nf(best - S.set.reach, 0)}<small> cm</small></b><span>Au-dessus de ton allonge</span></div>` : ''}</section>` : ''}
    ${k === 'attaque' || k === 'contre' ? `<label class="fld">Ta hauteur bras levé, pieds au sol (cm)<input id="reach" inputmode="numeric" data-i="reach" value="${S.set.reach || ''}" autocomplete="off"></label>` : ''}
    ${p.length ? `<section><h2>Historique</h2><ul class="mh">${[...p].reverse().slice(0, 60).map(x => `<li><b>${nf(x.v, q.d)} ${q.unit}</b><span>${fdate(x.d, { day: 'numeric', month: 'long', year: 'numeric' })}${x.id ? '' : ', en séance'}</span>${x.id ? ico('measDel', 'trash', 'Supprimer', `data-id="${x.id}"`) : ''}</li>`).join('')}</ul></section>` : ''}`;
}
// Contenu d'un programme : nombre de séances par semaine, ajout au calendrier, arrêt et ménage
const pgCount = (p, o) => Array.from({ length: p.n }, (_, k) => [...o.events, ...o.plan].filter(x => x.pw === k).length);
const addPg = o => { for (const k of ['seqs', 'tpls', 'events', 'plan']) S[k].push(...o[k]); };
const cleanPg = id => { S.tpls = S.tpls.filter(t => t.pg !== id || S.live?.tpl === t.id || S.plan.some(x => x.tpl === t.id && !x.log)); S.seqs = S.seqs.filter(q => q.pg !== id || S.events.some(e => e.wo === q.id)); };
const stopPg = o => { S.prog = S.prog.filter(x => x.id !== o.id); S.events = S.events.filter(e => e.pg !== o.id || L.evDone(e)); S.plan = S.plan.filter(x => x.pg !== o.id || x.log); cleanPg(o.id); };
const addSes = o => { const s = { id: uid(), d: PK.d, sp: PK.sp, ...o }; pkList().push(s); PK.s = s.id; save(); render(); open(sesSheet); };
// Contenu reçu : nouveaux identifiants, sports et exercices personnels repris s'ils existent déjà
const takeSp = m => { let s = S.mine.find(x => x.name.toLowerCase() === m.name.toLowerCase() && x.k === m.k); if (!s) { s = { ...m, id: 'x-' + uid() }; S.mine.push(s); } return s.id; };
const takeS = (r, o = {}) => { const q = { ...r.q, id: uid(), ...(r.m && { sp: takeSp(r.m) }), ...o }; S.seqs.push(q); return q; };
const takeX = x => { const m = {}; Object.entries(x).forEach(([k, e]) => { const old = S.custom.find(x => !x.off && x.name.toLowerCase() === e.name.toLowerCase() && x.type === e.type); m[k] = old ? old.id : 'x' + uid(); if (!old) S.custom.push({ ...e, id: m[k] }); }); return m; };
const takeG = (r, o = {}) => { const m = takeX(r.x), f = l => l.map(i => ({ ...i, ex: m[i.ex] || i.ex })); return newTpl({ ...r.t, id: uid(), items: f(r.t.items), ...(r.t.fin && { fin: { ...r.t.fin, items: f(r.t.fin.items) } }), ...o }); };
// Range ce qu'un lien contient : [genre, identifiant, sports]
const ajoute = r => {
  if (r.k === 's') { const q = takeS(r); stab = q.sp; return ['s', q.id, [q.sp]]; } if (r.k === 'g') { stab = 'muscu'; return ['g', takeG(r).id, []]; }
  const id = uid(), got = r.s.map(x => x.k === 's' ? takeS(x, { pg: id }) : takeG(x, { pg: id })), own = l => l.map(({ m, ...s }) => { const x = got[+s.ref?.slice(1)]; return { ...s, id: uid(), ...(x ? { ref: x.id, ...(x.sp && { sp: x.sp }) } : m ? { sp: takeSp(m) } : {}) }; }), p = { ...r.p, id, wk: own(r.p.wk), ov: Object.fromEntries(Object.entries(r.p.ov).map(([k, v]) => [k, { ...v, ...(v.l && { l: own(v.l) }) }])) }; S.pgs.push(p); return ['p', id, pgSp(p)];
};
let edRet = ''; // page du programme où revenir après avoir modifié une de ses séances
let hf = '';
const vHist = () => { const all = acts(), ids = [...new Set(all.map(a => a.sp))], ls = all.filter(a => !hf || a.sp === hf), by = {}; if (hf && !ids.includes(hf)) hf = ''; ls.slice(0, 200).forEach(a => (by[a.date.slice(0, 7)] ||= []).push(a)); return top('Journal', '', 'hist') + (ids.length > 1 ? `<div class="chips scroll ico">${['', ...ids].map(id => `<button data-a="hf" data-v="${id}" aria-pressed="${id === hf}">${id ? chip(id, 'xs') + esc(spName(id)) : 'Tout'}</button>`).join('')}</div>` : '') + (ls.length ? Object.entries(by).map(([m, l]) => `<section class="pan"><div class="ph2"><h2>${cap(fdate(m + '-01', { month: 'long', year: 'numeric' }))}</h2><span>${l.length} fois, ${L.dur(l.reduce((n, a) => n + a.min, 0) || 0)}</span></div><ul class="feed">${l.map(actCard).join('')}</ul></section>`).join('') + (ls.length > 200 ? '<p class="sub">Les 200 plus récentes.</p>' : '') : empty('Aucune activité', 'Tout ce que tu fais apparaîtra ici.', btn('add', 'Noter une activité', 'main'))); };

// ---------- Réglages
const swi = (n, f, c = 'set') => `<label class="sw"><span>${n}</span><input type="checkbox" data-c="${c}" data-f="${f}" ${S.set[f] ? 'checked' : ''}></label>`;
const RG = reglagesUI({ S: () => S, DEMO: MO.DEMO, btn, ic, esc, seg, chips, chip, top, dur: L.dur, MODES: FD.MODES, sw: swi,
  save: () => { const at = Math.max(S.saved || 0, DU.last()), l = acts(); return { at, total: l.length, n: at ? l.filter(a => a.date > dkey(at) || a.l?.t > at).length : l.length, autre: [S.meas, S.plan, S.seqs, S.pgs, S.custom, S.gene, S.obj, S.defis].some(x => x.length) || S.tpls.some(t => !TEMPLATES.some(x => x.id === t.id)), photos: store.photoIds().length, nuage: DU.last() > (S.saved || 0) }; }, durable: () => store.durable, stats: () => { const l = acts(); return { n: l.length, min: l.reduce((n, a) => n + a.min, 0), since: l.length ? fdate(l.at(-1).date, { month: 'long', year: 'numeric' }) : '' }; },
  sports: () => rang().filter(x => x !== 'muscu').map(spOf), ava: () => ava(), gene: () => GU.box(), install: () => IN.voie(), apart: () => IN.apart(), fcTop: () => H8.topOf(S.events), volume: () => volRow(), bgTxt: () => BGT[S.set.bg], get BARS() { return BARS; }, drive: () => DU.box(), suivi: () => AV.note(), agenda: () => GA.box(), oldDemo: store.hasDemo, version: () => verTxt(), cloche: () => SG.lien() });
const vSet = id => RG.view(id);
// Barre et disques, au moment où on charge la barre
const barreSheet = () => { const v = S.live, it = v?.items[v.cur]; if (!it) return head('Barre et disques'); const s = it.sets[curSet(it)] || it.sets.at(-1); return head('Barre et disques') + `<div class="brr">${platesTxt(it.ex, s.a)}</div><div class="fld">Barre pour cet exercice${chips('exBar', String(barOf(it.ex)), BARS)}</div>${RG.disques()}${RG.pas()}<div class="bar">${btn('gearDone', 'Terminé', 'main')}</div>`; };
const gearSheet = () => head('Mon matériel') + `<label class="sw"><span>Tout proposer</span><input type="checkbox" data-c="eqAll" ${S.set.equip ? '' : 'checked'}></label>${S.set.equip ? Object.entries(EQUIP).map(([k, n]) => `<label class="sw"><span>${n}</span><input type="checkbox" data-c="eq" data-k="${k}" ${S.set.equip.includes(k) ? 'checked' : ''}></label>`).join('') : ''}<div class="bar">${btn('gearOk', 'Terminé', 'main')}</div>`;
let X = null;
const TYPES = [['kg', 'Charge et reps'], ['pc', 'Reps, lest possible'], ['rep', 'Reps seules'], ['sec', 'Durée'], ['secl', 'Durée et charge'], ['cm', 'Hauteur ou distance'], ['cht', 'Chrono, le plus court possible']];
const exoSheet = () => head(X.edit ? 'Modifier l’exercice' : 'Nouvel exercice') + `<label class="fld">Nom<input id="xn" data-i="x" data-f="name" value="${esc(X.name)}" autocomplete="off"></label><label class="fld">Nom anglais (facultatif)<input id="xe" data-i="x" data-f="en" value="${esc(X.en)}" autocomplete="off"></label><div class="fld">Type${chips('xcat', X.cat, Object.entries(CATS))}</div>
  <label class="fld">Zone<select id="xg" data-c="xg">${[...new Set(store.allExos().filter(e => e.cat === X.cat).map(e => e.group))].map(g => `<option ${g === X.group ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select></label>
  <label class="fld">Ce que tu mesures<select id="xt" data-c="xt" ${X.edit ? 'disabled' : ''}>${TYPES.map(([v, n]) => `<option value="${v}" ${v === X.type ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
  <label class="sw"><span>Un côté à la fois</span><input type="checkbox" data-c="xu" ${X.uni ? 'checked' : ''}></label><label class="fld">Consigne (facultatif)<textarea id="xc" data-i="x" data-f="cue" rows="2">${esc(X.cue)}</textarea></label>
  <div class="bar">${X.edit ? btn('xdel', 'Supprimer', 'soft') : ''}${btn('xok', 'Enregistrer', 'main')}</div>`;

// ---------- Montre : fichier FIT à copier par câble
let MW = null, mtrM = 'g';
const gymFit = t => { const it = (i, c) => { const e = exo(i.ex), last = L.historyOf(S.logs, i.ex, Infinity, L.varOf(i)).filter(h => !h.circ).at(-1)?.work, kg = ['kg', 'pc', 'secl'].includes(e.type) && last ? Math.max(...last.map(x => x.a)) : 0; return { ...i, id: i.ex, name: e.name, uni: e.uni, kg: kg || undefined, sec: isSec(e.type) ? i.lo : L.isIso(i.ef) ? i.ef.s * i.lo : 0, ef: i.ef ? L.effTxt(i.ef) : '' }; }; const o = MT.ofGym(t.name, t.circ ? [t.items.map(i => it(i))] : L.groups(t.items).map(g => g.map(i => it(i))), t.circ); if (finOf(t)) { const f = MT.ofGym('', [t.fin.items.map(i => it(i))], t.fin.circ), n = o.steps.length; f.steps.forEach(x => { if (x.dt === 6) x.dv += n; }); o.steps.push(...f.steps); } return o; };
const mtrSheet = () => head('Envoyer sur ma montre') + seg('mtrM', mtrM, [['g', 'Garmin'], ['x', 'Autre marque']]) + (mtrM === 'g' ? `<p>La montre te guide étape par étape. Il te faut un <b>ordinateur</b> et le <b>câble</b> de la montre. L’appli Garmin Connect ne sait pas ouvrir ce fichier.</p>
  <ol class="how"><li>Enregistre le fichier ci-dessous, puis envoie-le sur ton ordinateur, par mail ou avec Drive.</li><li>Branche la montre à l’ordinateur. Ouvre-la comme une clé USB, puis <b>GARMIN</b>, puis <b>NewFiles</b>.</li><li>Glisse le fichier dedans, éjecte la montre et débranche-la.</li><li>Sur la montre, ouvre <b>Entraînement</b>, puis <b>Entraînements</b> ou <b>Séances</b>.</li></ol>
  <details class="mtr"><summary>Ça ne marche pas ?</summary><ul><li><b>Pas de dossier NewFiles</b> : utilise <b>Workouts</b>.</li><li><b>Sur Mac</b>, la montre n’apparaît souvent pas. Installe OpenMTP, gratuit, et ferme Garmin Express.</li><li><b>Séance absente</b> : redémarre la montre, ou supprime d’anciens entraînements.</li><li><b>Pas de menu Entraînements</b> : ce modèle n’accepte pas les séances.</li></ul></details>
  ${MW.steps.length > 50 ? `<div class="alrt">${ic('info')}<p>Cette séance fait ${MW.steps.length} étapes. Beaucoup de montres s’arrêtent à 50.</p></div>` : ''}<p class="sub">Fichier conforme au format de Garmin, mais pas encore essayé sur une vraie montre.</p><p class="sub" id="zn"></p><div class="bar">${btn('mtrOk', 'Enregistrer le fichier', 'main')}</div>`
  : `<p>COROS, Suunto, Polar, Apple et les autres n’ont pas, à notre connaissance, de dossier où copier une séance par câble. Deux solutions :</p><ol class="how"><li><b>Garde ton téléphone sur toi.</b> Touche Commencer, puis le haut-parleur : l’appli annonce chaque étape dans tes écouteurs.</li><li><b>Recrée la séance dans l’appli de ta montre</b>, si elle le permet. Garde le déroulé sous les yeux.</li></ol><p class="sub">Certaines montres reçoivent aussi des séances depuis intervals.icu, un site gratuit avec compte qui lit ce type de fichier. Nous ne l’avons pas essayé.</p><p class="sub" id="zn"></p><div class="bar">${btn('mtrOk', 'Avoir le fichier', 'soft')}${btn('close', 'Fermer', 'main')}</div>`);

// ---------- Rétrospective de l'année
const RU = retroUI({ store, acts, today, ic, ico, btn, seg, head, esc, pl, chip, sheet, toastIn, open: f => open(f), render: () => render(), route: () => route(), saveBlob: (...a) => saveBlob(...a), apres: f => charts.push(f), x: { exo, spOf, off: w => PO.spare(w), name: spName, sol: solId, evs: id => spEvs(id), recV: (b, s) => plain(recV(b, s)), tint: id => getComputedStyle(document.documentElement).getPropertyValue(`--c${spN(id)}`).trim() } });
const MZ = mosaiqueUI({ acts, today, ic, ico, btn, seg, head, top, empty, esc, pl, fdate, chip, name: spName, sol: solId, sheet, toastIn, open: f => open(f), render: () => render(), route: () => route(), saveBlob: (...a) => saveBlob(...a), apres: f => charts.push(f) });
// ---------- Partage
let H = null; // image en préparation : { o contenu, phs photos proposées, ph photo choisie, own photo ajoutée ici, s style, fmt, hero, tit, cad, th vignettes, blob, url }
const plain = h => new DOMParser().parseFromString(String(h), 'text/html').body.textContent.replace(/\u202f|\u00a0/g, ' ');
const imP = () => S.set.im ||= { s: 'terrain', fmt: 'post', c: {} }, imC = k => imP().c[k] || PT.STYLES[k][1];
const shImg = () => H.url ? `<img src="${H.url}" alt="Aperçu de l’image">` : `<p class="sub">${H.err || 'Préparation de l’image…'}</p>`;
const shareSheet = () => { const phs = H.phs.length || H.own, col = Object.entries(PT.COULS).filter(([k]) => H.s !== 'photo' || k !== 'nuit'); return head('Partager en image') + `${H.ses?.l.length ? `<div class="chips scroll">${[['', 'La séance'], ...H.ses.l.map(([r, d]) => [r, `Faite ${d === today() ? 'aujourd’hui' : `le ${dshort(d)}`}`])].map(([v, n]) => `<button data-a="shS" data-v="${v}" aria-pressed="${v === H.src}">${n}</button>`).join('')}</div>` : ''}<div class="shp ${H.s === 'colle' ? 'dam' : ''}">${shImg()}</div>
  <div class="ims ${H.fmt}" role="group" aria-label="Style">${Object.entries(PT.STYLES).map(([k, [n]]) => `<button data-a="shSt" data-v="${k}" aria-pressed="${k === H.s}"><span class="${k === 'colle' ? 'dam' : ''}"><img data-th="${k}" ${H.th[k] ? `src="${H.th[k]}"` : ''} alt=""></span>${n}</button>`).join('')}</div>${seg('shF', H.fmt, [['post', 'Publication'], ['story', 'Story']])}
  ${PT.isPh(H.s) ? `${phs ? '' : '<p class="sub">Ce style est fait pour une photo. Sans photo, il montre le sol de ton sport.</p>'}<div class="phs">${phs ? `<button data-a="shPh" data-v="" aria-pressed="${!H.ph}" class="nop"><span>Sans photo</span></button>` : ''}${H.phs.map(id => `<button data-a="shPh" data-v="${id}" aria-pressed="${H.ph === id}" aria-label="Utiliser cette photo">${pic(id)}</button>`).join('')}${H.own ? `<button data-a="shPh" data-v="own" aria-pressed="${H.ph === 'own'}" aria-label="Utiliser cette photo"><img src="${H.own}" alt=""></button>` : ''}<label class="${phs ? '' : 'wide'}">${ic('cam')}<span>${phs ? 'Autre photo' : 'Choisir une photo'}</span><input type="file" class="vh" id="shf" accept="image/*" data-c="shFile"></label></div>${H.ph ? `<label class="fld">Cadrage de la photo<input type="range" id="shcad" min="0" max="100" value="${Math.round(H.cad * 100)}" data-i="shCad"></label>` : ''}` : ''}
  ${H.o.tr || H.o.rows?.length || H.o.bars || H.o.stats.length > 1 ? `<label class="sw"><span>${H.o.tr ? 'Montrer le tracé et le détail' : 'Montrer le détail'}</span><input type="checkbox" data-c="shV" ${H.viz ? 'checked' : ''}></label>` : ''}${H.o.tr && H.viz ? `<label class="sw"><span>Cacher le départ et l’arrivée</span><input type="checkbox" data-c="shH" ${H.hid ? 'checked' : ''}></label>${H.hid && !H.parts.length ? '<p class="sub">Ce parcours reste trop près de son départ : le tracé n’apparaît pas sur l’image.</p>' : ''}` : ''}
  <div class="fld">Couleur<div class="cls" role="group">${col.map(([k, n]) => `<button data-a="shC" data-v="${k}" aria-pressed="${k === imC(H.s)}"><i style="background:${PT.pal(k, H.o.sols[0]).bg}"></i>${n}</button>`).join('')}</div></div>
  ${H.o.stats.length > 1 ? `<div class="fld">Chiffre mis en avant<div class="chips scroll">${H.o.stats.map(([v], i) => `<button data-a="shN" data-v="${i}" aria-pressed="${i === H.hero}">${esc(v)}</button>`).join('')}</div></div>` : ''}
  <label class="fld">Titre<input id="shtit" data-i="shTit" maxlength="60" value="${esc(H.tit ?? H.o.title)}" autocomplete="off"></label>
  ${H.s === 'colle' ? '<p class="sub">Enregistre l’image dans tes photos. Dans ta story Instagram, touche l’icône des autocollants, puis Photo, et choisis-la.</p>' : ''}<p class="sub" id="zn"></p><div class="bar">${btn('shSave', 'Enregistrer', 'soft', H.blob ? '' : 'disabled')}${btn('shGo', `${ic('share')}Partager`, 'main', H.blob ? '' : 'disabled')}</div>`; };
// L'image et les vignettes se remplacent sans redessiner la fenêtre, pour ne pas couper la saisie du titre
async function shBuild() {
  const me = H, n = me.n = (me.n || 0) + 1, ok = () => H === me && me.n === n; me.err = '';
  try {
    const src = me.ph === 'own' ? me.own : me.ph && await PH.url(me.ph), photo = src ? await PH.image(src) : null, o = { ...me.o, title: me.tit?.trim() || me.o.title, parts: me.parts }, p = s => ({ s, fmt: me.fmt, c: imC(s), det: me.viz, hero: me.hero, cad: me.cad, photo });
    if (!ok()) return; const b = await PT.render(o, p(me.s)); if (!ok()) return; if (me.url) URL.revokeObjectURL(me.url); me.blob = b; me.url = URL.createObjectURL(b); shShow();
    for (const k of Object.keys(PT.STYLES)) { await new Promise(r => setTimeout(r, 40)); if (!ok()) return; const v = await PT.vignette(o, p(k)); if (!ok()) return; me.th[k] = v; const i = sheet.querySelector(`[data-th="${k}"]`); if (i) i.src = v; }
  } catch { if (ok() && !me.url) { me.err = 'L’image n’a pas pu être préparée.'; shShow(); } }
}
const shShow = () => { if (!sheet.open || sheetFn !== shareSheet) return; const z = sheet.querySelector('.shp'); if (z) z.innerHTML = shImg(); sheet.querySelectorAll('[data-a=shSave],[data-a=shGo]').forEach(b => { b.disabled = !H.blob; }); };
const shRe = () => { const x = sheet.querySelector('.ims')?.scrollLeft || 0; drawSheet(); shSee(x); shBuild(); };
// Garde le style choisi visible dans la rangée
const shSee = x => { const z = sheet.querySelector('.ims'), b = z?.querySelector('[aria-pressed=true]'); if (!b) return; z.scrollLeft = x; const g = b.getBoundingClientRect(), r = z.getBoundingClientRect(); if (g.left < r.left || g.right > r.right) z.scrollLeft += g.left - r.left - (r.width - g.width) / 2; };
let shT; const shSoon = ms => { clearTimeout(shT); shT = setTimeout(() => { if (H) shBuild(); }, ms); };
const shName = () => `sportpagnan-${today()}.${H.blob.type === 'image/png' ? 'png' : 'jpg'}`;
const shParts = () => { const p = H.o.tr ? TR.decode(H.o.tr) : []; H.parts = p.length < 2 ? [] : H.hid ? TR.hide(p) : [p]; };
const openShare = (o, phs = [], ph = phs[0] || '', ses, st = '') => { const p = imP(); H = { ses, src: '', o, phs, ph, own: '', s: st || (ph ? PT.isPh(p.s) ? p.s : 'photo' : PT.isPh(p.s) || !PT.STYLES[p.s] ? 'terrain' : p.s), fmt: p.fmt, hero: 0, cad: .5, th: {}, blob: null, url: '', viz: true, hid: true, parts: [] }; shParts(); open(shareSheet); shSee(0); shBuild(); };
// Détail d'une activité sur l'image. rows : l'essentiel, log : tout ; tr et el, sets, balls, score ou bars : de quoi dessiner la séance
const LOADS = ['kg', 'pc', 'secl'];
const shSets = l => { const a = l.flatMap(([t, s]) => LOADS.includes(t) ? s.map(x => x.a) : []), top = Math.max(0, ...a), m = {}; l.forEach(([t, s]) => s.forEach(x => { m[isSec(t)] = Math.max(m[isSec(t)] || 1, x.b); })); return l.map(([t, s]) => { const kg = LOADS.includes(t) && s.some(x => x.a > 0); return [kg ? nf(Math.max(...s.map(x => x.a)), 1) : '', s.map(x => [kg ? Math.max(.12, Math.sqrt(x.a / top)) : (top ? .25 : .4) + (top ? .35 : .6) * x.b / m[isSec(t)], nf(x.b, 0)])]; }); };
const shViz = a => {
  if (a.l) {
    const l = a.l.items.map(i => { const w = i.sets.filter(s => !s.k), e = exo(i.ex), b = w.reduce((m, s) => !m || s.a * 1e3 + s.b > m.a * 1e3 + m.b ? s : m, null); return b && { ex: i.ex, e, w, b }; }).filter(Boolean), rec = new Set(L.recordsIn(S.logs, a.l, exo).map(r => r.ex)), kg = l.filter(x => LOADS.includes(x.e.type) && x.b.a > 0), best = kg.find(x => rec.has(x.ex)) || kg[0];
    return { top: best && [`${nf(best.b.a, 2)} kg`, best.e.name], rows: l.map(x => [x.e.name, plain(`${pl(x.w.length, 'série')}, ${fmtSet(x.e.type, x.b)}`)]), log: l.map(x => [x.e.name, plain(L.fmtSets(x.e.type, x.w))]), sets: shSets(l.map(x => [x.e.type, x.w])) };
  }
  const e = a.e, s = evSp(e), more = [e.dp && [`${nf(e.dp, 0)} m`, 'Dénivelé'], e.el && [`${nf(Math.max(...e.el), 0)} m`, 'Point haut'], e.hr && [`${e.hr.a}`, 'Cœur moyen'], e.hr && [`${e.hr.x}`, 'Cœur max'], e.feel && [FEEL[e.feel - 1], 'Ressenti']].filter(Boolean).map(z => z.map(plain)), log = more.map(([v, n]) => [n, v]), plus = more.filter(x => /^(Dén|Cœur moyen)/.test(x[1]));
  if (e.tr) return { tr: e.tr, el: e.el, log, plus };
  const ok = (e.laps || []).filter(x => x.ok + x.ko > 0); if (ok.length) return { rows: ok.map(x => [x.t, `${x.ok} sur ${x.ok + x.ko}`]), balls: ok.map(x => [x.t, x.ok, x.ko]), plus };
  if (e.kind === 'match' && CO.duel(s, e)) { const sc = [...String(e.res || '').matchAll(/(\d{1,3})\s*[-–/]\s*(\d{1,3})/g)].map(x => [+x[1], +x[2]]).slice(0, 7); if (sc.length) { const rows = sc.length > 1 ? sc.map((x, i) => [`Set ${i + 1}`, x.join('-')]) : []; return { score: sc, plus, rows, log: [...rows, ...log] }; } }
  const q = seqOf(e), f = q ? SQ.flat(q) : [], tps = (e.laps || []).filter(x => x.s > 0).map(x => [x.t, clock(Math.round(x.s))]); return { plus, log: [...tps, ...log], rows: tps, ...(f.length > 1 && { bars: f.map(x => [Math.max(20, SQ.secs(x, s, usualPace(s.id))), x.z]) }) };
};
const shObj = ref => { const x = phOf(ref), l = ref[0] === 'l' ? x : null, a = l ? { l, min: l.min } : { e: x, min: x.min }, date = l ? dkey(l.t) : x.date, r = l ? L.recordsIn(S.logs, l, exo).length : BI.beaten(spEvs(x.sp || 'volley'), x, evSp(x)).length, v = shViz(a), fc = facts(a).map(z => z.map(plain)), ph = fc.findIndex(z => /^(Victoire|Défaite|Résultat|Cotation)$/.test(z[1])); if (ph > 0) fc.unshift(...fc.splice(ph, 1)); const o = { sols: [solId(l ? 'muscu' : x.sp || 'volley')], kick: l ? 'Muscu' : evSp(x).name, title: l ? l.name : x.kind === 'match' ? evName({ ...x, km: 0 }) : x.name || (x.ty && SQ.typeOf(evSp(x), x.ty)?.name) || evTitle(x), sub: `${cap(fdate(date, { weekday: 'long', day: 'numeric', month: 'long' }))}${r ? `, ${pl(r, 'record')} battu${r > 1 ? 's' : ''}` : ''}`, min: a.min, stats: [...(v.top ? [v.top] : []), ...fc, ...(v.plus || [])], ...v }; if (o.title === o.kick) { o.title = cap(fdate(date)); o.sub = r ? `${pl(r, 'record')} battu${r > 1 ? 's' : ''}` : ''; } return o; };
// Partager une séance : à un ami, sur sa montre, en défi ou en image
const sesSh = (k, id) => () => { const n = sesDone(k, id).length, d = `data-k="${k}" data-id="${id}"`; return head('Partager la séance') + `<ul class="ags">${[['lien', 'user', 'L’envoyer à un ami', 'Un lien pour l’ajouter à son appli'], ['mtr', 'watch', 'L’envoyer sur ma montre', 'Garmin, avec un ordinateur'], ['sesDf', 'flag', 'Défier un ami dessus', 'Vous comparez vos résultats'], ['sesIm', 'cam', 'Image pour les réseaux', n ? 'La séance, ou une de tes dernières fois' : 'Le contenu de la séance']].map(([a, i, t, u]) => `<li class="ag"><button data-a="${a}" ${d}><i class="sp nt">${ic(i)}</i><span><b>${t}</b><span>${u}</span></span>${ic('right')}</button></li>`).join('')}</ul>`; };
const sesDone = (k, id) => k === 's' ? lastWo(id).slice(0, 6).map(e => ['e-' + e.id, e.date]) : S.logs.filter(l => l.tpl === id && !l.live).sort((a, b) => b.t - a.t).slice(0, 6).map(l => ['l-' + l.id, dkey(l.t)]);
const sesObj = (k, id) => {
  if (k === 's') { const q = seq(id), s = spOf(q.sp), t = seqTot(q), f = SQ.flat(q), ty = SQ.typeOf(s, q.ty), rec = x => /^(pause|récup|repos)/i.test(x.n), m = f.filter(x => !rec(x)).length, l = q.b.flatMap(b => b.st.filter(x => !rec(x)).map(x => [x.n, `${b.r > 1 ? `${b.r} × ` : ''}${SQ.qty(x)}`])); return { sols: [solId(q.sp)], kick: s.name, title: q.name, sub: ty && ty.name !== q.name ? ty.name : '', min: t.min, stats: [[L.dur(t.min), 'Durée prévue'], ...(t.km ? [[L.fmtKm(s, t.km), t.est ? 'Distance estimée' : 'Distance']] : []), ...(m > 1 ? [[nf(m, 0), 'Étapes']] : [])].map(z => z.map(plain)), rows: l.map(z => z.map(plain)), ...(s.k === 'dist' && f.length > 1 && { bars: f.map(x => [Math.max(20, SQ.secs(x, s, usualPace(s.id))), x.z]) }) }; }
  const t = tpl(id), fin = finOf(t), row = u => i => { const e = exo(i.ex); return [e.name, plain(itemTxt(u, i, e).split(' · ')[0])]; }, n = t.items.length + (fin ? fin.items.length : 0);
  return { sols: [solId('muscu')], kick: CATS[t.cat] || 'Muscu', title: t.name, sub: t.circ ? t.name.includes(L.CIRC[t.circ.m].name) ? '' : L.CIRC[t.circ.m].name : fin ? `Avec ${L.CIRC[fin.circ.m].name} à la fin` : '', stats: [[L.dur(mins(t)), 'Durée prévue'], [nf(n, 0), n < 2 ? 'Exercice' : 'Exercices'], ...(t.circ ? [] : [[nf(t.items.reduce((a, i) => a + i.sets, 0), 0), 'Séries']])].map(z => z.map(plain)), min: mins(t), rows: [...t.items.map(row(t)), ...(fin ? fin.items.map(row(fin)) : [])], ...(!t.circ && { plan: true, sets: shSets(t.items.map(i => [exo(i.ex).type, Array.from({ length: i.sets }, () => ({ a: 0, b: i.hi }))])) }) };
};
const sesArg = (k, id) => { const q = k === 's' ? seq(id) : tpl(id); return k === 's' ? [q, spOf(q.sp), S.mine.some(m => m.id === q.sp)] : [q, exo]; }, sesPk = (k, id) => (k === 's' ? PT.packSeq : PT.packTpl)(...sesArg(k, id));
const shRecap = (per, key) => { const b = BI.bounds(per, key), r = BI.recap(acts(), b.from, b.to), n = recapRecs(r.list), km = r.by.filter(x => x.km).sort((x, y) => y.km - x.km)[0], w = BI.weekRuns(r.list.map(a => a.date), addDays(b.to, -1), PO.spare).best; return { o: { sols: r.by.slice(0, 5).map(x => solId(x.sp)), kick: { week: 'Ma semaine', month: 'Mon mois', year: 'Mon année' }[per], title: perName(per, key), sub: [per !== 'week' && w > 1 && `${w} semaines d’affilée`, n && `${pl(n, 'record')} battu${n > 1 ? 's' : ''}`].filter(Boolean).join(', '), stats: [[L.dur(r.min), 'Temps total'], [nf(r.n, 0), r.n < 2 ? 'Activité' : 'Activités'], per === 'week' || !km ? [nf(r.days, 0), r.days < 2 ? 'Jour actif' : 'Jours actifs'] : [L.fmtKm(spOf(km.sp), spOf(km.sp).m ? km.km : Math.round(km.km)), spName(km.sp)]].map(z => z.map(plain)), min: r.min, rows: r.by.slice(0, 5).map(x => [spName(x.sp), plain(`${L.dur(x.min)}${x.km ? `, ${L.somKm(spOf(x.sp), x.km)}` : ''}`), x.min / (r.by[0].min || 1)]) }, phs: r.list.flatMap(a => (a.l || a.e).ph || []).slice(0, 12) }; };
const saveBlob = async (blob, name) => { const dl = window.claude?.use && await window.claude.use('downloads'); if (dl) return dl.save({ filename: name, data: blob }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); };
// Ouvre le menu de partage du téléphone, sinon copie le lien
// all : ce qui est copié à la place du lien seul, et dit ce qu'on annonce alors
async function sendLink(title, text, url, all = url, dit = 'Lien copié.') {
  try { if (navigator.share) return await navigator.share({ title, text, url }); } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(all); toast(dit); } catch { open(() => head('Lien à envoyer') + `<label class="fld">Copie ce lien<textarea rows="4" readonly>${esc(all)}</textarea></label>`); }
}
const HOME = () => location.origin + location.pathname.replace(/index\.html$/, '');
// ---------- Actions
const route = () => { let h; try { h = decodeURIComponent(location.hash.slice(1)); } catch {} h ||= 'aujourdhui'; const i = h.indexOf('-'); return i < 0 ? [h] : [h.slice(0, i), h.slice(i + 1)]; };
const rid = () => route()[1], eT = () => tpl(rid()), eL = () => S.logs.find(l => l.id === rid());
const newTpl = o => { const t = { id: uid(), name: 'Nouvelle séance', cat: 'muscu', items: [], ...(!o && { an: 1 }), ...o }; S.tpls.push(t); save(); return t; };
const RESTS = [0, 10, 15, 20, 30, 45, 60, 75, 90, 105, 120, 150, 180, 210, 240, 300];
let onExo = null;
const A = {
  // Période voisine : elle remplace la précédente, un seul retour suffit. Écran d'où l'on vient : c'est un retour
  go: d => { close(); const [r] = route(); if (['semaine', 'mois', 'annee', 'etape'].includes(r) && d.to.startsWith(r + '-')) location.replace('#' + d.to); else if (!PA.revient(d.to, true)) go(d.to); }, go2: d => location.replace('#' + d.v),
  back: d => { const [h, to] = d.to.split('~'); if (h === 'hist' && PA.reculable()) history.back(); else PA.revient(h === 'hist' ? to || (S.live ? 'live' : 'aujourdhui') : d.to); },
  close, undo: () => { if (undoSnap) { store.replaceState(L.undo(...undoSnap.map(x => JSON.parse(x)), JSON.parse(store.snapshot()))); undoSnap = null; toastEl.hidden = true; if (route()[0] === 'programme' && !PG(route()[1])) location.replace('#programmes'); render(); } },
  choose: () => open(addSheet), free: () => begin({ name: 'Séance libre', items: [] }),
  start: d => { const t = tpl(d.id); if (!t.items.length) return go('seance-' + t.id); begin({ tpl: t.id, name: t.name, plan: d.plan, items: t.items, ...(t.circ && { circ: t.circ }), ...(finOf(t) && { fin: structuredClone(t.fin) }) }); },
  trainSkill: d => { const s = SKILLS.find(x => x.id === d.id), { cur } = L.skillStep(s, S.logs, S.skills); begin({ name: s.name, items: s.steps.slice(Math.max(0, cur - 1), cur + 1).reverse().map(([ex, sets, g]) => ({ ex, sets, lo: Math.max(1, Math.ceil(g * .6)), hi: g, rest: 120 })) }); },
  tick: d => { const s = SKILLS.find(x => x.id === d.s), k = d.s + d.n; S.skills[k] = !L.skillStep(s, S.logs, S.skills).ok[d.n]; save(); render(); },
  newTpl: () => { const t = newTpl(); blankId = t.id; openItem = -1; go('seance-' + t.id); },
  restore: () => { TEMPLATES.forEach(t => tpl(t.id) || S.tpls.push(structuredClone(t))); save(); render(); },
  tplMenu: d => open(() => head(esc(tpl(d.id).name)) + `<div class="stack">${!tpl(d.id).circ && tpl(d.id).items.length > 1 ? btn('ssNew', 'Créer un superset', 'soft') : ''}${tpl(d.id).circ || tpl(d.id).fin || !tpl(d.id).items.length ? '' : btn('finAdd', 'Finir par un circuit chronométré', 'soft')}${btn('dupTpl', 'Dupliquer', 'soft', `data-id="${d.id}"`)}${btn('delTpl', 'Supprimer', 'soft', `data-id="${d.id}"`)}</div>`),
  dupTpl: d => { const t = newTpl({ ...structuredClone(tpl(d.id)), id: uid(), name: tpl(d.id).name + ' (copie)' }); close(); go('seance-' + t.id); },
  delTpl: d => { close(); location.replace('#seances'); undoable('Séance supprimée.', () => { store.replaceState({ ...S, tpls: S.tpls.filter(t => t.id !== d.id), plan: S.plan.filter(p => p.tpl !== d.id || p.log) }); }); },
  tcirc: d => { const t = blk(d); if (d.v) { const { name, ...c } = L.CIRC[d.v]; if (t.circ?.m !== d.v) t.circ = { m: d.v, ...c }; } else delete t.circ; save(); render(); },
  cst: d => {
    const c = blk(d).circ, f = d.f, dir = +d.d;
    if (f === 'rounds') c.rounds = Math.max(1, Math.min(40, c.rounds + dir));
    else { const [min, max] = { on: [5, 300], off: [0, 180], pause: [0, 300] }[f], v = c[f], st = v + (dir < 0 ? -1 : 0) < 60 ? 5 : 15; c[f] = Math.max(min, Math.min(max, v + dir * st)); }
    save(); render();
  },
  fav: d => { const on = !xs(d.id).fav; setX(d.id, { fav: on }); save(); main.querySelectorAll('.fav').forEach(b => { if (b.dataset.id === d.id) b.setAttribute('aria-pressed', on); }); toast(on ? 'Ajouté aux favoris.' : 'Retiré des favoris.'); },
  muO: d => open(muSheet(d.v)), muAll: () => { muAll = true; render(); }, muHow: () => open(muHow),
  week: d => location.replace('#semaine-' + d.k), rtab: d => { RCU.tab(d.v); render(); }, recSh: d => openShare(RCU.image(d.id), [], '', undefined, 'dessin'), modAll: () => { modAll = true; render(); }, recAll: () => { recAll = true; render(); }, ptab: d => { ptab = d.v; render(); scrollTo(0, 0); }, coAll: () => { coAll = true; render(); }, exAll: () => { exAll = true; render(); }, hf: d => { hf = d.v; render(); }, cue: () => { cueOn = !cueOn; render(); }, geste: d => { open(() => head(esc(exo(d.id).name)) + G3.boite(d.id)); G3.monter(sheet.querySelector('.g3'), d.id); },
  goal: d => { const g = goalOf(d.kind, d.key), ms = d.kind === 'ex' && goalMs(d.key); O = g ? { ...g } : { kind: d.kind, key: d.key, ...(ms && { m: ms.includes(metric) ? metric : ms.includes(L.mainMetric(exo(d.key).type, L.historyOf(S.logs, d.key), exo(d.key).bw)) ? L.mainMetric(exo(d.key).type, L.historyOf(S.logs, d.key), exo(d.key).bw) : ms[0] }), v: '', by: addDays(today(), 90) }; open(goalSheet); },
  goalM: d => { O.m = d.v; drawSheet(); }, goalPick: () => open(goalPick),
  goalEx: () => picker({ title: 'Choisir un exercice', cb: ([id]) => setTimeout(() => { go('exo-' + id); setTimeout(() => A.goal({ kind: 'ex', key: id }), 60); }) }),
  goalOk: () => {
    const v = L.num(O.v), old = S.goals.find(g => g.id === O.id); if (!(v > 0)) { toastIn('Indique la valeur à atteindre.'); return $('#gv').focus(); } if (!O.by || O.by <= today()) return toastIn('Choisis une date à venir.');
    const u = goalU(O), poids = O.kind === 'meas' && isBody(O.key), cur = goalCur(O);
    if (cur !== null && (poids ? v === cur : u.low ? v >= cur : v <= cur)) return toastIn(`Tu es déjà à ${goalVal(O, cur)}. Vise ${poids ? 'une autre valeur' : u.low ? 'plus bas' : 'plus haut'}.`);
    // changer seulement la date garde le point de départ
    const same = old && old.v === v && old.m === O.m, g = { id: O.id || uid(), kind: O.kind, key: O.key, ...(O.m && { m: O.m }), v, by: O.by, d0: same ? old.d0 : today(), v0: same ? old.v0 : cur };
    S.goals = old ? S.goals.map(x => x === old ? g : x) : [...S.goals, g]; if (O.kind === 'ex') metric = O.m; save(); close(); toast('Objectif enregistré.');
  },
  goalDel: () => { const id = O.id; close(); undoable('Objectif supprimé.', () => { S.goals = S.goals.filter(g => g.id !== id); }); },
  peek: d => open(peekSheet(d.id)),
  // ajouter
  add: () => open(addSheet), late: () => XP.ouvrir(), seaPa: () => { paO = !paO; render(); }, ...XP.A, gym: () => open(gymSheet), gymComp: () => openLog('muscu', { kind: 'match' }), log: d => { const k = today(), l = S.events.filter(e => e.date === k && !L.evDone(e) && (e.sp || 'volley') === d.v); openLog(d.v, l.length === 1 ? { id: l[0].id, auto: k } : {}); }, volNew: d => openLog(d.v),
  gymPast: d => {
    const t = tpl(d.id), k = S.plan.find(x => x.id === d.plan)?.date, at = !k ? Date.now() - mins(t) * 6e4 : k < today() ? +kdate(k) + 18 * 36e5 : Math.max(+kdate(k), Date.now() - mins(t) * 6e4), l = { id: uid(), tpl: t.id, name: t.name, t: at, min: Math.round(mins(t)), feel: 0, note: '', items: t.items.map(i => ({ ex: i.ex, ...(i.ef && { ef: i.ef }), sets: mkSets(exo(i.ex), i.sets, i.lo, i.ex, L.varOf(i)).map(({ a, b }) => ({ a, b })) })) };
    close(); undoable('Séance notée. Ajuste-la si besoin.', () => { S.logs.push(l); const p = S.plan.find(x => d.plan ? x.id === d.plan : x.tpl === t.id && x.date === dkey(at) && !x.log); if (p) p.log = l.id; }); go('bilan-' + l.id); setTimeout(() => { edit = true; render(); }, 50);
  },
  logSrc: d => { if (d.v === 'imp') openSor(B.sp); else if (sheetFn !== logSheet) { if (B?.run && S.run && B.sp === J.sp) open(logSheet); /* retour au relevé de la séance guidée */ else A.log({ v: J.sp }); } }, bkind: d => { const s = spOf(B.sp); B.kind = d.v === 'tour' ? 'match' : d.v; B.fm = d.v === 'tour' ? 't' : ''; if (B.kind === 'match' && !B.est && s.k !== 'dist') B.gr = ''; drawSheet(); }, bwin: d => { B.res = B.res.startsWith(d.v) ? '' : d.v; drawSheet(); }, bfeel: d => { B.feel = B.feel === +d.v ? 0 : +d.v; drawSheet(); }, bmore: () => { B.more = true; drawSheet(); },
  bkm: d => { const s = spOf(B.sp), st = stepKm(s), n = B.km / st; B.km = Math.max(st, Math.round((+d.d > 0 ? Math.floor(n + 1.001) : Math.ceil(n - 1.001)) * st * 100) / 100); scaleT(); drawSheet(); },
  bset: d => { if (spOf(B.sp).k === 'dist') { B.km = +d.v; scaleT(); } else B.min = +d.v; drawSheet(); },
  bday: d => { if (d.v === 'x') B.pick = true; else { B.date = d.v; B.pick = false; } drawSheet(); if (d.v === 'x') $('#bdate').showPicker?.(); },
  evEd: d => { const e = S.events.find(x => x.id === d.id); openLog(e.sp || 'volley', { id: e.id, ed: true, km: e.km || 0, min: e.min || 0, feel: e.feel || 0, gr: e.gr || '', nb: e.nb || 0, laps: e.laps || null, url: e.url || '', est: false, src: '', v: 0, more: !!(e.h || e.dp || e.name) }); },
  drOpen: () => { if (!DR) return; toastEl.hidden = true; B = DR.b; if (B.id && !S.events.some(e => e.id === B.id)) B.id = ''; B0 = '{}'; open(logSheet); }, plOpen: () => { if (PQ) Q = PQ; PQ = null; toastEl.hidden = true; Q0 = '{}'; open(planSheet); },
  bnot: () => { const id = B.id; B0 = ''; close(); undoable('Retiré du calendrier.', () => evSans(id)); },
  bok: () => {
    if ((B.kind !== 'match' || B.nt) && !(B.min >= 1 / 6)) { toastIn('Indique la durée.'); return $('#bm').focus(); }
    const s = spOf(B.sp), id0 = B.auto && B.date !== B.auto ? '' : B.id /* prévu trouvé tout seul, mais noté pour un autre jour */, pv = id0 || B.run ? [] : S.events.filter(e => e.date === B.date && !L.evDone(e) && (e.sp || 'volley') === B.sp && e.kind === B.kind), id = pv.length === 1 ? pv[0].id : id0 /* ce qui était prévu ce jour-là est noté, au lieu d'être doublé */, { sp, kind, km, min, feel, date, h, opp, res, name, url, ty, wo, gr, nb, laps, ph, run } = B, dp = L.num(B.dp); if (!(min > 0) && !(km > 0)) return toastIn('Indique au moins une durée.'); if (s.k === 'dist' && s.id !== 'ski' && !(km > 0)) return toastIn('Indique la distance.');
    if (odd(L.oddLog(s, B), `b${km}|${min}`)) return;
    const o = { date, kind, min: Math.round(min * 100) / 100, feel, h, ok: true, own: true, ...(ph.length && { ph }), ...(km && { km: Math.round(km * 1000) / 1000 }), ...(dp && { dp }), ...(name.trim() && { name: name.trim() }), ...(url && { url }), ...(kind === 'entr' && { ...(ty && { ty }), ...(wo && { wo }), ...(String(gr).trim() && { gr: String(gr).trim() }), ...(nb > 0 && { nb: +nb }), ...(laps?.length && { laps }) }), ...(kind === 'match' && { opp: opp.trim(), res: CO.duel(s, B) ? res.trim() : '', home: null, place: '', ...(!CO.duel(s, B) && { ...(B.fm && { fm: 't' }), ...(B.rk > 0 && { rk: B.rk }), ...(B.of > 0 && B.of >= B.rk && { of: B.of }), ...(B.cat.trim() && { cat: B.cat.trim() }), ...(s.k !== 'dist' && String(gr).trim() && { gr: String(gr).trim() }) }) }) };
    if (id !== id0) for (const f of ['h', 'opp', 'res']) if (!o[f]) delete o[f];
    const nid = S.events.some(e => e.id === id) ? id : uid(), fait = run ? S.run?.laps.map(x => x.n) : null;
    B0 = ''; setDraft(null); close(); undoable(`${esc(evName({ ...o, ...spF(sp) }))} : ${B.ed ? 'modifié' : 'noté'}.${kind === 'match' && CU.mot({ ...S.events.find(e => e.id === id), ...spF(sp), ...o }).replace(/.+/, ' $&.') || ''}`, () => { const e = S.events.find(x => x.id === id); if (e) { ['fm', 'rk', 'of', 'cat'].forEach(k => { delete e[k]; }); if (B.ed) ['ph', 'dp', 'ty', 'wo', 'name', 'gr', 'nb', 'laps', 'km', 'url'].forEach(k => { delete e[k]; }); const { home, place } = e; Object.assign(e, o, home !== undefined && { home, place }); } else S.events.push({ id: nid, ...spF(sp), ...o }); S.sports ||= []; if (sp !== 'muscu' && !S.sports.includes(sp)) S.sports.push(sp); if (run) S.run = null; }); if (run) { FI.debut('e-' + nid, fait); location.replace('#fin-e-' + nid); }
  },
  // séances des autres sports
  stab: d => { stab = d.v; render(); scrollTo(0, 0); }, goSeqs: d => { close(); qa = ''; stab = d.v || ''; go('seances'); }, newAny: () => open(newAnySheet), newSp: d => open(newSpSheet(d.v)),
  seqNew: d => { const s = spOf(d.sp), q = d.v ? tySeq(s, d.v) : { id: uid(), sp: s.id, name: 'Nouvelle séance', an: 1, b: [{ r: 1, st: [] }] }; if (!d.v) { S.seqs.push(q); blankId = q.id; } if (!d.v || route()[0] !== 'seances') stab = s.id; save(); close(); go('sport-' + q.id); }, tyGo: d => { if (S.live || S.run) return busyGo(); const q = tySeq(spOf(d.sp), d.v); save(); startRun(q); }, cfg: d => { cfg = cfg === d.id ? '' : d.id; render(); scrollTo(0, 0); },
  mtr: d => { MW = d.k === 's' ? MT.ofSeq(seq(d.id), SQ.qty) : gymFit(tpl(d.id)); open(mtrSheet); }, mtrM: d => { mtrM = d.v; drawSheet(); }, mtrOk: async () => { try { await saveBlob(new Blob([MT.fit(MW)], { type: 'application/octet-stream' }), `${slug(MW.name).slice(0, 40) || 'seance'}.fit`); toastIn('Fichier enregistré dans les téléchargements.'); } catch { toastIn('Le fichier n’a pas pu être enregistré.'); } },
  seqMenu: d => open(() => head(esc(seq(d.id).name)) + `<div class="stack">${btn('seqDup', 'Dupliquer', 'soft', `data-id="${d.id}"`)}${btn('seqDel', 'Supprimer', 'soft', `data-id="${d.id}"`)}</div>`),
  seqDup: d => { const q = { ...structuredClone(seq(d.id)), id: uid(), name: seq(d.id).name + ' (copie)' }; S.seqs.push(q); save(); close(); go('sport-' + q.id); },
  seqDel: d => { close(); location.replace('#seances'); undoable('Séance supprimée. Ce qui est planifié reste au calendrier.', () => { S.seqs = S.seqs.filter(q => q.id !== d.id); }); },
  sqTy: d => {
    const q = seq(rid()), s = spOf(q.sp), old = SQ.typeOf(s, q.ty)?.name, had = SQ.tyList(s, q.ty).some(t => t.id === d.v), ty = SQ.toggleTy(s, q.ty, d.v), t = SQ.typeOf(s, ty);
    if (q.name === old || q.name === 'Nouvelle séance' || !q.name.trim()) q.name = t ? t.name : 'Nouvelle séance'; if (ty) q.ty = ty; else delete q.ty; save(); render();
    if (!had && q.b.some(b => b.st.length)) toast(`${esc(SQ.tyList(s, d.v)[0].name)} : ajouté.`, `<button data-a="sqMore" data-v="${d.v}">Mettre ses étapes</button>`);
  },
  sqFill: () => { const q = seq(rid()); undoable('Déroulé ajouté.', () => { q.b = SQ.build(SQ.typeOf(spOf(q.sp), q.ty).b); }); },
  // Les étapes d'un type ajouté passent avant le retour au calme
  sqMore: d => { const q = seq(rid()), t = SQ.tyList(spOf(q.sp), d.v)[0], add = SQ.build(SQ.core(t)); undoable('Étapes ajoutées.', () => { const z = q.b.at(-1), x = z.st.at(-1); if (z.r === 1 && x && x.z === 0 && z.st.length > 1) { z.st.pop(); q.b.push(...add, { r: 1, st: [x] }); } else if (z.r === 1 && x && x.z === 0) q.b.splice(-1, 0, ...add); else q.b.push(...add); }); },
  atT: d => { const x = atGroups()[d.g].st[d.n], i = Y.sel.findIndex(z => z.src === x); if (i < 0) Y.sel.push({ src: x }); else Y.sel.splice(i, 1); drawSheet(); }, atR: d => { Y.r = Math.min(99, Math.max(1, Y.r + +d.d)); drawSheet(); },
  atOwn: () => { const x = { n: Y.q.trim(), u: 't', v: 60, z: 2 }; Y.own.push(x); Y.sel.push({ src: x }); Y.q = ''; drawSheet(); },
  atOk: () => {
    const q = seq(rid()), b = q.b[Y.b], st = Y.sel.map(z => structuredClone(z.src)), many = Y.r > 1, out = st.flatMap((x, i) => Y.rest && x.z && (many || b?.r > 1 || i < st.length - 1) ? [x, { n: 'Repos', u: 't', v: Y.rest, z: 0 }] : [x]);
    if (b && !many) b.st.splice(Y.k ?? b.st.length, 0, ...out); else if (b) q.b.splice(b.st.length ? Y.b + 1 : Y.b, b.st.length ? 0 : 1, { r: Y.r, st: out }); else q.b.push({ r: Y.r, st: out });
    const end = !b; save(); close(); render(); if (end) scrollTo(0, 1e6);
  },
  veUn: d => { if (VE.vite()) return; Q.av = Q.av?.de === d.v ? null : { de: Q.date, a: d.v }; Q.date = d.v; drawSheet(); }, veTout: () => { if (VE.vite()) return; Q.mv = !Q.mv; drawSheet(); }, vePg: () => { if (VE.vite()) return; PN.mv = !PN.mv; drawSheet(); },
  veOk: d => { const x = S.plan.find(z => z.id === d.id) || S.events.find(z => z.id === d.id), m = x && VE.rencontre(x); close(); if (m) undoable('C’est noté, elle reste là.', () => { x.vm = m; }); },
  mvTo: d => { const x = (d.k === 'p' ? S.plan : S.events).find(z => z.id === d.id), on = busy(d.v, d.id); close(); if (x) /* retirée depuis dans une autre fenêtre */ undoable(`Déplacée au ${fdate(d.v)}${on.length ? `, avec ${esc(on[0])}` : ''}${VE.apres(x, d.v)}.${RV.warn(x)}`, () => { x.date = d.v; if (d.k === 'e') x.own = true; }); },
  planSeq: d => { const q = seq(d.id); Q = { ...wantQ(), sp: q.sp, kind: 'entr', min: 60 }; setWo(d.id); Q0 = JSON.stringify(Q); open(planSheet); },
  blR: d => { const b = seq(rid()).b[d.b]; b.r = Math.min(99, Math.max(1, b.r + +d.d)); save(); close(); render(); }, blAdd: d => openPick(-1, +d.r), blMenu: d => open(blMenu(+d.b)),
  blMv: d => { const l = seq(rid()).b; L.moveItem(l, +d.b, +d.b + +d.d); save(); close(); }, blDup: d => { const l = seq(rid()).b; l.splice(+d.b + 1, 0, structuredClone(l[d.b])); save(); close(); }, blDel: d => { close(); undoable('Bloc supprimé.', () => { const q = seq(rid()); q.b.splice(d.b, 1); if (!q.b.length) q.b.push({ r: 1, st: [] }); }); },
  stOpen: d => { E = { id: rid(), b: +d.b, k: +d.k }; open(stSheet); },
  stAdd: d => openPick(+d.b),
  stMore: () => { const k = E.k + 1; openPick(E.b); Y.k = k; }, stDup: () => { const l = seq(E.id).b[E.b].st; l.splice(E.k + 1, 0, structuredClone(l[E.k])); E.k++; save(); drawSheet(); toastIn('Étape dupliquée.'); },
  // Choisir un autre atelier reprend ses valeurs habituelles
  stN: d => { const x = stX(), y = SQ.preset(spOf(seq(E.id).sp), d.v); if (y) { ['w', 'g'].forEach(k => delete x[k]); Object.assign(x, structuredClone(y)); } else x.n = d.v; save(); drawSheet(); }, stV: d => { stX().v = +d.v; save(); drawSheet(); }, stZ: d => { stX().z = +d.v; save(); drawSheet(); }, stGm: d => { const x = stX(); if (d.v) x.g = x.g ? `${x.g} + ${d.v}` : d.v; else delete x.g; save(); drawSheet(); }, stG: d => { const x = stX(); if (x.g === d.v) delete x.g; else x.g = d.v; save(); drawSheet(); },
  stU: d => { const x = stX(); if (x.u === d.v) return; x.u = d.v; x.v = { t: 300, d: 400, r: 6 }[d.v]; if (d.v === 'r') x.w = SQ.wordsOf(spOf(seq(E.id).sp))[0] || 'répétitions'; else delete x.w; if (graded() && !SQ.detOf(spOf(seq(E.id).sp), x.w || '', seq(E.id).ty)) delete x.g; save(); drawSheet(); },
  stW: d => { const x = stX(); x.w = d.v; if (graded() && !SQ.detOf(spOf(seq(E.id).sp), x.w, seq(E.id).ty)) delete x.g; save(); drawSheet(); },
  stMv: d => { const l = seq(E.id).b[E.b].st; L.moveItem(l, E.k, E.k + +d.d); E.k += +d.d; save(); drawSheet(); }, stDel: () => { const { id, b, k } = E; close(); undoable('Étape supprimée.', () => { seq(id).b[b].st.splice(k, 1); }); },
  bwo: d => { const q = seq(d.v); B.wo = q ? q.id : ''; B.name = q ? q.name : ''; B.ty = q?.ty || ''; if (q) { const t = seqTot(q); B.min = t.min; if (t.km) B.km = t.km; B.src = 'wo'; if (B.v && B.km) B.v = B.min / B.km; } drawSheet(); }, bty: d => { B.ty = SQ.toggleTy(spOf(B.sp), B.ty, d.v); drawSheet(); }, tyAll: () => { tyAll = true; if (sheet.open) drawSheet(); else render(); }, bgrs: d => { B.gr = B.gr === d.v ? '' : d.v; drawSheet(); },
  runGo: d => startRun(seq(d.id)), runEv: d => { const e = S.events.find(x => x.id === d.id); startRun(seqOf(e), e.id); },
  runPause: () => { audio(); hush(); SQ.pause(S.run, Date.now()); save(); render(); wake(); }, runPrev: () => { SQ.prev(S.run, Date.now()); runB = 0; save(); render(); }, runNext: (d, b) => { if (b?.matches?.('.btn')) { if (Date.now() < dockT) return; dockT = Date.now() + 450; } /* un double appui sur « C’est fait » ne saute pas l'étape d'après */ audio(); const v = S.run, l = SQ.flat(v), n0 = v.n; SQ.next(v, Date.now()); runB = 0; if (v.ech && v.done) return EU.fin(); const eau = S.set.eauR && EA.etape(v, l[v.n], l[n0], Date.now()); if (v.done) ring(); else if (eau) goutte(); save(); render(); scrollTo(0, 0); runSay(v, eau); },
  runOk: d => { const v = S.run, x = SQ.flat(v)[v.n]; v[d.v]++; buzz(12); if (v.ok + v.ko >= x.v) return A.runNext(); save(); render(); }, runStop: () => open(stopSheet), runEnd: () => { const v = S.run, now = Date.now(); if (v.pausedAt) SQ.pause(v, now); const x = SQ.flat(v)[v.n]; if (x) SQ.stop(v, now); save(); const s = spOf(v.sp); if (runAsk(s, SQ.result(v, s, usualPace(v.sp), now))) { close(); render(); scrollTo(0, 0); } else A.runSave(); },
  runDrop: () => { close(); location.replace('#aujourdhui'); undoable('Séance abandonnée.', () => { S.run = null; }); },
  // Même chemin que le formulaire, sans l'ouvrir pour rien : il reste affiché seulement s'il manque quelque chose
  runSave: () => { A.runLog(); A.bok(); },
  runLog: () => { const v = S.run, s = spOf(v.sp), r = SQ.result(v, s, usualPace(v.sp), Date.now()), ev = S.events.some(e => e.id === v.ev && !L.evDone(e)) ? v.ev : ''; openLog(v.sp, { id: ev, kind: 'entr', wo: v.wo, ty: v.ty, name: v.name, min: r.min, ...((v.km || r.km) && { km: v.km || r.km }), date: dkey(v.start), h: new Date(v.start).toTimeString().slice(0, 5), gr: r.gr, nb: r.nb, laps: r.laps, est: false, guess: r.est && !v.km, run: true }); },
  // sports
  spTog: d => { const l = spList(), i = l.indexOf(d.v); if (i < 0) l.push(d.v); else l.splice(i, 1); save(); PS.trouve(); if (sheet.open) drawSheet(); else render(); },
  welOk: () => { S.sports = W.on; if (W.me.trim()) S.set.me = W.me.trim(); W = null; PS.oublie(); save(); render(); scrollTo(0, 0); }, spEdit: () => open(spSheet),
  spNew: () => { N = { name: '', k: 'club' }; open(spNewSheet); }, nk: d => { N.k = d.v; drawSheet(); },
  nok: () => { const name = N.name.trim(); if (!name) return toastIn('Donne un nom à ton sport.'); const s = { id: 'x-' + uid(), name, k: N.k, min: 60, ...(N.k === 'club' && { g: 'Match' }), ...(N.k === 'dist' && { pace: 'h' }) }; S.mine.push(s); spList().push(s.id); save(); if (S.sports) open(spSheet); else close(); },
  spGo: d => { ptab = d.v; go('progres'); }, sm: d => { sm = d.v; render(); }, sea: d => { sea = d.v; render(); }, spSea: () => { sea = ptab; mode = 'saison'; go('planning'); },
  hrAdd: d => openSor('', d.id), hrAt: d => { J.at = +d.v; drawSheet(); },
  hrOk: async () => { const me = J, o = J.acts[J.at], id = J.to, z = S.events.find(e => e.id !== id && R.known([e], o)); if (!o || me.go) return; if (z) return toastIn(`Cette activité est déjà dans ton journal, le ${fdate(z.date)}. Supprime-la d’abord pour la mettre ici.`);
    me.go = true; await R.traces([o]); me.go = false; if (J !== me || !sheet.open) return; if (!o.hr) return toastIn('Pas de fréquence cardiaque dans cette activité.');
    close(); undoable(`Cardio ajouté : ${o.hr.a} bpm en moyenne.`, () => R.attach(S.events.find(e => e.id === id), o, true)); },
  sorImp: () => openSor(), sback: () => openSor(J.sp), sno: d => { J.no = J.no.includes(d.v) ? J.no.filter(x => x !== d.v) : [...J.no, d.v]; drawSheet(); },
  sok: async () => { const l = sorOn(), all = [...l, ...sorTr()], me = J; if (!all.length || me.go) return; let r; me.go = true; drawSheet();
    await R.traces(all, (k, n) => { if (J !== me || !sheet.open) return false; if (k % 10 === 0 && n > 10 && $('#zp')) $('#zp').textContent = `Lecture des fichiers : ${k} sur ${n}. Garde l’appli ouverte.`; return true; });
    if (J !== me || !sheet.open) return; close(); undoable('', () => { r = R.merge(S.events, all, uid); S.sports ||= []; [...new Set(l.filter(o => !o.to).map(o => o.sp))].forEach(x => { if (x && !S.sports.includes(x)) S.sports.push(x); }); }); ptab = (x => x.to ? evSp(S.events.find(e => e.id === x.to)).id : x.sp || ptab)(all.at(-1)); toast(`${[(r.add || (!r.upd && !r.tra && !sorTr().length)) && pl(r.add, 'activité ajoutée', 'activités ajoutées'), r.upd && pl(r.upd, 'complétée'), r.tra && `${pl(r.tra, 'activité')} avec tracé ou cardio en plus`].filter(Boolean).join(', ') || 'Rien de nouveau dans ces fichiers'}.`, '<button data-a="undo">Annuler</button>'); go('progres'); },
  finGo: () => { const v = S.live; if (!GU.ask(v.fin.items, null, items => { v.fin = { ...v.fin, items }; A.finOn(); })) A.finOn(); }, // une gêne signalée en route vaut aussi pour le circuit de fin
  finOn: () => { const v = S.live; DX.moi(v); Object.assign(v, { main: v.items, items: v.fin.items.map(mkCirc(v.fin.circ)), circ: { ...v.fin.circ }, cur: 0, restEnd: 0, hold: 0, pace: null, auto: 0, side: 0, go: false, done: 0, sk: [] }); v.c0 = v.pausedAt = Date.now(); circK = -1; save(); close(); render(); scrollTo(0, 0); },
  finBack: () => { const v = S.live; v.items = v.main; delete v.main; delete v.circ; v.done = 0; v.cur = Math.max(0, v.items.findIndex(i => curSet(i) >= 0)); save(); render(); },
  finSkip: () => { A.finBack(); finish(); },
  circGo: () => { const v = S.live; audio(); v.go = true; v.c0 = Date.now(); if (!v.main) v.start = v.c0; v.pausedAt = 0; circK = 0; save(); render(); scrollTo(0, 0);  say(`Place-toi. Premier exercice, ${exo(S.live.items[0].ex).name}.`); },
  circPause: () => { const v = S.live; audio(); hush(); if (v.pausedAt) { v.c0 += Date.now() - v.pausedAt; v.pausedAt = 0; } else v.pausedAt = Date.now(); save(); render(); },
  circSkip: d => {
    const v = S.live, steps = L.circSteps(v.circ, v.items.length), el = circEl(v), p = L.circAt(steps, el); if (p.end) return;
    audio(); const s = steps[p.n], n = +d.d > 0 ? p.n + 1 : el - s.from > 3 || !p.n ? p.n : p.n - 1;
    // un effort passé avant sa moitié ne compte pas ; y revenir l'efface de la liste
    if (n > p.n && s.k === 'work' && el < s.from + s.dur / 2) v.sk.push(p.n); v.sk = v.sk.filter(x => x < n);
    v.c0 -= ((n < steps.length ? steps[n].from : circTotal(v)) - el) * 1000; circK = n; circB = 0; save(); render(); tick();
  },
  circStop: () => { const v = S.live; v.pausedAt ||= Date.now(); v.done = v.last = Date.now(); save(); render(); scrollTo(0, 0); },
  circBack: () => { S.live.done = 0; save(); render(); },
  circSave: () => { const v = S.live, n = circCount(v); if (v.items.some((i, k) => n[k] && !i.b)) return toast('Indique au moins 1 par tour.'); v.items.forEach((i, k) => { i.sets = Array.from({ length: n[k] }, () => ({ a: i.a, b: i.b, ok: true })); }); if (v.main) v.items = [...v.main, ...v.items.map(i => ({ ...i, c: 1 }))]; finish(); },
  tcat: d => { eT().cat = d.v; save(); render(); },
  openItem: d => { const k = itKey(d); openItem = openItem === k ? -1 : k; render(); },
  itm: d => {
    const o = blk(d), i = o.items[d.n], s = isSec(exo(i.ex).type), dir = +d.d;
    if (d.f === 'sets') i.sets = Math.max(1, Math.min(12, i.sets + dir));
    else if (d.f === 'rest') { const k = RESTS.findIndex(r => r >= i.rest); i.rest = RESTS[Math.max(0, Math.min(RESTS.length - 1, k + dir))]; }
    else { i[d.f] = Math.max(1, i[d.f] + dir * (s ? 5 : 1)); if (s && i[d.f] % 5) i[d.f] = Math.max(5, Math.round(i[d.f] / 5) * 5); if (d.f === 'lo') i.hi = Math.max(i.hi, i.lo); else i.lo = Math.min(i.lo, i.hi); }
    if (!o.circ) keepDef(i);
    save(); render();
  },
  move: d => { const m = +d.n + +d.d; L.moveItem(blk(d).items, +d.n, m); openItem = itKey({ ...d, n: m }); save(); render(); },
  finAdd: () => { const { name, ...c } = L.CIRC.tab; eT().fin = { circ: { m: 'tab', ...c }, items: [] }; save(); A.addItems({ b: 1 }); },
  finDel: () => { openItem = -1; undoable('Circuit retiré.', () => { delete eT().fin; }); },
  delItem: d => { openItem = -1; undoable('Exercice retiré.', () => { L.removeItem(blk(d).items, +d.n); }); },
  swapItem: d => { const i = blk(d).items[d.n], e = exo(i.ex); picker({ title: 'Remplacer', gx: i.ex, has: blk(d).items.map(x => x.ex), cat: e.cat, group: e.group, cb: ([id]) => { if (isSec(exo(id).type) !== isSec(e.type)) Object.assign(i, { lo: defItem(id).lo, hi: defItem(id).hi }); i.ex = id; if (!L.canEf(exo(id).type)) delete i.ef; } }); },
  addItems: d => { const t = eT(), o = blk(d); picker({ title: d.b ? 'Exercices du circuit' : 'Ajouter des exercices', has: o.items.map(x => x.ex), multi: true, ss: !o.circ, cat: d.b ? '' : t.cat, cb: ids => { const n = o.items.length; o.items.push(...ids.map(defItem)); if (P.link && ids.length > 1) L.superset(o.items, ids.map((_, k) => n + k)); openItem = -1; } }); },
  dfEx: () => { const y = sheet.scrollTop, xs = D.xs || []; picker({ title: 'Exercice du défi', ok: e => EXOS.includes(e) && exM(e.id).length > 0, par: xs, lab: 'Dans la séance', sel: [D.ex], back: () => { open(defiSheet); sheet.scrollTop = y; }, cb: ([id]) => { if (id !== D.ex) { D.ex = id; D.xm = ''; D.tv = ''; } } }); },
  pick: d => { if (!P.multi) { P.cb([d.id]); save(); close(); return render(); } const off = P.sel.includes(d.id); P.sel = off ? P.sel.filter(x => x !== d.id) : [...P.sel, d.id]; P.par = (P.par || []).filter(x => P.sel.includes(x)); if (!off) P.par.push(d.id); drawSheet(); const i = $('#q-pk'); i.onfocus = () => setTimeout(() => i.select()); /* la recherche reste pour en prendre un autre, et la suivante la remplace */ },
  pickOk: () => { P.cb(P.sel); save(); close(); render(); },
  libCat: d => { F.cat = d.v; F.group = ''; close(); render(); }, libTy: () => open(libTy), libAll: () => open(libAll), libSp: d => { if (sheet.open) close(); F.sp = d.v; F.group = ''; render(); scrollTo(0, 0); $('.libs [aria-pressed=true]')?.scrollIntoView({ block: 'nearest', inline: 'center' }); },
  gst: d => { const g = GS.geste(d.id), k = GS.demoDe(g), on = G3.GESTES.has(k); open(() => head(esc(g.nom)) + `<div class="gst">${chip(g.sp, 'xs')}<span>${esc(spName(g.sp))}</span></div><p class="cons">${esc(g.c)}.</p>` + (on ? G3.boite(k) : '')); if (on) G3.monter(sheet.querySelector('.g3'), k); }, libGrp: d => { F.group = d.v; render(); const z = $('.zon'), y = z.nextElementSibling.offsetTop - z.offsetHeight - 8; if (scrollY > y) scrollTo(0, y); },
  pkCat: d => { P.cat = d.v; P.group = ''; drawSheet(); }, pkGrp: d => { P.group = d.v; drawSheet(); },
  gear: () => { const back = sheet.open && sheetFn === pickSheet; gearBack = back; open(gearSheet); },
  gearOk: () => { if (gearBack) open(pickSheet); else close(); render(); },
  newExo: d => { const e = d.id && exo(d.id); onExo = sheet.open && sheetFn === pickSheet; X = e ? { ...e, edit: true } : { name: d.n ? cap(d.n) : '', cat: (onExo ? P.cat : F.cat) || 'muscu', group: '', type: 'kg', cue: '', uni: false, equip: [] }; open(exoSheet); },
  xBack: () => { toastEl.hidden = true; open(exoSheet); },
  xcat: d => { X.cat = d.v; X.group = ''; drawSheet(); },
  xok: () => {
    X.name = X.name.trim(); if (!X.name) return $('#xn').focus();
    X.group = $('#xg').value; const { edit: ed, ...e } = X; X.sv = 1;
    if (ed) Object.assign(S.custom.find(c => c.id === e.id), e); else { e.id = 'x' + uid(); S.custom.push(e); }
    save();
    if (onExo) { if (P.multi) { P.sel.push(e.id); P.par = [...(P.par || []), e.id]; P.cat = e.cat; P.group = ''; P.q = ''; open(pickSheet); } else { P.cb([e.id]); save(); close(); } } else { close(); if (!ed) go('exo-' + e.id); }
    render();
  },
  xdel: () => { const id = X.id; close(); location.replace('#exos'); undoable('Exercice supprimé.', () => { S.custom.find(e => e.id === id).off = true; S.goals = S.goals.filter(g => g.key !== id); S.tpls.forEach(t => [t.items, t.fin?.items || []].forEach(l => { for (let n = l.length; n--;) if (l[n].ex === id) L.removeItem(l, n); })); }); },
  toTpl: d => open(() => head('Ajouter à une séance') + `<ul class="rows">${S.live && !S.live.circ ? `<li><button data-a="toTplOk" data-id="${d.id}" data-t="live"><b>Séance en cours</b><span>${esc(S.live.name)}</span></button></li>` : ''}${S.tpls.map(t => `<li><button data-a="toTplOk" data-id="${d.id}" data-t="${t.id}"><b>${esc(t.name)}</b><span>${pl(t.items.length, 'exercice')}</span></button></li>`).join('')}</ul><div class="bar">${btn('toTplOk', 'Nouvelle séance', 'soft', `data-id="${d.id}" data-t="new"`)}</div>`),
  toTplOk: d => { close(); if (d.t === 'live') { S.live.items.push(mkItem(defItem(d.id))); save(); return toast('Ajouté à la séance en cours.'); } const t = d.t === 'new' ? newTpl({ cat: exo(d.id).cat }) : tpl(d.t); t.items.push(defItem(d.id)); save(); if (d.t === 'new') { openItem = 0; go('seance-' + t.id); } else toast(`Ajouté à ${esc(t.name)}.`, `<button data-a="go" data-to="seance-${t.id}">Régler</button>`); },
  metric: d => { metric = d.v; render(); }, range: d => { range = d.v; render(); }, wm: d => { wm = d.v; render(); },
  // planning
  ...AG.A, agOne: d => AG.open(S.plan.find(p => p.id === d.id) || S.events.find(e => e.id === d.id)),
  mode: d => { mode = d.v; ref = today(); render(); scrollTo(0, 0); }, calF: () => { calF += 2; render(); },
  // On remonte juste assez pour montrer la fin des semaines ajoutées
  calP: () => { const h = main.scrollHeight, y = scrollY; calP += 4; render(); scrollTo(0, Math.max(0, y + main.scrollHeight - h - innerHeight * .55)); }, now: () => { ref = today(); render(); },
  page: d => { const x = kdate(ref.slice(0, 8) + '01'); x.setMonth(x.getMonth() + +d.d); ref = dkey(x); render(); },
  load: d => open(() => head('Charge') + loadBox(d.k)), day: d => open(daySheet(d.k)), plan: d => open(planMenu(d.id)),
  planOn: d => { planFor = null; if (!d.sp && !S.tpls.length && !mySp().length) return go('seances'); Q = newQ(d.k, allByUse()[0]?.id); if (d.sp) { const s = spOf(d.sp); Q.sp = d.sp; Q.kind = s.g ? 'match' : 'entr'; Q.min = s.g && CO.duel(s) ? 90 : s.min || 60; } else { const x = rang()[0]; if (x !== 'muscu') Object.assign(Q, { sp: x, kind: 'entr', min: spOf(x).min || 60 }); } Q0 = JSON.stringify(Q); open(planSheet); },
  planTpl: d => { Q = wantQ(d.id); Q0 = JSON.stringify(Q); open(planSheet); }, prep: d => { Q.rep = d.v; drawSheet(); },
  planOk: () => { if (!Q.date) return; PQ = null; const n = Q.rep === 's' ? Math.floor((kdate(seaEnd()) - kdate(Q.date)) / 6048e5 + 1.01) : +Q.rep, serie = n > 1 ? uid() : undefined, ds = planDates(), vm = VE.gardees(planL(), Q.mv && n > 1); if (!ds.length) return toastIn('Toutes ces dates tombent pendant ta pause.'); for (const [i, date] of ds.entries()) { if (Q.sp) S.events.push({ id: uid(), ...spF(Q.sp), date, kind: Q.kind, min: Math.max(1, Q.min || 60), ...(L.num(Q.km) > 0 && { km: L.num(Q.km) / (spOf(Q.sp).m ? 1000 : 1) }), feel: 0, serie, h: Q.h, ...(Q.kind === 'entr' && seq(Q.wo) && { wo: Q.wo, name: seq(Q.wo).name, ...(seq(Q.wo).ty && { ty: seq(Q.wo).ty }) }), ...vm[i], ...(Q.kind === 'match' && { opp: Q.opp.trim(), home: null, place: '', res: '', ...(Q.fm && { fm: 't' }) }), ...(CU.is(Q) && CU.planifie(spOf(Q.sp), Q)) }); else S.plan.push({ id: uid(), date, tpl: Q.tpl, serie, ...(Q.h && { h: Q.h }), ...vm[i] }); } if (!Q.sp && !Q.tpl) return; const nv = n < 2 && Q.sp && S.events.at(-1); Q0 = ''; save(); close(); render(); toast(n > 1 ? `Planifié sur ${pl(ds.length, 'semaine')}.` : `Planifié ${fdate(Q.date)}.`, nv && CU.is(nv) ? `<button data-a="ev" data-id="${nv.id}">Voir</button>` : ''); },
  unplan: d => { close(); undoable('Retiré du calendrier.' + RV.warn(S.plan.find(x => x.id === d.id)), () => { const p = S.plan.find(x => x.id === d.id); S.plan = S.plan.filter(x => d.all ? !(x.serie === p.serie && x.date >= p.date && !x.log) : x !== p); }); },
  psp: d => { Q.sp = d.v; Q.kind = d.v && 'entr'; Q.min = d.v ? spOf(d.v).min || 60 : 120; Q.km = ''; Q.wo = ''; drawSheet(); },
  pkind: d => { if (!Q.sp && d.v === 'match') Q.sp = 'muscu'; else if (Q.sp === 'muscu' && d.v === 'entr') { Q.sp = ''; return drawSheet(); } const s = spOf(Q.sp); Q.kind = d.v === 'tour' ? 'match' : d.v; Q.fm = d.v === 'tour' ? 't' : ''; if (CU.is(Q)) Q.rep = '1'; Q.min = d.v === 'match' && CO.duel(s) ? 90 : s.min || 60; drawSheet(); },
  ev: d => { CU.ouvre(); toastEl.hidden = true; open(evSheet(d.id)); }, gearDone: () => { close(); render(); },
  evFeel: d => { const e = S.events.find(x => x.id === d.id); e.ok = true; e.feel = e.feel === +d.v ? 0 : +d.v; save(); drawSheet(); render(); },
  evDel: d => { close(); undoable('Retiré du calendrier.' + RV.warn(S.events.find(x => x.id === d.id)), () => { const e = S.events.find(x => x.id === d.id); evSans(d.id); if (d.all) S.events = S.events.filter(x => !(x.serie === e.serie && x.date >= e.date && !L.evDone(x))); }); },
  pgNew: d => { const p = PG(d.id); PN = { p: p.id, from: p.wk ? monday(today()) === today() ? today() : nextMon() : today(), days: p.wk ? PL.daysOf(p) : [...p.days] }; open(pgSheet); }, pgDay: d => { const n = +d.d; PN.days = PN.days.includes(n) ? PN.days.filter(x => x !== n) : [...PN.days, n]; drawSheet(); }, pgFr: d => { PN.from = d.v; drawSheet(); },
  pgOk: () => { const p = PG(PN.p); if (!PN.from || PN.from < today() || pgOn(p.id)) return; close(); undoable('Programme ajouté à ton calendrier.', () => { let o; if (p.wk) { const id = uid(); PL.remap(p, PN.days); o = { ...PL.plan(p, PN.from, id, srcOf, spOf, uid, usualPace), prog: { id, p: p.id, from: PN.from, days: [], sig: pgSig(p) } }; o.prog.c = pgCount(p, o); } else o = PRG.make(p, PN.from, PN.days, uid); pgMv(o); S.prog.push(o.prog); addPg(o); PO.refit(); S.sports ||= []; pgSp(p).forEach(x => { if (x !== 'muscu' && !S.sports.includes(x)) S.sports.push(x); }); }); scrollTo(0, 0); },
  pgAgain: d => { const o = pgOn(d.id); undoable(`Semaine ${+d.w + 1} reprogrammée, la suite est décalée.`, () => { PO.forget(o.id); o.from = addDays(o.from, PRG.again([S.events, S.plan], o.id, +d.w, perOf(o, +d.w), pgDone, today(), uid)); PO.refit(); }); },
  pgStop: d => { const o = pgOn(d.id); if (own(d.id)?.co) location.replace('#programmes'); undoable('Programme arrêté. Tes séances faites sont gardées.', () => { stopPg(o); PU.oublie(o.p); }); },
  // Programme modifié en cours de route : ce qui reste à venir est refait, ce qui est fait ne bouge pas
  pgUpd: d => { const p = own(d.id), o = pgOn(d.id), k = today(), w = pgNow(o).w; undoable('Planning mis à jour.', () => { PO.forget(o.id);
    const n = PL.plan(p, o.from, o.id, srcOf, spOf, uid, usualPace), done = new Set(pgList(o).filter(pgDone).map(x => x.date)), ok = x => x.date >= k && x.pw >= w && !done.has(x.date), old = x => x.pg !== o.id || pgDone(x) || x.date < k;
    o.c = pgCount(p, n); o.sig = pgSig(p); S.events = S.events.filter(old); S.plan = S.plan.filter(old); n.events = n.events.filter(ok); n.plan = n.plan.filter(ok); addPg(n); PO.refit(); cleanPg(o.id); }); },
  pgMake: () => { const p = PL.blank(uid()); if (S.pgs.some(x => x.name === p.name)) p.name += ` ${S.pgs.length + 1}`; S.pgs.push(p); newPg = { id: p.id, was: JSON.stringify(p) }; save(); wkAll = false; go('programme-' + p.id); },
  pgCopy: d => { const p = PG(d.id); let o; if (p.wk) { const m = {}, id = uid(); o = { p: { ...structuredClone(p), id, name: p.name + ' (copie)', co: undefined }, tpls: S.tpls.filter(t => t.pg === p.id), seqs: S.seqs.filter(q => q.pg === p.id) }; for (const k of ['tpls', 'seqs']) o[k] = o[k].map(x => ({ ...structuredClone(x), id: m[x.id] = uid(), pg: id })); [o.p.wk, ...Object.values(o.p.ov).map(v => v.l || [])].flat().forEach(s => { s.ref = m[s.ref] || s.ref; }); } else o = PL.fromReady(p, uid); S.pgs.push(o.p); S.tpls.push(...o.tpls); S.seqs.push(...o.seqs); save(); close(); go('programme-' + o.p.id); toast('Copie créée. Change ce que tu veux.'); },
  pgMenu: d => open(() => head(esc(own(d.id).name)) + `<div class="stack">${btn('pgCopy', 'Dupliquer', 'soft', `data-id="${d.id}"`)}${btn('pgDel', 'Supprimer', 'soft', `data-id="${d.id}"`)}</div>`),
  pgDel: d => { close(); location.replace('#programmes'); undoable('Programme supprimé. Tes séances faites sont gardées.', () => { const o = pgOn(d.id); if (o) stopPg(o); S.pgs = S.pgs.filter(p => p.id !== d.id); S.tpls = S.tpls.filter(t => t.pg !== d.id); S.seqs = S.seqs.filter(q => q.pg !== d.id); }); },
  pgN: d => { const p = own(d.id); p.n = Math.max(1, Math.min(PL.MAX, p.n + +d.d)); save(); render(); }, pgUp: d => { own(d.id).up = +d.v; save(); render(); }, pgLt: d => { own(d.id).light = +d.v; save(); render(); }, pgCut: d => { own(d.id).cut = +d.v; save(); render(); }, wkAll: () => { wkAll = true; render(); },
  wkF: d => { const p = own(d.id), o = p.ov[d.w] ||= {}; if (d.v === '') delete o.f; else o.f = +d.v; if (o.f === undefined && !o.l) delete p.ov[d.w]; save(); render(); }, wkBase: d => { const p = own(d.id); undoable('Semaine type remise.', () => { delete p.ov[d.w].l; if (p.ov[d.w].f === undefined) delete p.ov[d.w]; }); },
  sesAdd: d => { PK = { id: d.id, w: +d.w, d: +d.d, sp: '' }; open(pkSheet); }, pkSp: d => { PK.sp = d.v; drawSheet(); sheet.scrollTop = 0; }, pkBack: () => { PK.sp = ''; drawSheet(); }, pkAll: () => { PK.all = true; drawSheet(); },
  pkFree: () => { const s = spOf(PK.sp); addSes({ k: 'f', min: s.min }); }, pkRef: d => addSes({ k: PK.sp === 'muscu' ? 't' : 's', ref: d.v, min: 0 }),
  pkTy: d => { const s = spOf(PK.sp), t = SQ.typeOf(s, d.v), q = { id: uid(), sp: s.id, name: t.name, ty: t.id, b: SQ.build(t.b), pg: PK.id }; S.seqs.push(q); addSes({ k: 's', ref: q.id, min: 0 }); },
  pkNew: () => { const id = uid(); if (PK.sp === 'muscu') S.tpls.push({ id, name: 'Nouvelle séance', cat: 'muscu', items: [], pg: PK.id }); else S.seqs.push({ id, sp: PK.sp, name: 'Nouvelle séance', b: [{ r: 1, st: [] }], pg: PK.id }); addSes({ k: PK.sp === 'muscu' ? 't' : 's', ref: id, min: 0 }); A.sesEdit(); },
  sesOpen: d => { PK = { id: d.id, w: +d.w, s: d.s }; open(sesSheet); }, sesEdit: () => { const s = sesNow(); edRet = location.hash.slice(1); close(); openItem = -1; go((s.k === 't' ? 'seance-' : 'sport-') + s.ref); },
  sesDay: d => { const s = sesNow(), l = pkList(), day = +d.d, on = l.filter(x => x.d === day && sameSes(x, s)); if (on.length) { const left = l.filter(x => !on.includes(x)), nx = left.find(x => sameSes(x, s)); if (!nx) return toastIn('Garde au moins un jour, ou touche Retirer.'); l.splice(0, l.length, ...left); if (on.some(x => x.id === PK.s)) PK.s = nx.id; } else l.push({ ...s, id: uid(), d: day }); save(); render(); drawSheet(); },
  sesDel: () => { const l = pkList(); close(); undoable('Séance retirée.', () => { l.splice(0, l.length, ...l.filter(s => s.id !== PK.s)); }); },
  bodyNew: () => open(bodySheet), bodyOk: () => { const day = $('#bdy').value, l = bodyT().map(q => [q.k, L.num($('#bd-' + q.k).value)]).filter(x => x[1] > 0); if (!day || day > today()) return toastIn('Choisis une date passée ou aujourd’hui.'); if (!l.length) return toastIn('Remplis au moins une mesure.'); const w = l.find(([k, v]) => L.oddMeas(TQ(k), v, measPts(TQ(k)).at(-1)?.v)); if (odd(w && `${TQ(w[0]).name} : ${nf(w[1], 1)} ${TQ(w[0]).unit}, c’est bien ça ?`, 'm' + w)) return; bdV = {}; close(); undoable(l.length > 1 ? 'Mesures notées.' : 'Mesure notée.', () => { S.meas = S.meas.filter(m => !(m.d === day && l.some(x => x[0] === m.k))); l.forEach(([k, v]) => S.meas.push({ id: uid(), k, d: day, v })); }); go('corps'); },
  voice: () => { if (S.set.voice) return open(volSheet); S.set.voice = true; save(); render(); audio(); speak('Voix activée.'); open(volSheet); },
  voiceOff: () => { S.set.voice = false; hush(); save(); render(); close(); toast('Voix coupée.'); }, volUp: d => { setVol(S.set.vol + +d.v); document.querySelectorAll('[data-vol]').forEach(x => { x.textContent = volTxt(); }); document.querySelectorAll('[data-i=vol]').forEach(x => { x.value = S.set.vol * 100; }); volTry(); }, volTry: () => volTry(),
  ssNew: d => { const l = d.live ? S.live.items : eT().items; U = { live: !!d.live, sel: d.live ? [S.live.cur] : [], rest: 90 }; if (d.live && curSet(l[S.live.cur]) < 0) U.sel = []; open(ssSheet); }, ssPick: d => { const n = +d.n; U.sel = U.sel.includes(n) ? U.sel.filter(x => x !== n) : [...U.sel, n]; drawSheet(); },
  ssOk: () => { const l = ssItems(), v = U.live && S.live, it = v && v.items[U.sel[0]]; close(); openItem = -1; undoable('Superset créé.', () => { const c = v && v.items[v.cur]; L.superset(l, U.sel, U.rest); if (v) { v.cur = v.items.indexOf(it); v.restEnd = 0; if (it !== c || v.auto) relance(v); } }); },
  ssOff: d => undoable('Superset séparé.', () => { const l = S.live && route()[0] === 'live' ? S.live.items : 0; if (l) L.groups(l).find(g => g.includes(l[+d.n]))?.forEach(i => { i.sep = 1; }); L.unlink(l || eT().items, +d.n); }),
  measAdd: d => { const v = L.num($('#mval').value), day = $('#mday').value; if (!(v > 0) || !day) { toast('Indique une valeur.'); return $('#mval').focus(); } if (odd(L.oddMeas(TQ(d.k), v, measPts(TQ(d.k)).at(-1)?.v) && `${nf(v, 1)} ${TQ(d.k).unit}, c’est bien ça ?`, `n${d.k}${v}`, toast)) return; S.meas = S.meas.filter(m => !(m.k === d.k && m.d === day && isBody(d.k))); S.meas.push({ id: uid(), k: d.k, d: day, v }); save(); render(); toast('Noté.'); },
  measDel: d => undoable('Mesure supprimée.', () => { S.meas = S.meas.filter(m => m.id !== d.id); }),
  setBar: d => { S.set.bar = +d.v; save(); render(); }, exBar: d => { setX(S.live.items[S.live.cur].ex, { bar: +d.v }); save(); drawSheet(); },
  barre: () => open(barreSheet), plate: d => { const v = +d.v, p = S.set.plates; S.set.plates = p.includes(v) ? p.filter(x => x !== v) : [...p, v]; save(); render(); if (sheet.open) drawSheet(); },
  exNote: () => open(noteSheet(S.live.items[S.live.cur].ex)),
  addWarm: () => { const it = S.live.items[S.live.cur]; DX.chacun(S.live, it, () => it.sets.unshift(...warmFor(it).map(s => ({ ...s, a0: s.a, ok: false, k: 'w' })))); save(); render(); },
  season: () => { const k = today(), y = +k.slice(0, 4) + (k.slice(5) > '06-30'); Z = seaOf(sea) ? structuredClone(seaOf(sea)) : { from: k, to: `${y}-06-30`, days: {}, off: [], skip: [] }; open(seasonSheet); },
  zday: d => { const o = Object.values(Z.days).at(-1); if (Z.days[d.d]) delete Z.days[d.d]; else Z.days[d.d] = { h: o?.h || (spOf(sea).k === 'club' ? '20:00' : '18:30'), min: o?.min || spOf(sea).min || 60 }; drawSheet(); },
  zadd: () => { Z.off.push({ from: today(), to: addDays(today(), 7) }); drawSheet(); }, zdel: d => { Z.off.splice(d.n, 1); drawSheet(); },
  zok: () => {
    if (Z.from > Z.to || Z.off.some(o => o.from > o.to)) return toastIn('Une date de fin est avant son début.'); if (!Object.keys(Z.days).length) return toastIn('Choisis au moins un jour.');
    close(); const ds = zDates();
    undoable(`${pl(ds.length, 'date')} au calendrier.`, () => { setSea(sea, Z); S.events = S.events.filter(e => !auto(e)); const kept = new Set(S.events.filter(e => (e.sp || 'volley') === sea).map(e => e.auto)); ds.filter(x => !kept.has(x.date)).forEach(x => { const o = PM.cours1(S, sea, x.date); /* déjà placé par la première semaine : le même cours, pas un deuxième */ if (o?.ps) Object.assign(o, { auto: x.date }, !L.evDone(o) && x); else S.events.push({ id: uid(), ...spF(sea), kind: 'entr', feel: 0, auto: x.date, ...x }); }); });
  },
  zoff: () => { close(); undoable('Entraînements à venir retirés.', () => { S.events = S.events.filter(e => !auto(e)); setSea(sea, null); }); },
  imp: () => { G = { txt: '', err: '', no: [] }; open(impSheet); }, mread: () => readCal(G.txt), mback: () => { G.list = null; drawSheet(); },
  mno: d => { G.no = G.no.includes(d.x) ? G.no.filter(x => x !== d.x) : [...G.no, d.x]; drawSheet(); },
  mok: () => { const l = M.forTeam(G.list, G.team).filter(m => !G.no.includes(m.ext)); close(); let r; undoable('', () => { S.set[teamK()] = G.team; r = M.merge(S.events, l, uid, sea); }); toast(`${pl(r.add, 'match ajouté', 'matchs ajoutés')}, ${pl(r.upd, 'mis à jour', 'mis à jour')}.`, '<button data-a="undo">Annuler</button>'); },
  // séance en cours
  jump: d => { S.live.cur = +d.n; S.live.hold = 0; S.live.auto = S.live.side = 0; save(); render(); scrollTo(0, 0); },
  next: () => { const v = S.live; if (DX.attend(v)) { DX.passe(v, 1 - v.duo.w); return AD.tourne(); } const k = L.nextStep(v.items, v.cur).i; A.jump({ n: k }); },
  ls: d => { const it = S.live.items[S.live.cur], s = it.sets[curSet(it)], t = exo(it.ex).type; const st = d.f === 'a' ? (t === 'cm' ? 1 : t === 'cht' ? .05 : S.set.step) : isSec(t) ? 5 : 1; s[d.f] = Math.max(0, Math.round((s[d.f] + d.d * st) * 100) / 100); save(); render(); },
  // Un seul choix par séance : accepter vaut pour les autres exercices laissés de côté, garder aussi. Chacun peut revenir en arrière
  rpOk: () => { const v = S.live, cur = v.items[v.cur], r = rpOf(cur); if (!r || r.k === 'pause') return render(); RP.appliquer(exo(cur.ex), cur, r, rpO(cur)); if (r.k === 'bas') { v.rp = cur.rp = 1; let n = 0; v.items.forEach(i => { const x = i !== cur && i.rp === undefined && !i.sets.some(s => s.ok) && rpOf(i); if (x && x.k === 'bas') { RP.appliquer(exo(i.ex), i, x, rpO(i)); i.rp = 1; n++; } }); if (n) toast(n > 1 ? `Fait aussi pour ${n} autres exercices.` : 'Fait aussi pour un autre exercice.'); } save(); render(); },
  rpNo: () => { const v = S.live, it = v.items[v.cur]; if (it.rp === 1) { const w = it.sets.filter(s => !s.k), old = mkItem({ ...it, sets: w.length }).sets; w.forEach((s, k) => { if (!s.ok) Object.assign(s, { a: old[k].a, a0: old[k].a0, b: old[k].b }); }); } else v.rp = 0; it.rp = 0; save(); render(); },
  adv: d => { const it = S.live.items[S.live.cur]; it.sets.forEach(s => { if (!s.ok && !s.k) { s.a = s.a0 = +d.v; if (d.w !== 'more') s.b = it.lo; } }); save(); render(); },
  warm: d => { const it = S.live.items[S.live.cur], s = it.sets[d.n]; s.k = s.k ? undefined : 'w'; it.nowarm = true; save(); render(); toast(s.k ? 'Série d’échauffement, hors statistiques.' : 'Série de travail.'); },
  rir: d => { const s = DX.tous(S.live).find(s => s.ask); if (!s) return; if (s.r === +d.v) delete s.r; else s.r = +d.v; save(); render(); },
  redo: d => { const v = S.live, s = v.items[v.cur].sets[d.n]; if (v.restEnd) repos0 = { id: v.id, end: v.restEnd, dur: v.restDur, auto: v.auto }; v.pace = null; s.ok = false; s.re = 1; delete s.ask; delete s.r; v.restEnd = v.hold = v.auto = v.side = 0; save(); render(); },
  setAdd: () => { const it = S.live.items[S.live.cur], s = it.sets.at(-1) || it.p?.at(-1) || { a: 0, b: it.lo }; it.sets.push({ a: s.a, a0: s.a, b: s.b, ok: false }); save(); render(); },
  setDel: () => { const a = S.live.items[S.live.cur].sets; a.splice(curSet({ sets: a }) >= 0 ? a.findLastIndex(s => !s.ok) : a.length - 1, 1); if (curSet({ sets: a }) < 0) relance(S.live); save(); render(); },
  eff: d => { FX = { i: blk(d).items[d.n] }; open(effSheet); }, effLive: () => { const v = S.live; FX = { i: v.items[v.cur], live: true }; if (v.pace) { v.pace = null; v.auto = v.side = 0; } open(effSheet); },
  efK: d => { const t = FX.i.ef?.t; setEf(d.v === 'iso' ? { k: 'iso', s: 20 } : { ...(d.v && { k: d.v }), ...(d.v === 'exc' ? { t: [5, 0, 1, 0] } : d.v === 'exp' ? { t: [2, 0, 0, 0] } : t && { t }) }); },
  efT: d => { const f = structuredClone(FX.i.ef), up = +d.d; if (d.k === 's') f.s = Math.max(5, Math.min(300, f.s + (f.s + up > 60 || (f.s === 60 && up > 0) ? 15 : 5) * up)); else f.t[d.k] = Math.max(0, Math.min(30, f.t[d.k] + up)); setEf(f); },
  pace: () => { const v = S.live, it = v.items[v.cur], s = it.sets[curSet(it)]; audio(); if (v.pace) paceEnd(v); else { v.pace = { n: v.cur, t: Date.now(), r: s.b || it.lo }; paceK = -2; } save(); render(); },
  hold: () => { const v = S.live, it = v.items[v.cur]; audio(); if (v.hold) { if (Date.now() >= v.hold) it.sets[curSet(it)].b = Math.max(1, Math.round((Date.now() - v.hold) / 1000)); v.hold = 0; } else { v.hold = Date.now() + 3000; holdRang = false; } save(); render(); },
  valid: () => {
    const v = S.live, it = v.items[v.cur], n = curSet(it), s = it.sets[n]; audio();
    if (v.pace) paceEnd(v);
    if (v.hold) { if (Date.now() >= v.hold) s.b = Math.max(1, Math.round((Date.now() - v.hold) / 1000)); v.hold = 0; } v.side = 0; // avant le départ, la durée prévue reste
    if (!s.b) { toast('Indique au moins 1.'); return $('#lb')?.focus(); }
    if (!v.auto) {
      const e = exo(it.ex), h = [...L.historyOf(DX.logs(), it.ex, Infinity, L.varOf(it)).flatMap(x => x.work), ...it.sets.filter(x => x.ok)], w = L.oddSet(e.type, s, { a: Math.max(0, ...h.map(x => x.a)), b: Math.max(0, ...h.map(x => x.b)) });
      if (odd(w ? `${w === 'a' ? `${nf(s.a, 2)} kg` : isSec(e.type) ? VX.time(s.b) : pl(s.b, 'répétition')}, c’est bien ça ?` : e.type === 'kg' && !e.bar && !s.a && !s.k && !it.sets.some(x => x.ok) ? 'Série sans charge ?' : '', `s${it.ex}${n}|${s.a}|${s.b}`, toast)) return;
    }
    it.sets.slice(n + 1).forEach(x => { if (!x.ok && !x.k && !s.k && x.a0 === s.a0 && exo(it.ex).type !== 'cht') x.a = x.a0 = s.a; });
    DX.tous(v).forEach(x => { delete x.ask; });
    if (S.set.rir && !s.k && ['kg', 'pc', 'rep'].includes(exo(it.ex).type) && exo(it.ex).cat !== 'mob' && !L.isIso(it.ef)) { s.ask = 1; delete s.r; }
    const re = s.re; delete s.re; s.a0 = s.a; s.ok = true; if (!v.last && Date.now() - v.start > 36e5) v.start = Date.now(); /* lancée puis laissée de côté : elle commence vraiment ici, le bon jour */ v.last = Date.now(); dockT = v.last + 450; const eau = !re && S.set.eauR && EA.serie(v, it, v.last), bo = eau ? BOIS : ''; if (eau) goutte(); if (DX.tour(v, s, re)) { repos0 = null; return AD.tourne(bo); } const r = L.nextStep(v.items, v.cur);
    if (re) { // série corrigée : on reprend la place et le repos d'avant, une fois toutes les corrections faites
      const o = v.items.findIndex(i => i.sets.some(x => x.re && !x.ok)), to = o < 0 ? r.i : o, mv = to !== v.cur; v.cur = to;
      if (o < 0) { if (repos0?.id === v.id && repos0.end > Date.now() && !r.end) { v.restEnd = repos0.end; v.restDur = repos0.dur; v.auto ||= repos0.auto; } repos0 = null; }
      if (v.auto && !v.restEnd) autoNext(v, 5); save(); render(); if (mv) scrollTo(0, 0); return;
    }
    repos0 = null; const moved = r.i !== v.cur; v.cur = r.i;
    const rest = s.k ? Math.min(60, it.rest) : it.rest; // pause courte à l'échauffement
    if (r.rest && rest) { v.restDur = rest; v.restEnd = Date.now() + rest * 1000; }
    if (v.auto && !(r.rest && rest)) autoNext(v, 5);
    if (r.rest && rest) { if (v.auto) setSay(v, `${bo}Repos, ${VX.time(rest)}. Ensuite,`); else say(`${bo}Repos, ${VX.time(rest)}.`); } else if (moved || (v.auto && curSet(v.items[v.cur]) >= 0)) setSay(v, bo + (moved ? 'Enchaîne avec' : 'Encore une série.')); else if (v.items.every(i => curSet(i) < 0)) say(`Dernière série faite. Bravo.${bo && ' ' + bo}`);
    save(); render(); if (moved || eau) scrollTo(0, 0);
  },
  rest: d => { const v = S.live; v.restEnd += d.d * 1000; v.restDur = Math.max(1, v.restDur + +d.d); save(); tick(); }, skip: () => { S.live.restEnd = 0; if (S.live.auto) autoNext(S.live, 5); save(); render(); },
  liveMenu: () => open(liveMenu), geant: () => { audio(); GE.entrer(); }, geantOff: () => GE.sortir(),
  liveAdd: () => picker({ title: 'Ajouter un exercice', multi: true, ss: true, cb: ids => { const v = S.live, was = v.items.length; v.items.push(...ids.map(x => mkItem(defItem(x)))); if (P.link && ids.length > 1) L.superset(v.items, ids.map((_, k) => was + k)); if (!was || curSet(v.items[v.cur]) < 0) v.cur = was; } }),
  liveSwap: () => { const v = S.live, o = v.items[v.cur], e = exo(o.ex); picker({ title: 'Remplacer', gx: o.ex, not: o.ex, has: v.items.map(x => x.ex), cat: e.cat, group: e.group, cb: ([id]) => { const same = isSec(exo(id).type) === isSec(e.type), d = defItem(id), n = mkItem({ ...o, ex: id, sets: Math.max(1, o.sets.filter(s => !s.ok && !s.re).length || o.sets.length), lo: same ? o.lo : d.lo, hi: same ? o.hi : d.hi }); const done = faites(o), k = v.items.indexOf(o); /* pendant le choix, l'enchaînement automatique a pu passer à un autre exercice */ if (k < 0) return; if (DX.coupe(v, o, n) || done.length) { o.sets = done; o.part = 1; n.ss = o.ss; o.ss = false; v.items.splice(k + 1, 0, n); if (v.cur > k) v.cur++; else if (v.cur === k) { v.cur++; relance(v); } } else { v.items[k] = n; if (v.cur === k) relance(v); } } }); },
  liveLater: () => { const v = S.live, i = L.removeItem(v.items, v.cur); i.ss = false; [...i.sets, ...(i.p || [])].forEach(s => { delete s.ask; }); v.items.push(i); relance(v); save(); close(); render(); },
  liveDel: () => { close(); undoable('Exercice retiré.', () => { const v = S.live; L.removeItem(v.items, v.cur); v.restEnd = 0; v.cur = Math.max(0, Math.min(v.cur, v.items.length - 1)); relance(v); }); },
  finish: () => S.live.items.length && !S.live.fin && DX.fini(S.live) ? finish() : open(finSheet), finishOk: finish,
  abandon: () => { close(); location.replace('#aujourdhui'); undoable('Séance abandonnée.', () => { S.live = null; }); },
  // fin de séance
  finF: d => { const x = phOf(d.ref); x.feel = x.feel === +d.v ? 0 : +d.v; save(); render(); if (d.ref[0] === 'e') finTh(true); },
  garder: () => { if (Date.now() - gardeT < 600) return; gardeT = Date.now(); /* un double appui ne doit pas annuler */ KE.bascule(S.garde, rid().slice(2), tpl(S.garde?.t)); save(); render(); },
  finS: d => { imP().s = d.v; save(); openShare(shObj(d.ref), phOf(d.ref).ph || [], undefined, undefined, d.v); },
  // bilan
  feel: d => { const l = eL(); l.feel = l.feel === +d.v ? 0 : +d.v; save(); render(); },
  edlog: () => { edit = !edit; render(); },
  edadd: d => { const i = eL().items[d.n], x = i.sets.at(-1); i.sets.push({ a: x.a, b: x.b }); save(); render(); $(`#e${d.n}-${i.sets.length - 1}b`)?.focus(); },
  edex: () => picker({ title: 'Ajouter un exercice oublié', multi: true, cb: ids => { const l = eL(); ids.forEach(id => { const x = defItem(id); l.items.push({ ex: id, sets: mkSets(exo(id), 1, x.lo, id).map(({ a, b }) => ({ a, b })) }); }); } }),
  eddel: d => undoable('Série supprimée.', () => { const l = eL(), i = l.items[d.n]; i.sets.splice(d.k, 1); if (!i.sets.length) l.items.splice(d.n, 1); }),
  logMenu: d => open(() => head('Bilan') + `<div class="stack">${btn('logTpl', 'Créer une séance à partir de ce bilan', 'soft', `data-id="${d.id}"`)}${btn('logDel', 'Supprimer ce bilan', 'soft', `data-id="${d.id}"`)}</div>`),
  logTpl: d => { const l = S.logs.find(x => x.id === d.id), t = newTpl({ name: l.name + ' (copie)', cat: exo(l.items[0]?.ex).cat, ...(l.circ && { circ: { ...l.circ } }), ...(l.fin && { fin: { circ: { ...l.fin }, items: l.items.filter(i => i.c).map(i => ({ ...defItem(i.ex), lo: i.sets[0].b, hi: i.sets[0].b })) } }), items: l.items.filter(i => !i.c).map(i => { const w = i.sets.filter(s => !s.k), b = w.map(s => s.b); return { ...defItem(i.ex), ...(i.ef && { ef: structuredClone(i.ef) }), sets: w.length || 1, ...(b.length && { lo: Math.min(...b), hi: Math.max(...b) }) }; }) }); close(); go('seance-' + t.id); },
  logDel: d => { close(); location.replace('#historique'); undoable('Bilan supprimé.', () => { S.logs = S.logs.filter(l => l.id !== d.id); S.plan.forEach(p => { if (p.log === d.id) delete p.log; }); }); },
  // photos et partage
  phOpen: d => open(phView(d.ref, d.v)), phDel: d => { const o = phOf(d.ref), f = () => { o.ph = o.ph.filter(x => x !== d.v); if (!o.ph.length && d.ref !== 'b') delete o.ph; }; if (d.ref === 'b') { f(); return drawSheet(); } close(); undoable('Photo supprimée.', f); },
  sesSh: d => open(sesSh(d.k, d.id)), sesIm: d => openShare(sesObj(d.k, d.id), [], '', { k: d.k, id: d.id, l: sesDone(d.k, d.id) }),
  shS: d => { H.src = d.v; H.o = d.v ? shObj(d.v) : sesObj(H.ses.k, H.ses.id); H.phs = d.v ? phOf(d.v).ph || [] : []; H.ph = H.ph === 'own' ? 'own' : H.phs[0] || ''; H.hero = 0; H.tit = undefined; shParts(); drawSheet(); shBuild(); },
  sesDf: d => { const q = d.k === 's' ? seq(d.id) : tpl(d.id), sp = d.k === 's' ? q.sp : 'muscu', f = d.k === 's' ? SQ.flat(q) : [], ex = d.k === 'g' && !q.circ ? q.items.map(i => i.ex).filter((x, i, l) => exM(x).length && l.indexOf(x) === i) : []; A.dfNew(); sheetFn = defiSheet; Object.assign(D, { sp, src: { k: d.k, id: d.id }, n: q.name.slice(0, 80), xs: ex }, ex.length ? { m: 'ex', ex: ex[0] } : { m: 'free', ...(f.length && f.every(x => x.u === 'd') ? { u: 'temps', lo: '1' } : { u: d.k === 'g' ? 'reps' : spOf(sp).k === 'dist' ? 'km' : 'points' }) }); drawSheet(); },
  shAct: d => openShare(shObj(d.ref), phOf(d.ref).ph || [], d.v), shPer: d => { const x = shRecap(d.per, d.k); openShare(x.o, x.phs, ''); }, shF: d => { imP().fmt = H.fmt = d.v; H.th = {}; save(); shRe(); }, shPh: d => { H.ph = d.v; shRe(); }, shSt: d => { imP().s = H.s = d.v; save(); shRe(); }, shC: d => { imP().c[H.s] = d.v; save(); shRe(); }, shN: d => { H.hero = +d.v; shRe(); },
  shSave: async () => { try { await saveBlob(H.blob, shName()); toastIn('Image enregistrée dans les téléchargements.'); } catch { toastIn('L’image n’a pas pu être enregistrée.'); } },
  shGo: async () => { const f = new File([H.blob], shName(), { type: H.blob.type }); if (!navigator.canShare?.({ files: [f] })) { await A.shSave(); return toastIn('Ce navigateur ne partage pas les images. Elle est dans tes téléchargements.'); } try { await navigator.share({ files: [f] }); } catch (e) { if (e.name !== 'AbortError') toastIn('Le partage n’a pas marché. Essaie « Enregistrer ».'); } },
  lien: async d => { const q = d.k === 's' ? seq(d.id) : tpl(d.id), m = d.k === 's' ? seqTot(q).min : mins(q); sendLink(q.name, texteSeance(q.name, m && L.dur(m)), `${HOME()}#ajout-${await PT.court(sesPk(d.k, d.id))}`); },
  appSh: () => sendLink('Sportpagnan', 'Une appli gratuite et sans compte pour suivre ses séances de sport', HOME()), copy: async () => { try { await navigator.clipboard.writeText(location.href); toast('Lien copié.'); } catch { toast('Copie le lien depuis la barre d’adresse.'); } },
  pgLien: async d => { const p = PG(d.id); let o = p, get = srcOf; if (!p.wk) { const c = PL.fromReady(p, uid); o = c.p; o.name = p.name; get = s => [...c.tpls, ...c.seqs].find(x => x.id === s.ref); } const code = await PT.packPlan(o, get, exo, spOf, id => S.mine.some(m => m.id === id)); sendLink(o.name, textePlan(o.name, o.n, o.wk.length), `${HOME()}#ajout-${code}`); },
  dfNew: () => { D = { id: uid(), sp: ptab !== 'tout' && route()[0] === 'progres' ? ptab : mySp()[0]?.id || '', m: '', ex: TOP[0], xm: '', n: '', u: 'reps', lo: '', tv: '', f: today(), to: addDays(today(), 6), me: '', w: 'done', how: 'sum', un: '', g: '' }; open(freeSheet); }, dfAuto: () => { D.m = ''; D.tv = ''; D.to ||= addDays(today(), 6); open(defiSheet); }, dfFree: () => { D.tv = ''; open(freeSheet); }, dfGx: () => { D.gx = 1; drawSheet(); $('#dfg').focus(); },
  dfHow: d => { if (WIN[d.v]) { D.w = d.v; D.how = d.v === 'tps' ? 'min' : 'sum'; D.tv = ''; } else D.how = d.v; drawSheet(); },
  dfIdea: d => { const [n, m, j, o = {}] = DF.IDEAS[d.n]; Object.assign(D, { n, w: m !== 'free' ? m : o.u === 'temps' ? 'tps' : 'num', how: o.lo ? 'min' : o.c ? 'sum' : 'max', un: o.u && o.u !== 'temps' ? o.u : '', tv: o.t ? String(o.t) : '', to: j ? addDays(today(), j - 1) : '' }); drawSheet(); }, dfSp: d => { D.sp = d.v; D.tv = ''; drawSheet(); }, dfM: d => { D.m = d.v; D.tv = ''; drawSheet(); }, dfD: d => { D.d = +d.v; drawSheet(); }, dfXm: d => { D.xm = d.v; drawSheet(); }, dfU: d => { D.u = d.v; D.lo = d.v === 'temps' ? '1' : ''; D.tv = ''; drawSheet(); }, dfL: d => { D.lo = d.v; drawSheet(); }, dfTo: d => { D.to = d.v ? addDays(today(), +d.v - 1) : ''; drawSheet(); },
  dfOk: () => { const o = sheetFn === freeSheet ? freeOf() : defiOf(); if (DF.byHand(o) && !o.n) { toastIn('Écris le défi.'); return $('#dfn').focus(); } if (D.to && D.to < today()) return toastIn('Choisis une date à venir.'); if (!S.set.me && !D.me.trim()) { toastIn('Indique ton prénom.'); return $('#dme').focus(); } if (!DF.okDefi(o)) return toastIn('Vérifie l’objectif.'); if (D.me.trim()) S.set.me = D.me.trim(); if (D.src) o.wo = D.src; dSync(o); S.defis.push(o); save(); close(); go('defi-' + o.id); A.dfSend({ id: o.id }); },
  dfSend: async d => { const x = S.defis.find(y => y.id === d.id); dSync(x); save(); const v = x.r.find(y => y.p === S.set.pid)?.v, w = RQ.seance(x), t = texteDefi({ n: DN(x), fin: x.to && dshort(x.to), res: v && x.m !== 'done' && DV(x, v), fait: v && x.m === 'done', neuf: x.r.length < 2, seance: w }); sendLink('Défi Sportpagnan', t, `${HOME()}#defi-${await PT.court(PT.packDefi(x, '', w && [x.wo.k, ...sesArg(x.wo.k, w.id)]))}`); },
  dfYes: () => { const x = G0.d; if (S.defis.some(y => y.id === x.id)) return; const n = $('#dme')?.value.trim(); if (!S.set.me && !n) { toast('Indique ton prénom.'); return $('#dme').focus(); } if (n) S.set.me = n; x.r = x.r.filter(y => y.p !== ME()); dSync(x); S.defis.push(x); const w = G0.w && (G0.w.k === 's' ? takeS(G0.w) : takeG(G0.w)); if (w) x.wo = { k: G0.w.k, id: w.id }; RQ.sports([x.sp, w?.sp]); save(); RQ.releve(x.id); location.replace('#defi-' + x.id); },
  dfSet: d => { const x = S.defis.find(y => y.id === d.id), t = $('#dfv').value.trim(), v = x.u === 'temps' ? Math.round((/[:h]/.test(t) ? L.readDur(t) : L.num(t)) * 60) : L.num(t); if (!(v > 0)) return toast('Indique ton résultat.'); if (v > 1e7 || (x.c && (x.my || 0) + v > 1e7)) return toast('Ce nombre est trop grand.'); undoable('Résultat noté.', () => { x.my = x.c ? Math.round(((x.my || 0) + v) * 100) / 100 : v; dSync(x); }); },
  dfZero: d => { const x = S.defis.find(y => y.id === d.id); undoable('Total remis à zéro.', () => { x.my = 0; dSync(x); }); },
  dfDone: d => { const x = S.defis.find(y => y.id === d.id); undoable(x.my ? 'Noté comme pas encore fait.' : 'Défi fait, bravo.', () => { x.my = x.my ? 0 : DF.stamp(x, Date.now()); dSync(x); }); },
  dfDay: d => { const x = S.defis.find(y => y.id === d.id), on = (x.dj || []).includes(d.k); undoable(on ? 'Jour retiré.' : 'Jour tenu.', () => { x.dj = on ? x.dj.filter(k => k !== d.k) : [...(x.dj || []), d.k].sort(); dSync(x); }); },
  dfMenu: d => open(() => head('Défi') + `<div class="stack">${btn('dfDel', 'Quitter ce défi', 'soft', `data-id="${d.id}"`)}</div><p class="sub">Tes activités ne changent pas.</p>`), dfDel: d => { close(); go('aujourdhui'); undoable('Tu as quitté le défi.', () => { S.defis = S.defis.filter(x => x.id !== d.id); }); },
  recu: () => open(recuSheet), recuOk: async () => { const c = PT.codeIn($('#rcu').value); if (!c || !PT.unpack(await PT.open(c))) return toastIn('Ce lien n’est pas lisible.'); close(); go(PT.pageOf(PT.unpack(await PT.open(c))) + c); },
  per: d => location.replace(`#${RT[d.v]}-${BI.keyOf(d.v, d.k)}`),
  objNew: d => { T = { id: '', sp: d.sp || '', m: 'n', per: 'week', x: 3 }; if (obSp(T).k === 'dist') { T.m = 'km'; objDef(); } open(objSheet); }, objOpen: d => { const o = S.obj.find(x => x.id === d.id); T = { ...o, x: o.m === 'min' ? Math.round(o.v / 6) / 10 : o.m === 'km' && obSp(o).m ? o.v * 1000 : o.v }; open(objSheet); },
  objSp: d => { T.sp = d.v; if (T.m === 'km' && obSp(T).k !== 'dist') T.m = 'n'; objDef(); drawSheet(); }, objM: d => { T.m = d.v; objDef(); drawSheet(); }, objP: d => { T.per = d.v; objDef(); drawSheet(); }, objD: d => { const st = T.m === 'km' ? obSp(T).m ? 500 : T.per === 'year' ? 50 : 5 : T.per === 'year' ? 10 : 1; T.x = Math.max(st, Math.round((T.x + st * d.d) * 100) / 100); drawSheet(); },
  objOk: () => { if (!(T.x > 0)) return toastIn('Indique une valeur.'); const o = { id: T.id || uid(), sp: T.sp, m: T.m, per: T.per, v: T.m === 'min' ? T.x * 60 : T.m === 'km' && obSp(T).m ? T.x / 1000 : T.m === 'n' ? Math.ceil(T.x) : T.x }, same = x => x.id === o.id || (x.sp === o.sp && x.m === o.m && x.per === o.per); close(); undoable('Objectif enregistré.', () => { const i = S.obj.findIndex(same); S.obj = S.obj.filter(x => !same(x)); S.obj.splice(i < 0 ? S.obj.length : i, 0, o); }); },
  objDel: () => { const id = T.id; close(); undoable('Objectif supprimé.', () => { S.obj = S.obj.filter(x => x.id !== id); }); },
  // réglages
  stepkg: d => { S.set.step = +d.v; save(); render(); if (sheet.open) drawSheet(); },
  demo: () => { if (S.live || S.run) return toast('Termine d’abord ta séance.'); keepDraft(); save(); if (!store.durable || !MO.enter()) toast('Ce navigateur ne peut pas garder la démo à part de tes données. Elle n’a pas été ouverte.'); }, demoFin: () => MO.leave(), demoOff: () => undoable('Exemple effacé.', store.clearDemo),
  export: exportData, svGo: async () => { try { await navigator.share({ files: [SV.file] }); svOk(); } catch (e) { if (e.name !== 'AbortError') toastIn('Le partage n’a pas marché. Utilise les téléchargements.'); } }, svDl: async () => { try { await saveBlob(SV.blob, `sportpagnan-${today()}.json`); svOk(); } catch { toastIn('L’enregistrement n’a pas marché ici.'); } }, backOk: () => backDo(), install: async () => { if (!installEv) return open(IN.sheet); const e = installEv; installEv = null; e.prompt(); try { await e.userChoice; } catch {} close(); render(); },
  bgM: d => { S.set.bg = d.v; btRes = ''; save(); FD.stop(); if (sheet.open) drawSheet(); else render(); }, bgT: () => { btRes = ''; if (S.set.bg === 'off') S.set.bg = 'mix'; open(testSheet); }, bgStop: () => { BT = null; bg(); drawSheet(); },
  bgGo: async () => { if (S.live || S.run) return toastIn('Termine d’abord ta séance en cours.'); if (BT || btLoad) return; audio(); btRes = ''; if (!AN.ready()) { btLoad = true; drawSheet(); await AN.load(); btLoad = false; if (!sheet.open || sheetFn !== testSheet) return; } BT = { t0: Date.now(), hits: [], hid: 0, heard: 0, mode: S.set.bg === 'off' ? 'mix' : S.set.bg }; speak('Test lancé.'); bg(); drawSheet(); },
  autoGo: () => { const v = S.live; audio(); v.auto = 1; v.side = 0; autoNext(v, 5); setSay(v, 'Place-toi.'); save(); render(); }, autoStop: () => { const v = S.live; v.auto = v.side = 0; v.hold = 0; v.pace = null; v.restEnd = 0; hush(); save(); render(); },
  majGo: () => majApply(), majFind: () => majFind(), copies: async () => { cpL = await CP.list().catch(() => []); open(cpSheet); }, cpBack: d => { const c = cpL.find(x => x.t === +d.t); let o; try { o = JSON.parse(c.txt); } catch {} if (!store.isBackup(o)) return toastIn('Cette copie est illisible.'); open(() => sureBack(o, `la copie du ${cpDay(c.t)}`)); },
  reload: () => location.reload(),
};
// Une distance ou une durée saisie pour aujourd'hui ou avant vaut « fait »
const evNum = e => { e.own = true; e.ok = e.date <= today() && !!(e.km || (e.tmp && e.min)); const p = $('#evp'); if (p) p.textContent = L.pace(evSp(e), e.km, e.min); };
// Tant que la durée n'est pas tapée, elle suit la distance à l'allure habituelle
const scaleT = () => { if (B.est && B.v) B.min = B.km * B.v; };
let gearBack = false, installEv = null, holdRang = false, holdB = 0;
// Champs : pendant la frappe (data-i) puis au changement (data-c)
const I = {
  rkm: el => { const v = S.run; v.km = L.num(el.value) / (spOf(v.sp).m ? 1000 : 1); },
  plh: (el, d) => { S.plan.find(p => p.id === d.id).h = el.value; render(); },
  ...AG.I,
  vol: el => { setVol(el.value / 100); document.querySelectorAll('[data-vol]').forEach(x => { x.textContent = volTxt(); }); document.querySelectorAll('[data-i=vol]').forEach(x => { if (x !== el) x.value = el.value; }); },
  sqn: (el, d) => { const q = seq(d.id); q.name = el.value; delete q.an; }, st1: () => { const x = stX(), n = i => L.num($(i)?.value || 0); x.v = Math.max(1, Math.round(x.u === 't' ? n('#s1') * 60 + n('#s2') : n('#s1'))); }, bn: (el, d) => { B[d.f] = Math.max(0, Math.round(L.num(el.value))) || 0; }, dfn: el => { D.n = el.value; }, dfu: el => { D.un = el.value; }, dfg: el => { D.g = el.value; }, dft: el => { D.tv = el.value; }, shTit: el => { H.tit = el.value; shSoon(300); }, shCad: el => { H.cad = el.value / 100; shSoon(60); },
  dfme: el => { D.me = el.value; }, bgr: el => { B.gr = el.value; }, bnb: el => { B.nb = Math.max(0, Math.round(L.num(el.value))); },
  tname: (el, d) => { const t = tpl(d.id); t.name = el.value; delete t.an; }, bdv: el => { bdV[el.id.slice(3)] = el.value; }, note: el => { eL().note = el.value; },
  qa: el => { qa = el.value.trim(); el.closest('.find').classList.toggle('on', !!qa); $('#qa-l').innerHTML = qa ? qaRows() : ''; },
  q: (el, d) => { const f = d.l === 'pk' ? P : F; f.q = el.value; el.closest('.find').classList.toggle('on', !!el.value); $('#list-' + d.l).innerHTML = d.l === 'pk' ? exoRows(f, P.sel) : libRows(); },
  ls: (el, d) => { const it = S.live.items[S.live.cur]; it.sets[curSet(it)][d.f] = Math.max(0, L.num(el.value)); const p = $('#plates'); if (p && d.f === 'a') p.innerHTML = platesTxt(it.ex, L.num(el.value)); $('#curv').textContent = fmtSet(exo(it.ex).type, it.sets[curSet(it)]); },
  go: (el, d) => { O[d.f] = el.value; }, atq: el => { Y.q = el.value; $('#atl').innerHTML = atList(); }, obv: el => { T.x = Math.max(0, L.num(el.value)); },
  adn: (el, d) => AD.saisie(el, d), cr: (el, d) => { S.live.items[d.n][d.f] = Math.max(0, L.num(el.value)); },
  bkm: el => { const s = spOf(B.sp), v = Math.max(0, L.num(el.value)); B.km = s.m ? v / 1000 : v; if (B.est && B.v) { scaleT(); const [h, m, x] = hms(B.min); $('#bh').value = h; $('#bm').value = String(m).padStart(2, '0'); $('#bs').value = String(x).padStart(2, '0'); } $('#bp').textContent = L.pace(s, B.km, B.min); sheet.querySelectorAll('.qs button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === B.km)); },
  bt: () => { B.est = false; B.min = L.num($('#bh').value) * 60 + L.num($('#bm').value) + ($('#bs') ? L.num($('#bs').value) / 60 : 0); const p = $('#bp'); if (p) { p.textContent = L.pace(spOf(B.sp), B.km, B.min); $('#bhint').textContent = ''; } }, bf: (el, d) => { B[d.f] = el.value; },
  wme: el => { W.me = el.value; }, sme: el => { S.set.me = el.value.trim(); }, nname: el => { N.name = el.value; }, pkm: el => { Q.km = el.value; },
  evkm: (el, d) => { const e = S.events.find(x => x.id === d.id), v = Math.max(0, L.num(el.value)); e.km = v / (evSp(e).m ? 1000 : 1); evNum(e); }, evt: (el, d) => { const e = S.events.find(x => x.id === d.id); e.min = Math.max(0, L.readDur(el.value)); evNum(e); }, evdp: (el, d) => { const e = S.events.find(x => x.id === d.id); e.dp = Math.max(0, L.num(el.value)); e.own = true; },
  pgn: el => { own(el.dataset.id).name = el.value.trim() || 'Mon programme'; save(); },
  ses: el => { const l = pkList(), s = l.find(x => x.id === PK.s), f = el.dataset.f, v = f === 'h' ? el.value : L.num(el.value) || 0; if (f === 'h') s.h = v; else if (f === 'min') s.min = Math.min(1440, Math.max(1, v)); else if (v > 0) { const sp = spOf(s.sp); s.km = Math.min(1000, sp.m ? v / 1000 : v); if (!PK.mt) { s.min = Math.max(5, Math.min(1440, Math.round(s.km * (usualPace(s.sp) || sp.min / ({ velo: 30, natation: 1.5, running: 7.5 }[s.sp] || 8)) / 5) * 5)); $('#sesm').value = s.min; } } else delete s.km; if (f === 'min') PK.mt = 1; save(); $('#sesv').outerHTML = sesVol(own(PK.id), s); },
  popp: el => { Q.opp = el.value; }, ph: el => { Q.h = el.value; }, mtxt: el => { G.txt = el.value; },
  evf: (el, d) => { const e = S.events.find(x => x.id === d.id); e[d.f] = el.value; e.own = true; }, zd: (el, d) => { Z.days[d.d][d.f] = d.f === 'min' ? Math.max(1, L.num(el.value)) : el.value; },
  pmin: el => { Q.min = L.num(el.value); }, evmin: (el, d) => { const e = S.events.find(e => e.id === d.id); e.min = Math.max(1, L.num(el.value)); e.own = true; },
  xnote: (el, d) => setX(d.id, { note: el.value }), reach: el => { S.set.reach = L.num(el.value); }, fcm: el => { const n = Math.round(L.num(el.value)); S.set.fcm = n >= 100 && n <= 240 ? n : 0; },
  lmin: el => { eL().min = Math.max(1, L.num(el.value)); }, eds: (el, d) => { eL().items[d.n].sets[d.k][d.f] = Math.max(0, L.num(el.value)); },
  x: (el, d) => { X[d.f] = el.value; },
};
const K = {
  gaH: el => GA.K.gaH(el),
  dfto: el => { if (el.value) { D.to = el.value; drawSheet(); } },
  atp: el => { Y.rest = +el.value; },
  phAdd: (el, d) => { const f = [...el.files]; el.value = ''; addPhotos(d.ref, f); },
  shV: el => { H.viz = el.checked; shRe(); }, shH: el => { H.hid = el.checked; shParts(); shRe(); },
  shFile: async el => { const f = el.files[0]; el.value = ''; if (!f) return; const me = H; try { const b = await PH.shrink(f); if (H !== me) return; H.own = URL.createObjectURL(b); H.ph = 'own'; H.cad = .5; if (!PT.isPh(H.s)) H.s = 'photo'; shRe(); } catch { toastIn('Cette photo n’a pas pu être lue.'); } },
  efTo: el => { const f = { ...FX.i.ef }; if (el.checked) f.t = [3, 0, 1, 0]; else delete f.t; setEf(f); }, pgf: el => { PN.from = el.value && el.value >= today() ? el.value : today(); drawSheet(); }, pss: el => { P.link = el.checked; }, ssr: el => { U.rest = +el.value; },
  bdate: el => { if (el.value) { B.date = el.value > today() ? today() : el.value; B.pick = false; drawSheet(); } }, sfile: el => readSor([...el.files]), sq: (el, d) => { J.qs[d.n].to = el.value; drawSheet(); }, ss: (el, d) => { eT().items[d.n].ss = el.checked; render(); }, ...XP.C, ptpl: el => { Q.tpl = el.value; drawSheet(); }, pwo: el => { if (el.value === '+') { planFor = { date: Q.date, h: Q.h }; Q0 = ''; stab = Q.sp; close(); return go('seances'); } setWo(el.value); drawSheet(); },
  blN: (el, d) => { seq(rid()).b[d.b].r = Math.min(99, Math.max(1, Math.round(L.num(el.value)) || 1)); save(); render(); }, stg: (el, d) => { const x = stX(); x[d.f] = el.value.trim(); if (!x[d.f]) delete x[d.f]; if (d.f === 'n' && !x.n) x.n = 'Étape'; render(); }, pdate: el => { Q.date = el.value; drawSheet(); },
  evd: (el, d) => { if (el.value) { const e = S.events.find(e => e.id === d.id), k = today(), fut = e.date > k; e.date = el.value; e.own = true; if (fut !== e.date > k || $('dialog .vl') || VE.fiche(e)) drawSheet(); else $('#evb').innerHTML = evBusy(e); } render(); },
  z: (el, d) => { if (el.value) Z[d.f] = el.value; $('#zn').textContent = zCount(); }, zo: (el, d) => { if (el.value) Z.off[d.n][d.f] = el.value; $('#zn').textContent = zCount(); },
  mfile: async el => { const f = el.files[0]; el.value = ''; if (f) readCal(M.decode(await f.arrayBuffer())); }, mteam: el => { G.team = el.value; G.no = []; drawSheet(); },
  mv: (el, d) => { if (el.value) A.mvTo({ k: 'p', id: d.id, v: el.value }); },
  ldate: el => { if (!el.value) return; const l = eL(), o = new Date(l.t), n = kdate(el.value); n.setHours(o.getHours(), o.getMinutes(), o.getSeconds()); l.t = +n; render(); },
  set: (el, d) => { S.set[d.f] = el.checked; }, voiceS: el => { S.set.voice = el.checked; if (el.checked) { audio(); speak('Voix activée.'); } else hush(); }, vol: () => volTry(), xg: el => { X.group = el.value; }, xt: el => { X.type = el.value; }, xu: el => { X.uni = el.checked; },
  eqAll: el => { S.set.equip = el.checked ? null : Object.keys(EQUIP); drawSheet(); }, eq: (el, d) => { S.set.equip = el.checked ? [...S.set.equip, d.k] : S.set.equip.filter(k => k !== d.k); },
  import: async el => {
    if (MO.DEMO) return;
    let o; try { o = JSON.parse(await el.files[0].text()); } catch {}
    el.value = ''; if (!store.isBackup(o) || !PH.okPhotos(o.photos) || !AV.ok(o.suivi)) return toast('Ce fichier n’est pas une sauvegarde valide.');
    open(() => sureBack(o, 'cette sauvegarde'));
  },
};
async function backDo() {
    const o = RB; RB = null; close(); if (!o) return; await copyNow('rest').catch(() => {});
    if (o.suivi) try { await AV.reprend(o); } catch { toast('Les photos de suivi ne tiennent pas sur ce téléphone. Libère de la place, puis réessaie.'); return; }
    if (o.photos) { toast('Restauration des photos…'); try { await PH.restore(o.photos); } catch { toast('Les photos ne tiennent pas sur ce téléphone. Libère de la place, puis réessaie.'); return; } delete o.photos; }
    undoable(`Données restaurées : ${pl(actN({ events: [], ...o }), 'activité')}.`, () => store.replaceState({ ...o, live: null, run: null })); DU.later(500);
}
// Sauvegarde Google Drive : tout est dans drive.js et drive-ui.js, dormant tant qu'aucun identifiant n'y est
const DU = driveUI({ head, btn, ic, esc, pl, open, close, toast, toastIn, when: cpDay, render: () => { if (!sheet.open && !document.activeElement?.matches?.('input,textarea,select')) render(); }, redraw: f => { if (sheet.open && sheetFn === f) drawSheet(); }, pack: store.pack, count: () => actN(S), day: today, photoIds: store.photoIds, photo: PH.get, putPhoto: PH.put,
  ready: () => !!S.sports && !store.broken && store.durable, calm: () => !S.live && !S.run, idle: () => route()[0] === 'aujourdhui' && !!S.sports && !majW && majOk(), here: () => location.hash.slice(1), restore: (o, from) => { if (!store.isBackup(o)) return toastIn('Cette sauvegarde est illisible.'); delete o.photos; delete o.suivi; open(() => sureBack(o, from)); } });
// Gêne ou blessure : tout est dans gene.js et gene-ui.js. Pendant une séance, les séries déjà faites restent sur l'ancien exercice
const geneSwap = l => {
  const v = S.live; v.hold = 0; v.pace = null; v.auto = v.side = 0;
  [...l].sort((a, b) => b.n - a.n).forEach(({ n, to }) => {
    const o = v.items[n], done = faites(o); if (to === '=') return;
    if (to === '-') { if (done.length || v.duo && o.p?.length) { o.sets = done; o.part = o.gn = 1; return; } L.removeItem(v.items, n); if (n < v.cur) v.cur--; return; }
    const { ef, ...r } = o, same = isSec(exo(to).type) === isSec(exo(o.ex).type), d = defItem(to), it = mkItem({ ...r, ex: to, gn: 1, sets: o.sets.length - done.length, lo: same ? o.lo : d.lo, hi: same ? o.hi : d.hi });
    if (!DX.coupe(v, o, it) && !done.length) { v.items[n] = it; return; } o.sets = done; o.part = 1; o.ss = false; v.items.splice(n + 1, 0, it); if (n <= v.cur) v.cur++;
  });
  v.cur = Math.max(0, Math.min(v.cur, v.items.length - 1)); save(); render();
};
const GU = geneUI({ S: () => S, head, btn, ic, esc, pl, seg, open, close, redraw: drawSheet, toast, toastIn, undoable, save, render, uid, exo, go, today, exos: store.allExos, recent, gear: hasGear, date: d => fdate(d, { day: 'numeric', month: 'long' }), fit: id => { const { lo, hi } = defItem(id); return { lo, hi }; }, swap: geneSwap });
Object.assign(A, GU.acts);
// S'entraîner ensemble : règles dans rdv.js, écrans dans rdv-ui.js
const rvName = z => z.tpl ? tpl(z.tpl)?.name : seqOf(z)?.name || evName(z), rvCustom = id => S.mine.some(m => m.id === id);
const rvRows = (q, t, x) => { const l = q ? blRows(q) : [...t.items.map(i => [i, t]), ...(finOf(t)?.items || []).map(i => [i, t.fin])].map(([i, t]) => { const e = x[i.ex] || exo(i.ex); return [e.name, itemTxt(t, i, e).split(' · ')[0]]; }), n = l.length > 6 ? 5 : l.length; return l.length ? `<section class="pan"><h2 class="vh">La séance</h2>${q ? prof(q) : ''}<ul class="xo">${l.slice(0, n).map(([a, b]) => `<li><span>${esc(a)}</span><span>${esc(b)}</span></li>`).join('')}</ul>${n < l.length ? `<p class="mr">et ${l.length - n} autres</p>` : ''}</section>` : ''; };
const RV = rdvUI({ S: () => S, head, btn, ic, ico, solId, esc, top, empty, open, close, toast, toastIn, save, render, uid, fdate, today, me: ME, send: sendLink, home: HOME, packed: PT.packRdv, unzip: PT.open, read: PT.unpack, ios: iosNote, agenda: agBtn, busy: d => busyTxt([d]),
  item: z => z.tpl && !tpl(z.tpl) ? null : { name: rvName(z), min: agItem(z).min, vide: !!z.tpl && !tpl(z.tpl).items.length },
  src: z => { const q = seqOf(z), s = evSp(z); return z.tpl ? { s: PT.objTpl(tpl(z.tpl), exo) } : q && SQ.flat(q).length ? { s: PT.objSeq(q, s, rvCustom(q.sp)) } : { f: { sp: s.id, ...(z.km && { km: z.km }), ...(rvCustom(s.id) && { m: { name: s.name, k: s.k, g: s.g, pace: s.pace, min: s.min } }) } }; },
  show: z => { const id = z.tpl ? 'muscu' : z.sp || 'volley'; return { sol: id, sport: spName(id), dur: L.dur(agItem(z).min), name: rvName(z) }; },
  preview: ({ s, f, mn }) => { const m = s ? s.m : f.m, id = s ? s.k === 'g' ? 'muscu' : s.q.sp : f.sp; return { sol: m ? m.k : id, sport: m ? m.name : spName(id), dur: L.dur(mn), name: s ? s.k === 'g' ? s.t.name : s.q.name : m ? m.name : evName({ ...f, kind: 'entr' }) }; },
  rows: ({ s }) => s ? rvRows(s.k === 's' ? s.q : 0, s.t, s.x) : '', rowsOf: z => z.tpl ? rvRows(0, tpl(z.tpl), {}) : seqOf(z) ? rvRows(seqOf(z)) : '',
  // Une séance déjà là à l'identique n'est pas ajoutée une deuxième fois
  take: (r, rv) => { const { s, f } = r, b = { id: uid(), date: r.d, h: r.h, rv }; if (s?.k === 'g') { const c = PT.packTpl(s.t, exo), t = !Object.keys(s.x).length && S.tpls.find(t => !t.pg && PT.packTpl(t, exo) === c) || takeG(s); const o = S.plan.find(p => p.tpl === t.id && p.date === r.d && p.h === r.h && !p.rv && !p.log); return o ? o.rv = rv : S.plan.push({ ...b, tpl: t.id }); }
    const c = s && !s.m && PT.packSeq(s.q), q = s && (c && S.seqs.find(q => !q.pg && PT.packSeq(q) === c) || takeS(s)), sp = q ? q.sp : f.m ? takeSp(f.m) : f.sp, o = S.events.find(e => e.kind === 'entr' && (e.sp || 'volley') === sp && (e.wo || '') === (q?.id || '') && e.date === r.d && e.h === r.h && !e.rv && !L.evDone(e)); if (o) { o.rv = rv; o.own = true; } else S.events.push({ ...b, ...spF(sp), kind: 'entr', min: r.mn, ...(f?.km && { km: f.km }), feel: 0, own: true, ...(q && { wo: q.id, name: q.name, ...(q.ty && { ty: q.ty }) }) }); if (S.sports && !S.sports.includes(sp)) S.sports.push(sp); },
  keep: s => { const q = s.k === 's' ? takeS(s) : takeG(s); S.sports ||= []; save(); location.replace(`#${s.k === 's' ? 'sport' : 'seance'}-${q.id}`); toast('Séance gardée.'); } });
Object.assign(A, RV.acts); Object.assign(I, RV.I);
// « Un imprévu ? » : la pause, calculs dans pause.js, écrans dans pause-ui.js
const PO = pauseUI({ S: () => S, warn: RV.warn, fixe: o => !!PG(o.p)?.co, head, btn, seg, esc, chip, open, close, redraw: drawSheet, undoable, uid, today, fdate, cap, tpl, done: pgDone, club: e => evSp(e).k === 'club', back: e => e.tpl ? !!tpl(e.tpl) : !e.auto || !!seaOf(e.sp || 'volley')?.days[kdate(e.auto).getDay()], twin: e => acts().some(a => a.date === e.date && a.sp === (e.tpl ? 'muscu' : e.sp || 'volley')), log: x => S.logs.find(l => l.tpl === x.tpl && dkey(l.t) === x.date && !S.plan.some(p => p.log === l.id))?.id, sp: e => e.tpl ? 'muscu' : e.sp || 'volley', name: pgName, pgName: o => PG(o.p)?.name || 'Programme' });
Object.assign(A, PO.acts); Object.assign(K, PO.chg);
// « M'échauffer, 5 min » : règles dans echauffement.js, écran dans echauffement-ui.js
const legTxt = l => l.map(s => `${nf(s.a, 2)} × ${s.b}`).join(', ');
const EU = echUI({ S: () => S, exo, head, btn, open, close, legTxt, leger: l => `<button class="adv" data-a="addWarm"><span class="ec1"><span class="vh">Ajouter l’</span><span class="ecm">échauffement</span> : ${legTxt(l)}</span>${ic('plus')}</button>`, legers: () => warmFor(S.live.items[S.live.cur]), ajoute: () => A.addWarm(), gear: hasGear, ic, ico, esc, clock, save, render, route, say, beep, ring: () => ring(), audio, voiceB, runSay, setSay: v => v.circ || setSay(v, 'C’est parti.'), garde: () => { dockT = Date.now() + 600; }, boite: G3.boite, demo: id => charts.push(() => { const g = $('main .g3'); PA.apres(() => G3.monter(g, id)); }) });
Object.assign(A, EU.acts);
// Hydratation : règles dans eau.js, écrans dans eau-ui.js
const HY = eauUI({ S: () => S, btn, ico, ic, head, top, fdate, cap, today, open, close, redraw: drawSheet, save, render: () => render(), undoable, toastIn, sw: swi, route: () => route()[0] });
Object.assign(A, HY.acts); Object.assign(I, HY.I);
// Synchro vers Google Agenda (agenda-sync.js), dormante elle aussi
const GA = agendaSync({ head, btn, chips, esc, pl, open, close, toast, toastIn, draw: () => drawSheet(), redraw: f => { if (sheet.open && sheetFn === f) drawSheet(); }, conf: () => S.set, save: () => save(), render: () => render(), day: today, calm: () => !S.live && !S.run, idle: () => ['aujourdhui', 'planning'].includes(route()[0]) && !!S.sports && !sheet.open && !majW && majOk(), here: () => location.hash.slice(1),
  todo: () => [...S.plan.filter(p => !p.demo && !p.log && tpl(p.tpl)).map(p => ({ ...agItem(p), h: p.h ?? S.set.agH ?? '18:00' })), ...S.events.filter(e => !e.demo && !L.evDone(e)).map(agItem)], ids: () => new Set([...S.plan.filter(p => p.log || tpl(p.tpl)), ...S.events].map(o => o.id)) });
// « Propose-moi une séance » : règles dans propose.js, écran dans propose-ui.js
const PX = { S: () => S, head, btn, seg, esc, chip, ic, open, redraw: drawSheet, dur: L.dur, save, today, acts, sports: () => rang().filter(x => x !== 'muscu').map(spOf), exo, exos: store.allExos, recent, gear: hasGear, item: defItem, pace: usualPace, seqRows: blRows, itemTxt: (t, i) => itemTxt(t, i, exo(i.ex)).split(' · ')[0],
  runTpl: ({ id, t }) => begin({ ...(id && { tpl: id }), name: t.name, items: t.items, ...(t.circ && { circ: t.circ }), ...(finOf(t) && { fin: structuredClone(t.fin) }) }),
  // Une séance type est rangée dans ses séances, comme quand on la lance soi-même, sans doublon
  runSeq: ({ k, q }) => { if (S.live || S.run) return busyGo(); if (k === 'type') { const b = JSON.stringify(q.b), o = S.seqs.find(z => z.sp === q.sp && z.ty === q.ty && !z.pg && JSON.stringify(z.b) === b); if (o) q = o; else S.seqs.push(q = { id: uid(), ...q }); } startRun(q); } };
Object.assign(A, proposeUI(PX).acts);
// Premiers écrans : règles dans premiere.js, écrans dans premiere-ui.js
const PS = premiereUI({ ...PX, chips, qty: SQ.qty, close, render, undoable, go, uid, $, fams: FAMS, nb: SPORTS.length, sp: spOf, mins, tot: q => seqTot(q).min, sportsAll: () => [...SPORTS, ...S.mine], choisis: () => W?.on || [], pause: d => !!PO.on(d),
  bloque: d => !!PO.on(d) || dayItems(d).some(i => !i.done) || S.events.some(e => e.kind === 'match' && e.date === addDays(d, 1) && !L.evDone(e)),
  chercher: (q, l) => { const k = slug(q), a = sportOf(q); return l.map(s => [s, a === s.id ? 0 : k ? RC.nomProche(slug(s.name).split('-'), k) : -1]).filter(z => z[1] >= 0).sort((a, b) => a[1] - b[1]).map(z => z[0]); } });
Object.assign(A, PS.acts); Object.assign(I, PS.saisie);
// Sauvegarde : le fichier est préparé d'abord, pour que le menu de partage du téléphone s'ouvre tout de suite
let SV = null;
const svSheet = () => { const f = SV?.file, sh = f && navigator.canShare?.({ files: [f] }); return head('Sauvegarder') + `<p>${SV?.err ? 'La sauvegarde n’a pas pu être préparée ici.' : !f ? 'Préparation du fichier…' : `Un fichier avec tes ${pl(actN(S), 'activité')}, tes séances, tes réglages${store.photoIds().length ? AV.choix() ? ' et les photos de tes séances' : ' et tes photos' : ''}.`}</p>${f ? AV.choix() : ''}${!sh ? '' : IOS ? '<ol class="how"><li>Touche <b>Enregistrer dans iCloud Drive</b>.</li><li>Dans le menu, choisis <b>Enregistrer dans Fichiers</b>.</li><li>Choisis <b>iCloud Drive</b>, puis <b>Enregistrer</b>.</li></ol><p class="sub">Tu la retrouveras dans l’appli Fichiers, même sur un nouvel iPhone relié au même compte Apple.</p>' : '<p class="sub">Le plus sûr est de le garder ailleurs que sur ce téléphone : choisis Drive, ou envoie-le-toi par mail.</p>'}<p class="sub" id="zn"></p><div class="stack">${sh ? btn('svGo', `${ic('share')}${IOS ? 'Enregistrer dans iCloud Drive' : 'Envoyer ou ranger ailleurs'}`, 'main') : ''}${btn('svDl', 'Enregistrer dans les téléchargements', sh ? 'soft' : 'main', f ? '' : 'disabled')}</div>`; };
const svOk = () => { S.saved = Date.now(); save(); close(); render(); toast('Sauvegarde créée.'); };
async function exportData(oui) {
  const me = SV = {}; open(svSheet);
  try {
    const sv = await AV.pour(oui === true), ph = [...await PH.dump(store.photoIds()), ...(sv?.photos || [])], txt = JSON.stringify({ ...S, live: null, run: null, saved: Date.now(), ...(sv && { suivi: sv.suivi }) }), parts = ph.length ? [txt.slice(0, -1), ',"photos":{', ...ph.flatMap((x, i) => i ? [',', x] : [x]), '}}'] : [txt];
    me.blob = new Blob(parts, { type: 'application/json' }); const nm = `sportpagnan-${today()}`; me.file = new File(parts, `${nm}.json`, { type: 'application/json' });
    if (!navigator.canShare?.({ files: [me.file] })) me.file = new File(parts, `${nm}.txt`, { type: 'text/plain' }); // Android n'accepte pas le partage d'un fichier .json
  } catch { me.err = true; }
  if (SV === me && sheet.open && sheetFn === svSheet) drawSheet();
}

// Page « Ma forme » : écran dans forme-ui.js, calculs dans forme.js
const CU = courseUI({ S: () => S, Q: () => Q, today, spOf, epreuve: e => e.kind === 'match' && !CO.duel(evSp(e), e), titre: evTitle, cap, fdate, esc, btn, head, chip, ic, acts, allure: usualPace, agenda: agBtn, occupe: evBusy, veille: e => VE.fiche(e), save, redraw: drawSheet, prepa: e => PU.fiche(e) });
Object.assign(A, CU.A); Object.assign(I, CU.I); Object.assign(K, CU.K);
// « Me préparer » : calculs dans prepa.js, écrans dans prepa-ui.js
const PU = prepaUI({ S: () => S, today, spOf, uid, titre: evTitle, cap, fdate, esc, pl, btn, ico, head, ic, top, acts, allure: usualPace, open, close, redraw: drawSheet, render, go, undoable, warn: WARN,
  enCours: id => pgOn(id), semaine: o => pgNow(o).w, fini: o => pgNow(o).end, dur: p => pgList(pgOn(p.id)).filter(e => pgDone(e) && e.feel === 5 && e.date > addDays(today(), -14)).length > 1, suivi: pgProg, change: (p, o) => o.sig !== pgSig(p) && !pgNow(o).end, arrete: stopPg,
  lance: (p, from) => { const id = uid(), o = PL.plan(p, from, id, srcOf, spOf, uid, usualPace); S.prog.push({ id, p: p.id, from, days: [], sig: pgSig(p), c: pgCount(p, o) }); addPg(o); PO.refit(); } });
Object.assign(A, PU.A);
const FU = formeUI({ S: () => S, save, render, top, btn, seg, acts, today, fcMax, fdate, fatTxt, demoBar, fatigue: BI.fatigue, charts: f => charts.push(f) });
Object.assign(A, FU.acts, MZ.acts);

// Ce qu'un ami envoie, et l'appli à garder sur le téléphone : écrans dans recu-ui.js, règles dans recu.js
// Installer l'appli : la carte des premiers écrans et les étapes selon le téléphone
const IN = installerUI({ S: () => S, btn, ic, ico, head, open, undoable, toastIn, ios: IOS, demo: MO.DEMO, invite: () => !!installEv, lancer: () => A.install(),
  rempli: () => !!(actN(S) || S.plan.length || S.events.length || S.prog.length || S.defis.length || S.rc?.length || S.live || S.run || S.meas.length) });
Object.assign(A, IN.acts);
const RQ = recuUI({ S: () => S, save, render, toast, btn, ico, ic, esc, chip, solId, tpl, seq, PG, today, iosNote, ajoute, majBar, act: (a, d) => A[a](d), demo: MO.DEMO, install: () => IN.voie(), apart: () => IN.apart(), nomDefi: DN, regle: dRule, reste: dLeft, valeur: DV, fini: dOver, maj: dSync, rangDefi: defiRow,
  accueil: () => { history.replaceState(history.state, '', '#aujourdhui'); dessine(); },
  contenu: r => { if (r.k === 'p') { const p = PG(r.id); return { sp: p.wk[0]?.sp || 'muscu', n: p.name, sub: `${pl(p.n, 'semaine')}, ${pl(p.wk.length, 'séance')} par semaine`, court: pl(p.n, 'semaine'), l: [] }; } const o = sesObj(r.k, r.id), q = r.k === 's' && seq(r.id); return { sp: q ? q.sp : 'muscu', n: o.title, sub: q ? `${esc(spName(q.sp))}, ${seqSum(q)}` : summary(tpl(r.id)).replace(/ · (environ )?/, ', '), court: L.dur(o.min), l: o.rows.map(z => [z[0], z[1].replace(/(\d) à (\d)/, '$1-$2')]) }; } });
Object.assign(A, RQ.acts);

// Signaler un problème, et rattraper un écran qui plante
const SG = signalerUI({ btn, ic, esc, head, open, close, toast, toastIn, sheet, reduit: PH.shrink, durable: () => store.durable, DEMO: MO.DEMO, redraw: f => { if (sheet.open && sheetFn === f) drawSheet(); }, version: () => { askVer(); return ver ? `${ver.v}, ${fdate(dkey(+new Date(ver.t)), { day: 'numeric', month: 'long' })}` : ''; } });
Object.assign(A, SG.acts);

// Séance à deux sur un seul téléphone : a-deux.js (règles) et a-deux-ui.js (écrans)
DX.init({ S: () => S, exo, mk: i => mkItem(i) });
const AD = deuxUI({ S: () => S, head, btn, ico, ic, esc, pl, nf, exo, open, close, redraw: () => drawSheet(), toast, toastIn, undoable, save, render, uid, go, fdate, dkey, cap, iosNote, home: HOME, sendLink, plates: () => S.set.plates, tete: (...a) => RQ.tete(...a), pret: () => RQ.sports([]),
  tourne: (v, bo = '') => { undoSnap = null; toastEl.hidden = true; dockT = Date.now() + 900; buzz(60); save(); render(); scrollTo(0, 0); setSay(v, bo + (VX.can() ? `À ${DX.nom(v)}.` : 'Place-toi.')); }, custom: x => takeX(x) });
Object.assign(A, AD.acts);

// Photos de suivi : écrans dans suivi-ui.js, rangées à part dans leur propre base (suivi.js)
const AV = suiviUI({ ic, ico, btn, seg, head, esc, pl, nf, top, open, close, toast, uid, today, go, audio, beep, render: () => render(), route: () => route(), dcourt: dshort, jour: dkey, feuille: () => sheet.open, revient: PA.revient, apres: f => charts.push(f), sauver: exportData });
Object.assign(A, AV.acts); Object.assign(K, AV.chg);

// ---------- Rendu
const V = { aujourdhui: vHome, seances: vTpls, sport: vSeq, modif: vSeq, guide: () => GE.html() || vRun(), seance: vTpl, edit: vTpl, exos: vExos, exo: vExo, figures: vSkills, figure: vSkill, planning: vPlan, live: () => GE.html() || vLive(), bilan: vLog, fin: vFin, progres: vProg, historique: vHist, mesure: vMeas, corps: vBody, profil: vSet, records: id => RCU.view(id), eau: () => HY.page(), objectifs: vObj, muscles: vMus, programmes: vProgs, programme: vProgr, etape: vPgWk, forme: () => FU.view(), semaine: vWeek, mois: vRecap('month'), annee: vRecap('year'), retro: id => RU.view(id), mosaique: id => MZ.view(id), ajout: vAdd, defi: vDefi, rdv: id => RV.view(id), reglages: vSet };
const TAB = { aujourdhui: 0, eau: 0, fin: 0, planning: 1, seances: 1, sport: 1, modif: 1, seance: 1, edit: 1, exos: 1, exo: 1, figures: 1, figure: 1, programmes: 1, programme: 1, etape: 1, ajout: 1, rdv: 1, historique: 1, bilan: 1, progres: 2, muscles: 2, records: 2, corps: 2, mesure: 2, objectifs: 2, forme: 2, semaine: 2, mois: 2, annee: 2, retro: 2, mosaique: 2, defi: 2 };
V.suivi = AV.view; TAB.suivi = 2;
let charts = [], lastR = '';
const NAV = [['aujourdhui', 'home', 'Aujourd’hui'], ['planning', 'cal', 'Activité'], ['progres', 'chart', 'Progrès']];
// Même écran : redessiné tout de suite. Autre écran : passage animé, voir passage.js
let passe = false;
function render() {
  if (passe) return; if (lastR === location.hash || !main.firstChild) { dessine(); return PA.suite(); }
  passe = true; PA.passe(lastR, () => { passe = false; dessine(); });
}
function dessine() {
  const [r, id] = route(), f = V[r] || vHome, a = document.activeElement, key = a?.dataset?.a && main.contains(a) ? JSON.stringify({ ...a.dataset }) : a?.id && main.contains(a) ? '#' + a.id : '';
  if (!['edit', 'modif', 'seance', 'sport'].includes(r)) edRet = '';
  tnOk = false; C.reset(); charts = [];
  const chipX = [...main.querySelectorAll('.chips')].map(c => c.scrollLeft);
  main.innerHTML = SG.tente(() => { L.setBody(S.meas.filter(m => m.k === 'poids')); return f(id); }); main.className = 'v-' + (r === 'profil' ? 'reglages' : V[r] ? r : 'aujourdhui'); document.body.classList.toggle('inlive', r === 'live' || r === 'guide'); document.body.classList.toggle('inwel', !S.sports && ([vHome, vAdd, vDefi].includes(f) || r === 'rdv'));
  nav.innerHTML = `<div>${NAV.map(([h, i, n], k) => `<a href="#${h}" ${TAB[r] === k || (!V[r] && !k) ? 'aria-current="page"' : ''}>${ic(i)}<span>${n}</span>${!k && (S.live || S.run) ? '<i></i>' : ''}</a>`).join('')}<button class="addb" data-a="add" aria-label="Commencer ou noter">${ic('plus')}</button></div>`;
  charts.forEach(SG.sur); pics(main);
  if (lastR !== location.hash) { main.querySelectorAll('.chips.scroll').forEach(c => { const b = c.querySelector('[aria-pressed=true]'); if (b && b.offsetLeft - c.offsetLeft + b.offsetWidth > c.clientWidth) c.scrollLeft = b.offsetLeft - c.offsetLeft - 40; }); scrollTo(0, PA.hauteur()); lastR = location.hash; }
  else { main.querySelectorAll('.chips').forEach((c, i) => { c.scrollLeft = chipX[i] || 0; }); if (key) (key[0] === '#' ? document.getElementById(key.slice(1)) : [...main.querySelectorAll('[data-a]')].find(b => JSON.stringify({ ...b.dataset }) === key))?.focus({ preventScroll: true }); }
  tick(); wake();
}
document.addEventListener('click', e => { if (Date.now() < dockT && e.target.closest('.dock')) return; const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a]?.(b.dataset, b); });
// Réorganiser en glissant la poignée, avec défilement quand on approche d'un bord
document.addEventListener('pointerdown', e => {
  const g = e.target.closest('[data-grip]'); if (!g || e.button) return; e.preventDefault();
  const ol = g.closest('ol'), li = g.closest('li'), top0 = g.getBoundingClientRect().top; ol.classList.add('drag'); scrollBy(0, g.getBoundingClientRect().top - top0);
  const lis = [...ol.children], from = lis.indexOf(li), box = lis.map(l => { const b = l.getBoundingClientRect(); return { y: b.top + scrollY, h: b.height }; }), y0 = g.getBoundingClientRect().top + scrollY + (e.clientY - top0);
  let to = from, y = e.clientY, raf; li.classList.add('held'); try { g.setPointerCapture(e.pointerId); } catch {} buzz(12);
  const place = () => {
    const dy = y + scrollY - y0, mid = box[from].y + box[from].h / 2 + dy; to = box.filter((b, k) => k !== from && b.y + b.h / 2 < mid).length;
    lis.forEach((l, k) => { l.style.transform = `translateY(${k === from ? dy : k > from && k <= to ? -box[from].h : k < from && k >= to ? box[from].h : 0}px)`; });
  };
  const roll = () => { const v = y < 90 ? -9 : y > innerHeight - 160 ? 9 : 0; if (v) { scrollBy(0, v); place(); } raf = requestAnimationFrame(roll); }; roll();
  const move = ev => { y = ev.clientY; place(); }, stop = ok => {
    cancelAnimationFrame(raf); g.removeEventListener('pointermove', move); g.onpointerup = g.onpointercancel = null; openItem = -1;
    if (ok && to !== from) { L.moveItem(blk(ol.dataset).items, from, to); save(); } render();
  };
  g.addEventListener('pointermove', move); g.onpointerup = () => stop(true); g.onpointercancel = () => stop(false);
});
document.addEventListener('input', e => { const d = e.target.dataset; if (d.i) { I[d.i](e.target, d); if (!['q', 'qa', 'x', 'pmin', 'popp', 'ph', 'obv', 'atq', 'mtxt', 'zd', 'go'].includes(d.i)) save(); } });
document.addEventListener('change', e => { const d = e.target.dataset; if (d.c) { K[d.c](e.target, d); save(); } });
document.addEventListener('focusin', e => { if (e.target.matches('.big input,.edr input,.cres input,.stp input,.hms input')) e.target.select(); });
// Séance créée puis quittée sans rien y mettre : on ne la garde pas
let blankId = '';
const dropBlank = () => { if (!blankId || location.hash.endsWith('-' + blankId)) return; const t = tpl(blankId), q = seq(blankId), id = blankId; blankId = ''; if (S.plan.some(p => p.tpl === id) || S.events.some(e => e.wo === id)) return; if (t && !t.pg && !t.items.length && !t.fin && t.name === 'Nouvelle séance') S.tpls = S.tpls.filter(x => x !== t); else if (q && !q.pg && !q.b.some(b => b.st.length) && q.name === 'Nouvelle séance') S.seqs = S.seqs.filter(x => x !== q); else return; save(); };
// Programme créé puis quitté tel quel : on ne le garde pas. À placer avant l'écouteur qui dessine l'écran
let newPg = null;
addEventListener('hashchange', () => { if (!newPg || location.hash.includes(newPg.id)) return; const { id, was } = newPg, p = own(id); newPg = null; if (p && !pgOn(id) && JSON.stringify(p) === was) { S.pgs = S.pgs.filter(x => x !== p); save(); } });
// Retrouver sa place dans une longue liste après un retour
const placeVue = () => { if (lastR === location.hash && !['live', 'guide'].includes(route()[0])) PA.garde(); };
// Safari n'annonce pas la fin du défilement avant la version 26 : on attend un court arrêt
if ('onscrollend' in window) addEventListener('scrollend', placeVue); else { let z; addEventListener('scroll', () => { clearTimeout(z); z = setTimeout(placeVue, 150); }, { passive: true }); addEventListener('hashchange', () => clearTimeout(z)); }
addEventListener('hashchange', () => { if (lien()) return; HY.quitte(); openItem = -1; cfg = ''; dropBlank(); if (route()[0] !== 'bilan') edit = false; if (!toastEl.querySelector('button') && Date.now() - toastAt > 500) toastEl.hidden = true; close(); render(); });

// ---------- Chronos, son, écran allumé
let ac, lock, beepEnd = 0;
function audio() { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch {} if (S.set.voice) AN.load(); }
const buzz = p => { if (S.set.vib) try { navigator.vibrate?.(p); } catch {} };
function beep(notes, len = .15) {
  if (S.set.sound && ac) beepEnd = ac.currentTime + notes.length * .18 + .12;
  if (S.set.sound && ac) notes.forEach((f, i) => { const t = ac.currentTime + i * .18, o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(Math.min(.7, .25 * S.set.vol), t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .01); });
}
let paceK = -2; // dernière phase annoncée
const paceEnd = v => { const it = v.items[v.pace.n], s = it?.sets[curSet(it)], p = it && L.paceAt(it.ef, v.pace.r, (Date.now() - v.pace.t) / 1000); if (s && p?.rep > 0) s.b = p.rep; v.pace = null; };
const ring = () => { buzz([200, 100, 200]); beep([880, 880, 1175]); };
function tick() {
  if (S.run) runTick(); const v = S.live; if (!v) return; const now = Date.now(), el = $('#el');
  if (v.circ) return circTick(v, now);
  if (el) el.textContent = clock((now - v.start) / 1000);
  if (v.restEnd) {
    const s = (v.restEnd - now) / 1000;
    if (s <= 0) { v.restEnd = 0; dockT = now + 450; if (v.auto) autoNext(v, 3); save(); if (s > -5) { ring(); if (v.auto) say('C’est reparti.'); else setSay(v, 'C’est reparti.'); } if (route()[0] === 'live') { const a = document.activeElement; if (a?.matches?.('.big input')) { a.addEventListener('blur', () => { dockT = Date.now() + 450; render(); }, { once: true }); $('#rest').textContent = 'Prêt'; } else render(); } return; }
    left30('m' + v.last, Math.ceil(s), v.restDur); const r = $('#rest'); if (r) { r.textContent = clock(Math.ceil(s)); $('#restbar').style.width = Math.min(100, s / v.restDur * 100) + '%'; }
  }
  if (v.pace) {
    const it = v.items[v.pace.n], p = v.pace.n === v.cur && it && L.phases(it.ef).length ? L.paceAt(it.ef, v.pace.r, (now - v.pace.t) / 1000) : null, a = $('#pph');
    if (!p) { v.pace = null; } else if (p.end) { v.pace = null; if (v.auto && sideTurn(v, it)) { ring(); save(); if (route()[0] === 'live') render(); return; } it.sets[curSet(it)].b = p.rep; save(); ring(); if (v.auto) return A.valid(); if (route()[0] === 'live') render(); }
    else { if (a) { a.textContent = p.n; $('#pct').textContent = Math.ceil(p.left); $('#prp').textContent = `Répétition ${p.rep + 1} sur ${v.pace.r}`; } if (p.k !== paceK) { paceK = p.k; if (p.k >= 0) { beep([p.n === 'Concentrique' || p.n === 'Explosif' ? 1175 : 660]); buzz(80); } } }
  }
  if (v.hold) {
    const s = (now - v.hold) / 1000, h = $('#hold'), it = v.items[v.cur]; if (h) h.textContent = s < 0 ? Math.ceil(-s) : `${Math.floor(s)} s`;
    if (v.auto && it) {
      const goal = it.sets[curSet(it)]?.b || it.lo, left = Math.ceil(goal - s); if (s >= 0 && left > 3) left30('h' + v.hold, left, goal); if (((s < 0 && s > -4) || (left <= 3 && left > 0)) && holdB !== Math.ceil(s)) { holdB = Math.ceil(s); beep([880]); } if (s >= 0 && !holdRang) { holdRang = true; beep([1175], .4); buzz(400); }
      if (s >= goal) { ring(); v.hold = 0; if (!sideTurn(v, it)) { it.sets[curSet(it)].b = goal; A.valid(); } else { save(); if (route()[0] === 'live') render(); } } else if (h) h.textContent = s < 0 ? `Départ dans ${Math.ceil(-s)}` : `Encore ${left} s`; return;
    }
    if (it && s >= it.lo && !holdRang) { holdRang = true; ring(); }
  }
}
FD.clock(() => { tick(); EU.tic(); HY.tic(); DX.tic(S.live); GE.tic(); bg(); testTick(); minuit(); });
// Séance en cours : l'appli reste active écran verrouillé, et répond aux boutons de l'écran verrouillé
let bgK = '', bgAt = 0;
function bg() {
  const r = S.run && !S.run.done, l = S.live && !(S.live.circ && (S.live.done || !S.live.go)); if (!r && !l && !BT) { bgK = ''; return FD.stop(); }
  if (!ac && !navigator.userActivation?.hasBeenActive) return; const now = Date.now(), k = BT ? 'test' : r ? `r${S.run.n}${!!S.run.pausedAt}` : `l${S.live.cur}`; if (now - bgAt < 1000 && k === bgK) return; bgAt = now; if (!ac) audio();
  const x = r && SQ.flat(S.run)[S.run.n], pp = r ? { play: () => S.run?.pausedAt && A.runPause(), pause: () => S.run && !S.run.pausedAt && A.runPause(), nexttrack: () => S.run && A.runNext(), previoustrack: () => S.run && A.runPrev() } : {};
  const acts = BT ? { title: 'Test écran verrouillé' } : r ? { title: x?.n || S.run.name, sub: S.run.name, ...pp } : { title: S.live.circ ? S.live.name : S.live.items.length ? exo(S.live.items[S.live.cur].ex).name : S.live.name, sub: S.live.name }; FD.keep(BT?.mode || S.set.bg, ac, acts); if (k !== bgK) FD.media(acts); bgK = k;
}
// Test de l'écran verrouillé : six annonces, une toutes les dix secondes, et l'appli note leur retard
let BT = null, btRes = '', btLoad = false;
const testOut = t => { if (!t.hid) return 'L’écran est resté allumé pendant le test.'; const ok = t.hits.filter(x => x < 1500).length; return ok >= 6 ? t.heard >= t.hid ? 'Les 6 annonces sont parties à l’heure.' : `${t.hid - t.heard} ${t.hid - t.heard > 1 ? 'annonces n’ont' : 'annonce n’a'} pas pu être ${t.hid - t.heard > 1 ? 'lues' : 'lue'} écran verrouillé.` : `${ok} ${ok > 1 ? 'annonces sont parties' : 'annonce est partie'} à l’heure sur 6, retard maximal ${nf(Math.max(...t.hits) / 1000, 0)} s.`; };
function testTick() {
  if (!BT || BT.hits.length > 5) return; const n = BT.hits.length + 1, d = Date.now() - BT.t0 - n * 1e4; if (d < 0) return; BT.hits.push(d); if (d < 5000) { const t = BT; beep([1175]); if (document.hidden) t.hid++; speak(`Annonce ${n} sur 6.`, () => t.heard++); }
  if (n >= 6) return setTimeout(testEnd, 4000, BT);
}
function testEnd(t) {
  if (BT === t) { btRes = testOut(BT); BT = null; bg(); if (sheet.open && sheetFn === testSheet) drawSheet(); }
}
const BGT = { mix: 'La voix et les bips doivent passer par-dessus ta musique. Certains téléphones endorment quand même l’appli.', solo: 'Plus solide : la séance s’affiche sur l’écran verrouillé, comme un lecteur audio. Ta musique peut se couper.', off: 'Garde l’écran allumé : les chronos et la voix peuvent s’arrêter quand il s’éteint.' };
const testSheet = () => head('Tester l’écran verrouillé') + (BT ? `<p><b>C’est parti.</b> Verrouille ton téléphone maintenant. Tu dois entendre six annonces, une toutes les dix secondes. Reviens ici après la sixième.</p><div class="bar">${btn('bgStop', 'Arrêter', 'soft')}</div>`
  : `${btRes ? `<h3>${btRes}</h3><p class="sub">${btRes.startsWith('Les 6') ? 'Si tu as bien entendu la voix, et pas seulement un bip, ce réglage convient à ton téléphone.' : btRes.startsWith('L’écran') ? 'Refais le test en verrouillant ton téléphone dès qu’il démarre.' : 'Essaie l’autre réglage. Vérifie aussi que l’économie de batterie n’est pas activée pour Chrome.'}</p>` : '<p>Le test dure une minute. Lance ta musique avant si tu en écoutes pendant tes séances, et mets tes écouteurs.</p>'}<div class="fld">Réglage à essayer${seg('bgM', S.set.bg === 'off' ? 'mix' : S.set.bg, FD.MODES.slice(0, 2))}</div><p class="sub">${BGT[S.set.bg === 'off' ? 'mix' : S.set.bg]}</p><div class="bar">${btn('bgGo', btLoad ? 'Chargement de la voix…' : btRes ? 'Refaire le test' : 'Lancer le test', 'main')}</div>`);
async function wake() {
  const r0 = route()[0], want = ((r0 === 'live' && S.live) || (r0 === 'guide' && S.run && !S.run.done)) && !document.hidden;
  try { if (want && !lock) { lock = 1; lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } else if (!want && lock?.release) { lock.release(); lock = null; } } catch { lock = null; }
}
let shown = today();
// Appli laissée ouverte à minuit : l'écran passe au nouveau jour, dès que rien n'est en cours
function minuit() { const k = today(); if (shown === k || document.hidden || !majOk()) return; if (ref === shown) ref = k; shown = k; render(); copyDay().catch(() => {}); }
// Après un appel ou un verrouillage, l'iPhone laisse le son coupé tant qu'on ne le relance pas
document.addEventListener('visibilitychange', () => { if (!document.hidden && ac && ac.state !== 'running' && ac.state !== 'closed' && (S.live || S.run)) ac.resume().catch(() => {}); });
document.addEventListener('visibilitychange', () => { wake(); if (!document.hidden && shown !== today()) { shown = ref = today(); render(); copyDay().catch(() => {}); } });

// Affiché après le message de l'action en cours, qui sinon le recouvre aussitôt. Une fois par minute tant que ça dure
let failAt = 0;
store.onSaveFail(() => setTimeout(() => { if (sheet.open || Date.now() - failAt < 6e4) return; failAt = Date.now(); toast('Attention : ce navigateur ne garde pas les données. Fais une sauvegarde dans les réglages.', '<button data-a="go" data-to="reglages">Voir</button>'); }));
// Changements faits dans une autre fenêtre de l'appli
const joinIn = () => { if (!document.hidden && store.join() && !sheet.open && !document.activeElement?.matches?.('input,textarea,select')) render(); };
addEventListener('storage', e => { if (e.key === 'elan.v1') joinIn(); }); document.addEventListener('visibilitychange', joinIn);
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEv = e; if (sheet.open) { if (sheetFn === IN.sheet) drawSheet(); } else if (['reglages', 'profil', 'fin'].includes(route()[0]) || RQ.attend() || (document.querySelector('.welc,.frst') && !IN.montre() && !document.activeElement?.matches?.('input,textarea'))) render(); });
addEventListener('appinstalled', () => { installEv = null; IN.fait(); if (sheet.open && sheetFn === IN.sheet) close(); render(); toast('C’est installé. Ouvre Sportpagnan depuis ton écran d’accueil.'); });
Object.assign(A, DU.acts, GA.acts); store.onSave(() => { DU.later(); GA.later(); });
Object.assign(A, RU.acts); Object.assign(K, RU.chg);
GE.init({ A, get S() { return S; }, exo, sport: spOf, esc, ic, route, go, render, audio, toast });
// Un lien reçu (séance, programme, défi) s'ouvre toujours dans les vraies données
const lien = () => { const [r, id] = route(); return MO.DEMO && ['ajout', 'defi', 'rdv'].includes(r) && !S.defis.some(d => d.id === id) && !!id && (MO.leave(location.hash.slice(1)), true); };
if (MO.DEMO) { document.body.classList.add('demo'); document.body.insertAdjacentHTML('afterbegin', '<div id="demo"><span>Démo, données inventées</span><button data-a="demoFin">Quitter</button></div>'); }
TX.suivre(); lien(); render(); save(); shared();
if (!MO.DEMO && !store.broken && store.durable) setTimeout(async () => { try { const l = await CP.list(); PH.sweep(new Set([...store.photoIds(), ...(DR?.b.ph || []), ...l.flatMap(c => { const o = JSON.parse(c.txt); return [...(o.logs || []), ...(o.events || [])].flatMap(x => x.ph || []); })])).catch(() => {}); } catch {} }, 4000);
if (store.broken) toast('Tes données étaient illisibles. Une copie a été gardée ; restaure une sauvegarde dans les réglages.'); else if (store.mended) toast('Une partie de tes données était illisible et a été écartée. Le reste est intact, et une copie est gardée.');
navigator.storage?.persist?.().catch(() => {});
// Mises à jour : cherchées à l'ouverture, au retour dans l'appli et toutes les heures. Appliquées seules quand rien n'est en cours, sinon proposées sur l'accueil
let majAsk = false, majAt = 0, majReg = null;
const majOk = () => !S.live && !S.run && !BT && !AV.occupe() && !sheet.open && !['edit', 'modif', 'etape', 'programme', 'ajout', 'defi', 'rdv', 'fin'].includes(route()[0]) && !document.activeElement?.matches?.('input,textarea,select');
async function majApply() { if (!majW || S.live || S.run) return; const w = majW; save(); if (!store.durable) return; // rien n'est gardé : recharger perdrait tout
  await Promise.race([copyNow('maj').catch(() => {}), new Promise(r => setTimeout(r, 3000))]); majAsk = true; try { sessionStorage.setItem('sportpagnan.maj', '1'); } catch {} w.postMessage('maj'); setTimeout(() => location.reload(), 4000); }
async function majFind() {
  if (!majReg) return toast('Les mises à jour ne sont pas disponibles ici.'); if (S.live || S.run) return toast('Termine d’abord ta séance.'); toast('Recherche en cours…');
  try { await majReg.update(); } catch { return toast('Recherche impossible. Vérifie ta connexion, puis réessaie.'); }
  const w = majReg.installing || majReg.waiting; if (!w) return toast('Tu as déjà la dernière version.');
  if (w.state === 'installing') { toast('Téléchargement de la nouvelle version…'); await new Promise(r => w.addEventListener('statechange', r, { once: true })); }
  if (w.state === 'redundant') return toast('Téléchargement incomplet. Réessaie dans quelques minutes.'); majW = w; majApply();
}
const majLook = () => { if (majReg && Date.now() - majAt > 6e5) { majAt = Date.now(); majReg.update().catch(() => {}); } };
// Toujours les vraies données, même si la mise à jour arrive pendant une démo
const copyNow = async why => { const txt = store.real(); if (!txt) return; const o = JSON.parse(txt); return CP.add(why, txt, { a: actN({ events: [], ...o }) }); };
async function copyDay() { if (MO.DEMO || store.broken || !(S.logs.length || S.events.length || S.meas.length)) return; const l = await CP.list(); if (!l.some(c => c.why === 'jour' && dkey(c.t) === today())) await copyNow('jour'); }
setTimeout(() => copyDay().catch(() => {}), 3000);
if ('serviceWorker' in navigator && window.top === window) {
  const had = !!navigator.serviceWorker.controller, t0 = Date.now(), ready = w => { if (!had) return; majW = w; copyNow('maj').catch(() => {}); if (Date.now() - t0 < 2500 && majOk()) majApply(); else if (route()[0] === 'aujourdhui' && !sheet.open) render(); };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (majAsk) location.reload(); });
  navigator.serviceWorker.register('sw.js').then(r => { majReg = r; majAt = Date.now(); const see = w => w?.addEventListener('statechange', () => { if (w.state === 'installed') ready(w); }); if (r.waiting) ready(r.waiting); see(r.installing); r.addEventListener('updatefound', () => see(r.installing)); }).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (majW && majOk()) majApply(); else majLook(); }); setInterval(majLook, 36e5);
  try { if (sessionStorage.getItem('sportpagnan.maj')) { sessionStorage.removeItem('sportpagnan.maj'); toast('Appli à jour. Tes données sont intactes.'); } } catch {}
}
DU.boot(); GA.boot(DU.land);
setTimeout(G3.precharger, 8000);
