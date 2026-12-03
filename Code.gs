const SPREADSHEET_ID = "1rEuhrdsDwjsYkwEMISsrmkSnHNz7qYG6NChV1QHM7DQ";
const SHEET_NAME = "Confirmări";
const HEADERS = ["Data răspunsului", "Nume", "Răspuns", "Număr persoane"];

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const name = String(data.name || "").trim();
    const attendance = String(data.attendance || "").trim();
    const count = Number.parseInt(data.count, 10);

    if (!name || !["Confirm prezența", "Nu voi putea ajunge"].includes(attendance)) {
      return reply({ ok: false, error: "Invalid RSVP data" });
    }
    if (!Number.isInteger(count) || count < 1 || count > 10) {
      return reply({ ok: false, error: "Invalid guest count" });
    }

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([new Date(), safeCell(name), attendance, count]);
    return reply({ ok: true });
  } catch (error) {
    return reply({ ok: false, error: String(error) });
  }
}

function safeCell(value) {
  return /^[=+@-]/.test(value) ? "'" + value : value;
}

function reply(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}