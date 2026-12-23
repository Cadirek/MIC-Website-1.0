import type { Say } from "./lang";

/** First and last day of an event as year-month-day, e.g. ["2026-12-17", "2026-12-21"]. One day only: ["2026-12-18"]. */
export type EventDays = readonly [first: string, last?: string];

/** "17–21 ธันวาคม 2569" or "17–21 December 2026". The parts both days share are written once. */
export function eventDate(t: Say, [first, last = first]: EventDays) {
  const [from, to] = [first, last].map((day) => {
    const date = new Date(`${day}T00:00:00Z`);
    const month = date.toLocaleDateString(t("th-TH", "en-GB"), { month: "long", timeZone: "UTC" });
    const year = date.getUTCFullYear() + t(543, 0);
    return { day: `${date.getUTCDate()}`, month: `${month}`, year: `${year}` };
  });
  const end = `${to.day} ${to.month} ${to.year}`;
  if (first === last) return end;
  if (from.year !== to.year) return `${from.day} ${from.month} ${from.year} – ${end}`;
  return from.month === to.month ? `${from.day}–${end}` : `${from.day} ${from.month} – ${end}`;
}

/** For sorting: the event that ended last comes first, then the one that started last. No days goes to the end. */
export const byNewest = (a?: EventDays, b?: EventDays) => {
  const key = (days?: EventDays) => (days ? `${days[1] ?? days[0]} ${days[0]}` : "");
  return key(b).localeCompare(key(a));
};
