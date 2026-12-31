/**
 * Mohammed Salman — portfolio contact form → Gmail + Google Sheets log
 * Free, unlimited, messages arrive in mohammedsalman2m@gmail.com
 *
 * FIRST-TIME SETUP (already done once — keep this for reference)
 * 1. https://script.google.com → New project → paste ALL of this file → Ctrl+S
 * 2. Deploy → New deployment → ⚙ Web app → Execute as: Me · Who has access: Anyone
 * 3. Authorize, then copy the Web app URL (…/exec) into index.html
 *
 * AFTER EDITING THIS CODE (important!)
 * Editing the file does NOT change the deployed form until you publish a new version:
 *   Deploy → Manage deployments → ✏ (pencil) → Version: NEW VERSION → Deploy
 * The /exec URL stays the SAME, so index.html does not need to change.
 *
 * ONE-TIME FIX FOR EXISTING (already-sent) ROWS — run this once:
 *   With this file open in script.google.com, pick "fixSheetLayout" in the function
 *   dropdown (top toolbar) and press Run. It formats every existing row:
 *   wrapped text, proper column widths, styled header, date format.
 *   (First run will ask for authorization again — fine, it's your own script.)
 *
 * Every message is emailed to you AND appended to this Google Sheet (first tab):
 *   https://docs.google.com/spreadsheets/d/1nFewAv9kcvPBGwKcvChGiQ5spb0qogNZ4qp7XUl1A1A/edit
 */

const TO_EMAIL  = 'mohammedsalman2m@gmail.com';
const SITE_BACK = 'https://mohammed-salman-m2.github.io/';
const SHEET_ID  = '1nFewAv9kcvPBGwKcvChGiQ5spb0qogNZ4qp7XUl1A1A';  // logs messages to the first tab (gid=0)

const COL = { TIME: 1, NAME: 2, EMAIL: 3, MESSAGE: 4 };
const WIDTHS = [170, 160, 240, 520];   // px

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
      const sh = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];   // gid=0 — the tab you shared
      if (sh.getLastRow() === 0) appendHeader_(sh);
      sh.appendRow([new Date(), name, email, message]);
      formatRow_(sh, sh.getLastRow());   // wrap + align each new row so text never overflows columns
      applyWidths_(sh);
    } catch (err) {
      // Logging is optional — never block the email because of it
    }
  }

  return redirect_(SITE_BACK + '?sent=1#contact');
}

/** Header row: bold white on dark, frozen, filter-ready. */
function appendHeader_(sh) {
  sh.appendRow(['Timestamp', 'Name', 'Email', 'Message']);
  formatHeader_(sh);
}

function formatHeader_(sh) {
  const head = sh.getRange(1, 1, 1, 4);
  head.setFontWeight('bold')
      .setBackground('#111827')
      .setFontColor('#a4f2e4')
      .setHorizontalAlignment('left')
      .setVerticalAlignment('middle')
      .setWrap(true);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, sh.getLastRow(), 1).setNumberFormat('dd-mmm-yyyy  hh:mm a');
}

/** One data row: wrapped text, middle-aligned, taller so everything is visible. */
function formatRow_(sh, row) {
  if (row < 2) return;
  sh.getRange(row, 1, 1, 4)
    .setWrap(true)
    .setVerticalAlignment('middle')
    .setHorizontalAlignment('left');
  sh.getRange(row, 1, 1, 1).setNumberFormat('dd-mmm-yyyy  hh:mm a');
  sh.setRowHeight(row, 60);
}

function applyWidths_(sh) {
  for (let i = 0; i < WIDTHS.length; i++) sh.setColumnWidth(i + 1, WIDTHS[i]);
}

/**
 * ONE-TIME cleanup for rows that arrived before the formatting existed.
 * Select "fixSheetLayout" in the function dropdown and press Run.
 */
function fixSheetLayout() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];  // gid=0
  const last = sh.getLastRow();
  if (last === 0) { appendHeader_(sh); applyWidths_(sh); return 'Sheet was empty — header added'; }

  // Ensure first row is the header (insert one above the data if it's missing)
  if (String(sh.getRange(1, 1).getDisplayValue()).toLowerCase().indexOf('timestamp') !== 0) {
    sh.insertRowBefore(1);
    appendHeader_(sh);
  }
  formatHeader_(sh);

  const dataRows = sh.getLastRow() - 1;
  if (dataRows > 0) {
    sh.getRange(2, 1, dataRows, 4)
      .setWrap(true)
      .setVerticalAlignment('middle')
      .setHorizontalAlignment('left');
    sh.getRange(2, 1, dataRows, 1).setNumberFormat('dd-mmm-yyyy  hh:mm a');
    sh.setRowHeights(2, dataRows, 60);
  }
  applyWidths_(sh);
  sh.setFrozenRows(1);
  return 'Sheet layout fixed for ' + dataRows + ' row(s)';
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
