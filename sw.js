const CACHE='feynman-'+self.location.pathname+'-v596',FILES=['./','./index.html','./style.css?v=5.9.6','./app.js?v=5.9.6','./data.js?v=5.9.3','./manifest.webmanifest?v=5.9.3','./icon.svg?v=5.9.3','./icon-192.png?v=5.9.3','./icon-512.png?v=5.9.3','./apple-touch-icon.png?v=5.9.3','./theme.js?v=5.9.3','./privacy.html','./locales.js?v=5.9.3','./lang-es.json','./lang-pt.json','./lang-fr.json','./lang-de.json','./lang-ru.json','./lang-zh.json','./lang-ar.json','./lang-hi.json','./lang-tl.json'];self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>Number(/^kokoro-recordings-v([0-9]+)$/.exec(k)?.[1])<1||k.startsWith('feynman-'+self.location.pathname+'-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin)return;
 if(/\/audio\/v[0-9]+\//.test(u.pathname)){e.respondWith(recorded(r));return}
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 if(r.mode!=='navigate'){const hit=await c.match(r);if(hit)return hit}
 try{const res=await fetch(r);if(res.status<500)return res}catch{}
 return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&u.pathname===new URL(self.registration.scope).pathname?await c.match('./'):null)||Response.error()
 })())
});
async function audioResponse(full,request){
 if(full.status!==200)return full;
 const data=await full.arrayBuffer(),n=data.byteLength;
 const headers={'Accept-Ranges':'bytes','Content-Type':'audio/mpeg','Cache-Control':'public, max-age=31536000, immutable','Content-Length':String(n)};
 const range=request.headers.get('Range');
 const match=range&&/^bytes=(\d*)-(\d*)$/i.exec(range);
 if(match&&(match[1]||match[2])){
 const start=match[1]?Number(match[1]):Math.max(0,n-Number(match[2])),end=match[1]&&match[2]?Math.min(n-1,Number(match[2])):n-1;
 if(start>end||start>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 headers['Content-Range']='bytes '+start+'-'+end+'/'+n;
 headers['Content-Length']=String(end-start+1);
 return new Response(request.method==='HEAD'?null:data.slice(start,end+1),{status:206,headers})
 }
 return new Response(request.method==='HEAD'?null:data,{headers})
}
const inflight=new Map();
async function recorded(r){
 const url=r.url;
 const pending=inflight.get(url);
 if(pending)return audioResponse((await pending).clone(),r);
 const get=async()=>{
  let store;
  try{
   store=await caches.open('kokoro-recordings-'+new URL(url).pathname.match(/\/audio\/(v[0-9]+)\//)[1]);
   const cached=await store.match(url);
   if(cached)return cached
  }catch{}
  const response=await fetch(url);
  if(response.status===200&&response.headers.get('Content-Type')?.startsWith('audio/mpeg')){
   try{await store?.put(url,response.clone())}catch{}
  }
  return response
 };
 const task=get();inflight.set(url,task);
 try{return await audioResponse((await task).clone(),r)}finally{inflight.delete(url)}
}
