"use client";

import type { ReactNode } from "react";
import { useSay } from "./lang";

/** Marks a fact that MIC still has to supply. */
export function Waiting({ children }: { children?: ReactNode }) {
  const t = useSay();
  return <span className="wait">{children ?? t("รอใส่", "To be added")}</span>;
}
