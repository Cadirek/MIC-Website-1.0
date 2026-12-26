"use client";

import { useRef, useState, type ReactNode, type RefObject } from "react";
import { useHash } from "@/lib/use-hash";
import { useSay } from "./lang";
import { Link } from "./link";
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

const PER_PAGE = 9;

/**
 * Splits a list into pages of 9. The first page can show fewer.
 * The page is in the address (#page-2), so "back" returns to it.
 */
const usePages = <T,>(found: T[], first = PER_PAGE) => {
  const { key, hash } = useHash();
  // A new search or topic starts from page 1, until a page number is chosen again.
  const [restart, setRestart] = useState("");
  const pages = 1 + Math.ceil(Math.max(0, found.length - first) / PER_PAGE);
  const chosen = key === restart ? 1 : Number(hash.match(/^page-(\d+)$/)?.[1] ?? 1);
  const page = Math.max(1, Math.min(chosen, pages));
  const end = first + (page - 1) * PER_PAGE;
  return { page, pages, cards: found.slice(page > 1 ? end - PER_PAGE : 0, end), restart: () => setRestart(key) };
};

/** Page numbers under a list. Choosing one goes back to the top of the list. */
function Pager({
  path,
  page,
  pages,
  label,
  list,
}: {
  path: string;
  page: number;
  pages: number;
  label: string;
  list: RefObject<HTMLDivElement | null>;
}) {
  const t = useSay();
  if (pages < 2) return null;
  return (
    <nav className="filters pager" aria-label={label}>
      {Array.from({ length: pages }, (_, i) => (
        <Link
          href={`${path}#page-${i + 1}`}
          scroll={false}
          key={i}
          aria-label={t(`หน้า ${i + 1}`, `Page ${i + 1}`)}
          aria-current={i + 1 === page ? "page" : undefined}
          onClick={() => list.current?.scrollIntoView()}
        >
          {i + 1}
        </Link>
      ))}
    </nav>
  );
}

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

/**
 * Page header with filter buttons, then the cards (works page).
 * With all types shown, page 1 has 6 works and the first card is larger. Every other page has 9 equal cards.
 */
export function WorksPage({ header, items, kinds }: { header: ReactNode; items: Item[]; kinds: string[] }) {
  const t = useSay();
  const { kind, setKind, shown } = useKinds(items);
  const { page, pages, cards, restart } = usePages(shown, kind ? PER_PAGE : 6);
  const list = useRef<HTMLDivElement>(null);
  return (
    <>
      <section className="ph cen filtered trim">
        <div className="wrap">
          {header}
          <FilterBar
            kinds={kinds}
            kind={kind}
            onPick={(next) => {
              setKind(next);
              restart();
            }}
            label={t("กรองผลงานตามประเภท", "Filter work by type")}
          />
        </div>
      </section>
      <section className="sec flush">
        <div className="wrap" ref={list}>
          <div className={kind || page > 1 ? "wgrid" : "wgrid all"}>
            <Cards items={cards} />
          </div>
          <Pager path="/works" page={page} pages={pages} label={t("หน้าของผลงาน", "Work pages")} list={list} />
        </div>
      </section>
    </>
  );
}

/**
 * Page title on the left, search box and topic buttons on the right, then equal cards, 9 on a page.
 * "text" is what the search looks through.
 */
export function PostsPage({ header, items }: { header: ReactNode; items: (Item & { text: string })[] }) {
  const t = useSay();
  const { kind, setKind, kinds, shown } = useKinds(items);
  const [words, setWords] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const found = shown.filter(({ text }) => text.toLowerCase().includes(words.trim().toLowerCase()));
  const { page, pages, cards, restart } = usePages(found);
  return (
    <>
      <section className="ph filtered trim">
        <div className="wrap">
          <div>{header}</div>
          <div>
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
                onChange={(next) => {
                  setWords(next);
                  restart();
                }}
              />
              <button className="btn b-pri" type="submit">
                {t("ค้นหาบทความ", "Search articles")}
              </button>
            </form>
            <FilterBar
              kinds={kinds}
              kind={kind}
              onPick={(next) => {
                setKind(next);
                restart();
              }}
              label={t("กรองบทความตามหมวด", "Filter articles by topic")}
            />
            <p className="sr" role="status">
              {t(`พบ ${found.length} บทความ`, `${found.length} article${found.length === 1 ? "" : "s"} found`)}
            </p>
          </div>
        </div>
      </section>
      <section className="sec flush">
        <div className="wrap" ref={list}>
          {found.length ? (
            <div className="ilist">
              <Cards items={cards} />
            </div>
          ) : (
            <p className="none glass">
              {t(
                "ยังไม่มีบทความที่ตรงกับการค้นหา ลองใช้คำอื่นหรือเลือกหมวด “ทั้งหมด”",
                "No articles match your search. Try another word or choose “All”.",
              )}
            </p>
          )}
          <Pager path="/insights" page={page} pages={pages} label={t("หน้าของบทความ", "Article pages")} list={list} />
        </div>
      </section>
    </>
  );
}
