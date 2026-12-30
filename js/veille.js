// Séance chargée en jambes la veille, ou le jour, d'un match, d'un combat ou d'une course : la repérer et proposer un meilleur jour.
// Le haut du fichier est du calcul pur. `veilleUI` écrit les lignes à afficher, toutes vides quand rien ne se gêne.
import { addDays, evDone } from './logic.js';

// Rencontres où des jambes lourdes ne changent presque rien
const SANS = new Set(['golf', 'petanque', 'arc', 'yoga']);
// Hors muscu, seulement les types de séance que l'appli connaît : côtes, descentes, sprints et sauts
const DUR = { running: 'cotes', trail: 'cotes desc', velo: 'cotes', vtt: 'mont', elliptique: 'cote', athle: 'sprint depart longueur hauteur gammes' };
export const typeDur = (sp, ty) => String(ty || '').split('+').some(t => t && (DUR[sp] || '').split(' ').includes(t));

const compte = e => e.kind === 'match' && !evDone(e) && !SANS.has(e.sp || 'volley');
// La rencontre que gêne une séance { date, h } : { m, j }, j = 0 le jour même, 1 la veille. Après la rencontre, le même jour, rien ne gêne.
export function rencontre(evs, x) {
  const le = d => evs.filter(e => compte(e) && e.date === d).sort((a, b) => (a.h || '') < (b.h || '') ? -1 : 1);
  const a = le(x.date).find(m => !(x.h && m.h && x.h > m.h)); if (a) return { m: a, j: 0 };
  const b = le(addDays(x.date, 1))[0]; return b ? { m: b, j: 1 } : null;
}
// Le meilleur jour à trois jours près : libre d'abord, puis le plus proche, plutôt avant qu'après, sans coller deux séances de jambes.
// o : { evs, today, pris(jour) nombre d'autres activités, dur(jour) une autre séance de jambes ce jour-là, hors(jour) en pause }. '' si rien ne convient.
export function mieux(x, o) {
  let best = '', c0 = Infinity;
  for (let n = -3; n < 4; n++) {
    const d = addDays(x.date, n); if (!n || d < o.today || rencontre(o.evs, { date: d }) || o.dur(d) || o.hors?.(d)) continue;
    const c = Math.abs(n) * 2 + (n > 0) + o.pris(d) * 9 + (o.dur(addDays(d, -1)) || o.dur(addDays(d, 1)) ? 4 : 0);
    if (c < c0) { c0 = c; best = d; }
  }
  return best;
}
// Une liste à ajouter au calendrier, [{ date, h, dur }] : pour chaque séance gênante, { i sa place, r la rencontre, to le meilleur jour }
export function conflits(l, o) {
  const at = l.map(x => x.date), out = [];
  l.forEach((x, i) => {
    const r = x.dur && x.date >= o.today && rencontre(o.evs, x); if (!r) return;
    const mes = (d, f) => at.filter((a, k) => k !== i && a === d && f(l[k])).length;
    const to = mieux(x, { ...o, pris: d => o.pris(d) + mes(d, () => true), dur: d => o.dur(d) || mes(d, y => y.dur) > 0 });
    if (to) at[i] = to; out.push({ i, r, to });
  });
  return out;
}

