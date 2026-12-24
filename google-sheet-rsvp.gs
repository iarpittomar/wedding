/**
 * Google Apps Script — Online Wedding RSVP Sheet (Diliksha & Arpit)
 *
 * Setup (2 minutes, 100% free):
 * 1. Create a new Google Sheet (e.g., "Diliksha & Arpit — Wedding RSVPs").
 * 2. Open Extensions → Apps Script, delete any default code, and paste this file.
 * 3. Click Deploy → New deployment:
 *      - Select type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the generated Web App URL (ends with /exec) and paste it into:
 *      - content.rsvp.sheetWebhookUrl in src/content.ts
 *        (OR set VITE_RSVP_SHEET_URL in Netlify Site Settings → Environment variables).
 * 5. Redeploy to Netlify. Every new RSVP adds a row; editing a reply updates the SAME row!
 *
 * Tip: To get an email alert on every RSVP, uncomment MailApp.sendEmail below
 *      (or turn on Tools → Notification settings in Google Sheets).
 */

const SHEET_NAME = "RSVPs";
const HEADERS = [
  "Submission ID",
  "Last Updated (IST)",
  "Name",
  "Attending",
  "Side",
  "Guests",
  "Message",
  "Language",
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function formatIst(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  return Utilities.formatDate(date, "Asia/Kolkata", "dd MMM yyyy, hh:mm a");
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const sheet = getOrCreateSheet();
    const id = String(data.id || Utilities.getUuid()).trim();

    const rowValues = [
      id,
      formatIst(data.timestamp),
      String(data.name || "").trim(),
      String(data.attending || ""),
      String(data.side || "-"),
      Number(data.guests || 0),
      String(data.note || "").trim(),
      String(data.language || "en"),
    ];

    // Update existing row if the same guest edits their reply
    const lastRow = sheet.getLastRow();
    let updated = false;
    if (lastRow > 1) {
      const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < ids.length; i += 1) {
        if (String(ids[i][0]).trim() === id) {
          sheet.getRange(i + 2, 1, 1, rowValues.length).setValues([rowValues]);
          updated = true;
          break;
        }
      }
    }

    if (!updated) {
      sheet.appendRow(rowValues);
    }

    // Optional instant email notification — replace email and uncomment to enable:
    // MailApp.sendEmail({
    //   to: "your-email@gmail.com",
    //   subject: (updated ? "Updated RSVP: " : "New RSVP: ") + rowValues[2],
    //   body:
    //     "Name: " + rowValues[2] + "\n" +
    //     "Attending: " + rowValues[3] + "\n" +
    //     "Side: " + rowValues[4] + "\n" +
    //     "Guests: " + rowValues[5] + "\n" +
    //     "Message: " + (rowValues[6] || "-") + "\n" +
    //     "Updated: " + rowValues[1],
    // });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, updated: updated, id: id }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) }),
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("RSVP endpoint is active.").setMimeType(
    ContentService.MimeType.TEXT,
  );
}
