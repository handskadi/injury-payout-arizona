import type { LeadRow } from "./sink";

/**
 * Alert Communications (Whyte Law's intake call centre) — POST /leads.
 * Spec: "API Sheet for Injury Payout (Whyte Law).docx" (Josh, 2 Dec 2026).
 * Required: FirstName, Cellphone, CaseType "Unknown", Source exactly as
 * configured at Alert ("Website Forms"). A FirstName of "test" is a dry run:
 * success, but no lead is created.
 */
export const alertConfigured = () => !!(process.env.ALERT_API_URL && process.env.ALERT_API_TOKEN);

const STATES: Record<string, string> = {
  alabama: "AL", alaska: "AK", arizona: "AZ", arkansas: "AR", california: "CA", colorado: "CO", connecticut: "CT",
  delaware: "DE", "district of columbia": "DC", florida: "FL", georgia: "GA", hawaii: "HI", idaho: "ID", illinois: "IL",
  indiana: "IN", iowa: "IA", kansas: "KS", kentucky: "KY", louisiana: "LA", maine: "ME", maryland: "MD",
  massachusetts: "MA", michigan: "MI", minnesota: "MN", mississippi: "MS", missouri: "MO", montana: "MT", nebraska: "NE",
  nevada: "NV", "new hampshire": "NH", "new jersey": "NJ", "new mexico": "NM", "new york": "NY", "north carolina": "NC",
  "north dakota": "ND", ohio: "OH", oklahoma: "OK", oregon: "OR", pennsylvania: "PA", "rhode island": "RI",
  "south carolina": "SC", "south dakota": "SD", tennessee: "TN", texas: "TX", utah: "UT", vermont: "VT", virginia: "VA",
  washington: "WA", "west virginia": "WV", wisconsin: "WI", wyoming: "WY", "puerto rico": "PR", guam: "GU",
  "virgin islands": "VI", "american samoa": "AS", "northern mariana islands": "MP",
};
const CODES = new Set(Object.values(STATES));

/** "Arizona" / "az" → "AZ"; anything unrecognised is left out. */
export function stateCode(state: string | null): string | undefined {
  if (!state) return undefined;
  const s = state.trim();
  if (CODES.has(s.toUpperCase())) return s.toUpperCase();
  return STATES[s.toLowerCase()];
}

/** +16025551234 → 602-555-1234 (the format in Alert's example). */
function cellphone(e164: string): string {
  const d = e164.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : e164;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export type AlertResult = { ok: boolean; leadId: string | null; message: string };

export async function sendToAlert(lead: LeadRow, injuryLabel: string, website: string | null): Promise<AlertResult> {
  const when = lead.incident_date_unknown
    ? "Not sure"
    : lead.incident_month && lead.incident_year
      ? `${MONTHS[lead.incident_month - 1]} ${lead.incident_year}`
      : "Not given";
  const summary = [
    `Injury: ${injuryLabel}`,
    `When: ${when}`,
    lead.description ? `Notes: ${lead.description}` : null,
    `Preferred language: ${lead.preferred_language === "es" ? "Spanish" : "English"}`,
    `Injury Payout inquiry ${lead.enquiry_id}`,
  ]
    .filter(Boolean)
    .join(" | ");

  const body = {
    Source: process.env.ALERT_SOURCE || "Website Forms",
    CaseType: "Unknown",
    FirstName: lead.first_name,
    LastName: lead.last_name,
    Email: lead.email,
    Cellphone: cellphone(lead.phone_e164),
    Address: lead.street_address ?? undefined,
    City: lead.city ?? undefined,
    State: stateCode(lead.state),
    Zip: lead.zip,
    Summary: summary,
    CustomerContactID: lead.enquiry_id,
    CustomJson: {
      InjuryType: injuryLabel,
      IncidentDate: when,
      PreferredLanguage: lead.preferred_language === "es" ? "Spanish" : "English",
      Website: website ?? undefined,
    },
  };

  try {
    const res = await fetch(process.env.ALERT_API_URL!, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${process.env.ALERT_API_TOKEN}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
    const text = await res.text();
    let data: { message?: string; leadId?: number | string } = {};
    try {
      data = JSON.parse(text);
    } catch {
      /* non-JSON error page */
    }
    return {
      ok: res.ok,
      leadId: data.leadId != null ? String(data.leadId) : null,
      message: (data.message ?? text ?? `HTTP ${res.status}`).slice(0, 500),
    };
  } catch (error) {
    return { ok: false, leadId: null, message: (error as Error).message.slice(0, 500) };
  }
}
