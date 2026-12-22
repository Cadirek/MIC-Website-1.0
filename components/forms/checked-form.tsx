"use client";

import { useLang, useSay } from "@/components/lang";
import { COMPANY } from "@/content/company";

import { useState, type FormEvent, type ReactNode } from "react";
import { BRIEF_KEY } from "./fill-from-link";

type Props = {
  /** Which form this is. The fields of each one are listed in worker/index.ts. */
  form: "contact" | "job" | "crew";
  /** Shown when the consent box is not ticked. */
  consent: string;
  /** Shown after the form has been sent. */
  done: string;
  children: ReactNode;
};

const needed = (form: HTMLFormElement) => [...form.querySelectorAll<HTMLInputElement>("[required]")];

/** The answers as the visitor sees them: the text of a chosen option, not its code. */
const answers = (form: HTMLFormElement) => {
  const data = new FormData(form);
  form.querySelectorAll("select").forEach((select) => data.set(select.name, select.selectedOptions[0]?.text ?? ""));
  return data;
};

/** Names the missing fields, asks for consent, then sends the answers to worker/index.ts, which emails them. */
export function CheckedForm({ form: name, consent, done, children }: Props) {
  const lang = useLang();
  const t = useSay();
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const problem = (error?: string) => {
    if (error === "file-size")
      return t("ไฟล์ใหญ่เกิน 5 MB กรุณาเลือกไฟล์ที่เล็กลง", "The file is over 5 MB. Please choose a smaller one.");
    if (error === "file-type")
      return t("ใช้ได้เฉพาะไฟล์ PDF, Word, JPG หรือ PNG", "Please use a PDF, Word, JPG or PNG file.");
    if (error === "busy")
      return t("ส่งหลายครั้งเกินไป กรุณารอ 1 นาทีแล้วลองใหม่", "Too many tries. Please wait a minute and try again.");
    return t(
      `ส่งไม่สำเร็จ ข้อมูลยังอยู่ในฟอร์ม ลองอีกครั้งหรือโทร ${COMPANY.phone}`,
      `This was not sent. Your answers are still here. Please try again or call ${COMPANY.phone}.`,
    );
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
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

    setSending(true);
    setMessage(t("กำลังส่ง…", "Sending…"));
    const data = answers(form);
    data.set("form", name);
    data.set("lang", lang);
    try {
      const response = await fetch("/api/form", { method: "POST", body: data });
      const result: { ok?: boolean; error?: string } = await response.json();
      if (result.ok) {
        form.reset();
        if (name === "contact") sessionStorage.removeItem(BRIEF_KEY);
      }
      setMessage(result.ok ? done : problem(result.error));
    } catch {
      setMessage(problem());
    } finally {
      setSending(false);
    }
  };

  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const field = event.target as HTMLInputElement;
    if (field.value) field.removeAttribute("aria-invalid");
  };

  return (
    <form className="f" noValidate aria-busy={sending} onSubmit={onSubmit} onInput={onInput}>
      {children}
      <input name="mic_check" type="text" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="fm" role="status">
        {message}
      </p>
    </form>
  );
}
