/**
 * BMJ Transindo — Google Apps Script Web App
 * Deploy: Extensions > Apps Script di Google Sheet > Deploy > Web app
 *   Execute as: Me · Who has access: Anyone
 * Lalu tempel URL /exec ke APPS_SCRIPT_URL di src/data/config.ts
 *
 * Sheet "Orders" kolom:
 * ID | Dibuat | Status | Cabang | Ambil | Kembali | Mode | Hari | Unit | Add-on | Total | DP | Nama | WA | Pembayaran | Catatan | Bentrok
 */
var ADMIN_EMAIL = 'GANTI_DENGAN_EMAIL_ADMIN@gmail.com'; // TODO
var SHEET = 'Orders';

function doPost(e) {
  var p = JSON.parse(e.postData.contents);
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET) || SpreadsheetApp.getActive().insertSheet(SHEET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['ID','Dibuat','Status','Cabang','Ambil','Kembali','Mode','Hari','Unit','Add-on','Total','DP','Nama','WA','Pembayaran','Catatan','Bentrok']);
  }
  var units = p.unit.map(function (u) { return u.nama + ' x' + u.qty; }).join(', ');
  var clash = hasClash_(sh, p);
  var id = nextId_(sh);
  sh.appendRow([id, new Date(), 'Baru', p.cabang, p.ambil, p.kembali, p.mode, p.hari, units,
    (p.addons || []).join(', '), p.total, p.dp, p.nama, "'" + p.wa, p.pembayaran, p.catatan, clash ? 'CEK BENTROK' : '']);
  MailApp.sendEmail(ADMIN_EMAIL, 'Booking baru ' + id + (clash ? ' (BENTROK?)' : ''),
    'Nama: ' + p.nama + '\nWA: ' + p.wa + '\nJadwal: ' + p.ambil + ' - ' + p.kembali + '\nUnit: ' + units + '\nTotal: ' + p.total);
  return ContentService.createTextOutput(JSON.stringify({ ok: true, id: id })).setMimeType(ContentService.MimeType.JSON);
}

/** ID resmi BMJ-YYYYMMDD-XXX (urut per hari). */
function nextId_(sh) {
  var ymd = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMMdd');
  var ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues().flat();
  var n = ids.filter(function (x) { return String(x).indexOf('BMJ-' + ymd) === 0; }).length + 1;
  return 'BMJ-' + ymd + '-' + ('00' + n).slice(-3);
}

/** Deteksi bentrok dasar: unit sama + rentang tanggal beririsan pada order non-batal. */
function hasClash_(sh, p) {
  if (sh.getLastRow() < 2) return false;
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 9).getValues();
  var a = new Date(p.ambil).getTime(), b = new Date(p.kembali).getTime();
  return rows.some(function (r) {
    if (r[2] === 'Batal') return false;
    var s = new Date(r[4]).getTime(), e = new Date(r[5]).getTime();
    var overlap = a < e && b > s;
    return overlap && p.unit.some(function (u) { return String(r[8]).indexOf(u.nama) >= 0; });
  });
}

/** Pasang trigger harian 07.00 WIB: jalankan setupTrigger() sekali. */
function setupTrigger() {
  ScriptApp.newTrigger('dailyReminder').timeBased().everyDays(1).atHour(7).inTimezone('Asia/Jakarta').create();
}

function dailyReminder() {
  var sh = SpreadsheetApp.getActive().getSheetByName(SHEET);
  if (!sh || sh.getLastRow() < 2) return;
  var today = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 9).getValues();
  var todays = rows.filter(function (r) {
    return r[2] !== 'Batal' && Utilities.formatDate(new Date(r[4]), 'Asia/Jakarta', 'yyyy-MM-dd') === today;
  });
  if (!todays.length) return;
  MailApp.sendEmail(ADMIN_EMAIL, 'Reminder pengambilan hari ini (' + todays.length + ')',
    todays.map(function (r) { return r[0] + ' · ' + r[3] + ' · ' + r[8]; }).join('\n'));
}
