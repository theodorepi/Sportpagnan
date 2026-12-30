// Écrans de « Me préparer » : aperçu du plan avant de valider, refus expliqué, et page du plan en cours. Les calculs sont dans prepa.js.
// x : ce que l'appli prête (voir prepaUI dans app.js)
import * as P from './prepa.js';
import * as CR from './course.js';
import { addDays, dur, evDone, nf } from './logic.js';
import { build, total } from './seances.js';
import { spHits, ZONES } from './gene.js';

export function prepaUI(x) {
  const { S, today, esc, btn, ico, head, ic, pl, fdate, acts, spOf, uid } = x;
  let Q = null, vue = {}; // Q : aperçu en cours { e, jours, sem, garde, suite } ; vue : semaine regardée sur la page d'un plan
  const run = spOf('running'), course = id => S().events.find(e => e.id === id), nom = e => String(e.opp || '').trim() || x.titre(e);
  const planDe = e => S().pgs.find(p => p.co?.e === e.id && x.enCours(p.id));
  const saisons = () => [['volley', S().season], ...Object.entries(S().seasons)], court = d => fdate(d, { day: 'numeric', month: 'short' }), km = k => `${nf(k)} km`;
  const JOUR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], ORDRE = [1, 2, 3, 4, 5, 6, 0];
  // Course encore assez loin pour qu'un plan refait ait un sens
  const loin = e => !!e && !evDone(e) && P.sait(e.sp, e.km) && P.combien(today(), e.date) > 0;

  // La course a changé de jour ou de distance depuis le calcul du plan
  const autre = (e, p) => e.date !== p.co.d || P.distOf(e.km) !== P.distOf(p.co.km);

  // ---------- Les colonnes : quatre semaines déjà courues, le plan, la course. sem : [{ km, l: [{ r, km }] }]
  const ROLE = { l: 'longue', v: 'rapide', f: 'facile' };
  function colonnes(avant, sem, e, sel, a, d = '') {
    const max = Math.max(...avant, ...sem.map(w => w.km), e.km, 1), h = v => `height:${(v / max * 100).toFixed(1)}%`, tete /* seul le sommet est chiffré, le reste se lit sous les colonnes */ = sem.reduce((m, w, i) => w.km > sem[m].km ? i : m, 0);
    return `<div class="ppc" style="--a:${avant.length};--n:${sem.length}">${avant.map(v => `<div class="av0"><i style="${h(v)}"></i></div>`).join('')}${sem.map((w, k) => `<button data-a="${a}" ${d} data-k="${k}" aria-pressed="${k === sel}" aria-label="Semaine ${k + 1} : ${km(w.km)}">${k === tete ? `<b>${nf(w.km)}</b>` : ''}<span style="${h(w.km)}">${['v', 'l', 'f'].map(r => { const v = w.l.filter(s => s.r === r).reduce((n, s) => n + s.km, 0); return v ? `<i class="${r}" style="flex-grow:${v}"></i>` : ''; }).join('')}</span></button>`).join('')}<div class="jj0"><b>${nf(e.km)}</b><i style="${h(e.km)}"></i></div></div>
      <div class="ppl" style="--a:${avant.length};--n:${sem.length}" aria-hidden="true">${avant.length ? '<span>Déjà couru</span>' : ''}<span>${pl(sem.length, 'semaine')} de plan</span><span>Course</span></div>`;
  }
  const MOT = { leger: 'plus légère', baisse: 'tu lèves le pied' };
  const seances = (l, al, v) => l.length ? `<ul class="pps">${l.map(s => { const t = total({ b: s.b0 || build(s.b) }, run, v); return `<li><i class="${s.r}"></i><span><b>${esc(s.name)}</b><span>${x.cap(fdate(s.date, { weekday: 'long', day: 'numeric', month: 'short' }))}</span></span><em>${s.r === 'v' ? al || 'au ressenti' : `environ ${dur(t.min)}`}</em></li>`; }).join('')}</ul>` : '<p class="sub">Repos avant la course.</p>';
  const navSem = (w, k, n, a, d = '') => `<div class="ppn">${ico(a, 'left', 'Semaine précédente', `${d} data-k="${k - 1}" ${k ? '' : 'disabled'}`)}<div><b>Semaine ${k + 1}${w.k && MOT[w.k] ? `, ${MOT[w.k]}` : ''}</b><span>À partir du ${court(w.from)} · ${km(w.km)}</span></div>${ico(a, 'right', 'Semaine suivante', `${d} data-k="${k + 1}" ${k < n - 1 ? '' : 'disabled'}`)}</div>`;
  const sources = d => `<ul>${P.VU.filter(v => !v[3] || v[3] === d?.id).map(([t, n, u]) => `<li>${t} <a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul><p><b>Choix de l’appli, sans preuve directe :</b> ${P.CHOIX}</p>`;
  const alerte = t => `<div class="alrt">${ic('info')}<p>${t}</p></div>`;

  // ---------- L'aperçu
  function calcul() {
    const s = S(), e = course(Q.e), as = acts(), v = P.vecu(as, today()), d = P.distOf(e.km), non = P.refus(d, v, today(), e.date, Q.suite);
    const doux = !!Q.dur || P.charge(as, today()), peu = !non && !Q.suite && !P.tient(d, v, Math.min(d.max, P.combien(today(), e.date)), Q.jours.length);
    return { e, d, v, non, doux, peu, plan: non || peu || Q.jours.length < d.jours ? null : P.plan({ e, d, v, jours: Q.jours, today: today(), events: s.events, doux, suite: Q.suite && x.enCours(planDe(e)?.id)?.from < addDays(today(), -10) /* à peine commencé : la mise en route douce reste */ }) };
  }
  function ouvre(e, suite) {
    const p = planDe(e), v = P.vecu(acts(), today()), d = P.distOf(e.km); suite &&= !!p && d === P.distOf(p.co.km); /* autre distance : un plan neuf, avec les mêmes refus */ const occ = P.pris(S().events, saisons(), today());
    Q = { e: e.id, sem: 0, garde: false, suite, dur: suite && p && x.dur(p), jours: p?.co.j?.length >= d.jours ? [...p.co.j] : P.proposer(v, occ, d, new Date(`${e.date}T12:00`).getDay()) };
    x.open(apercu);
  }
  function apercu() {
    const e = course(Q.e); if (!e || !loin(e)) return head('Me préparer') + '<p class="sub">Cette course n’est plus à venir dans ton calendrier.</p>';
    const { d, v, non, doux, peu, plan } = calcul(); if (non) return refus(e, d, v, non);
    const b = CR.but(e, run), al = b && CR.allure(run, b.km || e.km, b.t), W = plan?.sem, mx = W && Math.max(...W.map(w => w.km)), k = W && Math.min(Q.sem, W.length - 1), occ = P.pris(S().events, saisons(), today());
    const sur = Q.jours.filter(j => occ[j]), gn = spHits('running', S().gene), prev = plan ? P.prevues(S().events, plan.from, e.date) : [], est = CR.vaut(acts(), today(), run, e.km), ff = b && est && CR.face(est, b.t);
    const autres = plan ? new Set(S().events.filter(o => o.pg && o.sp === 'running' && !evDone(o) && o.date >= plan.from && o.date < e.date && o.pg !== x.enCours(planDe(e)?.id)?.id).map(o => o.pg)).size : 0;
    const notes = [
      gn.length && `<b>Tu as signalé une gêne : ${gn.map(g => ZONES[g.z][0].toLowerCase()).join(', ')}.</b> La course à pied la sollicite. Attends qu’elle soit passée, ou demande un avis médical.`,
      ff?.k === 'loin' && ff.d > b.t * 3 && `<b>Ton temps visé est loin de ton niveau du jour.</b> Les séances rapides à ${al} seront trop dures. Choisis un temps plus proche, tu pourras le changer.`,
      autres && '<b>Un autre programme de course est en cours.</b> Ses sorties s’ajouteraient à celles-ci. Arrête-le avant de commencer.',
      prev.length && (Q.garde ? `${pl(prev.length, 'sortie déjà prévue gardée', 'sorties déjà prévues gardées')} en plus du plan. <button class="lk in" data-a="pcGarde">Les remplacer</button>` : `${prev.length > 1 ? `Tes ${prev.length} sorties déjà prévues seront remplacées` : 'Ta sortie déjà prévue sera remplacée'}. <button class="lk in" data-a="pcGarde">${prev.length > 1 ? 'Les garder' : 'La garder'}</button>`),
    ].filter(Boolean);
    const max = plan && Math.max(...W.map(w => w.l.length)), tot = plan && W.findIndex(w => w.l.length === Q.jours.length);
    const bas = [plan && W[0].l.length < Q.jours.length && (tot < 0 ? `Pour tes kilomètres, ${max} sorties par semaine suffisent.` : `Au début, ${W[0].l.length} sorties suffisent pour tes kilomètres.`), doux && 'Tu as beaucoup donné ces derniers jours : la première semaine est plus légère.', plan && plan.bouge && `${pl(plan.bouge, 'séance décalée', 'séances décalées')} à cause d’un match ou d’une autre course.`, plan && plan.saute && `${pl(plan.saute, 'séance retirée', 'séances retirées')} pour la même raison.`, sur.length && `${sur.map(j => `${JOUR[j]}, tu as déjà ${occ[j].map(s => esc(spOf(s).name.toLowerCase())).join(' et ')}`).join('. ')}.`].filter(Boolean);
    const debut = plan && plan.from > addDays(today(), 7) ? ` Le plan commence le ${fdate(plan.from, { day: 'numeric', month: 'long' })}, garde ton rythme d’ici là.` : '';
    return head('Me préparer') + `<p class="sub">Tu cours ${km(Math.round(v.base))} par semaine. ${plan ? `Le plan ${mx > v.base + 1.5 ? `monte à ${km(Math.round(mx))}, puis baisse` : 'baisse'} ${['', 'la dernière semaine', 'les deux dernières semaines', 'les trois dernières semaines'][W.filter(w => w.k === 'baisse').length]} pour arriver frais.` : ''}${debut} Plan en test, non relu par un coach.</p>
      ${plan ? `${colonnes(v.sem, W, e, k, 'pcSem')}${navSem(W[k], k, W.length, 'pcSem')}${seances(W[k].l, al, v.al)}` : ''}
      <div class="fld">Tes jours<div class="wrap jj">${ORDRE.map(j => `<button data-a="pcJour" data-d="${j}" aria-pressed="${Q.jours.includes(j)}" aria-label="${JOUR[j]}">${JOUR[j].slice(0, 3)}</button>`).join('')}</div></div>
      ${plan ? '' : `<p>${Q.jours.length < d.jours ? `Choisis au moins ${d.jours} jours.` : peu ? 'Avec ces jours, la sortie longue resterait trop courte. Ajoute un jour.' : 'Laisse au moins un jour entre deux sorties : une longue et une rapide à la suite, c’est trop.'}</p>`}${bas.length ? `<p class="sub">${bas.join(' ')}</p>` : ''}${notes.map(alerte).join('')}
      ${x.warn}<details class="crp pcd"><summary>D’où ça vient${ic('down')}</summary>${sources(d)}</details>
      <div class="bar">${btn('pcOk', Q.suite ? 'Remplacer la suite' : 'Remplir mon calendrier', 'main', plan ? '' : 'disabled')}</div>`;
  }

  // ---------- Pas possible : la raison en deux chiffres, puis ce qui l'est
  function refus(e, d, v, r) {
    const duel = (a, ta, b, tb) => `<div class="crv"><div><span>${ta}</span><b>${a}</b></div><div><span>${tb}</span><b>${b}</b></div></div>`, l = [], sem = n => addDays(today(), 7 * n);
    let t = '', q = '';
    if (r.k === 'rien') { t = 'Il manque un point de départ'; q = v.n ? `<p>Tu cours ${km(Math.round(v.base * 10) / 10)} par semaine depuis quatre semaines. C’est trop peu pour construire un plan sans aller trop vite.</p>` : '<p>Aucune sortie notée depuis quatre semaines, et le plan part de ce que tu cours vraiment.</p>'; }
    if (r.k === 'court') { t = 'Trop tard pour un plan'; q = `<p>Il reste ${pl(r.j, 'jour')}. Il faut lever le pied avant la course : il n’y a plus le temps de progresser.</p>`; l.push(['Garde tes sorties habituelles', 'sans les allonger'], d.al.length > 2 ? ['Baisse un peu plus chaque semaine', 'moitié moins la dernière, et repos la veille'] : ['La dernière semaine, cours moitié moins', 'avec un peu de vitesse, et repos la veille']); }
    if (r.k === 'volume') { t = 'Pas encore assez de kilomètres'; q = duel(km(Math.round(r.a)), 'Par semaine, tu cours', km(r.b), 'Il en faut') + `<p>${x.cap(d.un)} demande une base qu’un plan ne rattrape pas sans aller trop vite.</p>`; l.push([`Monte d’abord à ${km(r.b)} par semaine`, 'puis reviens ici, le plan repartira de là']); }
    if (r.k === 'long') { t = 'Pas assez de semaines'; q = duel(km(r.a), 'Sortie longue atteinte', km(r.b), 'Il en faut') + '<p>Aller plus vite voudrait dire allonger tes sorties de plus de 10 % d’un coup.</p>'; if (r.sem) l.push([`Une course à partir du ${fdate(sem(r.sem), { day: 'numeric', month: 'long' })}`, `il faut ${r.sem} semaines pour ${d.un}`]); else l.push(['Allonge d’abord ta sortie la plus longue', 'puis reviens ici, le plan repartira de là']); }
    if (r.autre) l.push([`${x.cap(r.autre.un)} à la même date`, 'le délai suffit pour un plan']);
    return head('Me préparer') + `<h3 class="pct">${t}</h3>${q}${l.length ? `<div class="fld">Ce qui est possible<ul class="pcl">${l.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>` : ''}
      <div class="stack">${r.k === 'rien' ? `${!x.enCours('run5k') ? btn('go', 'Voir le programme 5 km débutant', 'main', 'data-to="programme-run5k"') : ''}${btn('sorImp', 'Importer mes sorties', 'soft')}` : ''}${btn('ev', 'Retour à la course', r.k === 'rien' ? 'soft' : 'main', `data-id="${e.id}"`)}</div>`;
  }

  // ---------- Le plan en cours, relu dans S : la personne a pu changer ses semaines
  const roleDe = { endu: 'f', long: 'l', spe: 'v' }, jourDans = (a, d) => addDays(a, (d - new Date(`${a}T12:00`).getDay() + 7) % 7);
  function relu(p, o) {
    const s = S(), pace = x.allure('running');
    return Array.from({ length: p.n }, (_, k) => { const from = addDays(o.from, 7 * k), f = p.ov[k]?.f ?? 100, l = (p.ov[k]?.l || p.wk).filter(z => f && z.sp === 'running' && z.k === 's').map(z => { const q = s.seqs.find(y => y.id === z.ref); return q && { r: roleDe[q.ty] || 'f', name: q.name, b0: q.b, km: total(q, run, pace).km * f / 100, date: jourDans(from, z.d) }; }).filter(Boolean).sort((a, b) => a.date < b.date ? -1 : 1); return { from, l, km: Math.round(l.reduce((n, z) => n + z.km, 0) * 10) / 10 }; });
  }
  function page(p, o) {
    const c = course(p.co.e), e = c ? { ...c, km: c.km || p.co.km } /* distance effacée depuis : le plan garde la sienne */ : { km: p.co.km, sp: 'running', date: p.co.d }, W = relu(p, o), now = x.semaine(o), k = Math.min(vue[p.id] ?? now, p.n - 1), d = `data-id="${p.id}"`, b = CR.but(e, run), al = b && CR.allure(run, b.km || e.km, b.t), fin = e.date < today() || (e.id && evDone(e));
    return x.top(esc(p.name), ico('pgLien', 'share', 'Envoyer à un ami', d) + ico('pgMenu', 'dots', 'Plus d’actions', d), 'programmes') + (e.id && autre(e, p) && loin(e) ? alerte('<b>La date ou la distance de la course a changé.</b> Recalcule le plan pour qu’il lui corresponde.') : '') + (e.id ? '' : alerte('<b>Cette course n’est plus dans ton calendrier.</b> Tu peux garder le plan ou l’arrêter.')) + x.suivi(p, o) +
      `<section class="pan"><h2>${fin ? 'Ton plan' : 'Jusqu’à la course'}</h2>${colonnes([], W, e, k, 'pcVoir', d)}${navSem(W[k], k, p.n, 'pcVoir', d)}${k === now && !x.fini(o) ? '' : seances(W[k].l, al, x.allure('running'))}<div class="lks"><button class="lk" data-a="go" data-to="etape-${p.id}-${k}">Modifier cette semaine</button>${e.id ? `<button class="lk" data-a="ev" data-id="${e.id}">Voir la course</button>` : ''}</div></section>
      <section class="pan"><details class="crp pcd"><summary>D’où ça vient${ic('down')}</summary>${sources(P.distOf(e.km))}</details></section>${x.warn}
      ${x.change(p, o) ? `<div class="bar">${btn('pgUpd', 'Mettre à jour mon calendrier', 'main', d)}</div>` : ''}`;
  }

  // Dans l'état : l'ancien plan de cette course s'efface, ce qui est fait reste
  function oublie(id, garder) {
    const s = S(), p = s.pgs.find(p => p.id === id); if (!p?.co) return;
    const o = x.enCours(id); if (o) { if (garder) s.events.forEach(e => { if (e.pg === o.id && !evDone(e) && e.date >= today() && e.date < garder) { delete e.pg; delete e.pw; } }); x.arrete(o); }
    s.pgs = s.pgs.filter(y => y.id !== id); s.seqs = s.seqs.filter(q => q.pg !== id || s.events.some(e => e.wo === q.id));
  }
  return {
    page, oublie: id => oublie(id),
    // Bouton de la fiche d'une course (course-ui.js)
    fiche: e => {
      if (e.date <= today() || !['running', 'trail'].includes(e.sp)) return '';
      const p = planDe(e), d = `data-id="${e.id}"`;
      if (p) { const o = x.enCours(p.id); return autre(e, p) && loin(e) ? btn('pcRefaire', 'Course changée : recalculer mon plan', 'main', d) : btn('go', `Mon plan, semaine ${x.semaine(o) + 1} sur ${p.n}`, 'main', `data-to="programme-${p.id}"`); }
      if (e.sp === 'trail') return '<p class="sub">L’appli ne sait pas faire de plan pour un trail : le dénivelé et le terrain comptent autant que les kilomètres.</p>';
      return !e.km ? '' : !P.distOf(e.km) ? '<p class="sub">L’appli sait faire un plan pour un 5 km, un 10 km, un semi ou un marathon, pas pour cette distance.</p>' : loin(e) ? btn('pcOpen', 'Me préparer', 'main', d) : '';
    },
    // À la place de « Refaire la semaine » : la course ne se décale pas, donc la suite se recalcule
    refaire: (p, fort) => { const e = course(p.co.e); return loin(e) ? `${fort ? '<p class="sub">Le plus simple est de recalculer la suite : elle repart de ce que tu as vraiment couru.</p>' : ''}${btn('pcRefaire', 'Recalculer jusqu’à la course', fort ? 'main' : 'soft', `data-id="${e.id}"`)}` : ''; },
    A: {
      pcOpen: d => ouvre(course(d.id), false), pcRefaire: d => ouvre(course(d.id), true),
      pcSem: d => { Q.sem = +d.k; x.redraw(); }, pcVoir: d => { vue[d.id] = +d.k; x.render(); }, pcGarde: () => { Q.garde = !Q.garde; x.redraw(); },
      pcJour: d => { const j = +d.d; Q.jours = Q.jours.includes(j) ? Q.jours.filter(y => y !== j) : Q.jours.length > 5 ? Q.jours : ORDRE.filter(y => y === j || Q.jours.includes(y)); x.redraw(); },
      pcOk: () => {
        const e = course(Q.e); if (!e || !loin(e)) return x.redraw(); const { plan } = calcul(); if (!plan) return; const vieux = planDe(e)?.id; let id = '';
        x.close(); x.undoable('Plan ajouté à ton calendrier.' /* sans compte : une pause a pu en sauter */, () => {
          const s = S(); if (vieux) oublie(vieux, plan.from); if (!Q.garde) { const l = new Set(P.prevues(s.events, plan.from, e.date)); s.events = s.events.filter(y => !l.has(y)); }
          const { p, seqs } = P.ranger(plan, e, uid); p.co.j = [...Q.jours]; s.pgs.push(p); s.seqs.push(...seqs); id = p.id; vue = {}; x.lance(p, plan.from);
        }); x.go('programme-' + id);
      },
    },
  };
}
