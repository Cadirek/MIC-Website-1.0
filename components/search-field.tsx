"use client";

import { useRef } from "react";
import { Icon } from "./icon";
import { useSay } from "./lang";

type Props = { label: string; hint: string; value: string; onChange: (value: string) => void };

/** A rounded keyword box with a button that clears it (careers and articles pages). */
export function SearchField({ label, hint, value, onChange }: Props) {
  const t = useSay();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="sfield">
      <Icon name="search" />
      <input
        ref={input}
        type="search"
        aria-label={label}
        placeholder={hint}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label={t("ล้างคำค้นหา", "Clear the search")}
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
        >
          <Icon name="x" />
        </button>
      )}
    </div>
  );
}
