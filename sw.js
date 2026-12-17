var C='item-lookup-20261218-5';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'])}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET') return;
  e.respondWith(
    fetch(e.request).then(function(r){
      if(r&&r.ok){ var copy=r.clone(); caches.open(C).then(function(k){ k.put(e.request,copy).catch(function(){}) }).catch(function(){}) }
      return r;
    }).catch(function(){ return caches.match(e.request,{ignoreSearch:true}) })
  );
});
