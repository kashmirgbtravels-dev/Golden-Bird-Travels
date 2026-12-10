/**
 * Golden Bird Travels: enquiry webhook (Google Apps Script).
 *
 * Every website enquiry is saved as a row in the Google Sheet this script is attached to,
 * and an email alert is sent to NOTIFY_EMAIL.
 *
 * Setup (once):
 * 1. Create a Google Sheet, then Extensions > Apps Script. Paste this file, Save.
 * 2. Project Settings > Script properties > add:  WEBHOOK_KEY = <any long random text>
 * 3. Deploy > New deployment > Type: Web app
 *      Execute as: Me      Who has access: Anyone
 *    Copy the Web app URL (ends with /exec).
 * 4. On the hosting (Vercel) set:
 *      ENQUIRY_WEBHOOK_URL = <Web app URL>?key=<same WEBHOOK_KEY>
 */

const NOTIFY_EMAIL = "bookinggoldenbirdtours@gmail.com";
const HEADERS = ["Received (IST)", "Name", "Phone", "Email", "Travellers", "Package / Topic", "Message", "Form", "Page"];

function doPost(e) {
  try {
    const key = PropertiesService.getScriptProperties().getProperty("WEBHOOK_KEY");
    if (!key || (e.parameter && e.parameter.key) !== key) return json_({ ok: false, error: "unauthorised" });

    const d = JSON.parse(e.postData.contents || "{}");
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    const when = Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, hh:mm a");
    // Prefix with ' so Sheets keeps phone numbers as text and never evaluates input as a formula.
    const safe = (v) => "'" + String(v || "").slice(0, 1000);
    sheet.appendRow([
      when,
      safe(d.name),
      safe(d.phone),
      safe(d.email),
      safe(d.travellers),
      safe(d.package),
      safe(d.message),
      safe(d.formType),
      safe(d.page),
    ]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New Kashmir enquiry: " + (d.name || "Website visitor") + " (" + (d.phone || "") + ")",
      body: [
        "New enquiry from the website",
        "",
        "Name: " + (d.name || ""),
        "Phone: " + (d.phone || ""),
        "Email: " + (d.email || "-"),
        "Travellers: " + (d.travellers || ""),
        "Package / Topic: " + (d.package || "-"),
        "Message: " + (d.message || "-"),
        "",
        "Received: " + when,
        "Page: " + (d.page || ""),
      ].join("\n"),
    });

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
