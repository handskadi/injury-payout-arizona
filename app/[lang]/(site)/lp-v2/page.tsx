import { notFound } from "next/navigation";
import { lpCopy } from "@/content/lp-v2";
import { getDictionary } from "@/dictionaries";
import { hasLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import {
  Attorney,
  ClosingCta,
  Faqs,
  Footer,
  Header,
  Hero,
  HowItWorks,
  InjuryTypes,
  MobileBar,
  Reviews,
  Settlements,
  TrustBar,
} from "@/components/lp-v2/sections";
import { LP_PATH } from "@/components/lp-v2/ui";
import "./lp-v2.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/lp-v2">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return buildMetadata({
    lang,
    path: LP_PATH,
    title: lpCopy[lang].title,
    description: getDictionary(lang).meta.description,
    noindex: true,
  });
}

/**
 * Landing page V2 (/lp-v2, /es/lp-v2), built from the injury-payout-v2-demo
 * design. Every CTA is the site's ReviewButton (→ /form/1; injury cards
 * pre-select their answer) and every phone link the tracked CallLink.
 */
export default async function LandingV2({ params }: PageProps<"/[lang]/lp-v2">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <div className="lp2">
      <Header lang={lang} />
      <main id="main" tabIndex={-1}>
        <Hero lang={lang} />
        <TrustBar lang={lang} />
        <Settlements lang={lang} />
        <Reviews lang={lang} />
        <InjuryTypes lang={lang} />
        <HowItWorks lang={lang} />
        <Attorney lang={lang} />
        <Faqs lang={lang} />
        <ClosingCta lang={lang} />
      </main>
      <Footer lang={lang} />
      <MobileBar lang={lang} />
    </div>
  );
}
