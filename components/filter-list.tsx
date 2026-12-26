"use client";

import { useRef, useState, type ReactNode } from "react";
import { useSay } from "./lang";
import { SearchField } from "./search-field";

type Item = { id: string; kind: string; card: ReactNode };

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

const useKinds = <T extends Item>(items: T[]) => {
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

/** Page header with a search box and topic buttons, then equal cards. "text" is what the search looks through. */
export function PostsPage({ header, items }: { header: ReactNode; items: (Item & { text: string })[] }) {
  const t = useSay();
  const { kind, setKind, kinds, shown } = useKinds(items);
  const [words, setWords] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const found = shown.filter(({ text }) => text.toLowerCase().includes(words.trim().toLowerCase()));
  return (
    <>
      <section className="ph filtered">
        <div className="wrap">
          {header}
          <form
            className="finder"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              list.current?.scrollIntoView();
            }}
          >
            <SearchField
              label={t("ค้นหาบทความ", "Search articles")}
              hint={t("ชื่อบทความหรือเรื่องที่สนใจ", "Article title or topic")}
              value={words}
              onChange={setWords}
            />
            <button className="btn b-pri" type="submit">
              {t("ค้นหาบทความ", "Search articles")}
            </button>
          </form>
          <FilterBar
            kinds={kinds}
            kind={kind}
            onPick={setKind}
            label={t("กรองบทความตามหมวด", "Filter articles by topic")}
          />
          <p className="sr" role="status">
            {t(`พบ ${found.length} บทความ`, `${found.length} article${found.length === 1 ? "" : "s"} found`)}
          </p>
        </div>
      </section>
      <section className="sec flush">
        <div className="wrap" ref={list}>
          {found.length ? (
            <div className="ilist">
              <Cards items={found} />
            </div>
          ) : (
            <p className="none glass">
              {t(
                "ยังไม่มีบทความที่ตรงกับการค้นหา ลองใช้คำอื่นหรือเลือกหมวด “ทั้งหมด”",
                "No articles match your search. Try another word or choose “All”.",
              )}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
