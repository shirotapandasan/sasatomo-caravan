// 笹友キャラバンは ササノハランドのゲーム箱へ引っ越した（2026-12-10）。
// トップ（/）だけは セーブを渡すために 引っ越しのページ（index.html）を見せる。ほかは全部 新しい場所へ301。
const NEW_BASE = 'https://sasanoha-land.pages.dev/games/caravan';
const KEEP = new Set(['/', '/index.html', '/sw.js', '/budoux-ja.min.js', '/googleab87cecfed310c3f.html', '/robots.txt']);
export async function onRequest({ request, next }) {
  const u = new URL(request.url);
  if (KEEP.has(u.pathname)) return next();
  let path = u.pathname;

  // 下見の枝（<枝>.sasatomo-caravan.pages.dev）は 下見のササノハへ
  const base = /^[a-z0-9-]+\.sasatomo-caravan\.pages\.dev$/.test(u.hostname)
    ? 'https://games.sasanoha-land.pages.dev/games/caravan' : NEW_BASE;
  if (path === '/op' || path === '/op.html') path = '/op.html';
  // サイト全体の案内は 新しいサイトのいちばん上のものへ
  if (path === '/sitemap.xml' || path === '/llms.txt') return Response.redirect(base.replace(/\/games\/caravan$/, '') + path, 301);
  return Response.redirect(base + path + u.search, 301);
}
