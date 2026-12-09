// FarsiLab Play page.
// Each game or activity is stored locked (encrypted) in play/<id>.bin and opens only with its own code.
// Buyers get a link like  play.html#<id>=<CODE>  (and a QR code of it) in their PDF.
// To add one: lock it with lock_play_item.py (private repo), put the .bin in play/, add an entry here.
// etsy: paste the listing's own link once it is live. Empty = button goes to the shop.
// soon: true = not for sale yet: the card says "Coming soon" with no Etsy or code button (its unlock link still works for testing).
const PLAY_ITEMS = [
  {
    id: "colors-game", kind: "Game", title: "Color game", fa: "بازی رنگ‌ها",
    blurb: "Read the color word in Farsi and tap the right paint splash. Twelve colors, hints, stars and a medal from Fifi.",
    art: "blobs", bg: "#FFF1D0", etsy: "", soon: true
  },
  {
    id: "trace-letters", kind: "Activity", title: "Trace the letters", fa: "تمرین نوشتن",
    blurb: "Trace all the Farsi letters with a finger, five at a time. Fifi checks every part, even the dots, and Maryam says each letter's name.",
    art: "آ ب", bg: "#DDF1F0", etsy: "", soon: true
  },
  {
    id: "build-word", kind: "Activity", title: "Build the word", fa: "کلمه بساز",
    blurb: "Put the letters in their places, right to left, and build alphabet words like توپ and گل with Fifi.",
    art: "ف ی ل", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "sort-baskets", kind: "Game", title: "Sort the colors", fa: "رنگ‌ها را جدا کن",
    blurb: "Put each picture into the basket of its color: red, yellow, blue, green and more.",
    art: "🧺", bg: "#FFF1D0", etsy: "", soon: true
  },
  {
    id: "count-feed", kind: "Game", title: "Count and feed Fifi", fa: "بشمار و به فی‌فی غذا بده",
    blurb: "Fifi is hungry! Count the apples in Farsi and give her just the right number.",
    art: "۱ ۲ ۳", bg: "#E8F5E9", etsy: "", soon: true
  },
  {
    id: "shadow-match", kind: "Game", title: "Shadow match", fa: "سایه‌ها را پیدا کن",
    blurb: "Put each animal on its shadow and learn its name in Farsi.",
    art: "🦒", bg: "#E3F2FD", etsy: "", soon: true
  },
  {
    id: "memory-pairs", kind: "Game", title: "Memory pairs", fa: "جفت‌ها را پیدا کن",
    blurb: "Turn over two cards and match each animal picture with its Farsi word.",
    art: "🃏", bg: "#F3E5F5", etsy: "", soon: true
  },
  {
    id: "numbers-game", kind: "Game", title: "Number game", fa: "بازی عددها",
    blurb: "Count the apples or read the Farsi number word, then tap the right Farsi number from ۱ to ۱۰.",
    art: "۴ ۵ ۶", bg: "#E3F2FD", etsy: "", soon: true
  },
  {
    id: "trace-numbers", kind: "Activity", title: "Trace the numbers", fa: "تمرین نوشتن عددها",
    blurb: "Trace Farsi numbers from ۱ to ۲۰ with your finger and see each number word.",
    art: "۱۷", bg: "#FFF3E0", etsy: "", soon: true
  },
  {
    id: "find-numbers", kind: "Game", title: "Find the numbers", fa: "عددها را پیدا کن",
    blurb: "Find every copy of the number on the board, from ۱ to ۲۰.",
    art: "🔍", bg: "#E8F5E9", etsy: "", soon: true
  },
  {
    id: "color-numbers", kind: "Game", title: "Color the numbers", fa: "عددها را رنگ کن",
    blurb: "Color all the same numbers with the same color until the board is a rainbow.",
    art: "🎨", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "count-to-100", kind: "Game", title: "Count to 100", fa: "بشمار تا صد",
    blurb: "Count apples in ten-frames from ۱۱ to ۲۰, then count bars of ten up to ۱۰۰.",
    art: "۱۰۰", bg: "#E3F2FD", etsy: "", soon: true
  },
  {
    id: "number-cards", kind: "Cards", title: "Talking number cards", fa: "کارت‌های عدد",
    blurb: "Swipe through the numbers ۰ to ۱۰۰ with Fifi and tap to hear each number, or count one sun, two eyes, three balloons.",
    art: "۱۲۳", bg: "#FFF3E0", etsy: "https://www.etsy.com/listing/510307805/farsipersian-numbers-flashcards-1-10", soon: true
  },
  {
    id: "numbers-story", kind: "Story", title: "A Gift for Mom (read-aloud story)", fa: "یه هدیه برای مامان",
    blurb: "A read-aloud story in Maryam's voice: Fifi counts from one to ten and makes a gift for Mom. Each word lights up as she reads.",
    art: "📖", bg: "#E8F5E9", etsy: "", soon: true
  },
  {
    id: "yalda-memory", kind: "Game", title: "Yalda memory pairs", fa: "جفت‌های یلدا",
    blurb: "Turn over two cards and match each Yalda picture, like انار and هندوانه, with its Farsi word.",
    art: "🍉", bg: "#FCE4EC", etsy: "https://www.etsy.com/listing/4628096364"
  },
  {
    id: "yalda-shadow", kind: "Game", title: "Yalda shadows", fa: "سایه‌های یلدا",
    blurb: "Put the pomegranate, candle, moon and other Yalda things on their shadows and hear their Farsi names.",
    art: "🕯️", bg: "#E3F2FD", etsy: "https://www.etsy.com/listing/4628096364"
  },
  {
    id: "yalda-word", kind: "Activity", title: "Build Yalda words", fa: "کلمه‌های یلدا را بساز",
    blurb: "Put the letters in their places, right to left, and build Yalda words like انار and شمع.",
    art: "ا ن ا ر", bg: "#FFF1D0", etsy: "https://www.etsy.com/listing/4628096364"
  },
  {
    id: "yalda-story", kind: "Story", title: "Fifi's Yalda Night (read-aloud story)", fa: "شب یلدای فی‌فی",
    blurb: "A 10-page read-aloud story about Yalda night with Fifi and her family. Tap to hear each page.",
    art: "🌙", bg: "#E8EAF6", etsy: "https://www.etsy.com/listing/4628096364"
  },
  {
    id: "yalda-count", kind: "Game", title: "Count Yalda things", fa: "بشمار!",
    blurb: "Count the pomegranates, candles and stars, then tap the Farsi number from ۱ to ۱۰.",
    art: "۵", bg: "#FFF3E0", etsy: "https://www.etsy.com/listing/4628096364"
  },
  {
    id: "yalda-color", kind: "Activity", title: "Yalda coloring", fa: "رنگ‌آمیزی یلدا",
    blurb: "Pick a color and tap inside a shape to fill it. Color Fifi's Yalda night, the korsi, the candle and more, or paint by number.",
    art: "🎨", bg: "#F3E5F5", etsy: "https://www.etsy.com/listing/4628096364"
  },
  {
    id: "yalda-search", kind: "Game", title: "Yalda word search", fa: "کلمه‌ها را پیدا کن",
    blurb: "Slide your finger across the letters, or tap the first and last letter, to find Yalda words like شب and انار.",
    art: "ش ب", bg: "#E0F2F1", etsy: "https://www.etsy.com/listing/4628096364"
  },
  {
    id: "yalda-sh", kind: "Game", title: "Find the sh sound", fa: "صدای «ش» را پیدا کن!",
    blurb: "Which pictures have the sound ش? Find شمع, موش, کفش and more.",
    art: "ش", bg: "#FCE4EC", etsy: "https://www.etsy.com/listing/4628096364"
  },
  {
    id: "colors-memory", kind: "Game", title: "Color memory pairs", fa: "جفت‌های رنگی",
    blurb: "Turn over two cards and match each color picture, like قرمز and نارنجی, with its Farsi word. Hear each word in Maryam's voice.",
    art: "🃏", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "colors-word", kind: "Activity", title: "Build the color words", fa: "اسم رنگ‌ها را بساز",
    blurb: "Put the letters in their places, right to left, and build color words like قرمز and نارنجی.",
    art: "ز ر د", bg: "#FFF1D0", etsy: "", soon: true
  },
  {
    id: "colors-color", kind: "Activity", title: "Color coloring", fa: "رنگ‌آمیزی",
    blurb: "Pick a color and tap inside a shape to fill it, or paint by number.",
    art: "🎨", bg: "#FFF3E0", etsy: "", soon: true
  },
  {
    id: "colors-search", kind: "Game", title: "Color word search", fa: "رنگ‌ها را پیدا کن",
    blurb: "Slide your finger across the letters, or tap the first and last letter, to find words like قرمز and نارنجی.",
    art: "🔍", bg: "#F3E5F5", etsy: "", soon: true
  },
  {
    id: "colors-count", kind: "Game", title: "Count the colors", fa: "بشمار!",
    blurb: "Count the pictures, then tap the Farsi number from ۱ to ۱۰.",
    art: "۵", bg: "#E0F2F1", etsy: "", soon: true
  },
  {
    id: "colors-story", kind: "Story", title: "Colors with Fifi (read-aloud story)", fa: "رنگ‌ها با فی‌فی",
    blurb: "A read-aloud book in Maryam's voice. Each word lights up as she reads. Tap to hear each page.",
    art: "📖", bg: "#E8F5E9", etsy: "", soon: true
  },
  {
    id: "animals-word", kind: "Activity", title: "Build animal words", fa: "اسم حیوان‌ها را بساز",
    blurb: "Put the letters in their places, right to left, and build animal words like فیل and زرافه.",
    art: "ف ی ل", bg: "#FFF1D0", etsy: "", soon: true
  },
  {
    id: "animals-count", kind: "Game", title: "Count the animals", fa: "بشمار!",
    blurb: "Count the pictures, then tap the Farsi number from ۱ to ۱۰.",
    art: "۵", bg: "#FFF3E0", etsy: "", soon: true
  },
  {
    id: "animals-color", kind: "Activity", title: "Animal coloring", fa: "رنگ‌آمیزی حیوان‌ها",
    blurb: "Pick a color and tap inside a shape to fill it, or paint by number.",
    art: "🎨", bg: "#F3E5F5", etsy: "", soon: true
  },
  {
    id: "animals-search", kind: "Game", title: "Animal word search", fa: "کلمه‌ها را پیدا کن",
    blurb: "Slide your finger across the letters, or tap the first and last letter, to find words like فیل and زرافه.",
    art: "🔍", bg: "#E0F2F1", etsy: "", soon: true
  },
  {
    id: "animals-sound", kind: "Game", title: "Find the r sound", fa: "صدای «ر» را پیدا کن!",
    blurb: "Which pictures have the sound ر? Listen and find them.",
    art: "ر", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "animals-story", kind: "Story", title: "Fifi at the Zoo (read-aloud story)", fa: "فی‌فی در باغ‌وحش",
    blurb: "A read-aloud book in Maryam's voice. Each word lights up as she reads. Tap to hear each page.",
    art: "📖", bg: "#E8F5E9", etsy: "", soon: true
  },
  {
    id: "alphabet-memory", kind: "Game", title: "Alphabet memory pairs", fa: "جفت‌ها را پیدا کن",
    blurb: "Turn over two cards and match each alphabet picture, like آب and مار, with its Farsi word. Hear each word in Maryam's voice.",
    art: "🃏", bg: "#E3F2FD", etsy: "", soon: true
  },
  {
    id: "alphabet-shadow", kind: "Game", title: "Alphabet shadows", fa: "سایه‌ها را پیدا کن",
    blurb: "Put each alphabet picture on its shadow and hear its Farsi name.",
    art: "👤", bg: "#FFF1D0", etsy: "", soon: true
  },
  {
    id: "alphabet-color", kind: "Activity", title: "Alphabet coloring", fa: "رنگ‌آمیزی الفبا",
    blurb: "Pick a color and tap inside a shape to fill it, or paint by number.",
    art: "🎨", bg: "#F3E5F5", etsy: "", soon: true
  },
  {
    id: "alphabet-search", kind: "Game", title: "Alphabet word search", fa: "کلمه‌ها را پیدا کن",
    blurb: "Slide your finger across the letters, or tap the first and last letter, to find words like آب and مار.",
    art: "🔍", bg: "#E0F2F1", etsy: "", soon: true
  },
  {
    id: "alphabet-sound", kind: "Game", title: "Find the r sound", fa: "صدای «ر» را پیدا کن!",
    blurb: "Which pictures have the sound ر? Listen and find them.",
    art: "ر", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "alphabet-story", kind: "Story", title: "My Alphabet Book (read-aloud book)", fa: "کتاب الفبای من",
    blurb: "A read-aloud book in Maryam's voice. Each word lights up as she reads. Tap to hear each page.",
    art: "📖", bg: "#E8F5E9", etsy: "", soon: true
  },
  {
    id: "shapes-memory", kind: "Game", title: "Shape memory pairs", fa: "جفت‌ها را پیدا کن",
    blurb: "Turn over two cards and match each shape picture, like دایره and مربع, with its Farsi word. Hear each word in Maryam's voice.",
    art: "🃏", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "shapes-shadow", kind: "Game", title: "Shape shadows", fa: "سایه‌ها را پیدا کن",
    blurb: "Put each shape picture on its shadow and hear its Farsi name.",
    art: "👤", bg: "#E3F2FD", etsy: "", soon: true
  },
  {
    id: "shapes-word", kind: "Activity", title: "Build shape words", fa: "کلمه بساز",
    blurb: "Put the letters in their places, right to left, and build shape words like دایره and مربع.",
    art: "ق ل ب", bg: "#FFF1D0", etsy: "", soon: true
  },
  {
    id: "shapes-count", kind: "Game", title: "Count the shapes", fa: "بشمار!",
    blurb: "Count the pictures, then tap the Farsi number from ۱ to ۱۰.",
    art: "۵", bg: "#FFF3E0", etsy: "", soon: true
  },
  {
    id: "shapes-color", kind: "Activity", title: "Shape coloring", fa: "رنگ‌آمیزی",
    blurb: "Pick a color and tap inside a shape to fill it, or paint by number.",
    art: "🎨", bg: "#F3E5F5", etsy: "", soon: true
  },
  {
    id: "shapes-search", kind: "Game", title: "Shape word search", fa: "کلمه‌ها را پیدا کن",
    blurb: "Slide your finger across the letters, or tap the first and last letter, to find words like دایره and مربع.",
    art: "🔍", bg: "#E0F2F1", etsy: "", soon: true
  },
  {
    id: "shapes-sound", kind: "Game", title: "Find the l sound", fa: "صدای «ل» را پیدا کن!",
    blurb: "Which pictures have the sound ل? Listen and find them.",
    art: "ل", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "shapes-story", kind: "Story", title: "Shapes with Fifi (read-aloud story)", fa: "شکل‌ها با فی‌فی",
    blurb: "A read-aloud book in Maryam's voice. Each word lights up as she reads. Tap to hear each page.",
    art: "📖", bg: "#E8F5E9", etsy: "", soon: true
  },
  {
    id: "fruits-memory", kind: "Game", title: "Fruit and veg memory pairs", fa: "جفت‌ها را پیدا کن",
    blurb: "Turn over two cards and match each fruit and vegetable picture, like سیب and پرتقال, with its Farsi word. Hear each word in Maryam's voice.",
    art: "🃏", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "fruits-sort", kind: "Game", title: "Fruit or vegetable?", fa: "میوه یا سبزی؟",
    blurb: "Put each picture into its basket and say its Farsi name.",
    art: "🧺", bg: "#E3F2FD", etsy: "", soon: true
  },
  {
    id: "fruits-shadow", kind: "Game", title: "Fruit and veg shadows", fa: "سایه‌ها را پیدا کن",
    blurb: "Put each fruit and vegetable picture on its shadow and hear its Farsi name.",
    art: "👤", bg: "#FFF1D0", etsy: "", soon: true
  },
  {
    id: "fruits-word", kind: "Activity", title: "Build fruit and veg words", fa: "کلمه بساز",
    blurb: "Put the letters in their places, right to left, and build fruit and vegetable words like سیب and پرتقال.",
    art: "س ی ب", bg: "#FFF3E0", etsy: "", soon: true
  },
  {
    id: "fruits-count", kind: "Game", title: "Count the fruit", fa: "بشمار!",
    blurb: "Count the pictures, then tap the Farsi number from ۱ to ۱۰.",
    art: "۵", bg: "#F3E5F5", etsy: "", soon: true
  },
  {
    id: "fruits-color", kind: "Activity", title: "Fruit and veg coloring", fa: "رنگ‌آمیزی",
    blurb: "Pick a color and tap inside a shape to fill it, or paint by number.",
    art: "🎨", bg: "#E0F2F1", etsy: "", soon: true
  },
  {
    id: "fruits-search", kind: "Game", title: "Fruit and veg word search", fa: "کلمه‌ها را پیدا کن",
    blurb: "Slide your finger across the letters, or tap the first and last letter, to find words like سیب and پرتقال.",
    art: "🔍", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "fruits-story", kind: "Story", title: "Fruits and Vegetables with Fifi (read-aloud story)", fa: "میوه‌ها و سبزی‌ها با فی‌فی",
    blurb: "A read-aloud book in Maryam's voice. Each word lights up as she reads. Tap to hear each page.",
    art: "📖", bg: "#E8F5E9", etsy: "", soon: true
  },
  {
    id: "firstwords-memory", kind: "Game", title: "First words memory pairs", fa: "جفت‌ها را پیدا کن",
    blurb: "Turn over two cards and match each first picture, like هلو and بستنی, with its Farsi word. Hear each word in Maryam's voice.",
    art: "🃏", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "firstwords-shadow", kind: "Game", title: "First words shadows", fa: "سایه‌ها را پیدا کن",
    blurb: "Put each first picture on its shadow and hear its Farsi name.",
    art: "👤", bg: "#E3F2FD", etsy: "", soon: true
  },
  {
    id: "firstwords-word", kind: "Activity", title: "Build first words", fa: "کلمه بساز",
    blurb: "Put the letters in their places, right to left, and build first words like هلو and بستنی.",
    art: "ه ل و", bg: "#FFF1D0", etsy: "", soon: true
  },
  {
    id: "firstwords-count", kind: "Game", title: "Count the things", fa: "بشمار!",
    blurb: "Count the pictures, then tap the Farsi number from ۱ to ۱۰.",
    art: "۵", bg: "#FFF3E0", etsy: "", soon: true
  },
  {
    id: "firstwords-color", kind: "Activity", title: "First words coloring", fa: "رنگ‌آمیزی",
    blurb: "Pick a color and tap inside a shape to fill it, or paint by number.",
    art: "🎨", bg: "#F3E5F5", etsy: "", soon: true
  },
  {
    id: "firstwords-search", kind: "Game", title: "First words search", fa: "کلمه‌ها را پیدا کن",
    blurb: "Slide your finger across the letters, or tap the first and last letter, to find words like هلو and بستنی.",
    art: "🔍", bg: "#E0F2F1", etsy: "", soon: true
  },
  {
    id: "firstwords-sound", kind: "Game", title: "Find the k sound", fa: "صدای «ک» را پیدا کن!",
    blurb: "Which pictures have the sound ک? Listen and find them.",
    art: "ک", bg: "#FCE4EC", etsy: "", soon: true
  },
  {
    id: "firstwords-story", kind: "Story", title: "Words with Fifi (read-aloud story)", fa: "کلمه‌ها با فی‌فی",
    blurb: "A read-aloud book in Maryam's voice. Each word lights up as she reads. Tap to hear each page.",
    art: "📖", bg: "#E8F5E9", etsy: "", soon: true
  }
];

