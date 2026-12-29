const C='mma-vanderlei-v4-mapa-poderes';const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','avatar-vanderlei-mma.png','pose-guarda.png','pose-soco.png','pose-chute.png','pose-defesa.png','pose-joelhada.png','pose-vitoria.png','oponente-guarda.png','oponente-soco.png','oponente-chute.png','oponente-defesa.png','oponente-joelhada.png','oponente-vitoria.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
