const CACHE='tarefas-v4.15.0';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./vendor/pdf.min.mjs','./vendor/pdf.worker.min.mjs'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL).then(()=>Promise.all(['/AzureHUB/shared/ponte.js', '/AzureHUB/js/files.js'].map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tarefas-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const OCR='tarefas-ocr-v1';
/* Compartilhar de outro app: guarda no aparelho e abre o app; nada sai daqui. */
async function receber(req){
 try{const fd=await req.formData(),c=await caches.open('tarefas-recebidos'),base='./__recebido__/'+Date.now()+'/';
  const files=fd.getAll('arquivos').filter(f=>f&&typeof f!=='string'&&f.size&&f.size<=25*1048576).slice(0,20),txt=k=>String(fd.get(k)||'').slice(0,20000);
  for(let i=0;i<files.length;i++)await c.put(base+'f'+i,new Response(files[i],{headers:{'Content-Type':files[i].type||'application/octet-stream'}}));
  await c.put(base+'meta.json',new Response(JSON.stringify({title:txt('titulo'),text:txt('texto'),url:txt('link'),files:files.map(f=>({name:f.name,type:f.type}))}),{headers:{'Content-Type':'application/json'}}));
 }catch(err){}
 return Response.redirect('./index.html?recebido=1',303)}
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method==='POST'&&u.origin===self.location.origin&&u.pathname.endsWith('/receber')){e.respondWith(receber(e.request));return}
 if(e.request.method!=='GET')return;
 if(u.origin!==self.location.origin){
   if(u.hostname==='cdn.jsdelivr.net'&&/tesseract|tessdata/.test(u.pathname)){
     e.respondWith(caches.open(OCR).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}))));
   }
   return;
 }
 e.respondWith(fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match(e.request).then(hit=>hit||caches.match('./index.html'))));
});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const c=cs.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow('./')}))});
