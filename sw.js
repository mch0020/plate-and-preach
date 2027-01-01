const C='dp-v50',IC='dp-icons-4';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==IC).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
// drawings never change: download once, then use the saved copy
if(u.pathname.includes('/icons/')){e.respondWith(caches.open(IC).then(c=>c.match(e.request).then(m=>m||fetch(e.request,{cache:'reload'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));return}
e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});

self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'RegulATE',body:e.data&&e.data.text()}}e.waitUntil(self.registration.showNotification(d.title||'RegulATE',{body:d.body||'',icon:'app-192.png',badge:'badge.png',requireInteraction:true,vibrate:[500,150,500,150,900],actions:[{action:'open',title:'Check my calories'}],data:{url:d.url||'./'},tag:'dp-remind',renotify:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.navigate(u);return c.focus()}}return clients.openWindow(u)}))});
