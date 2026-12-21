import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Sans, IBM_Plex_Sans_Thai } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header, MobileBar } from "@/components/header";
import { Reveal } from "@/components/reveal";
import { Messages } from "@/components/soon";
import { COMPANY, DRAFT } from "@/content/company";
import { LangProvider } from "@/components/lang";
import { say, type Lang } from "@/lib/lang";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

/* No stand-in font for Latin: it must not be used for Thai letters before the Thai font is. */
const latin = IBM_Plex_Sans({
  variable: "--font-latin",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  adjustFontFallback: false,
});
const eyebrow = IBM_Plex_Sans({
  variable: "--font-eyebrow",
  weight: "300",
  style: "italic",
  subsets: ["latin"],
  adjustFontFallback: false,
});
const thai = IBM_Plex_Sans_Thai({
  variable: "--font-thai",
  weight: ["400", "500", "600", "700"],
  subsets: ["thai"],
});

export const siteMeta = (lang: Lang): Metadata => {
  const t = say(lang);
  return {
    metadataBase: new URL(COMPANY.site),
    title: {
      default: `${COMPANY.name} · ${t("บริการ Outsource และจัดงานอีเวนต์", "Outsourcing and Event Services")}`,
      template: `%s · ${COMPANY.name}`,
    },
    description: t(
      "บริการพนักงาน Outsource บริหารกระบวนการธุรกิจ และจัดงานอีเวนต์การตลาด ครบในบริษัทเดียว",
      "Outsourced staff, business process management and marketing events, all from one company",
    ),
    robots: DRAFT ? { index: false, follow: false } : undefined,
  };
};

/** The frame around every page. Used by the two layouts: app/(site) for Thai and app/en for English. */
export function SiteLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${latin.variable} ${eyebrow.variable} ${thai.variable}`}
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Runs before the first paint, so a visitor who chose dark mode never sees a light flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <LangProvider lang={lang}>
          <Header />
          <main>{children}</main>
          <Footer lang={lang} />
          <MobileBar />
          <Messages />
          <Reveal />
        </LangProvider>
      </body>
    </html>
  );
}
