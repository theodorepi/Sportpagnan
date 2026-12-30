// Mode géant pendant la séance : un chiffre, un bouton, lisible à deux mètres et utilisable avec des gants.
// C'est une adresse (#live-geant, #guide-geant) : le bouton retour du téléphone en sort, et il survit à un rechargement.
// vue() dit quoi montrer, sans toucher à la page. Les actions sont celles de l'écran normal : ni les chronos ni l'audio ne changent ici.
import * as L from './logic.js';
import * as SQ from './seances.js';
import * as DX from './a-deux.js';
import { montre } from './eau.js';

const { nf, clock, isSec } = L;
export const TENIR = 600, GARDE = 1000; // appui à tenir pour valider ; délai où le bouton ignore les appuis quand il vient de changer de rôle
const chr = s => s < 60 ? String(Math.max(0, s)) : clock(s), of = (n, t) => `${n} sur ${t}`;
const B = (a, t, tenir = 1) => ({ a, t, tenir }), court = (a, t) => B(a, t, 0);
const curSet = it => it.sets.findIndex(s => !s.ok);

function charge(t, s) { return !s.a || !['kg', 'pc', 'secl'].includes(t) ? '' : `${t === 'kg' ? '' : '+'}${nf(s.a, 2)} kg`; }
const mot = (e, s) => { const n = s.b > 1 ? 's' : ''; return `${isSec(e.type) ? `seconde${n}` : e.type === 'cm' ? `saut${n}` : e.type === 'cht' ? `passage${n}` : `répétition${n}`}${e.uni ? ' par côté' : ''}`; };
const serie = (it, c) => { const s = it.sets[c], l = it.sets.filter(x => !x.k); return s.k ? 'Échauffement' : `Série ${of(l.indexOf(s) + 1, l.length)}`; };

function vueMuscu(v, now, { exo, isoFait }) {
  const it = v.items[v.cur]; if (!it) return null;
  const e = exo(it.ex), t = e.type, c = curSet(it), s = it.sets[c], base = { nom: e.name, ton: 'effort', k: `m${v.cur}.${c}` };
  if (DX.fini(v)) return v.fin ? { ...base, ph: 'Séries finies', num: '✓', nom: `Ensuite : ${L.CIRC[v.fin.circ.m].name}`, act: [B('finGo', 'Continuer')] } : { ...base, ph: 'Séance finie', num: '✓', nom: 'Toutes les séries sont faites', act: [B('finish', 'Terminer')] };
  if (v.restEnd) { const r = Math.max(0, (v.restEnd - now) / 1000); return { ...base, k: base.k + 'r', ton: 'repos', ph: 'Repos', num: chr(Math.ceil(r)), bar: r / v.restDur, suite: s ? `${serie(it, c)} : ${s.b} ${mot(e, s)}${charge(t, s) ? `, ${charge(t, s)}` : ''}` : '', act: [B('skip', 'Passer')] }; }
  if (c < 0) return { ...base, ph: 'Exercice fini', num: '✓', act: [B('next', 'Suivant')] };
  const o = { ...base, ph: serie(it, c), info: `Exercice ${of(v.cur + 1, v.items.length)}${v.side ? ', deuxième côté' : ''}`, det: charge(t, s) }, pause = court('autoStop', 'Pause');
  if (v.pace && v.pace.n === v.cur && L.phases(it.ef).length) {
    const p = L.paceAt(it.ef, v.pace.r, (now - v.pace.t) / 1000), ph = L.phases(it.ef).find(x => x.n === p.n);
    return { ...o, k: o.k + 'p', ph: p.n || 'Fini', num: String(Math.ceil(p.left || 0)), bar: p.end ? 0 : p.left / (ph?.d || 3), unit: `Répétition ${of(Math.min(p.rep + 1, v.pace.r), v.pace.r)}`, act: [v.auto ? pause : B('valid', 'Fait')] };
  }
  if (v.hold) {
    const el = (now - v.hold) / 1000, goal = s.b || it.lo;
    if (el < 0) return { ...o, k: o.k + 'h0', ton: 'repos', ph: 'Place-toi', num: String(Math.ceil(-el)), act: [v.auto ? pause : court('hold', 'Annuler')] };
    if (v.auto) return { ...o, k: o.k + 'h', num: chr(Math.max(0, Math.ceil(goal - el))), bar: 1 - el / goal, act: [pause] };
    return { ...o, k: o.k + 'h', num: chr(Math.floor(el)), bar: Math.min(1, el / goal), unit: `Objectif ${goal} s`, act: [B('valid', 'Fait')] };
  }
  const but = { ...o, num: String(s.b), unit: mot(e, s) }, tout = !DX.on(v) && v.items.every(i => isSec(exo(i.ex).type) || L.isIso(i.ef));
  if (tout) return { ...but, k: o.k + 'a', act: [court('autoGo', 'Partir')] };
  if (isSec(t)) return { ...but, k: o.k + 's', act: [court('hold', 'Partir')] };
  if (L.isIso(it.ef) && isoFait !== o.k) return { ...but, k: o.k + 'i', act: [court('pace', 'Partir')] };
  return { ...but, act: [B('valid', 'Fait')] };
}

