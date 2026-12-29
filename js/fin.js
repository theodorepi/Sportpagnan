// Écran de fin de séance : le dessin de ce qui vient d'être fait, puis les records qui passent de l'ancienne valeur à la nouvelle.
// L'activité est déjà enregistrée quand il s'affiche : rien n'y est obligatoire. L'animation ne joue qu'une fois, juste après la séance.
const DUREE = 4000, REC0 = 900, PAS = 220, ROULE = 650;
let vu = { ref: '', t0: 0, fait: null };
// fait : étapes vraiment faites d'une séance guidée (rangs), pour laisser vides celles qui ont été sautées
export const debut = (ref, fait = null, now = Date.now()) => { vu = { ref, t0: now, fait }; };
export const age = (ref, now = Date.now()) => ref === vu.ref && now - vu.t0 < DUREE ? Math.max(0, now - vu.t0) : -1;
export const faites = ref => ref === vu.ref ? vu.fait : null;
// L'écran peut être redessiné en pleine animation (un ressenti touché) : --t la reprend là où elle en était
export const cadre = (ref, html, now) => { const a = age(ref, now); return `<div class="finp${a < 0 ? '' : ' anim'}" ${a < 0 ? '' : `style="--t:${a}"`}>${html}</div>`; };

const barre = (h, cls, d, w) => `<i class="${cls}" style="height:${Math.round(Math.min(1, h) * 100)}%;--r:${Math.round(d)}${w ? `;flex-grow:${w}` : ''}"></i>`;
// o vient de shObj : sets (une barre par série), bars (une barre par étape) ou balls (un rond par essai). bleus : rangs des exercices avec un record
export function dessin(o, bleus = new Set(), fait = null) {
  if (o.sets?.length) {
    const n = o.sets.reduce((k, e) => k + e[1].length, 0), p = Math.min(70, 800 / n); let k = 0;
    return `<figure class="bd ${n > 30 ? 'serre' : ''}" aria-hidden="true"><div>${o.sets.map(([, s], i) => `<span style="flex-grow:${s.length}">${s.map(([h]) => barre(Math.max(.1, h), bleus.has(i) ? 'b' : '', p * k++)).join('')}</span>`).join('')}</div></figure><p class="sub">Une barre par série${bleus.size ? ', en bleu tes records' : ''}</p>`;
  }
  if (o.bars?.length) {
    const p = Math.min(70, 800 / o.bars.length), vide = fait && o.bars.some(([, z], i) => z && !fait.includes(i));
    return `<figure class="bd ${o.bars.length > 30 ? 'serre' : ''}" aria-hidden="true"><div>${o.bars.map(([s, z], i) => barre([.16, .36, .58, .8, 1][z] ?? .36, vide && !fait.includes(i) ? 'v' : '', p * i, s)).join('')}</div></figure><p class="sub">Une barre par étape, selon l’intensité${vide ? '. En creux, ce qui n’a pas été fait' : ''}</p>`;
  }
  if (o.balls?.length) {
    const l = o.balls.flatMap(([, ok, ko]) => Array.from({ length: ok + ko }, (_, i) => i < ok)).slice(0, 120), p = Math.min(70, 800 / l.length);
    return `<figure class="bo" aria-hidden="true">${l.map((x, i) => `<i class="${x ? '' : 'v'}" style="--r:${Math.round(p * i)}"></i>`).join('')}</figure><p class="sub">Plein : réussi. Vide : raté</p>`;
  }
  return '';
}
// l : [{ n nom, m mesure, de, a, f(valeur) texte sûr }]. Le texte écrit est toujours la valeur finale
export const records = (l, max = 4) => !l.length ? '' : `<section class="recs finr"><h2>${l.length > 1 ? `${l.length} records battus` : 'Record battu'}</h2><ul>${l.slice(0, max).map((r, i) => `<li style="--r:${REC0 + i * PAS - 150}"><span><b>${r.n}</b><span>${r.m ? `${r.m}, ` : ''}avant ${r.f(r.de)}</span></span><strong data-r="${i}">${r.f(r.a)}</strong></li>`).join('')}</ul>${l.length > max ? `<p class="sub">Et ${l.length - max} de plus dans le détail.</p>` : ''}</section>`;
export const valeur = (r, i, t) => { const k = Math.min(1, Math.max(0, (t - REC0 - i * PAS) / ROULE)); return r.de + (r.a - r.de) * (1 - (1 - k) ** 3); };
export const calme = () => !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let raf = 0;
export function joue(root, ref, l) {
  cancelAnimationFrame(raf); if (age(ref) < 0 || !l.length || calme()) return;
  const pas = () => { const t = age(ref); let fini = true; root.querySelectorAll('.finr [data-r]').forEach(b => { const i = +b.dataset.r, r = l[i], v = t < 0 ? r.a : valeur(r, i, t); if (v !== r.a) fini = false; b.innerHTML = r.f(v); }); if (!fini) raf = requestAnimationFrame(pas); };
  pas();
}
