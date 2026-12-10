# Link preview image (og:image)

`assets/og-image.jpg` (1200x630) is the picture Telegram, WhatsApp, iMessage, Facebook and X show when someone shares a farsilabshop.com link.

- Made from `og_card.html` (logo `assets/fifi_logo_full.webp` + checked 5-finger waving Fifi cutout + brand stars/hearts), rendered at 1200x630 with headless Chrome.
- Logo and Fifi sit inside the middle 630x630, so apps that crop the preview to a square still show both.
- Every page's `<head>` has the same og:/twitter: block with absolute URLs. Pages with their own picture (free/yalda) keep it.
- If the picture changes, give it a NEW file name (or add `?v=N`), because Telegram and other apps cache previews.
