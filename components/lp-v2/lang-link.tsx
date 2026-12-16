"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { counterpartPath, localeTag } from "@/lib/i18n";
import { track } from "@/lib/analytics";

/**
 * Same behaviour as the site's LanguageSwitch (soft navigation, keeps the
 * scroll position and the in-memory form answers), with the V2 demo styling.
 */
export function LangLink({ className, children }: { className?: string; children: ReactNode }) {
  const target = counterpartPath(usePathname());
  return (
    <Link
      href={target.href}
      hrefLang={localeTag[target.lang]}
      lang={localeTag[target.lang]}
      replace
      scroll={false}
      prefetch
      onClick={() => track({ name: "language_change", to: target.lang })}
      className={className}
    >
      {children}
    </Link>
  );
}
