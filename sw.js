/* Controle de Frota — MK Audiovisual — service worker v11 (tempo real: Supabase nunca cacheado) */
var CACHE = "controle-frota-v11";
var ARQUIVOS = ["./", "./index.html","mk-face-auth.js", "./manifest.json", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-180.png", "./icon-152.png", "./icon-144.png", "./tutorial-frota.mp4"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return Promise.all(ARQUIVOS.map(function(f){ return c.add(new Request(f, {cache: "reload"})).catch(function(){ return null; }); })); }).then(function(){ return self.skipWaiting(); }).catch(function(){}));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(nomes){
    return Promise.all(nomes.filter(function(n){ return n !== CACHE; }).map(function(n){ return caches.delete(n); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  /* Banco de dados NUNCA passa pelo cache: antes o GET do Supabase era
     cache-first e o pull voltava velho. */
  if(e.request.url.indexOf("supabase.co") !== -1) return;
  if(e.request.mode === "navigate"){
    e.respondWith(fetch(e.request, {cache: "no-store"}).catch(function(){ return caches.match("./index.html"); }));
    return;
  }
  if(new URL(e.request.url).origin !== self.location.origin) return;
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
