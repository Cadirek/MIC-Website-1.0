"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { COMPANY } from "@/content/company";
import { aboutMic, JOB_LINE, jobs, type Job } from "@/content/jobs";
import { eventDate } from "@/lib/event-date";
import type { Say } from "@/lib/lang";
import { useSavedJobs } from "@/lib/saved-jobs";
import { phrases, plain, Thai } from "@/lib/thai";
import { useHash } from "@/lib/use-hash";
import { Icon } from "./icon";
import { useSay } from "./lang";
import { Link } from "./link";
import { PhotoShow } from "./photo-show";

type Find = { text: string; area: string[]; type: string[]; pay: number; urgent: boolean; saved: boolean };

/* No area or type means all of them. "pay" is the monthly pay the visitor hopes for, in baht. */
const EMPTY: Find = { text: "", area: [], type: [], pay: 0, urgent: false, saved: false };

const noMatch = (t: Say) =>
  t(
    "ยังไม่มีตำแหน่งที่ตรงกับการค้นหา ลองเปลี่ยนคำค้น เงินเดือน หรือพื้นที่",
    "No positions match your search. Try another word, salary or area.",
  );

/** The place, with its province when the place does not name it. */
const where = ({ place, area }: Job) => (place.includes(area) ? place : `${place} · ${area}`);

const search = (all: Job[], { text, area, type, pay, urgent, saved }: Find, bookmarks: string[] = []) =>
  all.filter(
    (job) =>
      plain(`${job.title} ${where(job)} ${job.type}`)
        .toLowerCase()
        .includes(text.trim().toLowerCase()) &&
      (!area.length || area.includes(job.area)) &&
      (!type.length || type.includes(job.type)) &&
      job.salary >= pay &&
      (!urgent || job.urgent) &&
      (!saved || bookmarks.includes(job.id)),
  );

const choices = (all: Job[], name: "area" | "type") => [...new Set(all.map((job) => job[name]))];

type FieldProps = { find: Find; onChange: (find: Find) => void };

/** The keyword box of the careers page. */
function TextField({ find, onChange }: FieldProps) {
  const t = useSay();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="jtext">
      <Icon name="search" />
      <input
        ref={input}
        type="search"
        aria-label={t("ค้นหาตำแหน่งงาน", "Search positions")}
        placeholder={t("ตำแหน่งงาน สาขา หรือจังหวัด", "Job title, branch or province")}
        value={find.text}
        onChange={(event) => onChange({ ...find, text: event.target.value })}
      />
      {find.text && (
        <button
          type="button"
          aria-label={t("ล้างคำค้นหา", "Clear the search")}
          onClick={() => {
            onChange({ ...find, text: "" });
            input.current?.focus();
          }}
        >
          <Icon name="x" />
        </button>
      )}
    </div>
  );
}

type FilterProps = FieldProps & { all: Job[]; count: number; bookmarks: number };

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

/** Short list for the home page. */
export function JobSearch() {
  const t = useSay();
  const [find, setFind] = useState(EMPTY);
  const found = search(jobs(t), find);
  return (
    <Thai>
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
            {choices(jobs(t), "area").map((area) => (
              <option key={area}>{area}</option>
            ))}
          </select>
        </label>
      </div>
      <ul className="jobs">
        {found.map((job) => (
          <li className="glass" key={job.id}>
            <div>
              <b>{phrases(job.title)}</b>
              <small>
                {job.area} · {job.type} · <span className="nw">{job.pay}</span>
              </small>
            </div>
            <Link
              className="btn b-glass sm"
              href={`/careers#${job.id}`}
              aria-label={t(`ดูรายละเอียดและสมัคร ${plain(job.title)}`, `See details and apply: ${plain(job.title)}`)}
            >
              {t("ดูงานนี้", "View job")}
            </Link>
          </li>
        ))}
        {!found.length && <li className="glass">{noMatch(t)}</li>}
      </ul>
    </Thai>
  );
}

/** The logo of the client or MIC on a white tile. */
function Logo({ job }: { job: Job }) {
  return (
    <span className="jtile">
      {job.client ? (
        <Image {...job.client.logo} alt={job.client.name} sizes="160px" />
      ) : (
        <Image className="mic" src="/logo.png" width={271} height={150} alt={COMPANY.name} sizes="160px" />
      )}
    </span>
  );
}

function Urgent({ job }: { job: Job }) {
  const t = useSay();
  return job.urgent && <span className="chip c-hot">{t("รับสมัครด่วน", "Urgent")}</span>;
}

