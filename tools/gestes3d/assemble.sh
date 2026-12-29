#!/bin/sh
# Reconstruit demo3d/moteur.js et js/gestes3d-liste.js à partir des sources de ce dossier. Demande npm et le réseau.
set -e
cd "$(dirname "$0")"; R=$(cd ../..; pwd); T=$(mktemp -d)
{ echo "import * as THREE from 'three';"; cat moteur.js scene.js exos.js gestes.js commun.js lots/*.js; echo "{const m=new Map(EX.map(e=>[e.id,e]));EX.length=0;EX.push(...m.values())} // un geste refait remplace le premier"; echo "export{EX,studio,NOMS,AMBIANCES,ss,cl};"; } > "$T/entree.js"
cat > "$T/liste.mjs" <<'L'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [R, S] = process.argv.slice(2), { EXOS } = await import(R + '/js/exos.js'), s = readFileSync(S, 'utf8');
const LOTS = R + '/tools/gestes3d/lots/', G = await import(R + '/js/gestes.js');
// Gestes animés mais pas encore assez propres : ils ne sont pas proposés dans l'appli
const RESERVE = new Set([]);
const exo = new Set(EXOS.map(e => e.id)), L = [...exo].filter(id => s.includes(`'${id}'`)), J = {}, D = {};
for (const f of readdirSync(LOTS).filter(f => f.endsWith('.json')).sort()) for (const [sp, o] of Object.entries(JSON.parse(readFileSync(LOTS + f, 'utf8')))) Object.assign(J[sp] ??= {}, o);
for (const sp of G.SPORTS_G) for (const g of G.gestes(sp)) { const id = J[sp]?.[g.nom]; if (g.exo || !id || RESERVE.has(id)) continue; if (!exo.has(id) && !new RegExp(`['"\`]${id}['"\`]`).test(s)) throw Error(id + ' : animation absente'); D[g.cle] = id; }
const N = [...new Set(Object.values(D))].filter(id => !exo.has(id)); L.push(...N);
writeFileSync(R + '/js/gestes-demo.js', `// Démonstrations 3D des gestes de sport : { 'sport:nom-du-geste': identifiant dans gestes3d-liste.js }.\n// Généré par tools/gestes3d/assemble.sh à partir de lots/*.json, ne pas modifier à la main.\nexport const DEMO = {\n${Object.entries(D).map(([k, v]) => `  '${k}': '${v}',`).join('\n')}\n};\n`);
writeFileSync(R + '/js/gestes3d-liste.js', `// Exercices et gestes de sport qui ont une démonstration 3D. Généré par tools/gestes3d/assemble.sh, ne pas modifier à la main.\nexport const LISTE = \`${L.join(' ')}\`;\n`);
console.log(`${L.length - N.length} exercices animés sur ${EXOS.length}, ${N.length} gestes de sport, ${Object.keys(D).length} noms reliés`);
L
node "$T/liste.mjs" "$R" "$T/entree.js"
cd "$T"; npm init -y >/dev/null; npm i --silent three@0.187.0 esbuild@0.25.0
npx esbuild entree.js --bundle --format=esm --minify --target=es2020 --legal-comments=eof --outfile="$R/demo3d/moteur.js"
