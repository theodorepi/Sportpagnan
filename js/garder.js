// « Garder ces changements ? » : ce qu'une séance de muscu en cours a changé par rapport à sa séance type, et la séance type telle qu'elle serait avec.
// Au départ, chaque exercice reçoit son rang dans la séance type (org), et S.live.av en garde une copie. À la fin, S.garde = { l bilan, t séance type, de avant, a après, r lignes à montrer }.
// Seul ce qui a été vraiment fait compte. Jamais retenus : l'ordre seul (un appareil occupé), un exercice retiré, une série non faite, une gêne, une séance de programme ou raccourcie par « Propose-moi ».
import { canEf, groups, isSec, okEf, superset, unlink } from './logic.js';

const j = JSON.stringify, cp = structuredClone;
// Rien n'est suivi si ce qu'on lance n'est pas exactement la séance type : version raccourcie, allégée ou venue d'un programme
export const depart = (o, t) => !t || t.pg || t.circ || o.circ || j(o.items) !== j(t.items) ? o : { ...o, av: cp(t.items), items: o.items.map((i, n) => ({ ...i, org: n })) };

const travail = i => i.sets.filter(s => !s.k), fini = s => (s.ok || s.re) && s.b, faites = i => travail(i).filter(fini).length;
// v : séance en cours, t : séance type, exo(id), gene(id) : l'exercice touche une zone gênée
export function changements(v, t, exo, gene) {
  if (!v.av || !t || j(t.items) !== j(v.av)) return null; // séance type modifiée entre-temps : on n'y touche pas
  const its = v.items.filter(i => !i.c).map(i => ({ ...i })), r = [], plus = [];
  // Retiré puis remis : c'est le même exercice
  its.forEach(i => { if (i.org === undefined && !i.gn) { const n = v.av.findIndex((a, k) => a.ex === i.ex && !its.some(x => x.org === k)); if (n >= 0) i.org = n; } });
  const out = v.av.map((a, n) => ({ ...cp(a), n })), chaines = v.av.map((_, n) => its.filter(i => i.org === n));
  const courte = chaines.some(c => !c.length || c.some(i => travail(i).some(s => !fini(s)))); // quelque chose n'a pas été fait : une série de moins ne veut rien dire
  chaines.forEach((c, n) => {
    if (!c.length || c.some(i => i.gn)) return;
    const a = v.av[n], o = out[n], der = c.findLast(i => !i.part) || c.at(-1), avant = c.reduce((k, i) => k + (i === der ? 0 : faites(i)), 0), nf = faites(der); let q = avant + nf, rep = false;
    if (der.ex !== a.ex) {
      if (!nf || gene(a.ex)) return;
      if (avant >= a.sets) { plus.push(der); q = avant; } // le premier était fini : l'autre s'y ajoute
      else {
        rep = true; const x = exo(der.ex).type; o.ex = der.ex; if (!canEf(x)) delete o.ef;
        if (isSec(x) !== isSec(exo(a.ex).type)) Object.assign(o, { lo: der.lo, hi: der.hi });
      }
    }
    const moins = q < a.sets && q > 0 && !courte && !c.some(i => i.nowarm); if (q > a.sets || moins) o.sets = q;
    if (rep) r.push(['r', o.ex, a.ex, ...(o.sets !== a.sets ? [o.sets] : [])]); else if (o.sets !== a.sets) r.push(['n', a.ex, o.sets, a.sets]);
  });
  its.forEach((i, k) => {
    if (plus.includes(i) ? false : i.org !== undefined || i.gn || i.part || !faites(i)) return;
    const o = { ex: i.ex, sets: faites(i), lo: i.lo, hi: i.hi, rest: i.rest, ss: false, ...(i.ef && { ef: cp(i.ef) }), n: 'p' + k }; i.org = o.n; r.push(['a', o.ex, o.sets]);
    // À la suite de celui d'avant, sans couper un superset ; à la fin s'il n'y a plus rien après
    let p = its.slice(k + 1).some(x => typeof x.org === 'number') ? out.findIndex(x => x.n === its[k - 1]?.org) : out.length - 1;
    while (p >= 0 && out[p].ss && p < out.length - 1) p++; out.splice(p + 1, 0, o);
  });
  // Supersets séparés exprès (sep, posé par « Séparer »), puis ceux créés pendant la séance
  for (const g of groups(v.av.map((a, n) => ({ ss: a.ss, n })))) {
    const c = g.map(x => chaines[x.n]), l = c.flat(); if (g.length < 2 || c.some(x => !x.some(i => i.sep && faites(i))) || l.some(i => i.gn) || groups(its).some(x => x.length > 1 && x.some(i => l.includes(i)))) continue;
    const at = g.map(x => out.findIndex(o => o.n === x.n)); unlink(out, at[0]); r.push(['d', ...at.map(k => out[k].ex)]);
  }
  for (const g of groups(its)) {
    const l = g.filter(i => i.org !== undefined && !i.gn && !i.part && faites(i) && out.some(o => o.n === i.org && o.ex === i.ex)); if (l.length < 2 || l.length < g.length) continue;
    const idx = l.map(i => out.findIndex(o => o.n === i.org)), gr = groups(out).find(x => x.includes(out[idx[0]])); if (idx.every(k => gr.includes(out[k]))) continue;
    const pick = idx.map(k => out[k]); superset(out, idx); pick.forEach((o, k) => { o.rest = l[k].rest; }); r.push(['s', ...pick.map(o => o.ex)]);
  }
  return r.length ? { de: cp(v.av), a: out.map(({ n, ...o }) => o), r } : null;
}

