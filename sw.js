/* Controle de Frota — MK Audiovisual — service worker v10 */
var CACHE = "controle-frota-v10";
var ARQUIVOS = ["./", "./index.html","mk-face-auth.js", "./manifest.json", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-180.png", "./icon-152.png", "./icon-144.png", "./tutorial-frota.mp4"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ARQUIVOS); }).then(function(){ return self.skipWaiting(); }).catch(function(){}));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(nomes){
    return Promise.all(nomes.filter(function(n){ return n !== CACHE; }).map(function(n){ return caches.delete(n); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(function(resp){
    if(resp) return resp;
    return fetch(e.request).then(function(net){
      var copia = net.clone();
      caches.open(CACHE).then(function(c){ c.put(e.request, copia); }).catch(function(){});
      return net;
    }).catch(function(){
      if(e.request.mode === "navigate") return caches.match("./index.html");
      return new Response("Sem internet", {status: 503});
    });
  }));
});
