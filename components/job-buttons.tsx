"use client";

import { useState } from "react";
import { useSavedJobs } from "@/lib/saved-jobs";
import { Icon } from "./icon";
import { useSay } from "./lang";

export function SaveButton({ id }: { id: string }) {
  const t = useSay();
  const { saved, toggle } = useSavedJobs();
  return (
    <button className="btn b-glass jsave" type="button" aria-pressed={saved.includes(id)} onClick={() => toggle(id)}>
      <Icon name="save" />
      {t("บันทึก", "Save")}
    </button>
  );
}

export function ShareButton({ id, title }: { id: string; title: string }) {
  const t = useSay();
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${location.origin}${location.pathname}#${id}`;
    try {
      if (navigator.share) return await navigator.share({ title, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // The visitor closed the share window, or the browser does not allow copying.
    }
  };
  return (
    <>
      <button className="btn b-glass" type="button" aria-label={t("แชร์งานนี้", "Share this job")} onClick={share}>
        <Icon name="share" />
      </button>
      <span className="jcopied" role="status">
        {copied && t("คัดลอกลิงก์แล้ว", "Link copied")}
      </span>
    </>
  );
}
