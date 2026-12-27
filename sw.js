/* Xen OS: podaje zapisana wersje strony, dopoki uzytkownik nie wybierze aktualizacji */
const C='xen-os-shell';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{if(!await c.match('index.html'))await c.add(new Request('index.html',{cache:'reload'}))}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),root=new URL('./',self.location).pathname;
 if(e.request.mode!=='navigate'||(u.pathname!==root&&u.pathname!==root+'index.html'))return;
 e.respondWith(caches.open(C).then(c=>c.match('index.html')).then(r=>r||fetch(e.request)));
});
