import type { Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { hasLocale, locales, localeTag } from "@/lib/i18n";

// The design preview's own font files: Inter (variable) and Barlow Semi Condensed ExtraBold.
const inter = localFont({
  src: "../fonts/inter-variable.woff",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});
const barlow = localFont({
  src: "../fonts/barlow-extra-bold.woff",
  weight: "800",
  variable: "--font-barlow",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#102B46",
  width: "device-width",
  initialScale: 1,
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={localeTag[lang]} className={`${inter.variable} ${barlow.variable}`}>
      <head>
        {/* Google Tag Manager GTM-W8MNZ5SG (snippet as supplied, 4 Dec 2026). */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W8MNZ5SG"></script>
        {/* Second container GTM-TFGMKHJ6 (added 4 Dec 2026; same snippet, dataLayer set up once below). */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TFGMKHJ6"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
          }}
        />
        {/* Microsoft Clarity znty3w9qqr (snippet as supplied, 4 Dec 2026). */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "znty3w9qqr");`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
