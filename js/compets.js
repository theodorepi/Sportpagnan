// Compétitions, pour tous les sports. Deux formes : le duel (adversaire et score) et l'épreuve (nom, classement, résultat).
// Sur un événement de type « match » : fm 't' pour un tournoi dans un sport de duel, rk classement, of participants, cat catégorie, gr résultat, aim objectif.
const DUEL = ['Match', 'Partie', 'Combat'];
export const duel = (s, e) => DUEL.includes(s.g) && !e?.fm;
export const gOf = (s, e) => e?.fm ? 'Tournoi' : s.g || 'Compétition';
export const many = g => /s$/.test(g) ? g : g + 's';
export const kinds = s => [['entr', s.k === 'club' ? 'Entraînement' : s.k === 'dist' ? 'Sortie' : 'Séance'], ['match', s.g || 'Compétition'], ...(DUEL.includes(s.g) ? [['tour', 'Tournoi']] : [])];
// Résultat propre au sport : nom du champ, exemple, puis exemple de catégorie
const SCORE = {
  muscu: ['Total', '180 + 120 + 220 kg', '-83 kg'], escalade: ['Résultat', '4 tops, 6 zones', 'Bloc, senior'], crossfit: ['Résultat', '320 points', 'RX ou Scaled'], hyrox: ['Temps', '1:18:30', 'Pro, Open ou Duo'], hiit: ['Résultat', '24 tours', 'Senior'], corde: ['Résultat', '180 sauts en 1 min', 'Vitesse'],
  golf: ['Score', '78 ou +6', '2e série'], arc: ['Score', '580 sur 720', 'Classique, 70 m'], gym: ['Note', '42,350', 'Fédéral'], athle: ['Performance', '11,84', '100 m'], equitation: ['Résultat', 'Sans faute, 62 s', 'Club 2'], danse: ['Note', '8,5 sur 10', 'Solo'], yoga: ['Note', '8,5 sur 10', 'Senior'],
};
const FAM = { com: ['Bilan', '3 combats gagnés sur 4', '-73 kg'], col: ['Bilan', '4 matchs gagnés sur 5', 'Mixte'], raq: ['Bilan', '3 matchs gagnés sur 4', 'Simple'], pre: ['Résultat', '5 assauts gagnés sur 6', 'Senior'], end: ['Résultat', '', 'Senior'] };
export const scoreOf = s => SCORE[s.id] || FAM[s.f] || ['Résultat', '', 'Senior'];
export const catHint = s => s.id === 'natation' ? '100 m crawl' : scoreOf(s)[2];
export const nth = n => n === 1 ? '1er' : `${n}e`;
export const rkTxt = e => e.rk ? `${nth(e.rk)}${e.of ? ` sur ${e.of}` : ''}` : '';
// Avant ces champs, le classement était un texte libre dans res
export function old(e) { const m = String(e.res || '').trim().match(/^(\d{1,5})\s*(?:er|re|e|ème|eme)?\s*(?:(?:sur|\/)\s*(\d{1,6}))?$/i); return !e.res || e.rk || e.gr ? {} : m && +m[1] ? { rk: +m[1], ...(m[2] && { of: +m[2] }), res: '' } : { gr: e.res, res: '' }; }
export const resOf = (s, e) => duel(s, e) ? e.res || '' : rkTxt(e) || e.gr || e.res || '';
export function recap(l) { const r = l.filter(e => e.rk); return { n: l.length, pod: r.filter(e => e.rk <= 3).length, best: r.reduce((a, e) => !a || e.rk < a.rk || (e.rk === a.rk && (e.of || 0) > (a.of || 0)) ? e : a, null) }; }
