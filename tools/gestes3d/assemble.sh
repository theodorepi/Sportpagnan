#!/bin/sh
# Reconstruit demo3d/moteur.js et js/gestes3d-liste.js à partir des sources de ce dossier. Demande npm et le réseau.
set -e
cd "$(dirname "$0")"; R=$(cd ../..; pwd); T=$(mktemp -d)
{ echo "import * as THREE from 'three';"; cat moteur.js scene.js exos.js gestes.js commun.js lots/*.js; echo "export{EX,studio,NOMS,AMBIANCES,ss,cl};"; } > "$T/entree.js"
cat > "$T/liste.mjs" <<'L'
import { readFileSync, writeFileSync } from 'node:fs';
const [R, S] = process.argv.slice(2), { EXOS } = await import(R + '/js/exos.js'), s = readFileSync(S, 'utf8');
const L = EXOS.map(e => e.id).filter(id => s.includes(`'${id}'`));
writeFileSync(R + '/js/gestes3d-liste.js', `// Exercices qui ont une démonstration 3D. Généré par tools/gestes3d/assemble.sh, ne pas modifier à la main.\nexport const LISTE = \`${L.join(' ')}\`;\n`);
console.log(L.length + ' exercices animés sur ' + EXOS.length);
L
node "$T/liste.mjs" "$R" "$T/entree.js"
cd "$T"; npm init -y >/dev/null; npm i --silent three@0.187.0 esbuild@0.25.0
npx esbuild entree.js --bundle --format=esm --minify --target=es2020 --legal-comments=eof --outfile="$R/demo3d/moteur.js"
