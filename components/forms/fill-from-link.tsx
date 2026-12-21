"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";

export const BRIEF_KEY = "mic-brief";

const setField = (form: HTMLFormElement, name: string, value: string) => {
  const field = form.elements.namedItem(name);
  if (!field || !("value" in field)) return;
  const options = field instanceof HTMLSelectElement ? [...field.options].map((option) => option.value) : null;
  if (options && !options.includes(value)) return;
  field.value = value;
};

function Fill({ names, brief }: { names: string[]; brief?: boolean }) {
  const params = useSearchParams();
  const spot = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const form = spot.current?.closest("form");
    if (!form) return;
    for (const name of names) {
      const value = params.get(name);
      if (value) setField(form, name, value);
    }
    if (brief && params.has("brief")) setField(form, "detail", sessionStorage.getItem(BRIEF_KEY) ?? "");
    form.dispatchEvent(new Event("input", { bubbles: true }));
  }, [params, names, brief]);
  return <span ref={spot} hidden />;
}

/**
 * Put inside a form to fill fields from the address, e.g. /contact?service=events&topic=...
 * "brief" also brings the answers from the event brief, which stay in this browser and out of the address.
 */
export function FillFromLink(props: { names: string[]; brief?: boolean }) {
  return (
    <Suspense>
      <Fill {...props} />
    </Suspense>
  );
}
