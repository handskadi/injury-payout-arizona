import { createHash, createSign } from "node:crypto";

/**
 * Google Ads offline-conversion sheet ("InjuryPayout" spreadsheet). One tab per
 * conversion stage, all with the same columns as the "submitted" tab. A row is
 * written only when the lead came from a Google ad click (gclid / gbraid / wbraid).
 *
 * Env: GOOGLE_SHEETS_SPREADSHEET_ID, GOOGLE_SHEETS_CLIENT_EMAIL,
 * GOOGLE_SHEETS_PRIVATE_KEY (a service account the sheet is shared with as editor).
 */
export const STAGES = {
  submitted: "Lead Submitted",
  called: "Lead Called",
  qualified: "Lead Qualified",
  disqualified: "Lead Disqualified",
  signed: "Lead Signed",
} as const;
export type Stage = keyof typeof STAGES;

export const HEADERS = [
  "Google Click ID",
  "Conversion Name",
  "Conversion Time",
  "Conversion Value",
  "Conversion Currency",
  "Transaction ID",
  "Hashed Email",
  "Hashed Phone Number",
  "GBRAID",
  "WBRAID",
  "uploaded_at",
];

export const sheetConfigured = () =>
  !!(process.env.GOOGLE_SHEETS_SPREADSHEET_ID && process.env.GOOGLE_SHEETS_CLIENT_EMAIL && process.env.GOOGLE_SHEETS_PRIVATE_KEY);

let token: { value: string; expires: number } | null = null;

async function accessToken(): Promise<string> {
  if (token && token.expires > Date.now() + 60_000) return token.value;
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: process.env.GOOGLE_SHEETS_CLIENT_EMAIL,
    scope: "https://www.googleapis.com/auth/spreadsheets",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const key = process.env.GOOGLE_SHEETS_PRIVATE_KEY!.replace(/\\n/g, "\n");
  const signature = createSign("RSA-SHA256").update(unsigned).sign(key, "base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${signature}` }),
    signal: AbortSignal.timeout(8000),
  });
  const data = (await res.json()) as { access_token?: string; expires_in?: number; error_description?: string };
  if (!res.ok || !data.access_token) throw new Error(`google auth: ${data.error_description ?? res.status}`);
  token = { value: data.access_token, expires: Date.now() + (data.expires_in ?? 3600) * 1000 };
  return token.value;
}

async function sheets(path: string, init: RequestInit = {}) {
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${process.env.GOOGLE_SHEETS_SPREADSHEET_ID}${path}`, {
    ...init,
    headers: { "content-type": "application/json", authorization: `Bearer ${await accessToken()}`, ...(init.headers ?? {}) },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`sheets ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

/** Create any missing stage tab, with the header row. Safe to run again. */
export async function ensureTabs(): Promise<string[]> {
  const meta = (await sheets("?fields=sheets.properties.title")) as { sheets: { properties: { title: string } }[] };
  const have = new Set(meta.sheets.map((s) => s.properties.title));
  const missing = (Object.keys(STAGES) as Stage[]).filter((t) => !have.has(t));
  if (missing.length) {
    await sheets(":batchUpdate", {
      method: "POST",
      body: JSON.stringify({ requests: missing.map((title) => ({ addSheet: { properties: { title } } })) }),
    });
    for (const tab of missing) {
      await sheets(`/values/${encodeURIComponent(`${tab}!A1`)}?valueInputOption=RAW`, {
        method: "PUT",
        body: JSON.stringify({ values: [HEADERS] }),
      });
    }
  }
  return missing;
}

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
/** Google Ads time format: yyyy-mm-dd hh:mm:ss+00:00 (UTC). */
const adsTime = (d: Date) => `${d.toISOString().slice(0, 19).replace("T", " ")}+00:00`;

export type ConversionInput = {
  enquiryId: string;
  email: string;
  phoneE164: string;
  gclid: string | null;
  gbraid: string | null;
  wbraid: string | null;
  at: Date;
};

/** True when the lead came from a Google ad click. */
export const hasGoogleClick = (c: Pick<ConversionInput, "gclid" | "gbraid" | "wbraid">) => !!(c.gclid || c.gbraid || c.wbraid);

/** Append one conversion row to the stage's tab (only for Google ad clicks). */
export async function recordConversion(stage: Stage, c: ConversionInput): Promise<boolean> {
  if (!sheetConfigured() || !hasGoogleClick(c)) return false;
  const row = [
    c.gclid ?? "",
    STAGES[stage],
    adsTime(c.at),
    "",
    "USD",
    c.enquiryId,
    sha256(c.email.trim().toLowerCase()),
    sha256(c.phoneE164.trim()),
    c.gbraid ?? "",
    c.wbraid ?? "",
    "", // uploaded_at: left empty, filled by the Google Ads upload script once sent
  ];
  await sheets(`/values/${encodeURIComponent(`${stage}!A1`)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
    method: "POST",
    body: JSON.stringify({ values: [row] }),
  });
  return true;
}
