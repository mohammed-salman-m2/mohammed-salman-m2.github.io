# Mohammed Salman — Portfolio (mohammed-salman-m2.github.io)

Complete source code of the updated portfolio site (with the fixed Google Apps Script contact form).

## Contents

| File | Purpose |
|------|---------|
| `index.html` | The entire website — markup, styles and scripts (single file) |
| `profile-photo.webp` | Portrait used in the About section |
| `assets/vmas-preview.webp` | Screenshot — Vehicle Modification Approval System (project card) |
| `assets/chatbot-preview.webp` | Screenshot — AI Chatbot Web Application (project card) |
| `google-apps-script.gs` | Contact-form backend: emails each submission to mohammedsalman2m@gmail.com and logs it to the Google Sheet |

## How the contact form works (free, no third-party form service)

1. The `<form>` in `index.html` POSTs to a Google Apps Script Web App (`…/macros/s/…/exec`).
2. `doPost()` in `google-apps-script.gs`:
   - silently drops bots via the `_honey` honeypot field,
   - sends the message to mohammedsalman2m@gmail.com (Reply-To = visitor's email),
   - appends a row `Timestamp | Name | Email | Message` to Google Sheet
     `1nFewAv9kcvPBGwKcvChGiQ5spb0qogNZ4qp7XUl1A1A` (first tab; header row auto-created),
   - redirects the browser back to `https://mohammed-salman-m2.github.io/?sent=1#contact`,
     which triggers the "Message sent successfully" toast.
3. Errors (missing fields) redirect to `?failed=1#contact`, showing an error toast.

### Deploying a NEW copy of the backend
1. https://script.google.com → New project → paste `google-apps-script.gs` → Ctrl+S
2. Deploy → New deployment → ⚙ Web app → Execute as **Me** · access **Anyone**
3. Authorize (Advanced → Go to … unsafe → Allow), copy the `/exec` URL
4. Replace the `action="…"` attribute of `<form id="contact-form">` in `index.html`
5. (Optional) set `SHEET_ID` to your own Google Sheet ID

## Deploying the site (GitHub Pages)

```bash
git add index.html assets profile-photo.webp google-apps-script.gs
git commit -m "Update portfolio"
git push origin master
```
Live at https://mohammed-salman-m2.github.io/ within ~1 minute.

## Notes

- No build step: the site is a single hand-maintained `index.html`.
- The `[email protected]` Cloudflare obfuscation was removed on purpose; the plain
  `mailto:` address is shown instead.
- Card glow/blur effects in the Certifications and Strengths sections were removed;
  sections reveal once on scroll with a 2.5 s failsafe so content can never get stuck hidden.
- Cloudflare challenge/analytics scripts are still present for the live domain behind
  your Cloudflare proxy (they 404 when opened from a file:// or localhost path — harmless).

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```
