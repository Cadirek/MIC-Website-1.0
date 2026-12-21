import { Link } from "@/components/link";

import type { Faq } from "@/content/types";
import { phrases, Thai } from "@/lib/thai";
import { Icon } from "./icon";

/** List with a check mark in front of each line. */
export function Ticks({ items }: { items: string[] }) {
  return (
    <Thai>
      <ul className="ticks">
        {items.map((item) => (
          <li key={item}>
            <span className="ck">
              <Icon name="check" />
            </span>
            <span>{phrases(item)}</span>
          </li>
        ))}
      </ul>
    </Thai>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <Thai>
      {items.map(({ question, answer, link }) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>
            {answer}
            {link && (
              <>
                {" "}
                <Link className="tl" href={link.href}>
                  {link.text}
                </Link>
              </>
            )}
          </p>
        </details>
      ))}
    </Thai>
  );
}

/** Numbered steps: what happens after a form is sent. */
export function MiniSteps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <Thai>
      <ol className="mini">
        {items.map(({ title, text }) => (
          <li key={title}>
            <b>{title}</b>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </Thai>
  );
}

/** Rounded choices. "radio" allows one answer, "checkbox" allows several. */
export function Chips({
  name,
  options,
  type = "radio",
}: {
  name: string;
  options: string[];
  type?: "radio" | "checkbox";
}) {
  return (
    <div className="chs">
      {options.map((option) => (
        <label className="ch" key={option}>
          <input type={type} name={name} value={option} />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}
