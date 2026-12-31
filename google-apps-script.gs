/**
 * Mohammed Salman — portfolio contact form → Gmail
 * Free, unlimited, messages arrive in mohammedsalman2m@gmail.com
 *
 * ONE-TIME SETUP (about 5 minutes)
 * 1. Go to https://script.google.com  →  New project
 * 2. Delete the sample code, paste ALL of this file, rename project (e.g. "Portfolio Contact Form"), press Ctrl+S
 * 3. Click Deploy → New deployment → gear icon → "Web app"
 *      - Execute as:  Me (mohammedsalman2m@gmail.com)
 *      - Who has access:  Anyone
 *    Click Deploy
 * 4. Authorize: choose your account → Advanced → "Go to Portfolio Contact Form (unsafe)" → Allow
 *    (Google warns because it's your own script — it's safe; it only sends email as you.)
 * 5. Copy the "Web app" URL (it ends with /exec) and send it back to me
 *    (or paste it into index.html, replacing PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE)
 *
 * Every message is emailed to you AND appended to this Google Sheet (first tab):
 *    https://docs.google.com/spreadsheets/d/1nFewAv9kcvPBGwKcvChGiQ5spb0qogNZ4qp7XUl1A1A/edit
 * The script auto-creates a Timestamp | Name | Email | Message header row on first run.
 */

const TO_EMAIL  = 'mohammedsalman2m@gmail.com';
const SITE_BACK = 'https://mohammed-salman-m2.github.io/';
const SHEET_ID   = '1nFewAv9kcvPBGwKcvChGiQ5spb0qogNZ4qp7XUl1A1A';  // logs messages to the first tab (gid=0)

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Honeypot: silently "accept" bot submissions without sending anything
  if (p._honey) return redirect_(SITE_BACK + '?sent=1#contact');

  const name    = String(p.name    || '').trim();
  const email   = String(p.email   || '').trim();
  const message = String(p.message || '').trim();

  if (!name || !email || !message) {
    return redirect_(SITE_BACK + '?failed=1#contact');
  }

  GmailApp.sendEmail(
    TO_EMAIL,
    'New portfolio message from ' + name,
    'Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message,
    { replyTo: email, name: 'Portfolio Contact Form' }
  );

  if (SHEET_ID) {
    try {
      const ss = SpreadsheetApp.openById(SHEET_ID);
      const sh = ss.getSheets()[0];                    // gid=0 — the tab you shared
      if (sh.getLastRow() === 0) {
        sh.appendRow(['Timestamp', 'Name', 'Email', 'Message']);
        sh.setFrozenRows(1);
      }
      sh.appendRow([new Date(), name, email, message]);
    } catch (err) {
      // Logging is optional — never block the email because of it
    }
  }

  return redirect_(SITE_BACK + '?sent=1#contact');
}

// Send the browser straight back to the portfolio's contact section
function redirect_(url) {
  const page =
    '<!doctype html><html><head><meta charset="utf-8">' +
    '<meta http-equiv="refresh" content="0;url=' + url + '"><title>Message sent</title>' +
    '</head><body style="font-family:sans-serif;background:#0a0a0a;color:#eee;display:grid;place-items:center;height:100vh;margin:0">' +
    '<p>Thanks! Redirecting you back… <a style="color:#a4f2e4" href="' + url + '">Continue</a></p>' +
    '</body></html>';
  return HtmlService.createHtmlOutput(page);
}
