const KEY = "visit-logged";
const SHEET = import.meta.env.VITE_SHEET_ENDPOINT;

type IpInfo = {
  ip?: string;
  city?: string;
  region?: string;
  country?: string;
  connection?: { isp?: string; org?: string };
  timezone?: { id?: string };
};

async function lookupIp(): Promise<IpInfo> {
  // Primary: IP + geo/ISP in one call.
  try {
    const r = await fetch("https://ipwho.is/", { cache: "no-store" });
    if (r.ok) {
      const data = (await r.json()) as IpInfo & { success?: boolean };
      if (data.success !== false && data.ip) return data;
    }
  } catch {
    // blocked (ad-blocker), offline, or rate-limited — fall through
  }

  // Fallback: IP only, no geo.
  try {
    const r = await fetch("https://api.ipify.org?format=json", {
      cache: "no-store",
    });
    if (r.ok) return (await r.json()) as IpInfo;
  } catch {
    // ignore
  }

  return {};
}

/**
 * Log a single visit per browser session to a Google Sheet (via an Apps Script
 * web app) and let Apps Script push a Telegram message. Never throws and never
 * blocks rendering.
 */
export async function recordVisit(): Promise<void> {
  if (!SHEET || import.meta.env.VITE_DISABLE_VISITS === "true") return;

  try {
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, "1");
  } catch {
    // private mode / storage disabled — still attempt one log
  }

  const geo = await lookupIp();

  const payload = {
    ip: geo.ip ?? "",
    city: geo.city ?? "",
    region: geo.region ?? "",
    country: geo.country ?? "",
    isp: geo.connection?.isp ?? geo.connection?.org ?? "",
    timezone:
      geo.timezone?.id ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
    ua: navigator.userAgent,
    path: location.pathname,
    referrer: document.referrer || "",
    screen: `${window.screen.width}x${window.screen.height}`,
  };

  // text/plain is a "simple" request → no CORS preflight. The opaque response
  // is intentionally unused; Apps Script still writes the row.
  fetch(SHEET, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {});
}
