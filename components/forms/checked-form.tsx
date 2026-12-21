"use client";

import { useSay } from "@/components/lang";

import { useState, type FormEvent, type ReactNode } from "react";

type Props = {
  /** Shown when the consent box is not ticked. */
  consent: string;
  /** Shown after the form passes every check. */
  done: string;
  children: ReactNode;
};

const needed = (form: HTMLFormElement) => [...form.querySelectorAll<HTMLInputElement>("[required]")];

/**
 * Names the missing fields, then asks for consent.
 * NOTHING IS SENT YET: connect the database and email where marked below.
 */
export function CheckedForm({ consent, done, children }: Props) {
  const t = useSay();
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const missing = needed(form).filter((field) => !field.value.trim());
    needed(form).forEach((field) => field.setAttribute("aria-invalid", String(missing.includes(field))));
    if (missing.length) {
      setMessage(
        t(
          `กรุณากรอก${missing.map((field) => field.dataset.n).join("และ")}`,
          `Please enter ${missing.map((field) => field.dataset.n).join(" and ")}`,
        ),
      );
      missing[0].focus();
      return;
    }
    if (!form.querySelector<HTMLInputElement>("[name=consent]")?.checked) {
      setMessage(consent);
      return;
    }
    // TODO: send new FormData(form) to a Server Action that checks it again, saves it and emails the team.
    setMessage(done);
  };

  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const field = event.target as HTMLInputElement;
    if (field.value) field.removeAttribute("aria-invalid");
  };

  return (
    <form className="f" noValidate onSubmit={onSubmit} onInput={onInput}>
      {children}
      <p className="fm" role="status">
        {message}
      </p>
    </form>
  );
}
