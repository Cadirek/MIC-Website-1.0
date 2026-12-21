"use client";

import { useSay } from "@/components/lang";

import { useState, type ReactNode } from "react";

/** One line of the launch checklist. */
export function Check({ children }: { children: ReactNode }) {
  return (
    <li>
      <label>
        <input type="checkbox" />
        <span>{children}</span>
      </label>
    </li>
  );
}

/** Wraps the checklist and counts the ticked lines. */
export function Checklist({ total, children }: { total: number; children: ReactNode }) {
  const t = useSay();
  const [done, setDone] = useState(0);
  return (
    <div
      className="prose"
      onChange={(event) => setDone(event.currentTarget.querySelectorAll(".ckl input:checked").length)}
    >
      <div className="prg" role="status">
        <span>
          {done === total
            ? t("ครบทุกข้อแล้ว พร้อมจัดงาน", "All done. You are ready for the event.")
            : t(`เสร็จแล้ว ${done} จาก ${total} ข้อ`, `${done} of ${total} done`)}
        </span>
        <div>
          <i style={{ width: `${(done / total) * 100}%` }} />
        </div>
      </div>
      {children}
    </div>
  );
}

const toNumber = (text: string) => Number(text.replace(/[^\d.]/g, "")) || 0;
const money = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: value < 100 ? 2 : 0 });
const perPerson = ({ budget, people }: { budget: string; people: string }) =>
  toNumber(people) ? toNumber(budget) / toNumber(people) : 0;

/** Compares the cost per person of a roadshow and a pop-up. */
export function CostCalculator() {
  const t = useSay();
  const [roadshow, setRoadshow] = useState({ budget: "600,000", people: "6,000" });
  const [popup, setPopup] = useState({ budget: "900,000", people: "6,000" });
  const a = perPerson(roadshow);
  const b = perPerson(popup);
  const sides = [
    { name: "Roadshow", value: roadshow, set: setRoadshow, cost: a, other: b },
    { name: "Pop-up", value: popup, set: setPopup, cost: b, other: a },
  ];
  const verdict =
    !a || !b
      ? ""
      : Math.abs(a - b) < 0.005
        ? t(
            "ต้นทุนต่อคนเท่ากัน ให้ตัดสินจากเป้าหมายของงานแทน",
            "The cost per person is the same. Decide by the goal of the event instead.",
          )
        : t(
            `จากตัวเลขนี้ ${a < b ? "Roadshow" : "Pop-up"} ถูกกว่าคนละ ${money(Math.abs(a - b))} บาท`,
            `With these numbers, ${a < b ? "the roadshow" : "the pop-up"} costs ${money(Math.abs(a - b))} baht less per person`,
          );

  return (
    <>
      <form className="calc" onSubmit={(event) => event.preventDefault()}>
        {sides.map(({ name, value, set, cost, other }) => {
          const field = (key: "budget" | "people", label: string) => (
            <label>
              {label}
              <input
                type="text"
                inputMode="numeric"
                value={value[key]}
                onChange={(event) => set({ ...value, [key]: event.target.value })}
                onBlur={() =>
                  toNumber(value[key]) && set({ ...value, [key]: toNumber(value[key]).toLocaleString("en-US") })
                }
              />
            </label>
          );
          return (
            <fieldset key={name} className={cost && other && cost < other ? "win" : undefined}>
              <legend>{name}</legend>
              {field("budget", t("งบทั้งหมด (บาท)", "Total budget (baht)"))}
              {field("people", t("คนที่ได้ลองสินค้า", "People who try the product"))}
              <output>
                {cost ? (
                  <>
                    {t("ต้นทุนต่อคน", "Cost per person")}
                    <b>
                      {money(cost)} {t("บาท", "baht")}
                    </b>
                  </>
                ) : (
                  t("ใส่ตัวเลขทั้งสองช่อง", "Fill in both numbers")
                )}
              </output>
            </fieldset>
          );
        })}
      </form>
      <p className="verdict" role="status">
        {verdict}
      </p>
    </>
  );
}
