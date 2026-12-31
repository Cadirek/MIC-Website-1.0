"use client";

import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSavedJobs } from "@/lib/saved-jobs";
import { useHash } from "@/lib/use-hash";
import { Icon } from "./icon";
import { useSay } from "./lang";
import { Link } from "./link";
import { SearchField } from "./search-field";

/** What a position is found by. "text" is in small letters. */
type Listed = { id: string; text: string; area: string; type: string; salary: number; urgent: boolean };

type Find = { text: string; area: string[]; type: string[]; pay: number; urgent: boolean; saved: boolean };

/* No area or type means all of them. "pay" is the monthly pay the visitor hopes for, in baht. */
const EMPTY: Find = { text: "", area: [], type: [], pay: 0, urgent: false, saved: false };

const search = <T extends Listed>(all: T[], find: Find, bookmarks: string[] = []) =>
  all.filter(
    (job) =>
      job.text.includes(find.text.trim().toLowerCase()) &&
      (!find.area.length || find.area.includes(job.area)) &&
      (!find.type.length || find.type.includes(job.type)) &&
      job.salary >= find.pay &&
      (!find.urgent || job.urgent) &&
      (!find.saved || bookmarks.includes(job.id)),
  );

const choices = (all: Listed[], name: "area" | "type") => [...new Set(all.map((job) => job[name]))];

type FilterProps = { all: Listed[]; count: number; bookmarks: number; find: Find; onChange: (find: Find) => void };

