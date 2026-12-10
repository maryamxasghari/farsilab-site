// FarsiLab "Watch & Listen" pages: free songs and videos for each pack, at farsilabshop.com/listen/<pack>/
// The QR code in each pack's PDF opens that page, so links can change here without reprinting any PDF.
// To add a video: paste its YouTube id (the part after youtu.be/). Empty = "Coming soon".
// read / readWords: folder of the read-along story book / word book at farsilabshop.com/read/<folder>/ (Maryam reads, words light up).
// song (and song2): the pack's song videos. words: repeat-after-me words video. story: read-aloud story video.
const LISTEN_MUSIC = {
  spotify: "https://open.spotify.com/artist/0EZk156UrCbAj2r585QUzs",
  apple: "https://music.apple.com/us/artist/fifi-farsilab/6834677055",
  ytmusic: "https://music.youtube.com/channel/UCTX5Sup36EHplqUPojcsk4w",
  youtube: "https://www.youtube.com/@farsilabshop",
  subscribe: "https://www.youtube.com/@farsilabshop?sub_confirmation=1"
};
const LISTEN_PACKS = {
  yalda:      { read: "yalda", title: "Yalda", fa: "یلدا", emoji: "🌙", song: "I-w2mIvtE38", songTitle: "Yalda Mobarak", song2: "tgDJyIFE8gY", song2Title: "Yalda Party", words: "LVVIkc2-xMU", story: "B6ggYTb94uE", etsy: "https://www.etsy.com/listing/4628096364", play: true },
  numbers:    { read: "numbers", title: "Numbers", fa: "عددها", emoji: "🔢", song: "dV1qe6AHpTk", songTitle: "Fifi Counts to Ten", words: "hybtYQBwEko", story: "gTiJ2mR6z94", etsy: "", play: true },
  colors:     { read: "colors", title: "Colors", fa: "رنگ‌ها", emoji: "🎨", song: "4ukRZ1Gfvm0", words: "", story: "", etsy: "", play: true },
  fruits:     { read: "fruits", title: "Fruits & Vegetables", fa: "میوه‌ها و سبزیجات", emoji: "🍎", song: "ESKrb3_M_nM", words: "", story: "", etsy: "" },
  alphabet:   { title: "Alphabet", fa: "الفبا", emoji: "🔤", song: "AMICQs6eOkU", words: "", story: "", etsy: "", play: true },
  shapes:     { read: "shapes", readWords: "shapes-words", title: "Shapes", fa: "شکل‌ها", emoji: "🔺", song: "", words: "", story: "", etsy: "" },
  animals:    { read: "animals", readWords: "animals-words", title: "Animals", fa: "حیوان‌ها", emoji: "🦒", song: "", words: "", story: "", etsy: "", play: true },
  firstwords: { read: "firstwords", readWords: "firstwords-words", title: "First Words", fa: "اولین کلمه‌ها", emoji: "🧸", song: "", words: "", story: "", etsy: "" }
};
(function () {
  const root = document.getElementById("listen");
  if (!root) return;
  const id = document.body.dataset.pack, p = LISTEN_PACKS[id];
  const shop = "https://www.etsy.com/shop/FarsiLab";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  if (!p) { root.innerHTML = '<p>This page was not found. <a href="../../index.html">Go to FarsiLab</a></p>'; return; }
  document.title = "Watch & Listen: " + p.title + " · FarsiLab";
  const vid = (yt, label, fa) =>
    '<section class="lcard"><h2>' + label + '<span class="fa">' + fa + "</span></h2>" +
    (yt
      ? '<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(yt) + '?rel=0&modestbranding=1&playsinline=1" title="' + esc(label) + '" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>' +
        '<a class="lbtn ghost" href="https://youtu.be/' + esc(yt) + '" target="_blank" rel="noopener">Open on YouTube</a>'
      : '<p class="soon">⏳ Coming soon</p>') +
    "</section>";
  root.innerHTML =
    '<header class="lhero"><a href="../../index.html"><img class="logo" src="../../assets/fifi_logo_full.webp" alt="FarsiLab"></a>' +
      "<h1>" + p.emoji + " " + esc(p.title) + '<span class="fa">' + esc(p.fa) + "</span></h1>" +
      '<p class="lead">Watch &amp; Listen with Fifi. Free songs and videos that go with the ' + esc(p.title) + " pack.</p></header>" +
    '<div class="ltip"><b>Watch together.</b> Say the words out loud with your child after Fifi. ' +
      "Tip: on YouTube, turn autoplay off so the next video does not start by itself.</div>" +
    '<div class="ltip fa-note"><b>Spoken and written Farsi:</b> books and songs use everyday spoken Farsi (like «زمستون»). Cards use written Farsi (like «زمستان»). Both are right.</div>' +
    '<a class="ysub" href="' + LISTEN_MUSIC.subscribe + '" target="_blank" rel="noopener"><span class="ysub-ic" aria-hidden="true">▶</span>' +
      '<span><b>Subscribe to Fifi on YouTube</b><i class="fa">در یوتیوب فی‌فی را دنبال کنید</i><small>A new Fifi video every Friday. It’s free.</small></span></a>' +
    vid(p.song, p.songTitle ? "Song: " + esc(p.songTitle) : "Song", "آهنگ") +
    (p.song2 ? vid(p.song2, "Song: " + esc(p.song2Title || ""), "آهنگ") : "") +
    '<section class="lcard"><h2>Listen to Fifi’s songs<span class="fa">آهنگ‌های فی‌فی</span></h2><div class="lrow">' +
      '<a class="lbtn" href="' + LISTEN_MUSIC.spotify + '" target="_blank" rel="noopener">Spotify</a>' +
      '<a class="lbtn" href="' + LISTEN_MUSIC.apple + '" target="_blank" rel="noopener">Apple Music</a>' +
      '<a class="lbtn" href="' + LISTEN_MUSIC.ytmusic + '" target="_blank" rel="noopener">YouTube Music</a></div></section>' +
    (p.read || p.readWords ? '<section class="lcard"><h2>Read along with Fifi<span class="fa">با فی‌فی بخوانیم</span></h2>' +
      '<p class="soon" style="color:#555">Maryam reads in her own voice and every word lights up. Tap any word to hear it again.</p><div class="lrow">' +
      (p.read ? '<a class="lbtn" href="../../read/' + p.read + '/">📖 Story book</a>' : "") +
      (p.readWords ? '<a class="lbtn" href="../../read/' + p.readWords + '/">🔤 Word book</a>' : "") +
      '<a class="lbtn ghost" href="../../read/">📚 All books</a></div></section>' : "") +
    vid(p.words, "Words video: say it after Fifi", "کلمه‌ها") +
    vid(p.story, "Story video", "قصه") +
    '<section class="lcard more"><h2>More with Fifi</h2><div class="lrow">' +
      (p.play ? '<a class="lbtn" href="../../play.html#shelf-' + id + '">🎮 Games (with your code)</a>' : "") +
      '<a class="lbtn ghost" href="' + (p.etsy || shop) + '" target="_blank" rel="noopener">🖨️ Get the printables on Etsy</a>' +
      '<a class="lbtn ghost" href="' + LISTEN_MUSIC.subscribe + '" target="_blank" rel="noopener">▶️ Subscribe on YouTube</a></div></section>';
})();
