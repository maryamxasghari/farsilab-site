// FarsiLab read-along books: farsilabshop.com/read/<book>/
// Maryam reads every line in her own voice; each word lights up as she says it. Tap a word to hear it from there.
// Data: read/<book>/book.json (made by the builder in the farsilab repo, code/readalong/). No tracking, no cookies.
(function () {
  const root = document.getElementById("reader");
  if (!root) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = { get: (k, d) => { try { const v = localStorage.getItem("fl_read_" + k); return v === null ? d : v === "1"; } catch (e) { return d; } },
                  set: (k, v) => { try { localStorage.setItem("fl_read_" + k, v ? "1" : "0"); } catch (e) {} } };
  let book, idx = 0, playing = false, raf = 0, auto = store.get("auto", true);
  let showFi = store.get("fi", true), showEn = store.get("en", true);
  const audio = new Audio(); audio.preload = "auto"; audio.setAttribute("playsinline", ""); window.__rdAudio = audio;   // __rdAudio: used by the page test

  fetch("book.json?v=" + (document.body.dataset.v || "1")).then(r => r.json()).then(b => { book = b; build(); })
    .catch(() => { root.innerHTML = '<p class="rd-err">This book did not load. Please check your internet and try again.</p>'; });

  function build() {
    document.title = book.title.en + " · Read along with Fifi · FarsiLab";
    root.innerHTML =
      '<header class="rd-top"><a class="rd-back" href="' + esc(book.back) + '" aria-label="Back">‹ ' + esc(book.backLabel) + '</a>' +
        '<h1><span class="fa">' + esc(book.title.fa) + "</span><small>" + esc(book.title.en) + "</small></h1></header>" +
      '<div class="rd-stage"><div class="rd-pic"></div><div class="rd-text" aria-live="off"></div></div>' +
      '<nav class="rd-bar" aria-label="Book controls">' +
        '<button class="rd-btn rd-next" aria-label="Next page"><span aria-hidden="true">◀</span><small>Next</small></button>' +
        '<button class="rd-btn rd-play" aria-label="Play"><span aria-hidden="true">▶</span><small>Read to me</small></button>' +
        '<button class="rd-btn rd-prev" aria-label="Previous page"><span aria-hidden="true">▶</span><small>Back</small></button>' +
      "</nav>" +
      '<div class="rd-count"></div>' +
      '<div class="rd-opts">' +
        '<label><input type="checkbox" class="o-auto"' + (auto ? " checked" : "") + "> Turn pages by itself</label>" +
        '<label><input type="checkbox" class="o-fi"' + (showFi ? " checked" : "") + "> Finglish</label>" +
        '<label><input type="checkbox" class="o-en"' + (showEn ? " checked" : "") + "> English</label>" +
      "</div>" +
      '<p class="rd-note">Read by Maryam, FarsiLab’s founder. ' + (/-words$/.test(book.id || "") ? "Word books use written Farsi; the hello and question lines are spoken, the way families talk at home." : "Stories use everyday spoken Farsi, the way families talk at home.") + '</p>';
    root.querySelector(".rd-next").onclick = () => go(idx + 1, playing);
    root.querySelector(".rd-prev").onclick = () => go(idx - 1, playing);
    root.querySelector(".rd-play").onclick = toggle;
    root.querySelector(".o-auto").onchange = e => { auto = e.target.checked; store.set("auto", auto); };
    root.querySelector(".o-fi").onchange = e => { showFi = e.target.checked; store.set("fi", showFi); render(); };
    root.querySelector(".o-en").onchange = e => { showEn = e.target.checked; store.set("en", showEn); render(); };
    let x0 = null;   // swipe: right = next (Farsi books turn to the left), left = back
    const st = root.querySelector(".rd-stage");
    st.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    st.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 60) go(idx + (dx > 0 ? 1 : -1), playing); });
    document.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(idx + 1, playing); else if (e.key === "ArrowRight") go(idx - 1, playing); else if (e.key === " ") { e.preventDefault(); toggle(); } });
    audio.addEventListener("ended", () => {
      stopTick(); paint(1e9);
      if (playing && auto && idx < book.pages.length - 1) setTimeout(() => { if (playing) go(idx + 1, true); }, 900);
      else setPlaying(false);
    });
    const h = parseInt((location.hash.match(/p(\d+)/) || [])[1] || "1", 10) - 1;
    go(isNaN(h) ? 0 : h, false);
  }

  function go(i, play) {
    if (i < 0 || i >= book.pages.length) { if (i >= book.pages.length) setPlaying(false); return; }
    idx = i; audio.pause(); stopTick();
    const pg = book.pages[i];
    if (pg.audio) { audio.src = pg.audio; audio.load(); }
    lastNow = null; render();
    { const st = root.querySelector(".rd-stage"); if (st && st.getBoundingClientRect().top < 0) st.scrollIntoView({ block: "start", behavior: "smooth" }); }
    history.replaceState(null, "", "#p" + (i + 1));
    const nx = book.pages[i + 1]; if (nx && nx.pic) { const im = new Image(); im.src = nx.pic; }
    if (play && pg.audio) { audio.currentTime = 0; audio.play().then(() => { setPlaying(true); tick(); }).catch(() => setPlaying(false)); }
    else setPlaying(false);
  }

  function render() {
    const pg = book.pages[idx], pic = root.querySelector(".rd-pic"), tx = root.querySelector(".rd-text");
    pic.className = "rd-pic k-" + pg.kind;
    if (pg.kind === "end") {
      pic.innerHTML = pg.pic ? '<img src="' + esc(pg.pic) + '" alt="" width="' + pg.w + '" height="' + pg.h + '">' : "";
      tx.innerHTML = '<div class="rd-end"><p class="fa big">' + esc(pg.lines[0].fa) + "</p><p dir=\"ltr\">" + esc(pg.lines[0].en) + '</p><div class="rd-links">' +
        '<button class="lbtn rd-again">📖 Read again</button>' +
        book.links.map(l => '<a class="lbtn ghost" href="' + esc(l.href) + '">' + esc(l.label) + "</a>").join("") + "</div></div>";
      tx.querySelector(".rd-again").onclick = () => go(0, false);
    } else {
      pic.innerHTML = (pg.pic ? '<img src="' + esc(pg.pic) + '" alt="' + esc(pg.alt || "") + '" width="' + pg.w + '" height="' + pg.h + '">' : "");
      tx.className = "rd-text k-" + pg.kind;
      tx.innerHTML = (pg.pic2 ? '<img class="rd-shape" src="' + esc(pg.pic2) + '" alt="">' : "") + (pg.heading ? '<p class="fa rd-head">' + esc(pg.heading.fa) + '</p><p class="rd-headen">' + esc(pg.heading.en) + "</p>" : "") + pg.lines.map((l, li) =>
        '<div class="rd-line" data-l="' + li + '"><p class="fa rd-fa">' +
          l.fa.split(/\s+/).map((w, wi) => '<span class="w' + (l.red && l.red.indexOf(wi) >= 0 ? " red" : "") + '" data-l="' + li + '" data-w="' + wi + '">' + esc(w) + "</span>").join(" ") + "</p>" +
          (showFi && l.fi ? '<p class="rd-fi">' + esc(l.fi) + "</p>" : "") + (showEn && l.en ? '<p class="rd-en">' + esc(l.en) + "</p>" : "") +
        "</div>").join("") +
        (pg.choices ? '<div class="rd-choices fa">' + pg.choices.map(c => "<span>" + esc(c) + "</span>").join("") + "</div>" : "");
      tx.querySelectorAll(".w").forEach(s => s.onclick = () => {
        const w = pg.lines[+s.dataset.l].words[+s.dataset.w]; if (!w || !pg.audio) return;
        audio.currentTime = Math.max(0, w[0] - 0.05); audio.play().then(() => { setPlaying(true); tick(); }).catch(() => {});
      });
    }
    root.querySelector(".rd-count").textContent = (idx + 1) + " / " + book.pages.length;
    root.querySelector(".rd-prev").disabled = idx === 0;
    root.querySelector(".rd-next").disabled = idx === book.pages.length - 1;
    paint(audio.currentTime || 0);
  }

  function paint(t) {
    const pg = book.pages[idx]; if (!pg || !pg.lines || pg.kind === "end") return;
    root.querySelectorAll(".rd-line").forEach(div => {
      const l = pg.lines[+div.dataset.l]; const on = t >= l.t0 - 0.05 && t < l.t1 + 0.3;
      div.classList.toggle("now", on && playing);
      if (on && playing && lastNow !== div) { lastNow = div; showLine(div); }
      div.querySelectorAll(".w").forEach(s => { const w = l.words[+s.dataset.w]; if (!w) return;
        s.classList.toggle("said", playing && t >= w[1]); s.classList.toggle("hi", playing && t >= w[0] - 0.04 && t < w[1]); });
    });
  }
  let lastNow = null;
  function showLine(div) {   // keep the line being read above the sticky controls (pack check Dec 9, rule G16)
    const bar = root.querySelector(".rd-bar"), r = div.getBoundingClientRect(), bh = bar ? bar.getBoundingClientRect().height : 0;
    if (r.bottom > innerHeight - bh - 8 || r.top < 0) window.scrollBy({ top: r.top < 0 ? r.top - 12 : r.bottom - (innerHeight - bh - 12), behavior: "smooth" });
  }
  function tick() { stopTick(); const f = () => { paint(audio.currentTime); raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); }
  function stopTick() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  function toggle() {
    const pg = book.pages[idx];
    if (playing) { audio.pause(); setPlaying(false); stopTick(); paint(-1); return; }
    if (!pg.audio) { go(idx + 1, true); return; }
    if (audio.ended || audio.currentTime >= audio.duration - 0.05) audio.currentTime = 0;
    audio.play().then(() => { setPlaying(true); tick(); }).catch(() => setPlaying(false));
  }
  function setPlaying(v) {
    playing = v; const b = root.querySelector(".rd-play");
    b.querySelector("span").textContent = v ? "❚❚" : "▶"; b.querySelector("small").textContent = v ? "Pause" : "Read to me";
    b.setAttribute("aria-label", v ? "Pause" : "Play"); b.classList.toggle("on", v);
  }
})();
