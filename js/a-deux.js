// Séance à deux : un seul téléphone, chacun son tour sur la même séance de muscu.
// v.duo = { id, n prénom, w qui est à l'écran (0 : moi, 1 : l'autre), du à qui c'est vraiment (une correction y revient), l [fin de ma dernière série, de la sienne], r [repos voulus], b dernière charge soulevée, off : arrêté en cours de route }
// Dans chaque exercice, sets sont les séries de la personne à l'écran, p celles de l'autre, et w dit à qui sont sets : tout l'écran de séance marche sans savoir qu'ils sont deux.
// Les séries de l'autre ne vont que dans S.duos, sur ce téléphone : jamais dans S.logs, donc jamais dans les records, volumes, muscles ou bilans.
// S.duos : [{ id, n, t dernière fois, it [{ ex, ef, t, sets }] ses dernières séries par exercice, der sa dernière séance ici, à lui envoyer }]
import { clock, fmtSets, groups, hasA, isSec, nextStep, okEf, plates, varOf, volume } from './logic.js';

let X = null; // { S(), mk(exercice) fabrique les séries depuis l'historique, exo }
export const init = o => { X = o; };
export const on = v => !!v?.duo && !v.duo.off && !v.circ;
export const lui = v => on(v) && v.duo.w === 1;
const ouvert = l => l.some(s => !s.ok), ami = id => (X.S().duos || []).find(a => a.id === id);
export const moiN = () => X.S().set.me?.trim() || 'Moi';
export const nom = (v, w = v.duo.w) => w ? v.duo.n : moiN();

export const dit = (v, w = v.duo.w) => nom(v, w) === 'Moi' ? 'moi' : nom(v, w); // après « pour » ou « c’était »

// ---------- Historique lu par l'écran de séance : le mien, ou la mémoire du partenaire quand c'est son tour
export const logs = () => { const S = X.S(), v = S.live; return lui(v) ? (ami(v.duo.id)?.it || []).map((i, k) => ({ id: 'd' + k, t: i.t, items: [i] })) : S.logs; };

// ---------- À qui sont les séries affichées
const tourne = it => { [it.sets, it.p] = [it.p, it.sets]; it.w = 1 - (it.w || 0); };
const range = v => v.items.forEach(i => { if (i.p && (i.w || 0) !== v.duo.w) tourne(i); });
const pour = (v, w) => { v.duo.w = w; range(v); };
export const moi = v => { if (v.duo) { pour(v, 0); v.duo.du = 0; } };
const connu = (v, it) => (ami(v.duo.id)?.it || []).some(i => i.ex === it.ex && varOf(i) === varOf(it)); // il l'a déjà fait avec moi
// Séries neuves pour l'une des deux personnes. La première fois, le partenaire part des miennes
function neuves(v, it, w, n) {
  if (n < 1) return []; const was = v.duo.w, mien = (it.sets.length ? it.sets : it.p || []).filter(s => !s.k);
  if (w && mien.length && !connu(v, it)) return Array.from({ length: n }, (_, k) => { const s = mien[Math.min(k, mien.length - 1)]; return { a: s.a, a0: s.a, b: s.b || it.lo, ok: false }; });
  v.duo.w = w; try { return X.mk({ ex: it.ex, lo: it.lo, hi: it.hi, rest: it.rest, ef: it.ef, sets: n }).sets; } finally { v.duo.w = was; }
}
// Deux fenêtres à réunir : mes séries dans sets et les siennes dans p des deux côtés, sinon les unes se glisseraient dans les autres. Puis chacune à sa place
export const plat = v => { if (Array.isArray(v?.items)) v.items.forEach(i => { if (i?.p && i.w) tourne(i); }); return v; };
export const place = v => { if (v?.duo) range(v); };
// Séance à deux illisible : elle continue seule, avec mes séries
export const seule = v => { plat(v).items.forEach(i => { delete i.p; delete i.w; }); delete v.duo; };
// À chaque affichage : un exercice ajouté ou remplacé en route reçoit les séries de l'autre, autant qu'il en reste à faire
export function cale(v) {
  if (!on(v)) return;
  v.items.forEach(i => { if (i.p) return; i.w = v.duo.w; i.p = neuves(v, i, 1 - i.w, i.sets.filter(s => !s.ok && !s.k).length); }); range(v);
}
export const tous = v => v.items.flatMap(i => [...i.sets, ...(on(v) && i.p || [])]);
export const lance = v => tous(v).some(s => s.ok || s.re); // une série au moins est faite, même en cours de correction
export const miens = v => v.items.flatMap(i => v.duo && i.w ? i.p : i.sets);
export const siens = v => v.duo ? v.items.flatMap(i => i.w ? i.sets : i.p || []) : [];
export const fini = v => v.items.every(i => !ouvert(i.sets) && !(on(v) && i.p && ouvert(i.p)));
// La personne à l'écran a tout fait, l'autre pas encore
export const attend = v => on(v) && !fini(v) && !v.items.some(i => ouvert(i.sets));
const deQui = (v, s) => v.items.some(i => i.sets.includes(s)) ? v.duo.w : 1 - v.duo.w;
export const celui = (v, s) => on(v) ? nom(v, deQui(v, s)) : '', qui = (v, s) => on(v) ? deQui(v, s) + 1 : 0; // qui : 1 pour moi, 2 pour l'autre

