// Recopie dans js/muscles-liste.js les muscles de chaque exercice, tels que la démonstration 3D les montre (champs « fort » et « aide »).
// À lancer après avoir changé ces champs et reconstruit demo3d/moteur.js, puis npm run build.
import { writeFileSync } from 'node:fs';
import { EXOS } from '../js/exos.js';
import { IDS } from '../js/muscles.js';
export async function table() {
  globalThis.window ??= globalThis; await import('../demo3d/corps.js');
  const { EX } = await import('../demo3d/moteur.js'), by = new Map(EX.map(e => [e.id, e])), code = l => l.map(m => { const i = IDS.indexOf(m); if (i < 0) throw Error('Muscle inconnu : ' + m); return String.fromCharCode(97 + i); }).join('');
  return EXOS.filter(e => by.has(e.id)).map(({ id }) => `${id}:${code(by.get(id).fort)}/${code(by.get(id).aide)}`).join(' ');
}
if (process.argv[1] === new URL(import.meta.url).pathname) writeFileSync(new URL('../js/muscles-liste.js', import.meta.url), `// Généré par tools/muscles.mjs, ne pas modifier à la main. Exercice:muscles principaux/muscles qui aident, une lettre par muscle dans l'ordre de IDS (js/muscles.js).\nexport const TABLE = \`${await table()}\`;\n`);
