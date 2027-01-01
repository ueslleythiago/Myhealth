// Ao publicar uma nova versão, mude o número abaixo.
const C='saude-v24';
const F=['./','index.html','manifest.webmanifest','pdf.min.mjs','pdf.worker.min.mjs','icon-180.png','icon-192.png','icon-512.png','demo.js','img/copo0.webp','img/copo1.webp','img/copo2.webp','img/copo3.webp','img/copo4.webp','img/copo5.webp','img/copo6.webp','img/copo7.webp','img/copo8.webp','img/fundo.webp','img/halter.webp','img/porco.webp','img/prato.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('saude-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