// ---------- Début et fin
export function ajoute(v, id, n, now = Date.now()) {
  const S = X.S(); S.duos ||= []; n = String(n).trim().slice(0, 20); let a = ami(id) || S.duos.find(x => x.n.toLowerCase() === n.toLowerCase()); if (!a) S.duos.push(a = { id, n, t: now, it: [] });
  if (v.duo && v.duo.id !== a.id) { moi(v); garde(v, { id: v.id, name: v.name, t: v.start, min: duree(v, now) }); v.items.forEach(i => { delete i.p; delete i.w; }); delete v.duo; }
  if (v.duo) delete v.duo.off; else v.duo = { id: a.id, n: a.n, w: 0, du: 0, l: [v.last || 0, 0], r: [v.restDur || 0, 0] };
  v.hold = v.auto = v.side = 0; v.pace = null; cale(v);
  // Ajouté pendant mon repos : c'est tout de suite à lui
  if (v.restEnd > now && ouvert(v.items[v.cur].p)) passe(v, 1, now);
}
// L'autre s'arrête : ses séries faites restent mises de côté jusqu'au bilan
export function arrete(v, now = Date.now()) {
  const lui = v.duo.w, [l] = v.duo.l, [rep] = v.duo.r; moi(v); if (lui) v.cur = nextStep(v.items, v.cur).i; // l'écran revient à ma prochaine série
  if (v.items.some(i => i.p?.some(s => s.ok))) v.duo.off = 1; else { v.items.forEach(i => { delete i.p; delete i.w; }); delete v.duo; } v.hold = v.side = 0; v.pace = null; if (!v.items.some(i => ouvert(i.sets))) v.restEnd = 0;
  else if (!v.restEnd && rep && l + rep * 1000 > now) { v.restDur = rep; v.restEnd = l + rep * 1000; } // et mon repos reprend où il en était
}
const duree = (v, now) => Math.max(1, Math.round((now - v.start) / 6e4));

// ---------- Passer la main
export function passe(v, w, now = Date.now()) { pour(v, w); Object.assign(v.duo, { du: w, t: now }); v.restEnd = v.hold = v.auto = v.side = 0; v.pace = null; v.cur = nextStep(v.items, v.cur).i; }
// Toucher un prénom, pour commencer, corriger ou reprendre son tour : du ne bouge que si rien n'est commencé
export function voir(v, w) { const du = lance(v) ? v.duo.du : w; const cur = v.cur; passe(v, w); v.duo.du = du; if (lance(v)) v.cur = cur; }
// Une série vient d'être validée. true : l'écran est passé à l'autre ; false : la même personne continue, comme en séance seule
export function tour(v, s, corrige, now = Date.now()) {
  if (!on(v)) return false; const d = v.duo, it = v.items[v.cur], o = 1 - d.w;
  if (corrige) { if (d.du === d.w || v.items.some(i => i.sets.some(x => x.re && !x.ok))) return false; passe(v, d.du, now); return true; }
  d.l[d.w] = now; d.r[d.w] = s.k ? Math.min(60, it.rest) : it.rest; d.b = { ex: it.ex, a: s.a }; if (fini(v)) { moi(v); return false; } // tout est fait : le téléphone revient à son propriétaire
  // Premier essai du partenaire sur cet exercice : il part de ma charge, plus près de la sienne que zéro
  if (!d.w && !s.k && !connu(v, it) && it.p && !it.p.some(x => x.ok || x.a || x.a0)) it.p.forEach(x => { x.a = x.a0 = s.a; });
  const r = nextStep(v.items, v.cur); if (!r.rest && !r.end) { d.du = d.w; return false; } // dans un superset, on finit l'enchaînement avant de passer la main
  const g = groups(v.items).find(x => x.includes(it));
  if (!g.some(i => ouvert(i.p || [])) && (g.some(i => ouvert(i.sets)) || !v.items.some(i => ouvert(i.p || [])))) { d.du = d.w; return false; }
  passe(v, o, now); return true;
}

