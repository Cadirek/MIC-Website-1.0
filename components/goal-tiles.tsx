import { goals } from "@/content/home";
import { UNIT_CHIP, unitLabel } from "@/content/types";
import { say, type Lang } from "@/lib/lang";
import { phrases, Thai } from "@/lib/thai";
import { Icon } from "./icon";
import { MessageLink } from "./soon";

/** Each tile fills in the contact form further down the home page. */
export function GoalTiles({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="tiles">
        {goals(t).map(({ unit, title, text }) => (
          <MessageLink
            className="tile glass lift"
            key={title}
            href={{ pathname: "/", query: { service: unit, topic: title }, hash: "contact" }}
            message={t(`เลือก "${title}" แล้ว กรอกข้อมูลติดต่อได้เลย`, `“${title}” selected. Now add your contact details.`)}
          >
            <span className={`chip ${UNIT_CHIP[unit]}`}>{unitLabel(t)[unit]}</span>
            <b>{title}</b>
            <span className="d">{phrases(text)}</span>
            <span className="go">
              <Icon name="arrow" />
            </span>
          </MessageLink>
        ))}
      </div>
    </Thai>
  );
}
