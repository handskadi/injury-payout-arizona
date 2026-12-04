/**
 * Injury Payout — Google Ads offline conversions upload (Google Ads Script, run hourly).
 * Same method as the Ledger Street script: build a CSV, upload it with newFileUpload, and send
 * Conversion Time as "Dec 3, 2026 9:33:54 AM America/Phoenix".
 *
 * Sheet "InjuryPayout", one tab per conversion (disqualified is not uploaded). Columns:
 *   A Google Click ID | B Conversion Name | C Conversion Time | D Value | E Currency |
 *   F Transaction ID | G Hashed Email | H Hashed Phone | I GBRAID | J WBRAID | K uploaded_at (written by this script)
 * Rows with K filled are skipped, so nothing is uploaded twice. To re-send a row, clear its K cell.
 */
var SHEET_ID = '197cuJOXKr1Eiljgk3R1nKkO0rx6v9W4h2Fr3Y22kLOE';
var TABS = ['submitted', 'called', 'qualified', 'signed'];
var TZ = 'America/Phoenix';
var CONVERSION_VALUE = 1; // always 1 (column D in the sheet is ignored)

/** Sheet value (Date, ISO "2026-12-03T16:33:54.354Z" or "2026-12-03 16:33:54+00:00" UTC) → Google Ads time, or null. */
function toGoogleAdsTime(raw) {
  var d = null;
  if (raw instanceof Date) d = raw;
  else {
    var s = String(raw || '').trim();
    var m = s.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2}):(\d{2})/);
    if (m) d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]));
  }
  if (!d || isNaN(d.getTime())) return null;
  return Utilities.formatDate(d, TZ, 'MMM d, yyyy h:mm:ss a') + ' ' + TZ;
}

function csvCell(v) {
  var s = String(v == null ? '' : v).trim();
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function main() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var lines = ['Google Click ID,Conversion Name,Conversion Time,Conversion Value,Conversion Currency,Order ID,Email,Phone Number,GBRAID,WBRAID'];
  var toStamp = [];

  TABS.forEach(function (tab) {
    var sh = ss.getSheetByName(tab);
    if (!sh) { Logger.log('Tab "' + tab + '" not found — skipped.'); return; }
    if (sh.getLastRow() < 2) return;
    var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 11).getValues();
    rows.forEach(function (r, i) {
      var row = i + 2;
      var gclid = String(r[0] || '').trim(), gbraid = String(r[8] || '').trim(), wbraid = String(r[9] || '').trim();
      if (r[10]) return; // already uploaded
      if (!gclid && !gbraid && !wbraid) return; // not from an ad click
      var name = String(r[1] || '').trim();
      var time = toGoogleAdsTime(r[2]);
      if (!name || !time) { Logger.log(tab + ' row ' + row + ': skipped — missing name or bad time: ' + r[2]); return; }
      lines.push([gclid, name, time, CONVERSION_VALUE, 'USD', r[5], r[6], r[7], gbraid, wbraid].map(csvCell).join(','));
      toStamp.push({ sh: sh, row: row });
    });
  });

  if (!toStamp.length) { Logger.log('Nothing new to upload.'); return; }
  Logger.log('Rows to upload: ' + toStamp.length);
  Logger.log('Sample: ' + lines[1]);

  var csv = lines.join('\n');
  var blob = Utilities.newBlob(csv, 'text/csv', 'injury_payout_conversions_' + new Date().toISOString() + '.csv');
  var upload = AdsApp.bulkUploads().newFileUpload(blob, { fileLocale: 'en_US' });
  upload.forOfflineConversions();
  try {
    upload.apply();
  } catch (e) {
    Logger.log('ERROR — nothing marked as uploaded, will retry next run: ' + e.message);
    return;
  }
  var now = new Date().toISOString();
  toStamp.forEach(function (s) { s.sh.getRange(s.row, 11).setValue(now); });
  Logger.log('SUCCESS — ' + toStamp.length + ' row(s) uploaded. Check Goals → Uploads for the result.');
}
