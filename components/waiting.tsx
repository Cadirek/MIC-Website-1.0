"use client";

import type { ReactNode } from "react";
import { useSay } from "./lang";

/** Marks a fact that MIC still has to supply. Google leaves it out of the text under a search result. */
export function Waiting({ children }: { children?: ReactNode }) {
  const t = useSay();
  return (
    <span className="wait" data-nosnippet="">
      {children ?? t("รอใส่", "To be added")}
    </span>
  );
}
