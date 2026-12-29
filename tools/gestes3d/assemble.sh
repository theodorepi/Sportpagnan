#!/bin/sh
# Reconstruit demo3d/moteur.js à partir des sources de ce dossier. Demande npm et le réseau.
set -e
cd "$(dirname "$0")"; R=$(cd ../..; pwd); T=$(mktemp -d)
{ echo "import * as THREE from 'three';"; cat moteur.js scene.js exos.js gestes.js; echo "export{EX,studio,NOMS,AMBIANCES,ss,cl};"; } > "$T/entree.js"
cd "$T"; npm init -y >/dev/null; npm i --silent three@0.187.0 esbuild@0.25.0
npx esbuild entree.js --bundle --format=esm --minify --target=es2020 --legal-comments=eof --outfile="$R/demo3d/moteur.js"
