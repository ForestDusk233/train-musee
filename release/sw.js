/* 只接管本站目录的页面导航。离线重访与双击单文件使用相同的一份游戏。 */
const scope = self.registration.scope;
const prefix = 'train-musee:' + scope + ':';
const cacheName = prefix + '01bcd4c87bc7be33';
const home = new URL('index.html', scope).href;
const missing = new URL('404.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([home, missing].map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(name => name.startsWith(prefix) && name !== cacheName);
    await Promise.all(old.map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.mode !== 'navigate' || request.method !== 'GET' || !url.href.startsWith(scope)) return;
  url.search = ''; url.hash = '';
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (url.href === scope || url.href === home || url.href === missing) {
      return (await cache.match(url.href === missing ? missing : home)) || fetch(request);
    }
    try {
      const response = await fetch(request);
      if (response.status !== 404) return response;
    } catch { /* 离线时也可以回到本车厢。 */ }
    const page = await cache.match(missing);
    return new Response(page?.body, { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  })());
});
