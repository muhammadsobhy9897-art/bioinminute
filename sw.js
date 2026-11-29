var SHELL='bim-shell-v10',MEDIA='bim-media-v1';
var FILES=['./','index.html','style.css','app.js','manifest.webmanifest','heart.webp','cut.webp','lungs.webp','brain.webp','icon-180.png','icon-192.png','icon-512.png','chapters.json','d-macro-ar.json','d-photo.json'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(SHELL).then(function(c){return Promise.all(FILES.map(function(u){return fetch(new Request(u,{cache:'reload'})).then(function(r){if(r.ok)return c.put(u,r)})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==SHELL&&k!==MEDIA}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function ranged(req,res){
 var m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||'');
 return res.arrayBuffer().then(function(buf){var s=m[1]?+m[1]:0,e=m[2]?Math.min(+m[2],buf.byteLength-1):buf.byteLength-1;
  return new Response(buf.slice(s,e+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mp4','Content-Range':'bytes '+s+'-'+e+'/'+buf.byteLength,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}})});
}
self.addEventListener('fetch',function(e){
 var req=e.request;if(req.method!=='GET')return;
 var url=new URL(req.url);if(url.origin!==location.origin)return;
 var isMedia=/\.(m4a|jpg)$/.test(url.pathname)||/\/f-[^/]*\.png$/.test(url.pathname);
 e.respondWith(caches.match(req.url,{ignoreSearch:true}).then(function(hit){
  if(hit){if(!isMedia)fetch(req.url,{cache:'no-cache'}).then(function(r){if(r.ok)caches.open(SHELL).then(function(c){c.put(req.url,r)})}).catch(function(){});return req.headers.get('range')?ranged(req,hit):hit;}
  return fetch(isMedia&&req.headers.get('range')?new Request(req.url):req).then(function(res){
   if(res.ok&&res.status===200){var cp=res.clone();caches.open(isMedia?MEDIA:SHELL).then(function(c){c.put(req.url,cp)})}
   return req.headers.get('range')&&res.status===200?ranged(req,res.clone()):res;
  });
 }));
});
