/**
 * Zuko form analytics, "Injury Payout (/form)" form (slug from Josh's Zuko
 * account, 4 Dec 2026). One Zuko form covers the whole funnel: step 1 on the
 * homepage hero or /form/1, then /form/2, /form/3. The form-view event and
 * session replay load on the homepage and the form pages (components/client/
 * zuko-form.tsx); the completion event fires once a lead is really stored.
 */
export const ZUKO_SLUG = "ff2c097b26a8cbfe";

declare global {
  interface Window {
    Zuko?: {
      trackForm: (opts: { target?: HTMLElement; slug: string }) => { trackEvent: (event: string) => void };
      COMPLETION_EVENT: string;
      FORM_VIEW_EVENT: string;
    };
    ZukoReplay?: { recordForm: (opts: { slug: string }) => void };
  }
}

export function trackZukoCompletion() {
  if (typeof window === "undefined") return;
  try {
    window.Zuko?.trackForm({ slug: ZUKO_SLUG }).trackEvent(window.Zuko.COMPLETION_EVENT);
  } catch {
    /* analytics must never break the thank-you step */
  }
}
