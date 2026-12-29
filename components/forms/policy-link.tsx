"use client";

import { Link } from "@/components/link";
import { useSay } from "@/components/lang";

/** Opens the privacy policy in a new tab, so the answers in the form are not lost. */
export function PolicyLink() {
  const t = useSay();
  return (
    <Link className="nw" href="/privacy" target="_blank">
      {t("นโยบายความเป็นส่วนตัว", "privacy policy")}
    </Link>
  );
}
