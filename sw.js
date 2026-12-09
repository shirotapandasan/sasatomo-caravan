// 笹友キャラバンは https://sasanoha-land.pages.dev/games/caravan/ へ引っ越した（2026-12-10）。
// 前のオフライン保存が古いゲームを出しつづけないように このサービスワーカーは自分を片付けて消える。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach((c) => { try { c.navigate(c.url); } catch (err) {} });
  })());
});
