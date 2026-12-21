import type { Metadata } from "next";
import { localPath, type Lang } from "./lang";

/** Title and description of a page, and the address of the same page in the other language for search engines. */
export const pageMeta = (
  lang: Lang,
  path: string,
  { title, description }: { title?: string; description?: string },
): Metadata => ({
  ...(title && { title }),
  ...(description && { description }),
  alternates: {
    canonical: localPath(lang, path),
    languages: { th: path, en: localPath("en", path), "x-default": path },
  },
});
