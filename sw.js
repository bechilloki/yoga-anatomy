// ヨガ解剖学:電波がないときも開けるようにするためのファイル
// ページを直したら、下の v1 を v2, v3 … と変えると、スマホにも新しい版が届きます
const CACHE = 'yoga-anatomy-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './00_基本の言葉.html', './01_頭・首.html', './02_肩・肩甲骨.html', './03_腕・ひじ・手首・手.html', './04_胸・お腹・呼吸.html',
  './05_背中.html', './06_お尻・股関節・骨盤底.html', './07_太もも.html', './08_すね・ふくらはぎ・足.html'].map(f => encodeURI(f));

// 最初に開いたとき、全ページを保存しておく
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// ネットにつながるときは最新版を使い、つながらないときは保存しておいた版を使う
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
