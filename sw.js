const C='fatiha-abaf3be9',F=['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/nunito-latin-600-normal.woff2', 'fonts/nunito-latin-800-normal.woff2', 'fonts/nunito-latin-900-normal.woff2', 'fonts/philosopher-latin-700-normal.woff2', 'audio/v1.mp3', 'audio/v2.mp3', 'audio/v3.mp3', 'audio/v4.mp3', 'audio/v5.mp3', 'audio/v6.mp3', 'audio/v7.mp3'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fatiha-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* page : réseau d'abord (mises à jour), sinon copie locale ; le reste : copie locale d'abord. Safari demande l'audio par morceaux (206). */
const part=async(r,q)=>{const m=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');if(!m||!r)return r;const b=await r.arrayBuffer(),a=+m[1],z=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':z-a+1,'Content-Range':`bytes ${a}-${z}/${b.byteLength}`}})};
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
if(q.mode==='navigate')return e.respondWith(fetch(q).catch(()=>caches.match('./')));
e.respondWith(caches.match(q.url).then(r=>r?part(r,q):fetch(q)))});
