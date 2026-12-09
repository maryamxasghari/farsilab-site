// FarsiLab offline helper: keeps the Play page and its games on the device so they work without internet.
// Pages and games: try the internet first (so updates arrive), use the saved copy when offline.
// Fonts: use the saved copy first.
const CACHE = "farsilab-v34";
const CORE = [
  "./", "index.html", "contact.html", "faq.html", "our-story.html", "play.html", "songs.html", "assets/song_fifi_counts.webp", "styles.css?v=20261203a", "nav.css?v=20261209a", "assets/icons/fifi_heart.webp", "assets/icons/fifi_shop.webp", "assets/icons/fifi_games.webp", "assets/icons/fifi_youtube.webp", "play.css?v=20261204c", "play.js?v=20261209a", "packs.js?v=20261205a",
  "manifest.webmanifest?v=2", "assets/favicon.png", "assets/apple-touch-icon.png?v=2", "assets/icon-192.png?v=2", "assets/icon-512.png?v=2",
  "assets/fifi_logo_full.webp", "assets/fifi_hello.webp", "assets/fifi_jumping.webp", "assets/fifi_medal.webp",
  "jsqr.min.js?v=1", "play/colors-game.bin", "play/trace-letters.bin", "play/build-word.bin", "play/sort-baskets.bin", "play/count-feed.bin", "play/shadow-match.bin", "play/memory-pairs.bin", "play/numbers-game.bin", "play/numbers-pack.bin", "play/colors-pack.bin", "play/animals-pack.bin", "play/alphabet-pack.bin", "play/shapes-pack.bin", "play/fruits-pack.bin", "play/firstwords-pack.bin", "play/trace-numbers.bin", "play/find-numbers.bin", "play/color-numbers.bin", "play/count-to-100.bin", "play/number-cards.bin", "play/numbers-story.bin", "play/yalda-memory.bin", "play/yalda-shadow.bin", "play/yalda-word.bin", "play/yalda-story.bin", "play/yalda-pack.bin", "play/yalda-games.bin", "play/yalda-count.bin", "play/yalda-color.bin", "play/yalda-search.bin", "play/yalda-sh.bin"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const isFont = url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
  if (url.origin !== location.origin && !isFont) return;
  if (isFont) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    })));
    return;
  }
  e.respondWith(fetch(req, { cache: "no-cache" }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(hit => hit || caches.match("play.html"))));
});
