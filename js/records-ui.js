// Page Records : les records du moment en grand, les autres en grille, et l'histoire de chacun (#records-…). d : outils fournis par app.js
import * as RC from './records.js';
import * as BI from './bilans.js';
import { hits, spHits } from './gene.js';
import { clock, dur, fmtKm, kdate, nf, pace, somKm } from './logic.js';
import { vise } from './images.js';

export function recordsUI(d) {
  const { S, esc, ic, ico, btn, top, chip, unit, fdate, dshort, today, plain, cap, pl } = d;
  let tab = 'now', vus = new Set();
  const jours = (a, b) => Math.round((kdate(b) - kdate(a)) / 864e5);
  const temps = j => j < 14 ? pl(Math.max(1, j), 'jour') : j < 45 ? pl(Math.round(j / 7), 'semaine') : j >= 335 && j < 400 ? 'un an' : j < 700 ? `${Math.round(j / 30.4)} mois` : `${nf(j / 365.25, 0)} ans`;
  const dist = (r, v) => fmtKm(d.spOf(r.disc), Math.round(v * 1000) / 1000), allure = (r, v) => { const t = pace(d.spOf(r.disc), 1, v), i = t.indexOf(' '); return [t.slice(0, i), t.slice(i + 1)]; };
  const coupe = t => { const i = t.lastIndexOf(' '); return unit(t.slice(0, i), t.slice(i + 1)); };
  // Valeur d'une marche, en HTML sûr
  const val = (r, s) => s.txt !== undefined ? esc(s.txt) : ({
    kg: v => unit(nf(v, 2), 'kg'), lest: v => unit(`+${nf(v, 2)}`, 'kg'), cm: v => unit(nf(v, 0), 'cm'), chr: v => unit(nf(v, 2), 's'), reps: v => unit(nf(v, 0), v > 1 ? 'reps' : 'rep'), sec: v => v >= 60 ? clock(v) : unit(nf(v, 0), 's'), t: v => unit(nf(v, r.dg), esc(r.unit)),
    s: v => clock(v), km: v => coupe(r.k === 'sem' ? somKm(d.spOf(r.disc), v) : dist(r, v)), dp: v => unit(nf(v, 0), 'm'), min: v => dur(v), allure: v => unit(...allure(r, v)), vit: v => unit(nf(v), 'km/h'),
  })[r.u](s.v);
  // Ce qui précise la valeur : répétitions, lest, longueur de la sortie
  const prec = (r, s) => r.u === 'kg' ? pl(s.b, 'rep') : r.u === 'lest' ? r.sec ? `${nf(s.b, 0)} s` : pl(s.b, 'rep') : r.k === 'allure' ? `sur ${dist(r, s.km)}` : (r.u === 'reps' || r.u === 'sec') && s.b > 0 ? `avec ${nf(s.b, 2)} kg` : '';
  const delta = (r, a, b) => { const v = Math.abs(b.v - a.v); if (v < 1e-9 || r.u === 'txt' || r.u === 'gr') return ''; const s = v => v >= 60 ? `${Math.floor(Math.round(v) / 60)} min${Math.round(v) % 60 ? ` ${String(Math.round(v) % 60).padStart(2, '0')}` : ''}` : `${nf(v, 0)} s`; const t = { kg: v => `${nf(v, 2)} kg`, lest: v => `${nf(v, 2)} kg`, cm: v => `${nf(v, 0)} cm`, chr: v => `${nf(v, 2)} s`, reps: v => pl(v, 'rep'), sec: s, t: v => r.unit === 'reps' ? pl(v, 'rep') : `${nf(v, r.dg)} ${esc(r.unit)}`, s, km: v => d.spOf(r.disc).m ? dist(r, v) : `${nf(v, v < 10 ? 1 : 0)} km`, dp: v => `${nf(v, 0)} m`, min: v => dur(v), allure: v => `${nf(v * (d.spOf(r.disc).pace === '100' ? 6 : 60), 0)} s ${allure(r, 5)[1]}`, vit: v => `${nf(v)} km/h` }[r.u](v); return /^[0,]+ /.test(t) ? '' : `${b.v < a.v ? '−' : '+'}${t}`; };
  const depuis = r => { const a = r.steps[0], b = r.steps.at(-1), j = jours(a.d, b.d); if (j < 1) return ''; const t = delta(r, a, b); return t ? `${t} en ${temps(j)}` : r.u === 'gr' && a.txt !== b.txt ? `${esc(a.txt)} il y a ${temps(jours(a.d, today()))}` : ''; };
  const quand = r => { const l = r.steps.at(-1), j = jours(l.d, today()); return l.wk ? `semaine du ${dshort(l.d)}` : j > 14 || j < 0 ? dshort(l.d) : j < 1 ? 'aujourd’hui' : j < 2 ? 'hier' : `il y a ${j} jours`; };
  const ligne = r => cap([prec(r, r.steps.at(-1)), quand(r)].filter(Boolean).join(', ')), neuf = r => RC.battu(r, today()) ? 'neuf' : '';

  // ---------- Tous les records, par discipline : les grands mouvements, puis les plus pratiqués
  const BIG = ['back-squat', 'developpe-couche-barre', 'souleve-de-terre', 'developpe-militaire-barre', 'tractions-pronation', 'dips'], rang = r => BIG.indexOf(r.ex) + 1 || 99;
  const test = q => RC.ofTest(q, d.measPts(q), today());
  // Ce qui se compte mais ne se bat pas en une fois
  const plus = (es, s) => { const x = BI.extras(es, s), w = BI.weekRuns(es.map(e => e.date), today(), d.spare); return [x.win && { n: 'Victoires', v: `${x.win.n}<small> sur ${x.win.of}</small>`, s: x.win.run > 1 ? `jusqu’à ${x.win.run} d’affilée` : '' }, w.best > 1 && { n: 'Semaines d’affilée', v: nf(w.best, 0), s: w.cur ? `${w.cur} en cours` : 'ton record' }, ...x.last.map(e => ({ n: esc(s.mark), v: esc(e.gr), s: dshort(e.date), ev: e.id }))].filter(Boolean); };
  function tous() {
    const s = S(), t = today(), ex = [...new Set(s.logs.flatMap(l => l.items.map(i => i.ex)))].map(d.exo).filter(e => e.cat !== 'mob' && e.cat !== 'prev').map(e => RC.ofExo(s.logs, e, t)).filter(x => x.length).sort((a, b) => rang(a[0]) - rang(b[0]) || b[0].n - a[0].n).flat();
    // Même ordre des sports que partout (ordre.js), les tests à la fin, et pas de muscu vide pour qui n'en fait pas
    const rg = d.rang(), rk = x => x.id === 'tests' ? 99 : rg.indexOf(x.gym ? 'muscu' : x.id);
    return [...Object.entries(d.CATS).filter(([c]) => c !== 'mob' && c !== 'prev').map(([id, n]) => ({ id, n, gym: true, l: ex.filter(r => r.disc === id) })).filter(x => x.l.length || x.id === 'muscu'),
      ...d.allSp().map(x => { const es = d.spEvs(x.id); return { id: x.id, n: x.name, l: RC.ofSport(es, x, t), plus: plus(es, x), sauts: ['volley', 'beach', 'basket', 'hand'].includes(x.id) ? d.myTests().filter(q => ['detente', 'attaque', 'contre'].includes(q.k)).map(test).filter(Boolean).map(r => ({ ...r, sol: x.id })) : [] }; }), { id: 'tests', n: 'Tests physiques', l: d.myTests().map(test).filter(Boolean) }].filter(x => !x.gym || !d.sansGym()).sort((a, b) => rk(a) - rk(b));
  }

  // ---------- L'escalier : chaque marche est un record battu, taillée dans le sol du sport
  const sol = r => r.sol || (r.disc === 'tests' ? 'explo' : r.disc);
  // Sols presque noirs : éclaircis, sinon les marches se perdent dans la carte
  const SOMBRE = ['muscu', 'crossfit', 'hiit', 'corde', 'ht', 'elliptique', 'ping', 'velo', 'mob', 'prev', 'hyrox'];
  // L'escalier se pose de gauche à droite, une seule fois par record
  const pose = k => vus.has(k) ? '' : (vus.add(k), ' pose');
  const marches = (r, suite, g = '') => {
    const p = suite || g ? RC.escalier(r, today()) : RC.simple(RC.escalier(r, today()), 7), L = suite ? .84 : 1, H = suite ? 70 : 100, Y = y => (100 - H * (.2 + y * .8)).toFixed(2), X = x => (x * L * 100).toFixed(2); let l = ['0 100%', `0 ${Y(p[0].y)}%`];
    p.slice(1).forEach((q, i) => l.push(`${X(q.x)}% ${Y(p[i].y)}%`, `${X(q.x)}% ${Y(q.y)}%`)); if (p.length < 2) l = ['0 100%', `0 ${suite ? 30 : 0}%`]; const h = p.length < 2 ? suite ? 30 : 0 : Y(p.at(-1).y);
    return `<div class="esc${vise(sol(r))[1] === 1 ? ' bas' : ''}${SOMBRE.includes(sol(r)) ? ' nuit' : ''}${p.length < 2 && !suite ? ' un' : ''}${suite || g ? pose(r.id + g) : ''}" aria-hidden="true"><div style="clip-path:polygon(${[...l, `${L * 100}% ${h}%`, `${L * 100}% 100%`].join()})">${chip(sol(r))}</div>${suite ? '<i></i>' : ''}</div>`;
  };
  const carte = (r, g) => `<li class="${g ? 'g' : ''}"><button data-a="go" data-to="records-${esc(r.id)}"><span>${esc(r.name)}</span><b>${val(r, r.steps.at(-1))}</b><small class="${neuf(r)}">${ligne(r)}</small><small>${depuis(r)}</small>${marches(r, false, g ? 'g' : '')}</button></li>`;
  const grands = l => l.length ? `<ul class="rph">${l.map((r, i) => carte(r, !i || l.length === 2)).join('')}</ul>` : '';
  const petit = r => `<li><button data-a="go" data-to="records-${esc(r.id)}"><span>${esc(r.name)}</span><b class="${neuf(r)}">${val(r, r.steps.at(-1))}</b><small>${ligne(r)}</small></button></li>`;
  const autre = x => `<li>${x.ev ? `<button data-a="ev" data-id="${x.ev}">` : '<div>'}<span>${x.n}</span><b>${x.v}</b><small>${x.s}</small>${x.ev ? '</button>' : '</div>'}</li>`;
  const grille = (l, fin = '') => l.length || fin ? `<ul class="rgr">${l.map(petit).join('')}${fin}</ul>` : '';
  const avide = () => d.myTests().filter(q => !test(q)).map(q => `<li><button data-a="go" data-to="mesure-${q.k}"><span>${q.name}</span><b>${ic('plus')}</b><small>À mesurer</small></button></li>`).join('');

  const vide = () => `<div class="rcz0" aria-hidden="true">${[...new Set(['muscu', ...d.allSp().map(s => s.id), 'cali', 'running', 'explo', 'escalade'])].slice(0, 5).map((s, i) => `<i style="height:${20 + i * 20}%">${chip(s)}</i>`).join('')}</div><h2 class="rvt">Ta première marche</h2><p>Note une séance : chaque record battu en ajoute une, tous sports confondus.</p>${btn('add', 'Commencer ou noter', 'main')}${btn('rtab', 'Faire un test physique', 'soft', 'data-v="tests"')}`;
  function liste() {
    const ds = tous(), ok = ds.filter(x => x.l.length), tout = ok.flatMap(x => x.l), t = today(), tete = top('Records', '', 'hist~progres') + d.demoBar();
    if (!ds.some(x => x.id === tab)) tab = 'now';
    if (tab === 'now' && !tout.length) return tete + vide() + d.comps('');
    const nav = `<div class="chips scroll ico">${[{ id: 'now', n: 'En ce moment' }, ...ds].map(x => `<button data-a="rtab" data-v="${x.id}" aria-pressed="${x.id === tab}">${x.id === 'now' || x.id === 'tests' ? '' : chip(x.id, 'xs')}${esc(x.n)}</button>`).join('')}</div>`;
    if (tab === 'now') {
      const ph = RC.phares(tout.filter(RC.fort).length ? tout.filter(RC.fort) : tout, t), seul = ok.length === 1 || tout.length < 10, re = tout.filter(r => !ph.includes(r) && (seul || RC.battu(r, t, 30))).sort((a, b) => seul ? 0 : a.steps.at(-1).d < b.steps.at(-1).d ? 1 : -1);
      return tete + nav + grands(ph) + (re.length ? `<h2 class="rh2">${seul ? 'Tous les autres' : 'Battus aussi ce mois-ci'}</h2>${grille(seul ? re : re.slice(0, 6))}` : '') + d.comps('');
    }
    const c = ds.find(x => x.id === tab), l = [...c.l, ...(c.sauts || [])], un = RC.phares(l.filter(RC.fort), t, 1), fin = (c.plus || []).map(autre).join('') + (c.id === 'tests' ? avide() : '');
    if (!l.length && !fin) return tete + nav + `<p class="sub">Rien encore ici. Ça se remplit tout seul dès ta première séance.</p>${c.gym ? btn('choose', 'Choisir une séance', 'soft') : btn('log', 'Noter une activité', 'soft', `data-v="${c.id}"`)}`;
    return tete + nav + grands(un) + grille(l.filter(r => !un.includes(r)), fin) + (c.id !== 'tests' && c.l.length ? btn('spGo', 'Voir l’évolution', 'soft', `data-v="${c.gym ? 'muscu' : c.id}"`) : '') + (c.gym || c.id === 'tests' ? '' : d.comps(c.id));
  }

  // ---------- L'histoire d'un record
  const trouve = id => tous().flatMap(x => x.l).find(r => r.id === id);
  const gene = r => !!S().gene?.length && (r.ex ? hits(d.exo(r.ex), S().gene) : r.q ? hits(d.exo(d.myTests().find(q => q.k === r.q)?.ex || ''), S().gene) : spHits(r.disc, S().gene)).length > 0;
  const suite = r => {
    const m = gene(r) ? null : RC.marche(r, S().set.step); if (!m) return null;
    const j = RC.arret(r, today()), rep = r.u === 'kg' && m.b > 0 ? ` × ${m.b}` : '';
    const mot = j > 84 ? `Ta dernière fois remonte au ${dshort(r.last)}. Reprends plus bas avant d’y revenir.` : m.b === 0 ? 'Pas tout de suite : tes dernières séances sont un peu sous ton record.' : m.b ? 'À ta portée d’après tes 12 dernières semaines.' : r.k[0] === 't' && r.k !== 'test' && d.spOf(r.disc).pace === 'km' ? `Soit ${pace(d.spOf(r.disc), +r.k.slice(1), m.v / 60)} tout du long.` : r.k === 'allure' ? `Sur ${dist(r, d.spOf(r.disc).m ? .2 : d.spOf(r.disc).pace === 'km' ? 3 : 1)} au moins.` : '';
    return { t: val(r, m) + rep, mot };
  };
  const ecart = (r, i) => { const a = r.steps[i - 1], s = r.steps[i]; return a ? delta(r, a, s) || (r.u === 'kg' || r.u === 'lest' ? `+${pl(s.b - a.b, r.sec ? 'seconde' : 'rep')}` : '') : 'Le premier'; };
  const fait = (r, s, i) => { const e = ecart(r, i), go = s.log ? `data-a="go" data-to="bilan-${esc(s.log)}"` : s.ev ? `data-a="ev" data-id="${esc(s.ev)}"` : s.wk ? `data-a="go" data-to="semaine-${s.wk}"` : ''; return `<li>${go ? `<button ${go}>` : '<div>'}<b>${val(r, s)}</b><span>${[prec(r, s), `${s.wk ? 'semaine du ' : ''}${dshort(s.d)}`].filter(Boolean).join(', ')}</span><small>${e}</small>${go ? '</button>' : '</div>'}</li>`; };
  function histoire(id) {
    const r = trouve(id); if (!r) return top('Record', '', 'hist~records') + `<p class="sub">Ce record n’existe plus : la séance a été supprimée ou modifiée.</p>${btn('go', 'Voir mes records', 'main', 'data-to="records"')}`;
    const l = r.steps.at(-1), nx = suite(r), h = r.steps.map((s, i) => fait(r, s, i)).reverse(), n = r.steps.length - 1, c = h.length > 10 ? 8 : 10;
    return top(esc(r.name), '', 'hist~records') + `<section class="rhi" data-id="${esc(r.id)}"><b>${val(r, l)}</b><p class="${neuf(r)}">${ligne(r)}</p><p class="rhe">${[depuis(r), r.e1 && l.b > 1 ? `1RM\u00a0estimé\u00a0${nf(r.e1, 0)}\u00a0kg` : ''].filter(Boolean).join(', ')}</p>${marches(r, !!nx, 'h')}</section>` +
      (nx ? `<section class="rnx"><h2>Prochaine marche</h2><b>${nx.t}</b>${nx.mot ? `<p>${nx.mot}</p>` : ''}</section>` : '') +
      `<div class="two">${r.ex ? btn('go', 'Voir l’exercice', 'soft', `data-to="exo-${r.ex}"`) : r.q ? btn('go', 'Noter un essai', 'soft', `data-to="mesure-${r.q}"`) : btn('spGo', 'Voir l’évolution', 'soft', `data-v="${r.disc}"`)}${btn('recSh', `${ic('share')}Partager`, 'main', `data-id="${esc(r.id)}"`)}</div>` +
      `<h2 class="rh2">${n ? `Battu ${n} fois` : 'Pas encore battu'}</h2><ol class="rhl">${h.slice(0, c).join('')}</ol>${h.length > c ? `<details class="rhd"><summary>Voir les ${h.length - c} d’avant</summary><ol class="rhl">${h.slice(c).join('')}</ol></details>` : ''}`;
  }
  // Une marche touchée s'allume et donne son chiffre et sa date ; la même, ou à côté : retour au record
  let ici = -1;
  document.addEventListener('click', e => {
    const s = document.querySelector('.rhi'); if (!s) { ici = -1; return; } const c = e.target.closest('.rhi .esc'), r = (c || s.dataset.i) && trouve(s.dataset.id); if (!r || r.steps.length < 2 || !c && e.target.closest('button,a,dialog')) return;
    const p = RC.escalier(r, today()), L = c?.querySelector('i') ? .84 : 1, b = c?.getBoundingClientRect(), x = c ? (e.clientX - b.left) / b.width / L : 2, i = x > 1 ? -1 : p.findLastIndex(q => q.x <= x), on = i >= 0 && !(s.dataset.i && ici === i) ? i : -1;
    if (on < 0 && !s.dataset.i) return; ici = on; if (on < 0) delete s.dataset.i; else s.dataset.i = on;
    const m = r.steps[on < 0 ? r.steps.length - 1 : on], [t, q, w] = s.children, esc2 = s.querySelector('.esc'); t.innerHTML = val(r, m); q.className = on < 0 ? neuf(r) : ''; q.textContent = on < 0 ? plain(ligne(r)) : plain(cap([prec(r, m), `${m.wk ? 'semaine du ' : ''}${dshort(m.d)}`].filter(Boolean).join(', ')));
    w.dataset.o ||= w.innerHTML; w.innerHTML = on < 0 ? w.dataset.o : ecart(r, on);
    let v = esc2.querySelectorAll('u'); if (!v.length) { esc2.insertAdjacentHTML('beforeend', '<u></u><u></u>'); v = esc2.querySelectorAll('u'); void esc2.offsetWidth; }
    v[0].style.width = on < 0 ? 0 : `${p[on].x * L * 100}%`; v[1].style.left = on < 0 ? `${L * 100}%` : `${(p[on + 1]?.x ?? 1) * L * 100}%`; v[1].style.right = `${(1 - L) * 100}%`; esc2.classList.toggle('vif', on >= 0);
  });
  // Image à partager : le record, le chemin parcouru, et l'escalier dans le style Dessin
  function image(id) {
    const r = trouve(id), a = r.steps[0], l = r.steps.at(-1), n = r.steps.length - 1, e = delta(r, a, l), j = jours(a.d, l.d), date = fdate(l.d, { day: 'numeric', month: 'long', year: 'numeric' }), log = r.steps.slice(-8).reverse().map(s => [fdate(s.d, { day: 'numeric', month: 'long', year: 'numeric' }), [val(r, s), prec(r, s)].filter(Boolean).join(', ')].map(plain));
    return { sols: [sol(r)], kick: r.disc === 'tests' ? 'Test physique' : d.CATS[r.disc] || d.spOf(r.disc).name, title: r.name, sub: l.wk ? `Semaine du ${date}` : `Record du ${date}`, min: 0, stats: [[val(r, l), cap(prec(r, l) || 'Record')], ...(e && j > 0 ? [[e, `En ${temps(j)}`]] : r.u === 'gr' && n ? [[esc(a.txt), `Il y a ${temps(jours(a.d, today()))}`]] : []), ...(n > 1 ? [[`${n} fois`, 'Battu']] : [])].map(z => z.map(plain)), nuit: SOMBRE.includes(sol(r)), rows: log.length > 1 ? log.slice(0, 5) : [], log: log.length > 1 ? log : [], pas: n ? RC.escalier(r, today()) : [{ x: 0, y: .75 }] };
  }
  return { view: id => id ? histoire(id) : liste(), tab: v => { tab = v; }, image };
}
