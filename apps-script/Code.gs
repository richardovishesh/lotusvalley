/**
 * Lotus Valley School — admission entries to Google Sheet.
 * Paste this into the Sheet: Extensions → Apps Script. Change SECRET, then Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone). Copy the Web app URL into Vercel as SHEET_WEBHOOK_URL.
 */
const SECRET = 'CHANGE-THIS-to-a-long-random-text';
const HEADERS = ['Time', "Child's name", 'Class', 'Parent', 'Mobile', 'Village', 'Previous school', '3% code', 'Status'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.secret !== SECRET) return out({ ok: false, error: 'unauthorized' });
    const sh = sheet();
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      sh.appendRow([new Date(), d.child, d.cls, d.parent, "'" + d.phone, d.village, d.prev || '', d.code, 'New']);
    } finally { lock.releaseLock(); }
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Admissions');
  if (!sh) {
    sh = ss.insertSheet('Admissions');
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#13254a').setFontColor('#ffffff');
    sh.getRange('A:A').setNumberFormat('dd-mm-yyyy hh:mm');
  }
  return sh;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
