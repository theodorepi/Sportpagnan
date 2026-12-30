// L'ordre des sports, le même partout (bouton +, Séances, Planifier, Progrès, Records) : ce qui est vraiment pratiqué d'abord.
// On compte les activités des huit dernières semaines pratiquées, jusqu'à dimanche : l'ordre ne peut changer que le lundi, jamais d'un jour à l'autre.
// À égalité, ou avant la première semaine complète : les sports choisis, dans l'ordre où ils l'ont été, puis la muscu.
import { addDays, monday } from './logic.js';

export function ordre(choisis, acts, today, autres = []) {
  const lundi = monday(today), av = acts.filter(a => a.date < lundi), fin = av.reduce((d, a) => a.date > d ? a.date : d, ''), n = {};
  // Après une longue pause, les huit semaines d'avant la pause comptent
  if (fin) { const de = addDays(monday(fin), -49); av.forEach(a => { if (a.date >= de) n[a.sp] = (n[a.sp] || 0) + 1; }); }
  return [...new Set([...choisis.filter(x => x !== 'muscu'), 'muscu', ...autres])].sort((a, b) => (n[b] || 0) - (n[a] || 0));
}
// Les séances à portée dans le bouton + : les dernières faites, complétées avec le sport principal (deux places) puis le suivant.
// Le sport principal y est toujours, sauf s'il est déjà prévu ce jour-là (vus). faites : [{ sp }] de la plus récente à la plus ancienne ; pour(sp) : séances à proposer pour ce sport
export function portee(faites, rg, pour, max = 3, vus = []) {
  const l = faites.slice(0, max), un = pour(rg[0]);
  if (l.length === max) { const x = faites.find(y => y.sp === rg[0]) || un[0]; if (x && !l.includes(x) && ![...vus, ...l.map(y => y.sp)].includes(rg[0])) l[max - 1] = x; return l; }
  const deux = rg.slice(1).flatMap(pour), a = [...un.slice(0, 2), ...deux.slice(0, 1), ...un.slice(2), ...deux.slice(1)];
  return [...l, ...a.slice(0, max - l.length)];
}
