"use client";

import { useSay } from "@/components/lang";

import { Link } from "@/components/link";
import { goals } from "@/content/home";
import { UNIT_CHIP, unitLabel } from "@/content/types";
import { phrases, Thai } from "@/lib/thai";
import { Icon } from "./icon";
import { showMessage } from "./soon";

/** Each tile fills in the contact form further down the home page. */
export function GoalTiles() {
  const t = useSay();
  return (
    <Thai>
      <div className="tiles">
        {goals(t).map(({ unit, title, text }) => (
          <Link
            className="tile glass lift"
            key={title}
            href={{ pathname: "/", query: { service: unit, topic: title }, hash: "contact" }}
            onClick={() =>
              showMessage(
                t(`เลือก "${title}" แล้ว กรอกข้อมูลติดต่อได้เลย`, `“${title}” selected. Now add your contact details.`),
              )
            }
          >
            <span className={`chip ${UNIT_CHIP[unit]}`}>{unitLabel(t)[unit]}</span>
            <b>{title}</b>
            <span className="d">{phrases(text)}</span>
            <span className="go">
              <Icon name="arrow" />
            </span>
          </Link>
        ))}
      </div>
    </Thai>
  );
}
