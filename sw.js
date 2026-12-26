/* 인터넷이 끊겨도 마지막에 본 보드가 열리게 한다. 늘 새것을 먼저 받는다 */
var C='kids-board-1';
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('kids-board-')===0&&n!==C;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\.(mp3|mp4)$/.test(u.pathname))return;var key=u.origin+u.pathname;
 e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c=r.clone();caches.open(C).then(function(x){x.put(key,c);});}return r;},function(){return caches.open(C).then(function(x){return x.match(key);}).then(function(m){return m||Response.error();});}));});
