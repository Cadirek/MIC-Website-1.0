import A0, { headings as h0 } from "./outsource-5";
import A1, { headings as h1 } from "./launch-checklist";
import A2, { headings as h2 } from "./roadshow-popup";
import A3, { headings as h3 } from "./lucky-draw";

/* Add new articles here and in content/posts.ts, with the same id. */
export const ARTICLES = {
  "outsource-5": { Body: A0, headings: h0 },
  "launch-checklist": { Body: A1, headings: h1 },
  "roadshow-popup": { Body: A2, headings: h2 },
  "lucky-draw": { Body: A3, headings: h3 },
};

export type ArticleId = keyof typeof ARTICLES;
