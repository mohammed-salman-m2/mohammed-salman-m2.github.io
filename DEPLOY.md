# Deploy notes (not part of the public README)

## Files and where they go (upload ALL to repo ROOT)
index.html · 404.html · copyright.html · robots.txt · sitemap.xml · favicon.ico · favicon-180.png · profile-photo.webp · assets/{vmas-preview.webp, chatbot-preview.webp, og-image.png} · README.md · google-apps-script.gs (only needed for the Sheet fix — see below)

## New in this release
- SEO/social: og:* + twitter:card meta, JSON-LD Person schema, canonical link, og-image (1200×630)
- favicon.ico (32 px) + favicon-180.png (apple touch icon) — fixes the favicon 404
- print stylesheet: Ctrl+P prints a clean light CV (button removed on request)
- Footer: GitHub · LinkedIn · Email icon links
- Hero: pulsing green chip "Open to IT Support roles · Immediate joiner"
- Project cards: expandable "Case Study" (Problem / My role / Outcome)
- Accessibility: smallest text bumped 7→9, 8→10, 9→11, 10→12 px
- Cleanup: removed the stale Cloudflare challenge/beacon snippets saved into the source (they 404'd)
- 404.html: dark on-brand page for bad URLs (GitHub Pages serves it automatically)
- robots.txt + sitemap.xml (points at the homepage)
- copyright.html: full Copyright & Terms page (ownership, permitted/restricted use, AI-crawler note, DMCA/takedown process, email contact) — linked from footer and 404 page
- Copyright hardening: author/copyright/dcterms.rights meta tags; images get draggable=false + right-click/drag blocked (text selection stays usable); AI-training crawlers (GPTBot, ClaudeBot, CCBot, ...) blocked in robots.txt — Googlebot/Bingbot still allowed
- Project preview images now carry a subtle "© Mohammed Salman" corner watermark
- © 2027, single visible toast (.form-status is screen-reader-only), runtime e-mail link (Cloudflare-proof), no-cors contact form

## Deploy steps
1. GitHub → repo → Add file → Upload files → drop everything → commit → wait ~1 min → hard refresh (Ctrl+F5)
2. Sheet formatting for old rows: script.google.com → project → select fixSheetLayout → Run
3. Future rows auto-wrap: Deploy → Manage deployments → ✏ → NEW VERSION → Deploy (/exec URL unchanged)
4. Delete the TEST rows/emails; optionally Cloudflare → Security → Email Address Obfuscation → OFF
