/*
 * The site has two languages. Thai is at /about, English at /en/about.
 * Every text is written once for each language, side by side: t("ไทย", "English").
 */
export const LANGS = ["th", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Say = <T>(th: T, en: T) => T;

/** Server components: const t = say(lang). Client components: const t = useSay(). */
export const say =
  (lang: Lang): Say =>
  (th, en) =>
    lang === "en" ? en : th;

/** Address of a page in a language: "/about" is "/en/about" in English. Leaves mailto:, https: and # alone. */
export const localPath = (lang: Lang, path: string) => {
  if (lang === "th" || !path.startsWith("/")) return path;
  return `/en${path.replace(/^\/(?=$|[?#])/, "")}`;
};

/** The same address without its language. */
export const plainPath = (pathname: string) => pathname.replace(/^\/en(?=\/|$)/, "") || "/";