/** The "Filters" button of the careers page, and the panel it opens from the left. */
function Filters({ all, count, bookmarks, find, onChange }: FilterProps) {
  const t = useSay();
  const panel = useRef<HTMLDialogElement>(null);
  const used = find.type.length + find.area.length + Number(find.urgent) + Number(find.saved);
  const close = () => panel.current?.close();
  const tick = (label: string, checked: boolean, change: Partial<Find>) => (
    <label key={label}>
      <input type="checkbox" checked={checked} onChange={() => onChange({ ...find, ...change })} />
      {label}
    </label>
  );
  const group = (name: "type" | "area") =>
    choices(all, name).map((value) => {
      const picked = find[name].includes(value);
      return tick(value, picked, {
        [name]: picked ? find[name].filter((one) => one !== value) : [...find[name], value],
      });
    });
  return (
    <>
      <button className="jopen" type="button" aria-haspopup="dialog" onClick={() => panel.current?.showModal()}>
        <Icon name="sliders" />
        {t("ตัวกรอง", "Filters")}
        {used > 0 && <span className="chip c-grad">{used}</span>}
      </button>
      <dialog
        className="jpanel"
        ref={panel}
        aria-label={t("ตัวกรอง", "Filters")}
        onClick={({ target }) => target === panel.current && close()}
      >
        <div>
          <p>
            <Icon name="sliders" />
            <b>{t("ตัวกรอง", "Filters")}</b>
            <button type="button" aria-label={t("ปิดตัวกรอง", "Close the filters")} onClick={close}>
              <Icon name="x" />
            </button>
          </p>
          <fieldset>
            <legend>{t("ประเภทของการจ้างงาน", "Employment type")}</legend>
            {group("type")}
          </fieldset>
          <fieldset>
            <legend>{t("พื้นที่ทำงาน", "Work area")}</legend>
            {group("area")}
          </fieldset>
          <fieldset>
            <legend>{t("แสดงเฉพาะ", "Show only")}</legend>
            {tick(t("รับสมัครด่วน", "Urgent"), find.urgent, { urgent: !find.urgent })}
            {tick(t(`งานที่บันทึกไว้ (${bookmarks})`, `Saved jobs (${bookmarks})`), find.saved, { saved: !find.saved })}
          </fieldset>
          <div>
            <button className="btn b-glass" type="button" onClick={() => onChange(EMPTY)}>
              {t("ล้างทั้งหมด", "Clear all")}
            </button>
            <button className="btn b-pri" type="button" onClick={close}>
              {t(`ดู ${count} ตำแหน่ง`, `Show ${count} position${count === 1 ? "" : "s"}`)}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

/** Search and short list on the home page. "none" is the text for when nothing is found. */
export function ShortList({ jobs, none }: { jobs: (Listed & { card: ReactNode })[]; none: ReactNode }) {
  const t = useSay();
  const [find, setFind] = useState(EMPTY);
  const found = search(jobs, find);
  return (
    <>
      <div className="search">
        <label>
          {t("ค้นหาตำแหน่ง", "Search positions")}
          <input
            type="search"
            placeholder={t("พิมพ์ชื่อตำแหน่ง", "Type a job title")}
            value={find.text}
            onChange={(event) => setFind({ ...find, text: event.target.value })}
          />
        </label>
        <label>
          {t("พื้นที่", "Area")}
          <select
            value={find.area[0] ?? ""}
            onChange={({ target }) => setFind({ ...find, area: target.value ? [target.value] : [] })}
          >
            <option value="">{t("ทุกพื้นที่", "All areas")}</option>
            {choices(jobs, "area").map((area) => (
              <option key={area}>{area}</option>
            ))}
          </select>
        </label>
      </div>
      <ul className="jobs">
        {found.map(({ id, card }) => (
          <Fragment key={id}>{card}</Fragment>
        ))}
        {!found.length && <li className="glass">{none}</li>}
      </ul>
    </>
  );
}

/** Scrolls to a part of the page, unless its top can already be seen. */
const show = (part: HTMLElement | null) => {
  if (!part) return;
  const { top } = part.getBoundingClientRect();
  if (top < 90 || top > innerHeight / 2) part.scrollIntoView();
};

/** The parts of a position that components/jobs.tsx has written. */
type Written = { logo: ReactNode; title: ReactNode; facts: ReactNode; detail: ReactNode };

/**
 * Search, list and details for the careers page. A link such as /careers#customer-service opens that position.
 * Phones show either the list or one position ("open"). Wide screens show both, and the list stays in view.
 */
export function FullList({ jobs, none }: { jobs: (Listed & Written)[]; none: ReactNode }) {
  const t = useSay();
  const { key, hash } = useHash();
  const { saved } = useSavedJobs();
  const [state, setState] = useState({ key, find: EMPTY });
  const [byPay, setByPay] = useState(false);
  const results = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLElement>(null);

  const linked = jobs.find((job) => job.id === hash);
  // A link to a position that the filters hide clears them.
  const hidden = linked && state.key !== key && !search(jobs, state.find, saved).includes(linked);
  const find = hidden ? EMPTY : state.find;
  const found = search(jobs, find, saved);
  if (byPay) found.sort((a, b) => b.salary - a.salary);
  const open = !!linked && found.includes(linked);
  const picked = open ? linked : found[0];
  const onChange = (next: Find) => setState({ key, find: next });

  useEffect(() => {
    if (open) show(detail.current);
  }, [key, open]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    show(results.current);
  };

  return (
    <div className={open ? "jb open" : "jb"}>
      <div className="jtop">
        <div className="wrap">
          <Filters
            all={jobs}
            count={found.length}
            bookmarks={jobs.filter((job) => saved.includes(job.id)).length}
            find={find}
            onChange={onChange}
          />
          <form role="search" onSubmit={onSubmit}>
            <SearchField
              label={t("ค้นหาตำแหน่งงาน", "Search positions")}
              hint={t("ตำแหน่งงาน สาขา หรือจังหวัด", "Job title, branch or province")}
              value={find.text}
              onChange={(text) => onChange({ ...find, text })}
            />
            <input
              className="jwage"
              inputMode="numeric"
              autoComplete="off"
              aria-label={t("เงินเดือนที่คาดหวัง บาทต่อเดือน", "Expected salary, baht a month")}
              placeholder={t("เงินเดือนที่คาดหวัง", "Expected salary")}
              value={find.pay ? find.pay.toLocaleString("en-US") : ""}
              onChange={({ target }) => onChange({ ...find, pay: Number(target.value.replace(/\D/g, "").slice(0, 7)) })}
            />
            <button className="btn b-pri" type="submit">
              {t("ค้นหา", "Search")}
            </button>
          </form>
        </div>
      </div>
      <div className="wrap" ref={results}>
        <div className="jhead">
          <p className="jcount">
            <b role="status">
              {t(
                `ตำแหน่งงานล่าสุด ${found.length} ตำแหน่ง`,
                `${found.length} open position${found.length === 1 ? "" : "s"}`,
              )}
            </b>
            <Link href="/careers?job=any#apply">{t("ฝากประวัติไว้ก่อน", "Leave your details")}</Link>
          </p>
          <label>
            {t("เรียงตาม", "Sort by")}
            <select value={byPay ? "pay" : "new"} onChange={(event) => setByPay(event.target.value === "pay")}>
              <option value="new">{t("ล่าสุด", "Newest")}</option>
              <option value="pay">{t("เงินเดือนสูงสุด", "Highest pay")}</option>
            </select>
          </label>
        </div>
        <div className="jgrid">
          {found.length ? (
            <ul className="jlist glass">
              {found.map((job) => (
                <li className={job === picked ? "jrow picked" : "jrow"} key={job.id}>
                  {job.logo}
                  <div>
                    <Link
                      className="jname"
                      href={`/careers#${job.id}`}
                      scroll={false}
                      aria-current={job === picked || undefined}
                    >
                      {job.title}
                    </Link>
                    {job.facts}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="none glass">{none}</p>
          )}
          {picked && (
            <section
              className="jshow"
              id={picked.id}
              key={picked.id}
              ref={detail}
              aria-label={t("รายละเอียดตำแหน่ง", "Job details")}
            >
              {picked.detail}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