// Série notée au mauvais nom : elle passe à l'autre, et reste à faire pour celui qui était à l'écran
export function donne(v) {
  const d = v.duo, it = v.items[v.cur], s = it.sets.find(x => x.re && !x.ok), o = 1 - d.w; if (!on(v) || !s || !it.p) return false;
  let q = it.p.find(x => !x.ok && !x.k); if (!q) it.p.push(q = {}); Object.assign(q, { a: s.a, a0: s.a, b: s.b, ok: true }); delete q.ask;
  const m = it.sets.filter(x => x !== s && !x.k), x = m.find(y => !y.ok) || m.at(-1); if (x) { s.a = s.a0 = x.a; s.b = x.b; } delete s.re;
  d.l[o] = Math.max(d.l[o], d.l[d.w]); d.l[d.w] = 0; d.r[o] = it.rest; d.du = d.w; return true;
}

// ---------- Changements en route
// f touche les séries de la personne à l'écran ; on la refait pour l'autre s'il n'a pas commencé
export function chacun(v, it, f) { f(); if (on(v) && it.p && !it.p.some(s => s.ok || s.k)) { tourne(it); try { f(); } finally { tourne(it); } } }
// o est remplacé par n : l'autre garde ce qu'il a fait sur o et continue sur n. true : o doit rester dans la séance
export function coupe(v, o, n) { if (!o.p) return false; const fait = o.p.filter(s => s.ok || s.re).map(({ re, ...s }) => ({ ...s, ok: true })); n.w = o.w || 0; n.p = on(v) ? neuves(v, n, 1 - n.w, o.p.filter(s => !s.ok && !s.re && !s.k).length) : []; if (fait.length) o.p = fait; return fait.length > 0; }

// ---------- Ce que l'écran montre
export const reposTxt = (v, now = Date.now()) => { const d = v.duo, l = d.l[d.w], r = d.r[d.w]; if (!l || !r || !v.items.some(i => ouvert(i.sets))) return ''; const el = Math.max(0, Math.floor((now - l) / 1000)); return el < r ? `Repos ${clock(el)} sur ${clock(r)}` : 'Repos fini'; };
const reposK = (v, now) => { const d = v.duo; return !reposTxt(v, now) ? 0 : Math.min(1, (now - d.l[d.w]) / 1000 / d.r[d.w]); };
export function bande(v, esc, now = Date.now()) {
  if (!on(v)) return ''; const w = v.duo.w, seul = !lance(v), b = k => `<button class="${k === w ? 'on' : ''}" data-a="adTour" data-v="${k}" ${k === w ? 'aria-current="true"' : `aria-label="Passer à ${esc(nom(v, k))}"`}><b>${esc(nom(v, k))}</b>${k === w ? `<span id="adr">${v.restEnd ? '' : reposTxt(v, now)}</span><i><u id="adb" style="width:${v.restEnd ? 0 : reposK(v, now) * 100}%"></u></i>` : `<span>${seul ? 'commence ?' : ''}</span>`}</button>`;
  return `<div class="adx p${w} ${now - (v.duo.t || 0) < 500 ? 'va' : ''}" role="group" aria-label="À qui le tour">${b(0)}${b(1)}</div>`;
}
export function tic(v, now = Date.now()) { if (!on(v) || v.restEnd) return; const e = document.getElementById('adr'); if (!e) return; const t = reposTxt(v, now); if (e.textContent !== t) e.textContent = t; document.getElementById('adb').style.width = reposK(v, now) * 100 + '%'; }
// La barre porte encore la charge de l'autre : ce qui change de chaque côté
export function ecart(v, ex, w, barre, disques) { const b = on(v) && v.duo.b; if (!b || b.ex !== ex) return 0; const cote = x => plates(x || barre, barre, disques).out.reduce((n, p) => n + p, 0); return Math.round((cote(w) - cote(b.a)) * 1000) / 1000; }
// Mode géant : le prénom en grand, la série en dessous
export const geant = (v, m, now) => !m || !on(v) ? m : { ...m, k: `${m.k}d${v.duo.w}`, ton: `${m.ton} deux${v.duo.w ? ' lui' : ''}`, ph: nom(v), info: m.ph, ...(!v.restEnd && !m.suite && { suite: reposTxt(v, now) }) };

