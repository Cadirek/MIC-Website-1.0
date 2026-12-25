"use client";

import { useEffect, useRef, useState } from "react";
import { useSay } from "@/components/lang";

/** Start date in the job form: right away, or a date the applicant picks. Both are sent as "start". */
export function StartWhen() {
  const t = useSay();
  const [later, setLater] = useState(false);
  const box = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    const form = box.current?.form;
    const clear = () => setLater(false);
    form?.addEventListener("reset", clear);
    return () => form?.removeEventListener("reset", clear);
  }, []);

  return (
    <fieldset className="full" ref={box}>
      <legend>{t("เริ่มงานได้เมื่อไร", "When can you start?")}</legend>
      <div className="chs">
        <label className="ch">
          <input type="radio" name="start" value={t("ทันที", "Immediately")} onChange={() => setLater(false)} />
          <span>{t("ทันที", "Immediately")}</span>
        </label>
        <label className="ch">
          <input type="radio" name="start" value="" onChange={() => setLater(true)} />
          <span>{t("เลือกวันที่", "Pick a date")}</span>
        </label>
        {later && <input name="start" type="date" aria-label={t("วันที่เริ่มงานได้", "Date you can start")} />}
      </div>
    </fieldset>
  );
}
