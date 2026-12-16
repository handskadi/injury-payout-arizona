import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { lpCopy } from "@/content/lp-v2";
import { phone } from "@/content/site";
import type { CtaSource } from "@/lib/analytics";
import { fmt } from "@/lib/format";
import { localePath, type Locale } from "@/lib/i18n";
import { CallLink } from "@/components/client/call-link";
import { ReviewButton } from "@/components/client/review-button";
import { Icon } from "./icon";
import { LangLink } from "./lang-link";

export const LP_PATH = "/lp-v2";

/** Opens the site's case review at /form/1, like every review CTA on the site. */
export function StartButton({
  lang,
  source,
  className = "cta",
  children,
}: {
  lang: Locale;
  source: CtaSource;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <ReviewButton lang={lang} source={source} className={className}>
      {children ?? lpCopy[lang].startFree}
    </ReviewButton>
  );
}

/** Tracked phone link; `location` is reported with call_cta_clicked. */
export function CallButton({ lang, location, className }: { lang: Locale; location: string; className?: string }) {
  return (
    <CallLink
      location={location}
      className={className ? `number ${className}` : "number"}
      ariaLabel={fmt(lpCopy[lang].callLabel, { phone: phone.display })}
    >
      <Icon name="phone" />
      <span>{phone.display}</span>
    </CallLink>
  );
}

export function LangButton({ lang }: { lang: Locale }) {
  return (
    <LangLink className="lang">
      <Icon name="globe" />
      {lpCopy[lang].langName}
    </LangLink>
  );
}

/** Wordmark linking to the top of this landing page. */
export function Logo({ lang, tone = "primary" }: { lang: Locale; tone?: "primary" | "white" }) {
  return (
    <Link href={localePath(lang, LP_PATH)} className="logo">
      <Image
        src={`/brand/injury-payout-wordmark-${tone}.svg`}
        width={873}
        height={135}
        alt="Injury Payout"
        priority={tone === "primary"}
        unoptimized
      />
    </Link>
  );
}

/** Section eyebrow: short rule + uppercase label. */
export function Kicker({ children }: { children: ReactNode }) {
  return <div className="kicker">{children}</div>;
}