// S.garde vient de la sauvegarde : contrôlé avant de toucher à une séance type
const id = x => typeof x === 'string' && /^[a-z0-9-]+$/.test(x), its = l => Array.isArray(l) && l.every(i => !!i && id(i.ex) && [i.sets, i.lo, i.hi, i.rest].every(n => typeof n === 'number') && (i.ef === undefined || okEf(i.ef)));
const ok = g => !!g && id(g.l) && id(g.t) && its(g.de) && its(g.a) && Array.isArray(g.r) && g.r.every(x => Array.isArray(x) && x.slice(1).every(y => id(y) || typeof y === 'number'));
// 'a' : à proposer, 'g' : gardé, '' : rien à montrer (autre bilan, séance type modifiée ou supprimée)
export const etat = (g, l, t) => !ok(g) || g.l !== l || !t || g.t !== t.id ? '' : j(t.items) === j(g.de) ? 'a' : j(t.items) === j(g.a) ? 'g' : '';
export const bascule = (g, l, t) => { const e = etat(g, l, t); if (e) t.items = cp(e === 'a' ? g.a : g.de); return e; };

// Une seule ligne après les records, qui se limitent alors à deux pour qu'elle reste en vue
export function bloc(g, l, t, { nom, pl }, max = 2) {
  const e = etat(g, l, t); if (!e) return '';
  const ser = k => pl(k, 'série').replace(' ', '\u00a0'), txt = ([k, x, ...y]) => 'sd'.includes(k) ? `${[x, ...y].map(nom).join(' + ')} ${k === 's' ? 'en superset' : 'sans superset'}` : k === 'r' ? `${nom(x)} à la place de ${nom(y[0])}${y[1] ? `, ${ser(y[1])}` : ''}` : k === 'n' ? `${nom(x)} : ${ser(y[0])} au lieu de ${y[1]}` : `${nom(x)} en plus, ${ser(y[0])}`;
  const n = g.r.length > max + 1 ? max : g.r.length, reste = g.r.length - n;
  return `<section class="gard"><div><h2>${e === 'a' ? 'La prochaine fois aussi ?' : 'Gardé pour la prochaine fois'}</h2>${g.r.slice(0, n).map(x => `<p>${txt(x)}</p>`).join('')}${reste ? `<p>Et ${reste} autres changements</p>` : ''}</div><button data-a="garder">${e === 'a' ? 'Garder' : 'Annuler'}</button></section>`;
}
