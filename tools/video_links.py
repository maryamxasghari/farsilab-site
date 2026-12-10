"""Rebuild the 3 link slots (YouTube, Spotify, Short) on every card of songs.html.
Edit LINKS below when a video, song or Short goes live, then run: python3 tools/video_links.py
An empty value shows a grey "coming soon" slot."""
import re, sys
HF = "https://distrokid.com/hyperfollow/fifiandfarsilab/"
# card title (English, as in the <h3>) : (YouTube id, HyperFollow slug, Short id)
LINKS = {
  "Yalda Party":             ("tgDJyIFE8gY", "yalda-party--", "7l8FASVT06g"),
  "Yalda Mobarak":           ("I-w2mIvtE38", "---yalda-mobarak", "_Mr5kDXgZ-Y"),
  "Shapes":                  ("", "shapes---", ""),
  "What Does It Say?":       ("", "what-does-it-say--", ""),
  "What Is This?":           ("", "what-is-this--", ""),
  "Fifi Sings the Alphabet": ("AMICQs6eOkU", "fifi-sings-the-alphabet---", "t3ck_GsK-4A"),
  "Fifi's Fruit &amp; Veg Song": ("ESKrb3_M_nM", "fifis-fruit--veg-song----", "q3jvuR6XSkw"),
  "Fifi Sings the Colors":   ("4ukRZ1Gfvm0", "fifi-sings-the-colors----", "-eKKT47ivIs"),
  "Fifi Counts to Ten":      ("dV1qe6AHpTk", "fifi-counts-to-ten--", "Zej5y4MkgBo"),
  "Fifi and Yalda Night":    ("B6ggYTb94uE", "", "4WpCGdF8VlA"),
  "Numbers with Fifi":       ("gTiJ2mR6z94", "", "m9Nnmma8pik"),
  "Yalda Words":             ("LVVIkc2-xMU", "", "J2reWQm3FvE"),
  "Farsi Numbers 1-100":     ("hybtYQBwEko", "", "nQjuyPvuMpw"),
}
def slot(cls, label, url, soon):
    if url:
        return f'<a class="sb {cls}" href="{url}" target="_blank" rel="noopener">{label}</a>'
    return f'<span class="sb sb-soon" aria-disabled="true">{soon}</span>'
def btns(yt, hf, sh):
    return ('<div class="sc-btns">'
      + slot("sb-yt", "▶ YouTube", yt and f"https://youtu.be/{yt}", "YouTube · coming soon")
      + slot("sb-listen", "🎵 Spotify &amp; more", hf and HF + hf, "Spotify · coming soon")
      + slot("sb-short", "▶ Short", sh and f"https://youtube.com/shorts/{sh}", "Short · coming soon")
      + '</div>')
p = "songs.html"; s = open(p).read(); seen = set()
def fix(m):
    art = m.group(0)
    t = re.search(r'<h3><span class="fa">[^<]*</span>([^<]*)</h3>', art).group(1)
    if t not in LINKS: sys.exit("no LINKS row for: " + t)
    seen.add(t)
    art = re.sub(r'\s*<span class="soon">[^<]*</span>', '', art)
    return re.sub(r'<div class="sc-btns">.*?</div>', lambda _: btns(*LINKS[t]), art, count=1, flags=re.S)
s = re.sub(r'<article class="(?:sc|vc)">.*?</article>', fix, s, flags=re.S)
missing = set(LINKS) - seen
if missing: sys.exit("cards not found: %s" % missing)
open(p, "w").write(s); print("updated", len(seen), "cards")
