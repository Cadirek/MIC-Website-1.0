import type { Say } from "@/lib/lang";

/* In the texts, [วงเล็บเหลี่ยม] keeps a phrase on one line. It is not shown on the page. */
export type Unit = "outsourcing" | "events" | "both";

export const unitLabel = (t: Say): Record<Unit, string> => ({
  outsourcing: "Outsourcing",
  events: "Events",
  both: t("ทั้งสองบริการ", "Both services"),
});

export const UNIT_CHIP: Record<Unit, string> = {
  outsourcing: "c-out",
  events: "c-ev",
  both: "c-both",
};

export type Faq = {
  question: string;
  answer: string;
  link?: { text: string; href: string };
};
