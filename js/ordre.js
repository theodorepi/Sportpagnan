// L'ordre des sports, le même partout (bouton +, Séances, Planifier, Progrès, Records) : ce qui est vraiment pratiqué d'abord.
// On rejoue les semaines finies où il s'est passé quelque chose, chacune avec les huit dernières semaines : l'ordre ne peut changer que le lundi, et une longue pause ne change rien.
// Un sport ne passe devant un autre qu'avec deux activités de plus : deux sports à peu près égaux ne s'échangent pas chaque semaine.
// Avant la première semaine finie : les sports choisis, dans l'ordre où ils l'ont été, puis la muscu.
import { addDays, monday } from './logic.js';

export function ordre(choisis, acts, today, autres = []) {
  const l = [...new Set([...choisis.filter(x => x !== 'muscu'), 'muscu', ...autres])], lundi = monday(today), sem = {}, lu = {};
  acts.forEach(a => { if (a.date >= lundi) return; const s = sem[lu[a.date] ||= monday(a.date)] ||= {}; s[a.sp] = (s[a.sp] || 0) + 1; });
  const ks = Object.keys(sem).sort();
  ks.forEach((k, i) => {
    const de = addDays(k, -49), n = {}; for (let j = i; j >= 0 && ks[j] >= de; j--) for (const x in sem[ks[j]]) n[x] = (n[x] || 0) + sem[ks[j]][x];
    const devant = (a, b) => (n[b] || 0) > (n[a] ? n[a] + 1 : 0);
    for (let x = 1; x < l.length; x++) for (let y = x; y && devant(l[y - 1], l[y]); y--) [l[y - 1], l[y]] = [l[y], l[y - 1]];
  });
  return l;
}
// Les séances à portée dans le bouton + : les dernières faites, complétées avec le sport principal (deux places) puis le suivant.
// Le sport principal y est toujours, sauf s'il est déjà prévu ce jour-là (vus). faites : [{ sp }] de la plus récente à la plus ancienne ; pour(sp) : séances à proposer pour ce sport ; eq : se fait en équipe, jamais mise à la place d'une séance déjà faite
export function portee(faites, rg, pour, max = 3, vus = []) {
  const l = faites.slice(0, max), un = pour(rg[0]);
  if (l.length === max) { const x = faites.find(y => y.sp === rg[0]) || un.find(y => !y.eq); if (x && !l.includes(x) && ![...vus, ...l.map(y => y.sp)].includes(rg[0])) l[max - 1] = x; return l; }
  const deux = rg.slice(1).flatMap(pour), a = [...un.slice(0, 2), ...deux.slice(0, 1), ...un.slice(2), ...deux.slice(1)];
  return [...l, ...a.slice(0, max - l.length)];
}
