// Network first, saved copy when offline. Statistics are never cached.
var C="hijrah-v2";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","manifest.json","icon-192.png","auto-animate.min.js"])}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(x){return x===C?0:caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
var r=e.request,h=new URL(r.url).hostname;
if(r.method!=="GET"||(h!==location.hostname&&!/^fonts[.](googleapis|gstatic)[.]com$/.test(h)))return;
var net=fetch(r).then(function(x){if(x.ok||x.type==="opaque"){var y=x.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(r,y)}))}return x});
var slow=new Promise(function(ok){setTimeout(ok,4000)}).then(function(){return caches.match(r)}).then(function(x){return x||net});
e.respondWith(Promise.race([net,slow]).catch(function(){return caches.match(r).then(function(x){return x||(r.mode==="navigate"?caches.match("./"):Response.error())}).then(function(x){return x||Response.error()})}));
});