// u : esc, btn, ic, chip, fdate, cap, pl, today, S(), tpl, seqOf, spOf, legs(modèle), nom(séance), gOf, duel, nb(jour, id) autres activités du jour
export function veilleUI(u) {
  const low = s => s[0].toLowerCase() + s.slice(1), sp = m => u.spOf(m.sp || 'volley');
  const dur = (x, t) => x.tpl ? !!(t ||= u.tpl(x.tpl)) && u.legs(t) : x.kind === 'entr' && typeDur(x.sp || 'volley', x.ty || u.seqOf(x)?.ty);
  const fait = x => x.tpl ? !!x.log : evDone(x);
  const ici = d => [...u.S().plan, ...u.S().events].filter(x => x.date === d && !fait(x));
  const ctx = not => ({ evs: u.S().events, today: u.today(), hors: u.hors, pris: d => u.nb(d, not), dur: d => ici(d).some(x => x.id !== not && dur(x)) });
  // tout : même celles que la personne a choisi de laisser
  const gene = (x, tout) => { if (fait(x) || x.date < u.today()) return null; const r = rencontre(u.S().events, x); return r && (tout || x.vm !== r.m.date) && dur(x) ? r : null; };
  // « Veille du match contre Lyon », « Jour d’une course : Semi du Vieux Pont »
  const de = m => { const g = low(u.gOf(sp(m), m)), f = !/^(match|tournoi|combat|concours)$/.test(g), n = String(m.opp || '').trim(); return n && u.duel(sp(m), m) && !low(n).startsWith(g) && !n.includes(' - ') ? `${f ? 'de la' : 'du'} ${g} contre ${n}` : `${f ? 'd’une' : 'd’un'} ${g}${n ? ` : ${n}` : ''}`; };
  const mot = r => `${r.j ? 'Veille' : 'Jour'} ${de(r.m)}`;
  const jour = d => d === u.today() ? 'aujourd’hui' : d === addDays(u.today(), 1) ? 'demain' : u.fdate(d, { weekday: 'long' });
  const ligne = (b, s, act = '') => `<div class="vl"><p><b>${b}</b>${s ? `<span>${s}</span>` : ''}</p>${act}</div>`;
  const mv = (x, to) => to ? u.btn('mvTo', `Mettre ${jour(to)}`, 'mini', `data-k="${x.tpl ? 'p' : 'e'}" data-id="${x.id}" data-v="${to}"`) : '';
  const POURQUOI = 'Séance chargée en jambes';
  // « 8, 15 et 22 janvier », le mois une seule fois quand il se répète
  const dates = l => { const n = l.length > 4 ? 3 : l.length, t = l.slice(0, n).map((d, i) => u.fdate(d, { day: 'numeric', ...((i === n - 1 || l[i + 1].slice(0, 7) !== d.slice(0, 7)) && { month: 'long' }) })); return l.length > n ? `${t.join(', ')} et ${l.length - n} autres` : t.length > 1 ? `${t.slice(0, -1).join(', ')} et ${t.at(-1)}` : t[0]; };
  // Séances sur le point d'être ajoutées. on : déjà décalées, un : l'action pour une seule séance, tout : pour plusieurs, av : { de, a } quand la séance seule vient d'être déplacée
  function avant(l, on, un, tout, av) {
    if (av && l.length === 1 && l[0].date === av.a) return ligne(`Mise au ${u.fdate(av.a)}`, '', u.btn(un, 'Remettre', 'mini', `data-v="${av.de}"`));
    const c = conflits(l, ctx()), ok = c.filter(x => x.to); if (!c.length) return '';
    if (on && ok.length && (l.length > 1 || un === tout)) return ligne(`${u.pl(ok.length, 'séance décalée', 'séances décalées')}`, `Au ${dates(ok.map(x => x.to).sort())}`, u.btn(tout, 'Remettre', 'mini'));
    if (c.length === 1) { const { i, r, to } = c[0]; return ligne(u.esc(mot(r)), l.length > 1 ? u.cap(u.fdate(l[i].date)) + '.' : POURQUOI, to ? u.btn(l.length > 1 ? tout : un, l.length > 1 ? `Décaler à ${jour(to)}` : `Mettre ${jour(to)}`, 'mini', `data-v="${to}"`) : ''); }
    const g = new Set(c.map(x => low(u.gOf(sp(x.r.m), x.r.m)))), w = g.size > 1 ? 'compétition' : [...g][0];
    return ligne(c.every(x => x.r.j) ? `${c.length} veilles de ${w}` : `${c.length} séances la veille ou le jour d’${/^(match|tournoi|combat|concours)$/.test(w) ? 'un' : 'une'} ${w}`, u.cap(dates(c.map(x => l[x.i].date))), ok.length ? u.btn(tout, `Décaler ces ${ok.length}`, 'mini') : '');
  }
  let t0 = -1e3;
  return {
    // Double appui : « Remettre » prend la place de « Décaler », le second appui annulerait le premier
    vite: () => { const t = performance.now(), b = t - t0 < 400; t0 = t; return b; },
    avant, conflits: l => conflits(l, ctx()), dur,
    // Planifiée malgré la ligne « Veille du match » : c'est un choix, l'accueil n'en reparle pas. on : les autres sont décalées
    gardees: (l, on) => Object.fromEntries(conflits(l, ctx()).filter(c => !(on && c.to)).map(c => [c.i, { vm: c.r.m.date }])),
    // Contenu d'un programme pas encore ajouté : { plan, events, tpls, seqs }
    liste: o => [...o.plan.map(x => ({ x, date: x.date, dur: dur(x, o.tpls.find(t => t.id === x.tpl)) })), ...o.events.map(x => ({ x, date: x.date, h: x.h, dur: typeDur(x.sp || 'volley', x.ty || o.seqs.find(q => q.id === x.wo)?.ty) }))].sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0),
    // Dans la fiche d'une séance prévue, ou de la rencontre elle-même quand elle est arrivée après les jambes
    fiche: x => { if (x.kind === 'match') return [x.date, addDays(x.date, -1)].flatMap(d => ici(d)).filter(y => gene(y)?.m === x).map(y => ligne(`${u.esc(u.nom(y))} ${y.date === x.date ? 'le même jour' : 'la veille'}`, POURQUOI, mv(y, mieux(y, ctx(y.id))))).join(''); const r = gene(x, 1); return r ? ligne(u.esc(mot(r)), POURQUOI, mv(x, mieux(x, ctx(x.id)))) + (gene(x) ? `<button class="lk vg" data-a="veOk" data-id="${x.id}">Laisser ${jour(x.date)}</button>` : '') : ''; },
    // Sous la séance du jour
    jour: x => { const r = gene(x); return r ? ligne(u.esc(mot(r)), '', mv(x, mieux(x, ctx(x.id)))) : ''; },
    // Au calendrier : l'avertissement ouvre la séance, et reste en gris une fois le choix fait
    cal: d => ici(d).flatMap(x => { const r = gene(x, 1); return r ? [`<button class="warn${gene(x) ? '' : ' vu'}" data-a="${x.tpl ? 'plan' : 'ev'}" data-id="${x.id}">${u.ic('info')}${u.esc(mot(r))}</button>`] : []; }).join(''),
    // À l'accueil : la première séance gênante des sept jours à venir, sauf celle déjà montrée en grand
    accueil: (k, sauf, max) => { for (let n = 0; n <= max; n++) for (const x of ici(addDays(k, n))) { const r = x !== sauf && gene(x); if (r) return `<section class="pan"><h2 class="vh">À savoir</h2><ul><li class="ag vh1"><button data-a="${x.tpl ? 'plan' : 'ev'}" data-id="${x.id}">${u.chip(x.tpl ? 'muscu' : x.sp || 'volley')}<span><b>${u.esc(u.nom(x))} ${jour(x.date)}</b><span>${u.esc(mot(r))}</span></span></button>${mv(x, mieux(x, ctx(x.id)))}</li></ul></section>`; } return ''; },
    // Après un déplacement à la main : « , veille du match contre Lyon »
    apres: (x, date) => { const r = gene({ ...x, date }); return r ? `, ${u.esc(low(mot(r)))}` : ''; },
    rencontre: x => gene(x)?.m.date,
  };
}
