// Page « Ma forme » (#forme). x : ce que l'appli prête (voir formeUI dans app.js), pour garder ce module à part
import * as F from './forme.js';
import * as C from './charts.js';
import { addDays, clock, fmtKm, nf } from './logic.js';

const ST = {
  charge: ['Très chargé', 'Ta fatigue dépasse nettement ta forme. Un jour de repos ou une séance facile aide à encaisser.'],
  hausse: ['En construction', 'Tu en fais un peu plus que d’habitude. C’est ce qui fait progresser, si tu récupères bien.'],
  stable: ['En équilibre', 'Tu t’entraînes à ton rythme habituel.'],
  repos: ['Reposé', 'Tu en fais moins que d’habitude. C’est bien avant une échéance. Si ça dure, ta forme baisse.'],
};
const GO = { fort: ['Tu peux forcer', 'Bon jour pour une séance dure.'], normal: ['Séance normale', 'Entraîne-toi comme prévu, et ajuste si tu te sens moins bien à l’échauffement.'], doux: ['Vas-y doucement', 'Choisis une séance facile, ou repose-toi.'] };
export function formeUI(x) {
  const { S, save, render, top, btn, seg, acts, today, fcMax, fdate, fatTxt, fatigue, charts } = x;
  let edit = false, chg = false;
  const mat = () => S().mat, row = k => mat().find(m => m.d === k);
  const state = k => { const as = acts(); return { as, sh: F.shape(as, k), ft: fatigue(as, k) }; };
  function day(k, sh, ft) {
    const r = F.ready(mat(), k, sh?.st, ft), m = row(k) || {};
    if (r && !edit) return `<section class="pan"><h2>Aujourd’hui</h2><div class="lead"><b>${GO[r.k][0]}</b></div><p>${GO[r.k][1]}${r.k !== 'fort' && r.tired ? ' Tes derniers jours sont chargés.' : ''}</p>${r.long ? '<p>Tu te sens à plat depuis trois jours. Si ça continue, parles-en à un professionnel de santé.</p>' : ''}<button class="lk" data-a="fmEd">${m.g && F.ASK.some(([f]) => !m[f]) ? 'Préciser : sommeil, courbatures, énergie' : 'Modifier mes réponses'}</button></section>`;
    return `<section class="pan"><h2>Comment tu te sens ?</h2>${F.ASK.map(([f, n, o]) => `<div class="fld">${n}${seg('fmQ', String(m[f] || ''), o.map((t, i) => [String(i + 1), t]), `data-k="${f}"`)}</div>`).join('')}${edit && r ? btn('fmEd', 'Terminé', 'soft') : ''}</section>`;
  }
  function curve(sh, ft, as, k) {
    if (!sh) { const m = F.missing(as, k); return `<section class="pan"><h2>Forme et fatigue</h2><p class="sub">${m.days < F.MIN ? `Il faut 4 semaines d’activités notées pour tracer ta courbe.${m.days ? ` Tu en es au jour ${m.days} sur ${F.MIN}.` : ''}` : 'Trop peu d’activités ces 6 dernières semaines pour calculer ta forme.'}</p></section>`; }
    if (sh.pts.length > 6) charts(() => C.duo(document.getElementById('fmc'), sh.pts.map(p => ({ t: +new Date(p.d + 'T12:00'), v: [p.f, p.a] })), ['Forme', 'Fatigue']));
    const up = sh.up === null ? '' : Math.abs(sh.up) < .05 ? 'stable en 4 semaines' : `${sh.up > 0 ? '+' : '−'}${nf(Math.abs(sh.up) * 100, 0)} % en 4 semaines`;
    return `<section class="pan"><h2>Forme et fatigue</h2><div class="lead"><b>${ST[sh.st][0]}</b></div><p>${ST[sh.st][1]}</p>${ft ? `<p>${fatTxt(ft)[0]}. ${fatTxt(ft)[1]}.</p>` : ''}
      <ul class="fmk"><li><i class="f"></i><b>${nf(sh.form, 0)}</b><span>Forme : ta charge habituelle${up ? `, ${up}` : ''}</span></li><li><i class="a"></i><b>${nf(sh.fat, 0)}</b><span>Fatigue : ta charge récente</span></li></ul>${sh.pts.length > 6 ? '<div class="chart" id="fmc"></div>' : ''}</section>`;
  }
  function mix(as, k) {
    const b = F.balance(as, k, fcMax()); if (!b) return `<section class="pan"><h2>Facile ou intense</h2><p class="sub">Il faut au moins 4 séances avec un ressenti ou du cardio sur 4 semaines.</p></section>`;
    const n = ['Facile', 'Modéré', 'Intense'];
    return `<section class="pan"><h2>Facile ou intense</h2><p class="sub">Ton temps d’entraînement sur 4 semaines.</p><div class="fmb" aria-hidden="true">${b.pct.map((p, i) => p ? `<i class="i${i}" style="flex:${p}"></i>` : '').join('')}</div><ul class="fmk t">${b.pct.map((p, i) => `<li><i class="i${i}"></i><b>${p}<small> %</small></b><span>${n[i]}</span></li>`).join('')}</ul>${b.skip ? `<p class="sub">${b.skip < 2 ? 'Une séance sans ressenti n’est pas comptée' : `${b.skip} séances sans ressenti ne sont pas comptées`}.</p>` : ''}</section>`;
  }
  function race(as, k) {
    if (!(S().sports || []).includes('running') && !as.some(a => a.sp === 'running')) return '';
    const r = F.races(as, k), d = a => `${fmtKm({}, Math.round(a.e.km * 10) / 10)} le ${fdate(a.date, { day: 'numeric', month: 'short' })}`; if (!r) return `<section class="pan"><h2>Temps estimés en course</h2><p class="sub">Il faut une sortie running d’au moins 3 km dans les 3 derniers mois, avec sa durée.</p></section>`;
    const main = r.list.find(z => z.from).from, h = m => m < 60 ? clock(m * 60) : `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, '0')}`;
    return `<section class="pan"><h2>Temps estimés en course</h2><p class="sub">D’après ta sortie de ${d(main).replace(/\.$/, '')}.${r.hard ? '' : ' Tu n’étais sans doute pas à fond : tu peux sûrement faire mieux.'}</p><ul class="fr">${r.list.map(z => `<li><div><span>${z.name}</span><b>${z.from ? h(z.t) : 'Pas encore'}</b>${!z.from ? `<span class="fs">Il faut une sortie d’au moins ${z.need} km</span>` : z.from !== main ? `<span class="fs">d’après ${d(z.from)}</span>` : ''}</div></li>`).join('')}</ul></section>`;
  }
  const how = () => `<details class="mtr"><summary>Comment c’est calculé</summary><ul>
    <li><b>Charge</b> d’une séance : durée en minutes × effort ressenti sur 10. Sans ressenti, l’appli compte 6.</li>
    <li><b>Forme</b> : ta charge moyenne par semaine sur environ 6 semaines, tous sports réunis. Les jours récents comptent plus.</li>
    <li><b>Fatigue</b> : le même calcul sur environ 7 jours. Quand elle passe au-dessus de ta forme, tu en fais plus que d’habitude. Ce n’est pas un risque de blessure.</li>
    <li><b>Facile, modéré, intense</b> : avec du cardio, moins de 80 % de ta fréquence maximale, de 80 à 90 %, puis au-delà. Sinon, d’après ton ressenti pour toute la séance. Chez des skieurs de fond de bon niveau, environ 75 % des séances d’endurance étaient faciles. Ce repère ne vaut pas pour la muscu ou les sports de combat.</li>
    <li><b>Temps en course</b> : formule de Riegel, temps × (distance visée ÷ distance courue) puissance 1,07, sur ta meilleure sortie de 3 mois. Pour le marathon, l’appli ajoute 10 minutes, car la formule est trop rapide pour beaucoup d’amateurs. Le dénivelé, la chaleur et ta préparation ne sont pas pris en compte.</li>
    <li><b>Conseil du jour</b> : tes trois réponses, puis ta charge récente. Les limites entre les conseils sont des choix de l’appli.</li></ul>
    <p class="sub">Sources</p><ul>${F.SOURCES.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></details>`;
  return {
    view() { const k = today(), { as, sh, ft } = state(k); return top('Ma forme', '', 'progres') + x.demoBar() + day(k, sh, ft) + curve(sh, ft, as, k) + mix(as, k) + race(as, k) + `<section class="pan">${how()}<p class="sub">Ce sont des repères, pas des mesures médicales. En cas de douleur ou de fatigue qui dure, parle à un professionnel de santé.</p></section>`; },
    // Case « Forme » de Progrès : l'état du moment, quand il est calculable
    door() { const { sh } = state(today()); return sh ? [ST[sh.st][0], sh.up === null ? 'fatigue et intensité' : Math.abs(sh.up) < .05 ? 'stable en 4 semaines' : `${sh.up > 0 ? '+' : '−'}${nf(Math.abs(sh.up) * 100, 0)} % en 4 semaines`] : ['Bientôt', 'après 4 semaines notées']; },
    // Accueil : une réponse en un appui, puis le conseil du jour. gene : le lien vers les gênes
    home(gene) {
      const k = today(), { sh, ft } = state(k), r = F.ready(mat(), k, sh?.st, ft);
      if (r && !chg) return `<section class="fee"><p><b>${GO[r.k][0]}.</b> ${r.k !== 'fort' && r.tired ? 'Tes derniers jours sont chargés.' : GO[r.k][1]}${r.long ? ' Tu te sens à plat depuis trois jours. Si ça continue, parles-en à un professionnel de santé.' : ''}</p><div class="lks"><button class="lk" data-a="fmCh">Changer</button>${gene}</div></section>`;
      const g = mat().find(m => m.d === k)?.g;
      return `<section class="fee"><div class="fet"><h2>Comment tu te sens ?</h2>${gene}</div><div class="fe3">${['Fatigué', 'Normal', 'En forme'].map((t, i) => `<button data-a="fmG" data-v="${i + 1}" aria-pressed="${g === i + 1}">${t}</button>`).join('')}</div></section>`;
    },
    acts: {
      fmQ: d => { F.answer(mat(), today(), d.k, +d.v); save(); render(); },
      fmG: d => { const l = mat(), i = l.findIndex(m => m.d === today()); if (i >= 0) l.splice(i, 1); F.answer(l, today(), 'g', +d.v); chg = false; save(); render(); },
      fmCh: () => { chg = !chg; render(); },
      fmEd: () => { edit = !edit; render(); },
    },
  };
}