// ---------- Mémoire et envoi
const propre = l => l.filter(s => (s.ok || s.re) && s.b > 0), net = (t, s) => ({ a: hasA(t) ? s.a : 0, b: s.b, ...(s.k && { k: 'w' }), ...(s.r !== undefined && { r: s.r }) });
// l : ma séance déjà enregistrée. Ses séries à lui partent dans sa mémoire
export function garde(v, l) {
  const a = v.duo && ami(v.duo.id); if (!a) return; const items = v.items.filter(i => !i.c && i.p).map(i => ({ ex: i.ex, sets: propre(i.w ? i.sets : i.p).map(s => net(X.exo(i.ex).type, s)), ...(i.ef && { ef: i.ef }) })).filter(i => i.sets.length); if (!items.some(i => i.sets.some(s => !s.k))) return; // rien, ou seulement de l'échauffement
  a.t = l.t; const m = new Map(); items.forEach(i => { const sets = i.sets.filter(s => !s.k), k = i.ex + varOf(i); if (sets.length) m.set(k, { ...i, t: l.t, sets: [...(m.get(k)?.sets || []), ...sets] }); });
  a.it = [...a.it.filter(i => !m.has(i.ex + varOf(i))), ...m.values()].slice(-300); a.der = { log: l.id, name: l.name, t: l.t, min: l.min, items };
}
export const avec = id => (X.S().duos || []).filter(a => a.der?.log === id);
const num = x => typeof x === 'number' && Number.isFinite(x), id = x => typeof x === 'string' && /^[a-z0-9-]{1,80}$/.test(x);
const okS = s => !!s && num(s.a) && s.a >= 0 && num(s.b) && s.b >= 0 && (s.r === undefined || num(s.r)), okI = i => !!i && id(i.ex) && (i.ef === undefined || okEf(i.ef)) && Array.isArray(i.sets) && i.sets.every(okS);
export const okAmi = a => !!a && id(a.id) && typeof a.n === 'string' && a.n.length <= 30 && num(a.t) && Array.isArray(a.it) && a.it.every(i => okI(i) && num(i.t)) && (a.der === undefined || (!!a.der && id(a.der.log) && typeof a.der.name === 'string' && num(a.der.t) && num(a.der.min) && Array.isArray(a.der.items) && a.der.items.every(okI)));
export const okLive = v => !v?.duo || (id(v.duo.id) && typeof v.duo.n === 'string' && [0, 1].includes(v.duo.w) && Array.isArray(v.duo.l) && Array.isArray(v.duo.r) && Array.isArray(v.items) && v.items.every(i => i.p === undefined || (Array.isArray(i.p) && i.p.every(okS))));
export const poids = (d, exo) => volume({ items: d.items, t: d.t }, id => ({ ...exo(id), bw: 0 })); // sans son poids du corps, qu'on ne connaît pas
export const texte = (d, exo) => d.items.map(i => { const l = i.sets.filter(s => !s.k); return !l.length ? '' : `${exo(i.ex).name} : ${!isSec(exo(i.ex).type) && l.length > 1 && l.every(s => !s.a) ? `${l.map(s => s.b).join(', ')} reps` : fmtSets(exo(i.ex).type, l)}`; }).filter(Boolean).join('\n');

// Ses séries dans un lien (#ajout-…). g : la même séance au format d'un modèle, qui apporte et contrôle les exercices créés à la main
export const lien = (d, g) => ({ v: 1, k: 'l', id: d.log, n: d.name, t: d.t, m: d.min, i: d.items.map((i, k) => ({ ...g.i[k], s: i.sets.map(s => [s.a, s.b, s.r ?? -1, s.k ? 1 : 0]) })), ...(g.x && { x: g.x }) });
export const modele = d => ({ name: d.name, cat: 'muscu', items: d.items.map(i => ({ ex: i.ex, sets: Math.min(20, i.sets.length), lo: 1, hi: 1, rest: 0, ...(i.ef && { ef: i.ef }) })) });
export function recu(o, parse, now = Date.now()) {
  if (!id(o.id) || !num(o.t) || o.t < 1.4e12 || o.t > now + 864e5 || !Array.isArray(o.i)) return null;
  const g = parse({ v: 1, k: 'g', n: o.n, c: 'muscu', i: o.i, x: o.x }); if (!g) return null;
  const ok = s => Array.isArray(s) && num(s[0]) && s[0] >= 0 && s[0] <= 2000 && Number.isInteger(s[1]) && s[1] > 0 && s[1] <= 36000 && [-1, 0, 1, 2, 3].includes(s[2]);
  if (o.i.some(i => !Array.isArray(i.s) || !i.s.length || i.s.length > 60 || !i.s.every(ok))) return null;
  return { k: 'l', x: g.x, l: { id: o.id, tpl: '', name: g.t.name, t: Math.round(o.t), min: num(o.m) ? Math.min(600, Math.max(1, Math.round(o.m))) : 60, feel: 0, note: '', items: g.t.items.map((i, k) => ({ ex: i.ex, sets: o.i[k].s.map(s => ({ a: s[0], b: s[1], ...(s[3] === 1 && { k: 'w' }), ...(s[2] >= 0 && { r: s[2] }) })), ...(i.ef && { ef: i.ef }) })) } };
}
