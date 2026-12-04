import Script from "next/script";
import { ZUKO_SLUG } from "@/lib/zuko";

/**
 * Zuko tracking code as supplied (form view + session replay). Fixed ids, so it
 * runs once per page load, even when the visitor moves homepage → /form/2 → /form/3.
 */
export function ZukoForm() {
  return (
    <>
      <Script
        id="zuko-client"
        src="https://assets.zuko.io/js/v2/client.min.js"
        strategy="afterInteractive"
      />
      <Script id="zuko-view" strategy="afterInteractive">
        {`(function run(n){if(window.Zuko){Zuko.trackForm({target:document.body,slug:'${ZUKO_SLUG}'}).trackEvent(Zuko.FORM_VIEW_EVENT);}else if(n<50){setTimeout(function(){run(n+1)},200);}})(0);`}
      </Script>
      <Script id="zuko-replay" src="https://assets.zuko.io/replay/v1/record.min.js" strategy="afterInteractive" />
      <Script id="zuko-replay-start" strategy="afterInteractive">
        {`(function run(n){if(window.ZukoReplay){ZukoReplay.recordForm({slug:'${ZUKO_SLUG}'});}else if(n<50){setTimeout(function(){run(n+1)},200);}})(0);`}
      </Script>
    </>
  );
}
