import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/company";
import { POST_IDS } from "@/content/posts";
import { WORK_IDS } from "@/content/works";
import { LANGS, localPath } from "@/lib/lang";

export const dynamic = "force-static";

/* A new article or work is added by itself. A new page in app/ has to be added here. */
const PATHS = [
  "/",
  "/outsourcing",
  "/events",
  "/works",
  "/insights",
  "/about",
  "/careers",
  "/contact",
  "/privacy",
  ...POST_IDS.map((id) => `/insights/${id}`),
  ...WORK_IDS.map((id) => `/works/${id}`),
];

/** The list of pages for search engines, in both languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) => LANGS.map((lang) => ({ url: COMPANY.site + localPath(lang, path) })));
}
