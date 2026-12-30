import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/company";

export const dynamic = "force-static";

/* Pages are kept out of search results with DRAFT in content/company.ts, not here. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${COMPANY.site}/sitemap.xml` };
}
