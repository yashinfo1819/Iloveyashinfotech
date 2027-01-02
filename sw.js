// app ko bina internet kholne ke liye
const C='yi-v2';
const LIBS=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js',
'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
const OWN=['./','index.html','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();
 e.waitUntil(caches.open(C).then(c=>Promise.all([...OWN,...LIBS].map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
 .then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const save=(req,res)=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(req,copy))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(LIBS.includes(r.url))return e.respondWith(caches.match(r.url).then(x=>x||fetch(r).then(res=>save(r,res))));
 if(new URL(r.url).origin!==location.origin)return;
 // apni files: pehle internet se (naya update), na mile to phone se
 e.respondWith(fetch(r.url,{cache:'no-cache',signal:AbortSignal.timeout(5000)}).then(res=>save(r,res))
  .catch(()=>caches.match(r,{ignoreSearch:true})))});