function vueCirc(v, now, { exo }) {
  const c = v.circ, steps = L.circSteps(c, v.items.length), el = ((v.pausedAt || now) - v.c0) / 1000, p = L.circAt(steps, el);
  if (v.done || p.end) return null;
  if (!v.go) return { k: 'c-', ton: 'repos', ph: 'Prêt ?', info: L.CIRC[c.m].name, num: clock(L.circLen(c, v.items.length)), unit: `${c.rounds} tour${c.rounds > 1 ? 's' : ''}`, nom: exo(v.items[0].ex).name, act: [court('circGo', 'Partir')] };
  const s = steps[p.n], w = s.k === 'work', it = v.items[s.i], e = exo(it.ex), nw = steps.slice(p.n + 1).find(x => x.k === 'work');
  return { k: `c${p.n}${v.pausedAt ? 'p' : ''}`, ton: w ? 'effort' : 'repos', ph: v.pausedAt ? 'En pause' : { prep: 'Place-toi', work: 'Effort', rest: 'Repos', pause: 'Pause' }[s.k], info: `Tour ${of(s.r, c.rounds)}`, num: chr(Math.ceil(p.left)), bar: p.left / s.dur,
    nom: e.name, det: c.m === 'emom' ? `${it.lo} ${isSec(e.type) ? 's' : 'reps'}${e.uni ? ' par côté' : ''}` : '', suite: !w ? '' : nw ? `Ensuite : ${exo(v.items[nw.i].ex).name}` : 'Dernier effort', act: [court('circPause', v.pausedAt ? 'Reprendre' : 'Pause')] };
}

function vueGuide(v, now, { sport }) {
  const st = SQ.flat(v), x = st[v.n]; if (v.done || !x) return null;
  const el = ((v.pausedAt || now) - v.from) / 1000, t = x.u === 't', cnt = SQ.counts(sport(v.sp), x), nx = st[v.n + 1], q = SQ.qty(x).match(/^(\d[\d.,\s]*?)\s*([^\d\s.,].*)$/);
  const o = { k: `g${v.n}${v.pausedAt ? 'p' : ''}`, ton: x.z ? 'effort' : 'repos', ph: v.pausedAt ? 'En pause' : SQ.ZN[x.z], info: x.of > 1 ? `Tour ${of(x.k, x.of)}` : `Étape ${of(v.n + 1, st.length)}`, nom: x.n, det: x.g || '', suite: nx ? `Ensuite : ${nx.n}, ${SQ.qty(nx)}` : 'Dernière étape' };
  if (t) return { ...o, num: chr(Math.max(0, Math.ceil(x.v - el))), bar: Math.max(0, 1 - el / x.v), act: [court('runPause', v.pausedAt ? 'Reprendre' : 'Pause')] };
  if (cnt) return { ...o, k: `${o.k}.${v.ok + v.ko}`, num: String(x.v - v.ok - v.ko), unit: `${x.w} à faire`, act: v.pausedAt ? [court('runPause', 'Reprendre')] : [{ ...B('runOk', 'Raté'), v: 'ko' }, { ...B('runOk', 'Réussi'), v: 'ok' }] };
  return { ...o, num: q ? q[1] : String(x.v), unit: [{ m: 'mètres', km: 'kilomètres' }[q?.[2]] || q?.[2], clock(el)].filter(Boolean).join(' · '), act: [v.pausedAt ? court('runPause', 'Reprendre') : B('runNext', 'Fait')] };
}
// Ce que montre l'écran géant, ou null si l'écran normal doit reprendre la main (séance vide ou terminée)
export const vue = (quoi, v, now, o) => !v ? null : quoi === 'guide' ? vueGuide(v, now, o) : v.circ ? vueCirc(v, now, o) : DX.geant(v, vueMuscu(v, now, o), now);

// Largeur approximative du chiffre, en em, pour qu'il remplisse l'écran sans jamais déborder
export const large = n => Math.max(1.24, [...n].reduce((w, c) => w + (/\d/.test(c) ? .62 : c === '✓' ? 1 : .32), 0));

// ---------- Page
let X = null, cle = '', garde = 0, isoFait = '', entre = false, part = false;
const $ = s => document.querySelector(s), ici = () => X.route()[1] === 'geant' && ['live', 'guide'].includes(X.route()[0]);
const lire = () => { const q = X.route()[0], v = q === 'guide' ? X.S.run : X.S.live, m = vue(q, v, Date.now(), { ...X, isoFait }); if (m && montre(v)) m[m.info ? 'suite' : 'info'] = 'Pense à boire'; return m; };
const TXT = ['ph', 'info', 'num', 'unit', 'nom', 'det', 'suite'];
// Un effort isométrique mené au bout se valide ensuite, il ne se relance pas
const suivre = m => { if (m.k.endsWith('p') && m.k[0] === 'm') isoFait = m.k.slice(0, -1); if (m.k !== cle) { cle = m.k; garde = Date.now() + GARDE; lache(); } };

