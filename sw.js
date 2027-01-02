/* Raise the number in C and SURUM in index.html together with every update. Bunko: opens without a connection, and picks up a new version when there is one */
const C='litera-10',KABUK=['./','manifest.webmanifest','bunko-180.png','bunko-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(KABUK)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('litera-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||r.cache==='no-store')return;
  if(r.mode==='navigate'){
    e.respondWith((async()=>{const c=await caches.open(C);
      const net=fetch(r.url,{cache:'no-cache'}).then(x=>{if(!x.ok)throw 0;c.put('./',x.clone());return x});net.catch(()=>{});
      const old=await c.match('./');if(!old)return net.catch(()=>fetch(r));
      return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),2500))])})());return}
  if(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.open(C).then(async c=>{const m=await c.match(r);if(m)return m;const x=await fetch(r);if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}));
});
