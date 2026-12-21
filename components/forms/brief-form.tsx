"use client";

import { localPath, type Say } from "@/lib/lang";

import { useLang, useSay } from "@/components/lang";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { briefQuestions } from "@/content/events";
import { Icon } from "../icon";
import { showMessage } from "../soon";
import { Chips } from "../ui";
import { BRIEF_KEY, FillFromLink } from "./fill-from-link";

const questions = (t: Say) => [
  ...briefQuestions(t).map(({ name, label }) => ({ name, label })),
  { name: "place", label: t("สถานที่", "Place") },
  { name: "goal", label: t("เป้าหมาย", "Goal") },
];
const FROM_LINK = ["type"];

/** Quick event brief. The answers move to the contact form, where the visitor adds a name and phone number. */
export function BriefForm() {
  const lang = useLang();
  const t = useSay();
  const lines = questions(t);
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const data = new FormData(event.currentTarget);
    setAnswers(Object.fromEntries(lines.map(({ name }) => [name, String(data.get(name) ?? "").trim()])));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const given = lines.filter(({ name }) => answers[name]);
    sessionStorage.setItem(BRIEF_KEY, given.map(({ name, label }) => `${label}: ${answers[name]}`).join("\n"));
    const address = new URLSearchParams({
      service: "events",
      topic: answers.type || t("งานอีเวนต์", "Event"),
      brief: "1",
    });
    router.push(localPath(lang, `/contact?${address}#form`));
    showMessage(
      given.length
        ? t(
            "ใส่ Brief ในฟอร์มแล้ว กรอกชื่อและเบอร์โทรได้เลย",
            "Your brief is in the form. Just add your name and phone number.",
          )
        : t(
            "ยังไม่ได้เลือกข้อมูล กรอกรายละเอียดในฟอร์มนี้ได้เลย",
            "Nothing was selected. You can fill in the details in this form.",
          ),
    );
  };

  return (
    <div className="bfw">
      <form className="bf glass" id="brief-form" onInput={onInput} onSubmit={onSubmit}>
        <FillFromLink names={FROM_LINK} />
        {briefQuestions(t).map(({ name, label, options }) => (
          <fieldset key={name}>
            <legend>{label}</legend>
            <Chips name={name} options={options} />
          </fieldset>
        ))}
        <div className="two-f">
          <label>
            {t("สถานที่หรือจังหวัด", "Venue or province")}
            <input name="place" type="text" placeholder={t("เช่น กรุงเทพฯ หรือเชียงใหม่", "e.g. Bangkok or Chiang Mai")} />
          </label>
          <label>
            {t("เป้าหมายของงาน", "Goal of the event")}
            <input
              name="goal"
              type="text"
              placeholder={t("เช่น ให้คนลองสินค้า 2,000 คน", "e.g. 2,000 people try the product")}
            />
          </label>
        </div>
      </form>
      <aside className="sumc on" aria-live="polite">
        <h3>{t("Brief ของคุณ", "Your brief")}</h3>
        <dl className="fx">
          {lines.map(({ name, label }) => (
            <div key={name}>
              <dt>{label}</dt>
              <dd className={answers[name] ? undefined : "no"}>
                {answers[name] || t("ยังไม่ได้เลือก", "Not selected yet")}
              </dd>
            </div>
          ))}
        </dl>
        <button className="btn b-pri" type="submit" form="brief-form">
          {t("ส่งต่อไปหน้าติดต่อ", "Continue to the contact form")}
          <Icon name="arrow" />
        </button>
      </aside>
    </div>
  );
}