export const entree = () => `<button class="lk gxe" data-a="geant">${X.ic('grand')}Mode géant</button>`;
export function html() {
  if (!ici()) { entre = part = false; cle = ''; return ''; }
  const m = lire(); if (!m) { if (!part) { part = true; setTimeout(sortir); } return ''; }
  if (entre) { entre = false; history.replaceState({ ...history.state, gx: 1 }, ''); } // gardé même si la page est rechargée
  suivre(m); const p = (c, tag = 'p') => `<${tag} class="gx-${c}" id="gx-${c}">${X.esc(m[c] || '')}</${tag}>`;
  return `<section class="geant ${m.ton}" id="geant"><i class="gx-bar" id="gx-bar" style="transform:scaleY(${m.bar ?? 0})"></i>
    <header><div>${p('ph', 'h1')}${p('info')}</div><button class="gx-x" data-a="geantOff" aria-label="Quitter le mode géant">${X.ic('x')}</button></header>
    <div class="gx-c"><b class="gx-num" id="gx-num" style="--w:${large(m.num)}">${X.esc(m.num)}</b></div>
    <div class="gx-t">${p('unit')}${p('nom', 'h2')}${p('det')}${p('suite')}</div>
    <div class="gx-b">${m.act.map((a, i) => `<button class="gxb ${a.v === 'ko' ? 'non' : ''}" id="gxb${i}" data-g="${a.a}" ${a.v ? `data-v="${a.v}"` : ''} ${a.tenir ? 'data-t="1"' : ''}><span>${a.t}</span>${a.tenir ? '<small>Garde appuyé</small>' : ''}</button>`).join('')}</div></section>`;
}
// À chaque battement de l'horloge : seuls les textes qui changent sont réécrits
export function tic() {
  const g = X && ici() && $('#geant'); if (!g) return; const m = lire(); if (!m || m.k !== cle) return X.render();
  for (const c of TXT) { const el = $('#gx-' + c), t = m[c] || ''; if (el && el.textContent !== t) { el.textContent = t; if (c === 'num') el.style.setProperty('--w', large(t)); } }
  $('#gx-bar').style.transform = `scaleY(${m.bar ?? 0})`;
}
export const entrer = () => { entre = true; X.go(X.route()[0] + '-geant'); };
export function sortir(suite) { if (typeof suite === 'function') addEventListener('hashchange', () => suite(), { once: true }); if (!ici()) return; if (history.state?.gx) history.back(); else location.replace('#' + X.route()[0]); }

// ---------- Appuis : un gant pose plusieurs contacts à la fois et glisse, ce qu'un « clic » ordinaire ne comprend pas
const doigts = new Set(); let appui = null, leve = 0;
function lache() { if (!appui) return; clearTimeout(appui.t); appui.b.classList.remove('on'); appui = null; }
function agir(b) {
  lache(); if (!b.isConnected || Date.now() < garde) return; const a = b.dataset.g, v = X.S.live, it = v && !v.circ && v.items[v.cur];
  if (a === 'finish') return sortir(() => X.A.finish());
  // Rien à compter dans cette série : l'écran normal permet de saisir le nombre
  if (a === 'valid' && !v.hold && !v.pace && it && !it.sets[curSet(it)]?.b) return sortir(() => X.A.valid());
  X.A[a]({ ...b.dataset }, b);
}
export function init(o) {
  X = o;
  document.addEventListener('pointerdown', e => {
    if (e.isPrimary) { doigts.clear(); lache(); } const b = e.target.closest?.('.gxb'); if (!b || e.button) return; doigts.add(e.pointerId);
    if (appui || Date.now() < garde) return; appui = { b, tenir: !!b.dataset.t }; b.classList.add('on'); if (appui.tenir) appui.t = setTimeout(() => agir(b), TENIR);
  });
  const fin = e => {
    if (!doigts.delete(e.pointerId)) return; leve = Date.now(); if (e.type === 'pointerup') X.audio(); if (doigts.size || !appui) return; const { b, tenir } = appui; lache();
    if (e.type !== 'pointerup') return; if (tenir) X.toast('Garde le bouton appuyé une seconde.'); else agir(b);
  };
  document.addEventListener('pointerup', fin); document.addEventListener('pointercancel', fin);
  // Clavier et lecteur d'écran : un clic sans doigt posé juste avant
  document.addEventListener('click', e => { const b = e.target.closest?.('.gxb'); if (b && Date.now() - leve > 500) agir(b); });
  document.addEventListener('contextmenu', e => { if (e.target.closest?.('.geant')) e.preventDefault(); });
}
