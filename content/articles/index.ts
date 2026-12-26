import A0, { headings as h0 } from "./outsource-5";
import A1, { headings as h1 } from "./launch-checklist";
import A2, { headings as h2 } from "./roadshow-popup";
import A3, { headings as h3 } from "./lucky-draw";
import A4, { headings as h4 } from "./pc-ba-merchandiser";
import A5, { headings as h5 } from "./event-brief";
import A6, { headings as h6 } from "./measure-sales-team";
import A7, { headings as h7 } from "./festival-crew";
import A8, { headings as h8 } from "./compare-quotes";
import A9, { headings as h9 } from "./booth-design";
import A10, { headings as h10 } from "./train-sales-team";
import A11, { headings as h11 } from "./choose-mc";
import A12, { headings as h12 } from "./seasonal-staff";
import A13, { headings as h13 } from "./after-event-report";
import A14, { headings as h14 } from "./payroll-handover";
import A15, { headings as h15 } from "./product-sampling";
import A16, { headings as h16 } from "./keep-store-staff";
import A17, { headings as h17 } from "./company-party";

/* Add new articles here and in content/posts.ts, with the same id. */
export const ARTICLES = {
  "outsource-5": { Body: A0, headings: h0 },
  "launch-checklist": { Body: A1, headings: h1 },
  "roadshow-popup": { Body: A2, headings: h2 },
  "lucky-draw": { Body: A3, headings: h3 },
  "pc-ba-merchandiser": { Body: A4, headings: h4 },
  "event-brief": { Body: A5, headings: h5 },
  "measure-sales-team": { Body: A6, headings: h6 },
  "festival-crew": { Body: A7, headings: h7 },
  "compare-quotes": { Body: A8, headings: h8 },
  "booth-design": { Body: A9, headings: h9 },
  "train-sales-team": { Body: A10, headings: h10 },
  "choose-mc": { Body: A11, headings: h11 },
  "seasonal-staff": { Body: A12, headings: h12 },
  "after-event-report": { Body: A13, headings: h13 },
  "payroll-handover": { Body: A14, headings: h14 },
  "product-sampling": { Body: A15, headings: h15 },
  "keep-store-staff": { Body: A16, headings: h16 },
  "company-party": { Body: A17, headings: h17 },
};

export type ArticleId = keyof typeof ARTICLES;