// Bundles: ONE code (and one QR) that unlocks several games at once, for packs and bundles.
// play/<id>.bin holds the list of games and their codes, locked with the bundle's code (lock_play_bundle.py, private repo).
// Link format is the same as for one game: play.html#<bundle id>=<CODE>
const PLAY_BUNDLES = [
  { id: "numbers-pack", title: "Numbers pack games" },
  { id: "colors-pack", title: "Colors pack games" },
  { id: "animals-pack", title: "Animals pack games" },
  { id: "alphabet-pack", title: "Alphabet pack games" },
  { id: "shapes-pack", title: "Shapes pack games" },
  { id: "fruits-pack", title: "Fruits and Vegetables pack games" },
  { id: "firstwords-pack", title: "First Words pack games" },
  { id: "yalda-pack", title: "Yalda pack games" },   // Lulu books gift QR: never change
  { id: "yalda-games", title: "Yalda games" }          // Etsy buyers (Complete Bundle)
];

// Shelves: the Play page shows one shelf per pack. The read-aloud story is the first card on its shelf.
// Packs this device has unlocked come first; the others show below under "More packs", smaller.
const PLAY_PACKS = [
  { id: "yalda", title: "Yalda", fa: "یلدا", emoji: "🌙", night: true,
    buy: { label: "🎁 Free with the Complete Bundle", note: "All 8 Yalda games come free with the Yalda Complete Bundle on Etsy." },
    items: ["yalda-story", "yalda-memory", "yalda-shadow", "yalda-word", "yalda-count", "yalda-color", "yalda-search", "yalda-sh"] },
  { id: "numbers", title: "Numbers", fa: "عددها", emoji: "🔢",
    items: ["numbers-story", "number-cards", "numbers-game", "count-feed", "trace-numbers", "find-numbers", "color-numbers", "count-to-100"] },
  { id: "colors", title: "Colors", fa: "رنگ‌ها", emoji: "🎨", items: ["colors-story", "colors-memory", "sort-baskets", "colors-word", "colors-color", "colors-search", "colors-count", "colors-game"] },
  { id: "alphabet", title: "Alphabet", fa: "الفبا", emoji: "🔤", items: ["alphabet-story", "trace-letters", "alphabet-memory", "alphabet-shadow", "build-word", "alphabet-color", "alphabet-search", "alphabet-sound"] },
  { id: "animals", title: "Animals", fa: "حیوان‌ها", emoji: "🦒", items: ["animals-story", "memory-pairs", "shadow-match", "animals-word", "animals-count", "animals-color", "animals-search", "animals-sound"] },
  { id: "shapes", title: "Shapes", fa: "شکل‌ها", emoji: "🔺", items: ["shapes-story", "shapes-memory", "shapes-shadow", "shapes-word", "shapes-count", "shapes-color", "shapes-search", "shapes-sound"] },
  { id: "fruits", title: "Fruits & Vegetables", fa: "میوه‌ها و سبزی‌ها", emoji: "🍎", items: ["fruits-story", "fruits-memory", "fruits-sort", "fruits-shadow", "fruits-word", "fruits-count", "fruits-color", "fruits-search"] },
  { id: "firstwords", title: "First Words", fa: "اولین کلمه‌ها", emoji: "🧸", items: ["firstwords-story", "firstwords-memory", "firstwords-shadow", "firstwords-word", "firstwords-count", "firstwords-color", "firstwords-search", "firstwords-sound"] }
];