function SaveButton({ job }: { job: Job }) {
  const t = useSay();
  const { saved, toggle } = useSavedJobs();
  return (
    <button
      className="btn b-glass jsave"
      type="button"
      aria-pressed={saved.includes(job.id)}
      onClick={() => toggle(job.id)}
    >
      <Icon name="save" />
      {t("บันทึก", "Save")}
    </button>
  );
}

function ShareButton({ job }: { job: Job }) {
  const t = useSay();
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${location.origin}${location.pathname}#${job.id}`;
    try {
      if (navigator.share) return await navigator.share({ title: plain(job.title), url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // The visitor closed the share window, or the browser does not allow copying.
    }
  };
  return (
    <>
      <button className="btn b-glass" type="button" aria-label={t("แชร์งานนี้", "Share this job")} onClick={share}>
        <Icon name="share" />
      </button>
      <span className="jcopied" role="status">
        {copied && t("คัดลอกลิงก์แล้ว", "Link copied")}
      </span>
    </>
  );
}

const posted = (t: Say, job: Job) =>
  t(`ประกาศเมื่อ ${eventDate(t, [job.posted])}`, `Posted ${eventDate(t, [job.posted])}`);

function JobRow({ job, picked }: { job: Job; picked: boolean }) {
  const t = useSay();
  return (
    <Thai>
      <li className={picked ? "jrow picked" : "jrow"}>
        <Logo job={job} />
        <div>
          <Link className="jname" href={`/careers#${job.id}`} scroll={false} aria-current={picked || undefined}>
            {phrases(job.title)}
          </Link>
          <b>{job.pay}</b>
          <p>{where(job)}</p>
          <p>{posted(t, job)}</p>
          <p className="jtype">
            <span>{t("ประเภทของการจ้างงาน :", "Employment type :")}</span>
            <span className="chip">{job.type}</span>
            <Urgent job={job} />
          </p>
        </div>
      </li>
    </Thai>
  );
}

/** A Google map of the workplace, with how to get in touch. */
function Workplace({ job }: { job: Job }) {
  const t = useSay();
  const query = encodeURIComponent(job.map);
  return (
    <Thai>
      <div className="jwhere">
        <iframe
          title={t(`แผนที่ ${job.place}`, `Map of ${job.place}`)}
          src={`https://www.google.com/maps?q=${query}&hl=${t("th", "en")}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <dl>
          <dt>{t("สถานที่ทำงาน", "Workplace")}</dt>
          <dd>
            {job.address ?? where(job)}
            <a
              className="mapl"
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank"
              rel="noopener"
            >
              {t("เปิดใน Google Maps", "Open in Google Maps")}
              <Icon name="ext" />
            </a>
          </dd>
          <dt>{t("โทรศัพท์", "Phone")}</dt>
          <dd>
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          </dd>
          <dt>LINE ID</dt>
          <dd>{job.line}</dd>
        </dl>
      </div>
    </Thai>
  );
}

function JobDetail({ job }: { job: Job }) {
  const t = useSay();
  const facts = [
    [t("เงินเดือน", "Salary"), job.pay],
    [t("เวลาทำงาน", "Working hours"), job.hours],
    [t("สถานที่ทำงาน", "Workplace"), where(job)],
    [t("ประเภทงาน", "Employment type"), job.type],
  ];
  const lists: [string, string[] | undefined][] = [
    [t("หน้าที่และความรับผิดชอบ", "Duties"), job.duties],
    [t("คุณสมบัติ", "Requirements"), job.needs],
    [t("วันและเวลาทำงาน", "Working days and hours"), job.schedule],
    [t("รายได้เพิ่ม", "Extra income"), job.income],
  ];
  return (
    <Thai>
      <Link className="jback" href="/careers#jobs">
        <Icon name="back" />
        {t("ตำแหน่งงานทั้งหมด", "All positions")}
      </Link>
      <article className="jpost glass">
        <PhotoShow photos={job.photos} />
        <div className="jbody">
          <Logo job={job} />
          <p className="jco">
            {job.client?.name ?? COMPANY.name}
            <Urgent job={job} />
          </p>
          <h2>{phrases(job.title)}</h2>
          <p className="jmeta">
            {where(job)}
            <br />
            {posted(t, job)}
          </p>
          <div className="row">
            <Link className="btn b-pri" href={`/careers?job=${job.id}#apply`}>
              {t("สมัคร", "Apply")}
            </Link>
            <LineLink id={job.line}>{t("สมัครผ่าน LINE", "Apply on LINE")}</LineLink>
            <SaveButton job={job} />
            <ShareButton job={job} />
          </div>
          <dl className="jfacts">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <h3>{t("เกี่ยวกับบริษัท", "About the company")}</h3>
          <p>{job.client?.about ?? aboutMic(t)}</p>
          {lists.map(
            ([name, items]) =>
              items && (
                <section key={name}>
                  <h3>{name}</h3>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ),
          )}
          <h3>{t("วิธีสมัคร", "How to apply")}</h3>
          <p>
            {job.note ??
              t(
                "ส่งประวัติทาง LINE หรือกรอกใบสมัครบนหน้านี้ เราจะติดต่อกลับผู้ที่ผ่านการคัดเลือก",
                "Send your résumé on LINE or fill in the form on this page. We contact applicants who are selected.",
              )}
          </p>
          <h3>{t("แผนที่และช่องทางติดต่อ", "Map and contact")}</h3>
          <Workplace job={job} />
        </div>
      </article>
    </Thai>
  );
}

/** Opens a LINE account that takes job applications. */
export function LineLink({ id = JOB_LINE, children }: { id?: string; children: string }) {
  return (
    <a className="btn b-line" href={`https://line.me/ti/p/~${id}`} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function FollowJob({ named, children }: { named?: boolean; children: string }) {
  const t = useSay();
  const { hash } = useHash();
  const param = useSearchParams().get("job");
  const all = jobs(t);
  const linked = all.find((job) => job.id === hash) ?? all.find((job) => job.id === param);
  // With nothing chosen, the form and the details show the first position.
  const job = linked ?? (named && param !== "any" ? all[0] : undefined);
  return (
    <>
      <LineLink id={job?.line}>{children}</LineLink>
      {named && (
        <p className="small jline">
          {job && `${plain(job.title)} · `}LINE ID: {job?.line ?? JOB_LINE}
        </p>
      )}
    </>
  );
}

/** A LINE button that follows the position in the address. "named" also shows which position and LINE ID it is for. */
export function JobLineLink(props: { named?: boolean; children: string }) {
  return (
    <Suspense fallback={<LineLink>{props.children}</LineLink>}>
      <FollowJob {...props} />
    </Suspense>
  );
}

/** Scrolls to a part of the page, unless its top can already be seen. */
const show = (part: HTMLElement | null) => {
  if (!part) return;
  const { top } = part.getBoundingClientRect();
  if (top < 90 || top > innerHeight / 2) part.scrollIntoView();
};

/**
 * Search, list and details for the careers page. A link such as /careers#customer-service opens that position.
 * Phones show either the list or one position ("open"). Wide screens show both, and the list stays in view.
 */
export function JobBoard() {
  const t = useSay();
  const all = jobs(t);
  const { key, hash } = useHash();
  const { saved } = useSavedJobs();
  const [state, setState] = useState({ key, find: EMPTY });
  const [byPay, setByPay] = useState(false);
  const results = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLElement>(null);

  const linked = all.find((job) => job.id === hash);
  // A link to a position that the filters hide clears them.
  const hidden = linked && state.key !== key && !search(all, state.find, saved).includes(linked);
  const find = hidden ? EMPTY : state.find;
  const found = search(all, find, saved);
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
    <Thai>
      <div className={open ? "jb open" : "jb"}>
        <div className="jtop">
          <div className="wrap">
            <Filters
              all={all}
              count={found.length}
              bookmarks={all.filter((job) => saved.includes(job.id)).length}
              find={find}
              onChange={onChange}
            />
            <form role="search" onSubmit={onSubmit}>
              <TextField find={find} onChange={onChange} />
              <input
                className="jwage"
                inputMode="numeric"
                autoComplete="off"
                aria-label={t("เงินเดือนที่คาดหวัง บาทต่อเดือน", "Expected salary, baht a month")}
                placeholder={t("เงินเดือนที่คาดหวัง", "Expected salary")}
                value={find.pay ? find.pay.toLocaleString("en-US") : ""}
                onChange={({ target }) =>
                  onChange({ ...find, pay: Number(target.value.replace(/\D/g, "").slice(0, 7)) })
                }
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
                  <JobRow job={job} picked={job === picked} key={job.id} />
                ))}
              </ul>
            ) : (
              <p className="none glass">{noMatch(t)}</p>
            )}
            {picked && (
              <section
                className="jshow"
                id={picked.id}
                key={picked.id}
                ref={detail}
                aria-label={t("รายละเอียดตำแหน่ง", "Job details")}
              >
                <JobDetail job={picked} />
              </section>
            )}
          </div>
        </div>
      </div>
    </Thai>
  );
}
