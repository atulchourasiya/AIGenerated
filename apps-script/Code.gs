/**
 * Google Apps Script web app: append a visit row to a Google Sheet and push a
 * Telegram message. Deploy it from Extensions → Apps Script inside the Sheet.
 *
 * Deploy: Deploy → New deployment → Web app
 *   Execute as:        Me
 *   Who has access:    Anyone
 *
 * Script Properties (Project Settings → Script Properties):
 *   TELEGRAM_BOT_TOKEN
 *   TELEGRAM_CHAT_ID
 *
 * The bot token is deliberately NOT stored in this file (the repo is public).
 */

const SHEET_ID = "PASTE_YOUR_SHEET_ID";
const SHEET_NAME = "Visits";

const HEADERS = [
  "Timestamp",
  "IP",
  "City",
  "Region",
  "Country",
  "ISP",
  "Timezone",
  "Language",
  "Device",
  "Path",
  "Referrer",
  "Screen",
];

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    sheet.appendRow([
      new Date(),
      d.ip || "",
      d.city || "",
      d.region || "",
      d.country || "",
      d.isp || "",
      d.timezone || "",
      d.language || "",
      d.ua || "",
      d.path || "",
      d.referrer || "",
      d.screen || "",
    ]);

    notifyTelegram_(d);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: String(err) });
  }
}

function notifyTelegram_(d) {
  try {
    const props = PropertiesService.getScriptProperties();
    const token = props.getProperty("TELEGRAM_BOT_TOKEN");
    const chatId = props.getProperty("TELEGRAM_CHAT_ID");
    if (!token || !chatId) return;

    // Collapse repeat opens from the same IP within a minute.
    const cache = CacheService.getScriptCache();
    const key = "tg:" + (d.ip || "unknown");
    if (cache.get(key)) return;
    cache.put(key, "1", 60);

    const where =
      [d.city, d.region, d.country].filter(Boolean).join(", ") || "unknown";
    const text =
      "💌 <b>Your page was opened</b>\n" +
      `📍 ${esc_(where)}\n` +
      `🌐 <code>${esc_(d.ip || "?")}</code>${d.isp ? " · " + esc_(d.isp) : ""}\n` +
      `📱 ${esc_((d.ua || "?").slice(0, 120))}\n` +
      `🔗 ${esc_(d.path || "/")}`;

    UrlFetchApp.fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "post",
      payload: {
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      },
      muteHttpExceptions: true,
    });
  } catch (err) {
    console.error("telegram:", err);
  }
}

function esc_(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

// Run this once from the editor to test the Sheet + Telegram without deploying.
function test() {
  doPost({
    postData: {
      contents: JSON.stringify({
        ip: "1.2.3.4",
        city: "Mumbai",
        region: "MH",
        country: "IN",
        isp: "Reliance Jio",
        timezone: "Asia/Kolkata",
        language: "en-IN",
        ua: "test-device",
        path: "/",
        referrer: "",
        screen: "390x844",
      }),
    },
  });
}