(function () {
  const STORE = "farsilab_play_codes", ROUNDS = 150000;
  const $ = id => document.getElementById(id);
  const shop = typeof SHOP === "string" ? SHOP : "https://www.etsy.com/shop/FarsiLab";
  let codes = {};
  try { codes = JSON.parse(localStorage.getItem(STORE) || "{}") || {}; } catch (e) { codes = {}; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(codes)); } catch (e) {} };
  const norm = c => (c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const item = id => PLAY_ITEMS.find(x => x.id === id);

  // Returns the page HTML, or throws if the code is wrong.
  async function unlock(id, code) {
    const res = await fetch("play/" + id + ".bin", { cache: "no-cache" });
    if (!res.ok) throw new Error("missing");
    const buf = new Uint8Array(await res.arrayBuffer());
    const salt = buf.slice(0, 16), iv = buf.slice(16, 28), data = buf.slice(28);
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(norm(code)), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: ROUNDS, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
    return new TextDecoder().decode(plain);
  }

  // Bundle: returns the list of games it opened (and remembers their codes), or throws if the code is wrong.
  const bundle = id => PLAY_BUNDLES.find(x => x.id === id);
  async function unlockBundle(id, code) {
    const list = JSON.parse(await unlock(id, code)).items || {};
    const opened = [];
    Object.keys(list).forEach(k => { const it = item(k); if (it) { codes[k] = norm(list[k]); opened.push(it); } });
    save();
    return opened;
  }
  function bundleDone(b, opened) {
    render();
    toast("🎉 " + opened.length + " games are unlocked on this device: " + opened.map(x => x.title).join(", ") + ". Tap Play.", true);
    const card = opened[0] && $("card-" + opened[0].id); if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function toast(text, ok) {
    const t = $("toast"); t.textContent = text; t.className = "toast " + (ok ? "ok" : "bad"); t.hidden = false;
  }

  const packOf = id => PLAY_PACKS.find(p => p.items.includes(id)) || {};
  function tileArt(it) {
    if (it.cover !== false) return '<img class="cover" src="assets/play/' + it.id + '.webp?v=1" alt="" loading="lazy" decoding="async" width="800" height="600">';
    if (it.art === "blobs") {
      const cs = ["#E53935", "#1E78D2", "#FFCE54", "#469628", "#F28C1E", "#7846C8"];
      return '<div class="blobs">' + cs.map(c => '<i style="--c:' + c + '"></i>').join("") + "</div>";
    }
    return '<div class="art">' + it.art + "</div>";
  }

  function render() {
    const grid = $("grid"); grid.innerHTML = ""; grid.className = "shelves";
    const shelfGrid = {};
    const packs = PLAY_PACKS.map(p => ({ p, items: p.items.map(item).filter(Boolean) })).filter(x => x.items.length);
    const loose = PLAY_ITEMS.filter(it => !PLAY_PACKS.some(p => p.items.includes(it.id)));
    if (loose.length) packs.push({ p: { id: "more", title: "More games", fa: "", emoji: "✨" }, items: loose });
    packs.forEach(x => { x.mine = x.items.some(it => codes[it.id]); });
    const anyMine = packs.some(x => x.mine);
    const order = packs.filter(x => x.mine).concat(packs.filter(x => !x.mine));
    const fanote = document.createElement("p"); fanote.className = "fa-note";
    fanote.innerHTML = "<b>Spoken and written Farsi:</b> stories and songs use everyday spoken Farsi. Cards and word games use written Farsi. Both are right.";
    grid.appendChild(fanote);
    const tabs = document.createElement("nav"); tabs.className = "pack-tabs"; tabs.setAttribute("aria-label", "Packs");
    tabs.innerHTML = order.map(x => '<a href="#shelf-' + x.p.id + '">' + x.p.emoji + " " + x.p.title + "</a>").join("");
    tabs.onclick = e => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); const sh = $(a.getAttribute("href").slice(1)); if (sh) sh.scrollIntoView({ behavior: "smooth", block: "start" }); };
    grid.insertBefore(tabs, fanote);
    let moreDone = false;
    order.forEach(x => {
      const other = anyMine && !x.mine;
      if (other && !moreDone) { moreDone = true; const h = document.createElement("h2"); h.className = "more-packs"; h.textContent = "More packs"; grid.appendChild(h); }
      const sec = document.createElement("section");
      sec.className = "shelf" + (other ? " other" : ""); sec.id = "shelf-" + x.p.id;
      const n = x.items.length;
      sec.innerHTML = '<div class="shelf-top' + (x.p.night ? " night" : "") + '" data-pack="' + x.p.id + '"><h2 class="shelf-h">' + x.p.emoji + " " + x.p.title + (x.p.fa ? '<span class="fa">' + x.p.fa + "</span>" : "") + "</h2>" +
        '<p class="shelf-sub">' + n + (n === 1 ? " game" : " games and activities") + (x.mine ? " · unlocked on this device" : "") + "</p>" +
        (x.p.buy && !x.mine ? '<p class="buy-note">' + x.p.buy.note + "</p>" : "") +
        (x.p.id !== "more" ? '<a class="listen-link" href="listen/' + x.p.id + '/">🎵 Watch &amp; Listen: free songs and videos</a>' : "") +
        '</div><div class="play-grid"></div>';
      grid.appendChild(sec);
      shelfGrid[x.p.id] = sec.querySelector(".play-grid");
      x.items.forEach(it => { shelfGrid["item:" + it.id] = shelfGrid[x.p.id]; });
    });
    order.flatMap(x => x.items).forEach(it => {
      const open = !!codes[it.id];
      const card = document.createElement("div");
      card.className = "pcard" + (open ? " open" : ""); card.id = "card-" + it.id;
      card.innerHTML =
        '<div class="tile" style="--bg:' + it.bg + '">' + tileArt(it) +
          '<span class="kind">' + it.kind + "</span>" +
          (open ? '<span class="badge play" aria-hidden="true">▶</span>' : it.soon ? '<span class="badge soon">Soon</span>' : '<span class="badge locked" title="Locked">🔒</span>') + "</div>" +
        '<div class="pbody"><h3>' + it.title + '<span class="fa">' + it.fa + "</span></h3>" +
          "<p>" + it.blurb + "</p>" +
          (open
            ? '<div class="state unlocked">✓ Unlocked on this device</div><div class="actions"><button class="pbtn go" type="button" data-play>▶ Play</button></div>'
            : it.soon ? '<div class="state soon">⏳ Coming soon</div>'
            : '<div class="actions">' +
              '<a class="pbtn etsy" target="_blank" rel="noopener" href="' + (it.etsy || shop) + '">' + ((packOf(it.id).buy || {}).label || "Get it on Etsy") + '</a>' +
              '<button class="pbtn code" type="button" data-code>🔑 I have a code</button>' +
              '<form class="codebox" hidden><input type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" aria-label="Unlock code for ' + it.title + '">' +
              '<button class="pbtn go" type="submit">Unlock</button><div class="err" role="alert"></div></form></div>') +
        "</div>";
      (shelfGrid["item:" + it.id] || grid).appendChild(card);

      const playBtn = card.querySelector("[data-play]");
      if (playBtn) playBtn.onclick = () => play(it, playBtn);
      if (playBtn) { const t = card.querySelector(".tile"); t.style.cursor = "pointer"; t.onclick = () => play(it, playBtn); }
      const codeBtn = card.querySelector("[data-code]");
      if (codeBtn) {
        const form = card.querySelector("form"), input = form.querySelector("input"), err = form.querySelector(".err");
        codeBtn.onclick = () => { form.hidden = false; codeBtn.hidden = true; input.focus(); };
        form.onsubmit = async e => {
          e.preventDefault();
          const btn = form.querySelector("button");
          if (norm(input.value).length < 6) { err.textContent = "Please type the code from your PDF."; return; }
          btn.disabled = true; btn.textContent = "Checking…"; err.textContent = "";
          try {
            const html = await unlock(it.id, input.value);
            codes[it.id] = norm(input.value); save(); render();
            toast("🎉 " + it.title + " is unlocked on this device!", true);
            show(it, html);
          } catch (x) {
            btn.disabled = false; btn.textContent = "Unlock";
            err.textContent = x.message === "missing" ? "Could not load it. Check your internet and try again." : "That code does not open this one. Check the code in your PDF.";
          }
        };
      }
    });
  }

  async function play(it, btn) {
    if (btn) { btn.disabled = true; btn.textContent = "Opening…"; }
    try { show(it, await unlock(it.id, codes[it.id])); }
    catch (x) {
      if (x.message === "missing") toast("Could not load it. Check your internet and try again.", false);
      else { delete codes[it.id]; save(); toast("The code for " + it.title + " has changed. Please use the link in your PDF again.", false); }
    }
    render();
  }

  function show(it, html) {
    $("ptitle").textContent = it.title;
    $("frame").srcdoc = html;
    $("player").hidden = false; document.body.classList.add("playing");
  }
  $("close").onclick = () => {
    $("player").hidden = true; document.body.classList.remove("playing");
    $("frame").srcdoc = ""; $("frame").removeAttribute("srcdoc");
  };

  // Unlock with just a code: try it on every item that is not unlocked yet.
  async function unlockAny(code, id) {
    if (!id || bundle(id)) {
      for (const b of PLAY_BUNDLES.filter(x => !id || x.id === id)) {
        try { const opened = await unlockBundle(b.id, code); if (opened.length) return { bundle: b, opened }; } catch (x) { if (x.message === "missing") throw x; }
      }
      if (id) return null;
    }
    const list = id ? PLAY_ITEMS.filter(x => x.id === id) : PLAY_ITEMS.filter(x => !codes[x.id]);
    for (const it of list) {
      try { await unlock(it.id, code); codes[it.id] = norm(code); save(); return it; } catch (x) { if (x.message === "missing") throw x; }
    }
    return null;
  }
  function unlocked(it) {
    render();
    toast("🎉 " + it.title + " is unlocked on this device! Tap Play.", true);
    const card = $("card-" + it.id); if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  // Read what a QR code says: the PDF link (play.html#<id>=<CODE>) or just a code.
  function parseScan(text) {
    const t = (text || "").trim();
    const m = decodeURIComponent(t.split("#")[1] || "").match(/^([a-z0-9-]+)=(.+)$/i);
    if (m) return { id: m[1], code: m[2] };
    if (/^[A-Za-z0-9 -]{6,30}$/.test(t)) return { id: null, code: t };
    return null;
  }

  // Type a code
  $("typeBtn").onclick = () => { const f = $("anyCode"); f.hidden = !f.hidden; if (!f.hidden) f.querySelector("input").focus(); };
  $("anyCode").onsubmit = async e => {
    e.preventDefault();
    const f = $("anyCode"), input = f.querySelector("input"), err = f.querySelector(".err"), btn = f.querySelector("button");
    if (norm(input.value).length < 6) { err.textContent = "Please type the code from your PDF."; return; }
    btn.disabled = true; btn.textContent = "Checking…"; err.textContent = "";
    try {
      const it = await unlockAny(input.value);
      btn.disabled = false; btn.textContent = "Unlock";
      if (it && it.bundle) { input.value = ""; f.hidden = true; bundleDone(it.bundle, it.opened); }
      else if (it) { input.value = ""; f.hidden = true; unlocked(it); }
      else err.textContent = "That code does not open any game here. Check the code in your PDF.";
    } catch (x) { btn.disabled = false; btn.textContent = "Unlock"; err.textContent = "Could not check it. Check your internet and try again."; }
  };

  // Scan a QR code with the camera (or from a photo)
  let stream = null, scanning = false;
  const scanMsg = (txt, cls) => { const m = $("scanMsg"); m.textContent = txt; m.className = "scan-msg" + (cls ? " " + cls : ""); };
  function stopScan() {
    scanning = false;
    if (stream) { stream.getTracks().forEach(tr => tr.stop()); stream = null; }
    $("scanner").hidden = true;
  }
  async function handleScan(text) {
    const r = parseScan(text);
    if (!r) { scanMsg("That QR code is not a FarsiLab unlock code.", "bad"); return false; }
    scanMsg("Unlocking…", "ok");
    try {
      const it = await unlockAny(r.code, r.id && (item(r.id) || bundle(r.id)) ? r.id : null);
      if (it && it.bundle) { stopScan(); bundleDone(it.bundle, it.opened); return true; }
      if (it) { stopScan(); unlocked(it); return true; }
      scanMsg("This code does not open any game here.", "bad"); return false;
    } catch (x) { scanMsg("Could not check it. Check your internet and try again.", "bad"); return false; }
  }
  function decode(source, w, h) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true }); ctx.drawImage(source, 0, 0, w, h);
    const res = window.jsQR ? jsQR(ctx.getImageData(0, 0, w, h).data, w, h) : null;
    return res && res.data;
  }
  $("scanBtn").onclick = async () => {
    $("scanner").hidden = false; scanMsg("Point the camera at the QR code.");
    const v = $("scanVideo");
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      v.srcObject = stream; await v.play(); scanning = true;
      const tick = async () => {
        if (!scanning) return;
        if (v.readyState >= 2 && v.videoWidth) {
          const s = Math.min(640, v.videoWidth), k = s / v.videoWidth;
          const text = decode(v, s, Math.round(v.videoHeight * k));
          if (text) { scanning = false; if (await handleScan(text)) return; setTimeout(() => { if (stream) { scanning = true; tick(); } }, 1500); return; }
        }
        requestAnimationFrame(tick);
      };
      tick();
    } catch (x) {
      scanMsg("Camera not available. Tap \"Use a photo instead\" and take a picture of the QR code.", "bad");
    }
  };
  $("scanClose").onclick = stopScan;
  $("scanFile").onchange = e => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1200, img.width), k = s / img.width;
      const text = decode(img, s, Math.round(img.height * k));
      URL.revokeObjectURL(img.src); e.target.value = "";
      if (text) handleScan(text); else scanMsg("No QR code found in that photo. Try again closer.", "bad");
    };
    img.src = URL.createObjectURL(file);
  };

  // Link from the PDF or QR code: play.html#<id>=<CODE>
  async function fromLink() {
    const h = decodeURIComponent(location.hash.replace(/^#/, ""));
    const m = h.match(/^([a-z0-9-]+)=(.+)$/i);
    if (!m) return;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    const b = bundle(m[1]);
    if (b) {
      toast("Unlocking " + b.title + "…", true);
      try { bundleDone(b, await unlockBundle(b.id, m[2])); }
      catch (x) { toast(x.message === "missing" ? "Could not load it. Check your internet and try again." : "This link's code does not work. Check the link in your PDF.", false); }
      return;
    }
    const it = item(m[1]);
    if (!it) { toast("This link does not match a game or activity here. Check the link in your PDF.", false); return; }
    toast("Unlocking " + it.title + "…", true);
    try {
      await unlock(it.id, m[2]);
      codes[it.id] = norm(m[2]); save(); render();
      toast("🎉 " + it.title + " is unlocked on this device! Tap Play.", true);
      const card = $("card-" + it.id); if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    } catch (x) {
      toast(x.message === "missing" ? "Could not load it. Check your internet and try again." : "This link's code does not work. Check the link in your PDF.", false);
    }
  }

  // Already opened from the home screen: no need to show the "Add to home screen" guide.
  if (window.matchMedia("(display-mode: standalone)").matches || navigator.standalone) document.body.classList.add("standalone");
  render();
  if (/^#shelf-[a-z]+$/.test(location.hash)) { const sh = $(location.hash.slice(1)); if (sh) setTimeout(() => sh.scrollIntoView({ block: "start" }), 50); }
  if (!window.crypto || !crypto.subtle) toast("Please open this page with https:// in an up-to-date browser to unlock.", false);
  else fromLink();
  window.addEventListener("hashchange", fromLink);
})();
