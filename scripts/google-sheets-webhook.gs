const SHEET_NAME = "Leads";

function doPost(e) {
  const payload = JSON.parse(e.postData.contents || "{}");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

  sheet.appendRow([
    new Date(),
    payload.name || "",
    payload.phone || "",
    payload.intent || "Callback",
    payload.property || "General enquiry",
    payload.referrer_code || "",
    payload.source || "Website"
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
