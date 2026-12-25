"use client";

import { useSearchParams } from "next/navigation";
import { Fragment, Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { JOB_LINE, jobs, type Job } from "@/content/jobs";
import type { Say } from "@/lib/lang";
import { phrases, plain, Thai } from "@/lib/thai";
import { useHash } from "@/lib/use-hash";
import { Icon, type IconName } from "./icon";
import { useSay } from "./lang";
import { Link } from "./link";
import { Ticks } from "./ui";

/* An empty area or type means all of them. */
const EMPTY = { text: "", area: "", type: "", urgent: false };
type Find = typeof EMPTY;

const noMatch = (t: Say) =>
  t("ยังไม่มีตำแหน่งที่ตรงกับการค้นหา ลองเปลี่ยนคำค้นหรือพื้นที่", "No positions match your search. Try another word or area.");

const search = (all: Job[], { text, area, type, urgent }: Find) =>
  all.filter(
    (job) =>
      plain(`${job.title} ${job.summary}`).toLowerCase().includes(text.trim().toLowerCase()) &&
      (!area || job.area === area) &&
      (!type || job.type === type) &&
      (!urgent || job.urgent),
  );

const choices = (all: Job[], name: "area" | "type") => [...new Set(all.map((job) => job[name]))];

function TextAndArea({ find, onChange }: { find: Find; onChange: (find: Find) => void }) {
  const t = useSay();
  return (
    <>
      <label>
        <Icon name="search" />
        {t("ค้นหาตำแหน่ง", "Search positions")}
        <input
          type="search"
          placeholder={t("พิมพ์ชื่อตำแหน่ง", "Type a job title")}
          value={find.text}
          onChange={(event) => onChange({ ...find, text: event.target.value })}
        />
      </label>
      <label>
        <Icon name="pin" />
        {t("พื้นที่", "Area")}
        <select value={find.area} onChange={(event) => onChange({ ...find, area: event.target.value })}>
          <option value="">{t("ทุกพื้นที่", "All areas")}</option>
          {choices(jobs(t), "area").map((area) => (
            <option key={area}>{area}</option>
          ))}
        </select>
      </label>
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
        <TextAndArea find={find} onChange={setFind} />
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

function Labels({ job }: { job: Job }) {
  const t = useSay();
  return (
    <span className="jtop">
      <span className="chip c-out">{job.type}</span>
      {job.urgent && <span className="chip c-hot">{t("รับด่วน", "Urgent")}</span>}
    </span>
  );
}

function JobCard({ job, picked }: { job: Job; picked: boolean }) {
  return (
    <Thai>
      <Link className="jcard glass" href={`/careers#${job.id}`} scroll={false} aria-current={picked || undefined}>
        <Labels job={job} />
        <b>{phrases(job.title)}</b>
        <span className="jsum">{job.summary}</span>
        <span className="jpay">{job.pay}</span>
        <span className="jmeta">
          <span>
            <Icon name="pin" />
            {job.place}
          </span>
          <span>
            <Icon name="clock" />
            {job.hours}
          </span>
        </span>
      </Link>
    </Thai>
  );
}

function JobDetail({ job }: { job: Job }) {
  const t = useSay();
  const facts: [IconName, string, string][] = [
    ["pay", t("ค่าจ้าง", "Pay"), job.pay],
    ["pin", t("สถานที่", "Place"), job.place],
    ["clock", t("เวลาทำงาน", "Working hours"), job.hours],
    ["case", t("รูปแบบงาน", "Job type"), job.type],
  ];
  const lists: [string, string[] | undefined][] = [
    [t("หน้าที่", "Duties"), job.duties],
    [t("รายได้เพิ่ม", "Extra income"), job.income],
    [t("วันและเวลาทำงาน", "Working days and hours"), job.schedule],
    [t("คุณสมบัติ", "Requirements"), job.needs],
  ];
  return (
    <Thai>
      <Link className="jback" href="/careers#jobs">
        <Icon name="back" />
        {t("ตำแหน่งงานทั้งหมด", "All positions")}
      </Link>
      <Labels job={job} />
      <h2>{phrases(job.title)}</h2>
      <p className="jsum">{job.summary}</p>
      <div className="row">
        <Link className="btn b-pri" href={`/careers?job=${job.id}#apply`}>
          {t("สมัครตำแหน่งนี้", "Apply for this job")}
          <Icon name="arrow" />
        </Link>
        <LineLink id={job.line}>{t("สมัครผ่าน LINE", "Apply on LINE")}</LineLink>
      </div>
      <dl className="jfacts">
        {facts.map(([icon, name, value]) => (
          <div key={name}>
            <Icon name={icon} />
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {lists.map(
        ([name, items]) =>
          items && (
            <Fragment key={name}>
              <h3>{name}</h3>
              <Ticks items={items} />
            </Fragment>
          ),
      )}
      <p className="small">
        LINE ID: {job.line} · {job.note ?? t("เราจะติดต่อกลับผู้ที่ผ่านการคัดเลือก", "We contact applicants who are selected")}
      </p>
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
  if (top < 100 || top > innerHeight / 2) part.scrollIntoView();
};

/**
 * Search, list and details for the careers page. A link such as /careers#customer-service opens that position.
 * Phones show either the list or one position ("open"); wide screens show both side by side.
 */
export function JobBoard() {
  const t = useSay();
  const all = jobs(t);
  const { key, hash } = useHash();
  const [state, setState] = useState({ key, find: EMPTY });
  const results = useRef<HTMLDivElement>(null);
  const detail = useRef<HTMLElement>(null);

  const linked = all.find((job) => job.id === hash);
  // A link to a position that the filters hide clears them.
  const hidden = linked && state.key !== key && !search(all, state.find).includes(linked);
  const find = hidden ? EMPTY : state.find;
  const found = search(all, find);
  const open = !!linked && found.includes(linked);
  const picked = open ? linked : found[0];
  const onChange = (next: Find) => setState({ key, find: next });

  useEffect(() => {
    if (open) show(detail.current);
  }, [key, open]);

  const types = choices(all, "type");
  const quick: [string, Partial<Find>][] = [
    [t("ทั้งหมด", "All"), { type: "", urgent: false }],
    ...(all.some((job) => job.urgent)
      ? [[t("รับด่วน", "Urgent"), { type: "", urgent: true }] as [string, Partial<Find>]]
      : []),
    ...types.map((type): [string, Partial<Find>] => [type, { type, urgent: false }]),
  ];

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    show(results.current);
  };

  return (
    <Thai>
      <div className={open ? "jb open" : "jb"}>
        <form className="jfind glass" role="search" onSubmit={onSubmit}>
          <TextAndArea find={find} onChange={onChange} />
          <label>
            <Icon name="case" />
            {t("รูปแบบงาน", "Job type")}
            <select value={find.type} onChange={(event) => onChange({ ...find, type: event.target.value })}>
              <option value="">{t("ทุกรูปแบบ", "All types")}</option>
              {types.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <button className="btn b-pri" type="submit">
            <Icon name="search" />
            {t("ค้นหางาน", "Search")}
          </button>
        </form>
        {quick.length > 2 && (
          <div className="jquick" role="group" aria-label={t("ตัวกรองด่วน", "Quick filters")}>
            {quick.map(([name, filter]) => (
              <button
                key={name}
                type="button"
                aria-pressed={find.type === filter.type && find.urgent === filter.urgent}
                onClick={() => onChange({ ...find, ...filter })}
              >
                {name}
              </button>
            ))}
          </div>
        )}
        <div className="jgrid" ref={results}>
          <div className="jside">
            <p className="jcount" role="status">
              {t(`เปิดรับ ${found.length} ตำแหน่ง`, `${found.length} open position${found.length === 1 ? "" : "s"}`)}
            </p>
            {found.map((job) => (
              <JobCard job={job} picked={job === picked} key={job.id} />
            ))}
            {!found.length && <p className="none glass">{noMatch(t)}</p>}
            <div className="jmore glass">
              <b>{t("ยังไม่เจองานที่ใช่", "Can’t find the right job?")}</b>
              <p>
                {t("ฝากประวัติไว้ก่อน หรือลงทะเบียนเป็นทีมงานอีเวนต์", "Leave your details with us, or register as event crew")}
              </p>
              <div>
                <Link className="btn b-glass sm" href="/careers?job=any#apply">
                  {t("ฝากประวัติ", "Leave details")}
                </Link>
                <Link className="btn b-glass sm" href="/careers#event-staff">
                  {t("ทีมงานอีเวนต์", "Event crew")}
                </Link>
              </div>
            </div>
          </div>
          {picked && (
            <section
              className="jshow glass"
              id={picked.id}
              ref={detail}
              aria-label={t("รายละเอียดตำแหน่ง", "Job details")}
            >
              <JobDetail job={picked} />
            </section>
          )}
        </div>
      </div>
    </Thai>
  );
}
