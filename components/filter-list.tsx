"use client";

import { useSay } from "@/components/lang";

import { useState, type ReactNode } from "react";

type Item = { id: string; kind: string; card: ReactNode; featured?: ReactNode };

function FilterBar({
  kinds,
  kind,
  onPick,
  label,
}: {
  kinds: string[];
  kind: string;
  onPick: (kind: string) => void;
  label: string;
}) {
  const t = useSay();
  return (
    <div className="filters" role="group" aria-label={label}>
      {["", ...kinds].map((name) => (
        <button type="button" key={name} aria-pressed={kind === name} onClick={() => onPick(name)}>
          {name || t("ทั้งหมด", "All")}
        </button>
      ))}
    </div>
  );
}

const useKinds = (items: Item[]) => {
  const [kind, setKind] = useState("");
  return {
    kind,
    setKind,
    kinds: [...new Set(items.map((item) => item.kind))],
    shown: items.filter((item) => !kind || item.kind === kind),
  };
};

const Cards = ({ items }: { items: Item[] }) => items.map((item) => <Keyed key={item.id}>{item.card}</Keyed>);
const Keyed = ({ children }: { children: ReactNode }) => children;

/** Filter buttons beside a heading, with the cards below (home page). */
export function WorksWithHeading({ heading, items, kinds }: { heading: ReactNode; items: Item[]; kinds: string[] }) {
  const t = useSay();
  const { kind, setKind, shown } = useKinds(items);
  return (
    <>
      <div className="wh">
        {heading}
        <FilterBar kinds={kinds} kind={kind} onPick={setKind} label={t("กรองผลงานตามประเภท", "Filter work by type")} />
      </div>
      <div className="works">
        <Cards items={shown} />
      </div>
    </>
  );
}

/** Page header with filter buttons, then a grid whose first card is larger (works page). */
export function WorksPage({ header, items, kinds }: { header: ReactNode; items: Item[]; kinds: string[] }) {
  const t = useSay();
  const { kind, setKind, shown } = useKinds(items);
  return (
    <>
      <section className="ph cen filtered">
        <div className="wrap">
          {header}
          <FilterBar
            kinds={kinds}
            kind={kind}
            onPick={setKind}
            label={t("กรองผลงานตามประเภท", "Filter work by type")}
          />
        </div>
      </section>
      <section className="sec flush">
        <div className="wrap">
          <div className={kind ? "wgrid" : "wgrid all"}>
            <Cards items={shown} />
          </div>
        </div>
      </section>
    </>
  );
}

/** Page header with filter buttons, one large article and the rest as cards (articles page). */
export function PostsPage({ header, items }: { header: ReactNode; items: Item[] }) {
  const t = useSay();
  const { kind, setKind, kinds, shown } = useKinds(items);
  const [first, ...rest] = shown;
  return (
    <>
      <section className="ph cen filtered">
        <div className="wrap">
          {header}
          <FilterBar
            kinds={kinds}
            kind={kind}
            onPick={setKind}
            label={t("กรองบทความตามหมวด", "Filter articles by topic")}
          />
        </div>
      </section>
      <section className="sec flush">
        <div className="wrap">
          {first?.featured}
          <div className="plist" id="i-list">
            <Cards items={rest} />
          </div>
        </div>
      </section>
    </>
  );
}
