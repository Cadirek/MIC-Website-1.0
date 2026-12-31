import type { Metadata } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { Footer } from "@/components/footer";
import { Header, MobileBar } from "@/components/header";
import { jobLines } from "@/components/jobs";
import { Reveal } from "@/components/reveal";
import { Messages } from "@/components/soon";
import { COMPANY, DRAFT } from "@/content/company";
import { LangProvider } from "@/components/lang";
import { say, type Lang } from "@/lib/lang";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

/* Fonts the first screen needs. English pages show almost no Thai, so they fetch the Thai font only when they do. */
const FONTS = {
  th: ["plex-sans", "plex-sans-thai-400", "plex-sans-thai-500", "plex-sans-thai-600", "plex-sans-thai-700"],
  en: ["plex-sans"],
};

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
  for (const name of FONTS[lang])
    preload(`/fonts/${name}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang={lang} data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Runs before the first paint, so a visitor who chose dark mode never sees a light flash. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <LangProvider lang={lang}>
          <Header />
          <main>{children}</main>
          <Footer lang={lang} />
          <MobileBar jobs={jobLines(say(lang))} />
          <Messages />
          <Reveal />
        </LangProvider>
      </body>
    </html>
  );
}
