"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { useHash } from "@/lib/use-hash";

export const BRIEF_KEY = "mic-brief";

const setField = (form: HTMLFormElement, name: string, value: string) => {
  const field = form.elements.namedItem(name);
  if (!field || !("value" in field)) return;
  const options = field instanceof HTMLSelectElement ? [...field.options].map((option) => option.value) : null;
  if (options && !options.includes(value)) return;
  field.value = value;
};

type Props = { names: string[]; brief?: boolean; hash?: string };

function Fill({ names, brief, hash: hashField }: Props) {
  const params = useSearchParams();
  const { key, hash } = useHash();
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
  useEffect(() => {
    const form = spot.current?.closest("form");
    if (form && hashField) setField(form, hashField, hash);
  }, [key, hash, hashField]);
  return <span ref={spot} hidden />;
}

/**
 * Put inside a form to fill fields from the address, e.g. /contact?service=events&topic=...
 * "hash" names a field that takes the part after "#", e.g. /careers#customer-service.
 * "brief" also brings the answers from the event brief, which stay in this browser and out of the address.
 */
export function FillFromLink(props: Props) {
  return (
    <Suspense>
      <Fill {...props} />
    </Suspense>
  );
}
