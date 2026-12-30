// Ce qu'un ami envoie (séance, programme, défi) : ce qu'on en garde, quand le montrer sur l'accueil, et les textes d'envoi.
// S.rc : [{ k : s (autre sport), g (muscu) ou p (programme), id, h : empreinte du lien, t : quand }]. Facultatif. Aucun accès à l'écran ici, voir recu-ui.js.
const JOURS = 7 * 864e5, MAX = 20;
// Le même lien, rouvert plus tard, donne la même empreinte : rien n'est ajouté deux fois
export const empreinte = code => { let a = 5381, b = 52711; for (let i = 0; i < code.length; i++) { const c = code.charCodeAt(i); a = Math.imul(a, 33) ^ c; b = Math.imul(b, 31) + c | 0; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
export const okRc = x => !!x && ['s', 'g', 'p'].includes(x.k) && typeof x.id === 'string' && /^[a-z0-9-]+$/.test(x.id) && typeof x.h === 'string' && /^[a-z0-9]{1,20}$/.test(x.h) && Number.isFinite(x.t);
export const garde = (l, r) => [...(l || []).filter(x => x.h !== r.h), r].slice(-MAX);
export const deja = (l, h, la) => (l || []).find(x => x.h === h && la(x)) || null;
// Reçu depuis moins d'une semaine et jamais lancé, le plus récent d'abord
export const attend = (l, now, la, fait) => (l || []).filter(x => now - x.t < JOURS && la(x) && !fait(x)).sort((a, b) => b.t - a.t);
// Les sports d'un contenu reçu, pour les ajouter aux siens. La muscu est toujours là. m : sport créé par l'ami, à ajouter par son nom
export const sportsDe = l => [...new Set(l.filter(x => x && x !== 'muscu'))];

// ---------- Textes d'envoi : courts, et qui disent à quelqu'un sans l'appli qu'il peut ouvrir
const OUVRE = 's’ouvre directement, sans compte.';
export const point = s => s.replace(/\s*[.…]?$/, m => m.trim() === '…' ? '…' : '.');
export const texteSeance = (n, duree) => `Essaie ma séance « ${n} »${duree ? `, environ ${duree}` : ''}. Elle ${OUVRE}`;
export const textePlan = (n, sem, par) => `Voilà le programme « ${n} » : ${sem} semaine${sem > 1 ? 's' : ''}${par ? `, ${par} séance${par > 1 ? 's' : ''} par semaine` : ''}. Il ${OUVRE}`;
// neuf : personne n'a encore répondu. Ensuite, ceux qui reçoivent le lien ont déjà l'appli
export const texteDefi = ({ n, fin, res, fait, neuf, seance }) => {
  const q = `« ${n} »${fin ? `, jusqu’au ${fin}` : ''}`;
  return neuf ? `Je te défie : ${point(q)}${seance ? ' La séance est dedans.' : ''}${fait ? ' Je l’ai fait, à toi !' : res ? ` J’en suis à ${res}, à toi !` : ' Tu le relèves ?'} Ça ${OUVRE}` : `Défi ${point(q)}${fait ? ' Je l’ai fait, à toi !' : res ? ` Mon résultat : ${point(res)}` : ' À toi !'}`;
};
// ---------- Garder l'appli sur le téléphone : proposé une seule fois
// ios : vrai sur iPhone ou iPad dans un navigateur. invite : le navigateur (Android, ordinateur) peut installer. Rien d'autre n'est proposé
export const peut = ({ ins, seule, demo, ios, invite }) => ins || seule || demo ? '' : invite ? 'bouton' : ios ? 'iphone' : '';
