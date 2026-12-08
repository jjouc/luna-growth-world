const CACHE='luna-growth-world-v6';
const FILES=['./','./index.html','./app.js','./parent-gate.js','./style.css','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./badge-kitty-paw.png','./assets/little-cutie-badge-v4.svg','./assets/little-snow-badge-v2.svg','./assets/rainbow-gem-badge-v2.svg','./assets/青牙咪.png','./assets/心彩团子.png','./assets/斑奇.png',"./assets/海与浪.png","./assets/圆舞曲.png","./assets/红蓝车.png","./assets/紫兽.png","./assets/蓝队.png","./assets/赤阳.png","./assets/橙笑花.png","./assets/黑白小友.png","./assets/紫浆果.png","./assets/粉花精灵.png","./assets/紫蝶瓣.png","./assets/青团叶.png","./assets/紫边好友卡.png"];
// Download a complete fresh version, then wait for old app windows to close.
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(path,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('luna-growth-world-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE),cached=await cache.match(event.request);if(cached)return cached;if(event.request.mode==='navigate')return await cache.match('./index.html')||fetch(event.request);return fetch(event.request);})());
});
