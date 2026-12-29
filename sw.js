// Généré par tools/build-sw.mjs, ne pas modifier à la main.
const V = 'sportpagnan-57d942bffd8a';
const T = '2026-12-29T20:07Z';
const FILES = ["./","index.html","aide.html","legal.html","style.css","doc.css","manifest.webmanifest","js/annonces.js","js/app.js","js/ateliers.js","js/bilans.js","js/cardio.js","js/charts.js","js/compets.js","js/copies.js","js/defis.js","js/drive-ui.js","js/drive.js","js/en.js","js/exos.js","js/fond.js","js/gestes3d-liste.js","js/gestes3d.js","js/logic.js","js/matchs.js","js/montre.js","js/partage.js","js/photos.js","js/plans.js","js/programmes.js","js/seances.js","js/sols.js","js/sorties.js","js/sports.js","js/store.js","js/tic.js","js/traces.js","js/voix.js","fonts/instrument-sans.woff2","fonts/newsreader.woff2","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","img/accueil.webp","img/ajouter.webp","img/bilan.webp","img/noter.webp","img/partager.webp","img/seance.webp","img/types.webp"];
const D = 'gestes3d-e39c62ca439c';
const A = 'voix-a1ae9f51d166';
const H = {"./":"88723a49dd97b4ef","index.html":"88723a49dd97b4ef","aide.html":"92314e75bb8b0d6d","legal.html":"18dd889bccd96c6c","style.css":"f442b64a5d441a9e","doc.css":"a79ce5b956c239e2","manifest.webmanifest":"8a769d932b15e2bd","js/annonces.js":"9cf0c6fa98e8d79a","js/app.js":"56c1fae00cde32a8","js/ateliers.js":"c61db4ebfc11a846","js/bilans.js":"bb0c7fe8aa12e01e","js/cardio.js":"a8ca6863f031f62c","js/charts.js":"2abcc65418503847","js/compets.js":"447ed0c1ff5a65b5","js/copies.js":"18c441bd4bc9bab0","js/defis.js":"2ba65ec2e78007b5","js/drive-ui.js":"a83a20a00f7670ab","js/drive.js":"2d399cd9f34be1d6","js/en.js":"6e047e3ec85ef38e","js/exos.js":"a69cea4776facff2","js/fond.js":"b25a7a6b81d9a805","js/gestes3d-liste.js":"6cd1f2a1c9006158","js/gestes3d.js":"9323c95d60e02cc5","js/logic.js":"1745d21e30df4a46","js/matchs.js":"9c0ea7142b9cd0ba","js/montre.js":"c6013cce5c53fef9","js/partage.js":"b246544f0682f3cf","js/photos.js":"74c2c0807d9ffcca","js/plans.js":"9b1cb0c700d48c15","js/programmes.js":"db0bbbfd29e04cd0","js/seances.js":"5c7bdb861f485e0f","js/sols.js":"65638cd35c8f28e5","js/sorties.js":"253a20ad80f1e788","js/sports.js":"27a6a544531a8cd3","js/store.js":"4f65e6075b07a5c8","js/tic.js":"ff185f9dd9175ee1","js/traces.js":"c173e57ba9fb3db3","js/voix.js":"d316303324e52dd9","fonts/instrument-sans.woff2":"b9cbb9d1f8cd2a9e","fonts/newsreader.woff2":"1324affc60532a14","icons/icon-192.png":"83a6cb6cf2a1fef4","icons/icon-512.png":"d1f6c54b711a7586","icons/maskable-512.png":"16ab3aabc7084ef6","img/accueil.webp":"4a0738efdd65e942","img/ajouter.webp":"068fa294ed07bd9a","img/bilan.webp":"13e1502cd18c1180","img/noter.webp":"32d836703bda4eeb","img/partager.webp":"9a25f8e65e9cd6f3","img/seance.webp":"8686034716850e65","img/types.webp":"e51ee9a242aa3932"};
// Une version n'est gardée que si tous ses fichiers sont arrivés entiers : pas de mélange entre deux versions
const sum = async r => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.arrayBuffer()))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
const grab = async (c, f) => {
  // Juste après une mise en ligne, l'hébergeur peut encore servir l'ancien fichier : deuxième essai avec une adresse neuve
  for (const u of [f, f + '?v=' + H[f]]) { const r = await fetch(new Request(u, { cache: 'reload' })), k = r.clone(); if (r.ok && (!self.crypto?.subtle || await sum(r) === H[f])) return c.put(f, k); }
  throw Error('version ' + f);
};
// Les versions d'avant js/copies.js ne savent pas demander la mise à jour : avec elles, on passe tout de suite à la nouvelle
const mute = async () => { for (const k of await caches.keys()) if (/^(sportpagnan|elan)-/.test(k) && k !== V) { const c = await caches.open(k); if (await c.match('js/app.js') && !await c.match('js/copies.js')) return true; } return false; };
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V);
  try { await Promise.all(FILES.map(f => grab(c, f))); } catch (x) { await caches.delete(V); throw x; }
  if (await mute()) self.skipWaiting();
})()));
// La page choisit le bon moment pour passer à la nouvelle version : jamais pendant une séance
self.addEventListener('message', e => { if (e.data === 'maj') self.skipWaiting(); if (e.data === 'version') e.ports[0]?.postMessage({ v: V.slice(-12, -6), t: T }); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('sportpagnan-') && k !== V) || (k.startsWith('gestes3d-') && k !== D) || (k.startsWith('voix-') && k !== A)).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Fichiers ou lien reçus par le menu « Partager » d'Android : mis de côté, puis lus par l'appli
  if (e.request.method === 'POST' && u.href === self.registration.scope + 'partage') return e.respondWith((async () => {
    try {
      const f = await e.request.formData(), c = await caches.open('partage-sportpagnan'), fs = f.getAll('f').filter(x => x.size);
      for (const [i, x] of fs.entries()) await c.put('./partage/' + i, new Response(x, { headers: { 'x-name': encodeURIComponent(x.name || 'fichier') } }));
      if (!fs.length) await c.put('./partage/texte', new Response(['title', 'text', 'url'].map(k => f.get(k) || '').join(' ')));
    } catch {}
    return Response.redirect('./', 303);
  })());
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const own = /\/demo3d\/\w+\.js$/.test(u.pathname) ? D : /\/voix\/annonces\.\w+$/.test(u.pathname) ? A : '';
  if (own) return e.respondWith(caches.open(own).then(async c => { const k = await c.match(e.request, { ignoreSearch: true }); if (k) return k; const r = await fetch(e.request, { cache: 'reload' }); if (r.ok) await c.put(e.request, r.clone()); return r; }));
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' && !/\/(aide|legal)\.html$/.test(u.pathname) ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
