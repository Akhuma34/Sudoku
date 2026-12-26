// Changer ce numéro pour publier une mise à jour
const CACHE="sudoku-v2";
const FILES=["./","index.html","manifest.webmanifest","icon.png"];
self.addEventListener("install",e=>e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("sudoku-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// La copie du téléphone passe avant le réseau
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
