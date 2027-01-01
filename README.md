# Mohammed Salman — Portfolio (clean source)

Single-page, dependency-free static site. No framework, no build step.

## Run locally
```
python3 -m http.server 8080
# open http://localhost:8080/
```
Works from any static host (GitHub Pages, Netlify, etc.) — upload the folder contents as-is.

## File map
- `index.html` — the entire site: HTML + CSS (one `<style>` in `<head>`) + JS (inline `<script>`s at the end of `<body>` and per-widget
  next to their markup). Sections in order: navbar → hero → marquee → about → skills/certifications/education/experience → projects → contact → CTA band → footer.
- `assets/` — images (project previews, og-image). `profile-photo.webp`, `favicon-*` live next to `index.html`.
- `404.html` — standalone error page (self-contained inline CSS).
- `google-apps-script.gs` — server-side handler the contact form POSTs to (Google Apps Script web app). Not required for local preview.
- `robots.txt`, `sitemap.xml`, `.nojekyll` — hosting/SEO.

## Implementation notes (search index.html for these)
- `.hero-letters` IIFE — splits the H1 into per-letter `<span class="hero-letter">`, assigns rainbow hues by index, and cycles 4 font stacks every 5.5s. `prefers-reduced-motion` short-circuits it.
- `#ghost-line` IIFE — the two "Send me a message…" lines; per-letter `.ghost-letter` spans, line 1 sweeps R→L, line 2 L→R (negative `animation-delay` stagger, 2.7s `ghost-blink` cycle).
- `#contact-email` + `.email-wrap`/`#email-ghost-text` — transparent-text input over a painted overlay (no library). `.em-gmail` = blue, `.em-other` = aqua, local part soft white. Falls back to a normal input without JS.
- Submit handler (`contactForm.addEventListener('submit'…)`) — validates name/email/message; rejects a hardcoded dummy-address list (`fakeEmails`, case-insensitive) with inline note "Please enter your real email address."; otherwise POSTs `FormData` to the Apps Script endpoint (`no-cors`).
- Auto-scroll IIFE (end of `<body>`) — fresh loads without a URL hash glide downward (~140px/s, 1.6s delay) via `requestAnimationFrame`; any wheel/touch/key/pointer input or the "Auto-scrolling — tap to stop" chip cancels permanently; replaced with `{behavior:'auto'}` scrollTo to override CSS smooth-scroll.
- `#contact-toast` / `showContactToast()` — floating status pill, reused by form states (`pending`/`success`/`error`).
- All animation blocks honour `@media (prefers-reduced-motion: reduce)`.

## Conventions
- Dark theme only; teal `#5eead4` accent; Tailwind-CDN classes for layout utilities + hand-written CSS for animations/components.
- Images use `loading="lazy"` (except where noted); layout is mobile-first, breakpoints at 700px/768px/1024px.
- No external trackers, no cookies, no localStorage.
