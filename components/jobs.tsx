"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { COMPANY } from "@/content/company";
import { aboutMic, JOB_LINE, jobs, type Job } from "@/content/jobs";
import { eventDate } from "@/lib/event-date";
import type { Say } from "@/lib/lang";
import { useSavedJobs } from "@/lib/saved-jobs";
import { phrases, plain, Thai } from "@/lib/thai";
import { useHash } from "@/lib/use-hash";
import { Icon, type IconName } from "./icon";
import { useSay } from "./lang";
import { Link } from "./link";
import { PhotoShow } from "./photo-show";

type Find = { text: string; area: string[]; type: string[]; pay: number; urgent: boolean; saved: boolean };

/* No area or type means all of them. "pay" is the lowest monthly pay in baht. */
const EMPTY: Find = { text: "", area: [], type: [], pay: 0, urgent: false, saved: false };

const PAY_STEPS = [10000, 15000, 20000, 25000, 30000];

const noMatch = (t: Say) =>
  t("ยังไม่มีตำแหน่งที่ตรงกับการค้นหา ลองเปลี่ยนคำค้นหรือพื้นที่", "No positions match your search. Try another word or area.");

const search = (all: Job[], { text, area, type, pay, urgent, saved }: Find, bookmarks: string[] = []) =>
  all.filter(
    (job) =>
      plain(`${job.title} ${job.summary}`).toLowerCase().includes(text.trim().toLowerCase()) &&
      (!area.length || area.includes(job.area)) &&
      (!type.length || type.includes(job.type)) &&
      job.salary >= pay &&
      (!urgent || job.urgent) &&
      (!saved || bookmarks.includes(job.id)),
  );

const choices = (all: Job[], name: "area" | "type") => [...new Set(all.map((job) => job[name]))];

type FieldProps = { find: Find; onChange: (find: Find) => void };

/** Search box for the careers page. */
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
        placeholder={t("ค้นหาตำแหน่งงาน", "Search positions")}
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

/** A menu of tick boxes for the careers page. Several areas or job types can be chosen at once. */
function ChoiceMenu({ name, find, onChange }: FieldProps & { name: "area" | "type" }) {
  const t = useSay();
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const picked = find[name];
  const title = name === "area" ? t("พื้นที่ทำงาน", "Work area") : t("รูปแบบงาน", "Job type");

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  return (
    <div
      className="jpick"
      ref={box}
      onBlur={({ relatedTarget }) => {
        if (relatedTarget && !box.current?.contains(relatedTarget)) setOpen(false);
      }}
      onKeyDown={({ key }) => {
        if (key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button ref={button} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Icon name={name === "area" ? "pin" : "case"} />
        <span>
          {picked.length > 0 && <span className="sr">{title}: </span>}
          {picked.join(", ") || title}
        </span>
        <Icon name="down" />
      </button>
      <fieldset className="jmenu" id={id} hidden={!open}>
        <legend>{title}</legend>
        {choices(jobs(t), name).map((value) => (
          <label key={value}>
            <input
              type="checkbox"
              checked={picked.includes(value)}
              onChange={({ target }) =>
                onChange({
                  ...find,
                  [name]: target.checked ? [...picked, value] : picked.filter((one) => one !== value),
                })
              }
            />
            {value}
          </label>
        ))}
      </fieldset>
    </div>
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

/** The logo of the client or MIC, with "urgent" beside it when the position is. */
function Brand({ job }: { job: Job }) {
  const t = useSay();
  return (
    <span className="jbrand">
      {job.client ? (
        <Image className="jlogo client" {...job.client.logo} alt={job.client.name} sizes="220px" />
      ) : (
        <Image className="jlogo" src="/logo.png" width={271} height={150} alt="" />
      )}
      {job.urgent && <span className="chip c-hot">{t("รับสมัครด่วน", "Urgent")}</span>}
    </span>
  );
}

function SaveButton({ job }: { job: Job }) {
  const t = useSay();
  const { saved, toggle } = useSavedJobs();
  return (
    <button
      className="jtool jsave"
      type="button"
      aria-pressed={saved.includes(job.id)}
      aria-label={t(`บันทึกงาน ${plain(job.title)}`, `Save job: ${plain(job.title)}`)}
      onClick={() => toggle(job.id)}
    >
      <Icon name="save" />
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
      <span className="jcopied" role="status">
        {copied && t("คัดลอกลิงก์แล้ว", "Link copied")}
      </span>
      <button className="jtool" type="button" aria-label={t("แชร์งานนี้", "Share this job")} onClick={share}>
        <Icon name="share" />
      </button>
    </>
  );
}

function Facts({ job, hours }: { job: Job; hours?: boolean }) {
  const facts: [IconName, string][] = [
    ["pin", job.place],
    ["case", job.type],
    ["clock", job.hours],
    ["pay", job.pay],
  ];
  return (
    <Thai>
      <span className="jfacts">
        {facts.map(
          ([icon, value]) =>
            (icon !== "clock" || hours) && (
              <span className={icon === "pay" ? "jpay" : undefined} key={icon}>
                <Icon name={icon} />
                {value}
              </span>
            ),
        )}
      </span>
    </Thai>
  );
}

const posted = (t: Say, job: Job) =>
  t(`ลงประกาศ ${eventDate(t, [job.posted])}`, `Posted ${eventDate(t, [job.posted])}`);

function JobCard({ job, picked }: { job: Job; picked: boolean }) {
  const t = useSay();
  return (
    <Thai>
      <article className={picked ? "jcard glass picked" : "jcard glass"}>
        <Brand job={job} />
        <Link className="jname" href={`/careers#${job.id}`} scroll={false} aria-current={picked || undefined}>
          {phrases(job.title)}
        </Link>
        {!job.client && <span className="jco">{COMPANY.name}</span>}
        <Facts job={job} />
        <span className="jbox">
          <b>
            <Icon name="clock" />
            {job.hours}
          </b>
          {job.summary}
        </span>
        <span className="jfoot">
          {posted(t, job)}
          <SaveButton job={job} />
        </span>
      </article>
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
            {job.address ?? `${job.place} · ${job.area}`}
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

function JobDetail({ job, others }: { job: Job; others: Job[] }) {
  const t = useSay();
  const buttons = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  // The short bar takes over once the buttons under the title have scrolled out of view.
  useEffect(() => {
    if (!buttons.current) return;
    const root = buttons.current.closest(".jshow");
    const watch = new IntersectionObserver(
      ([row]) => {
        setScrolled(!row.isIntersecting && row.boundingClientRect.top < (row.rootBounds?.top ?? 0));
      },
      { root },
    );
    watch.observe(buttons.current);
    return () => watch.disconnect();
  }, []);

  const lists: [string, string[] | undefined][] = [
    [t("หน้าที่และความรับผิดชอบ", "Duties"), job.duties],
    [t("คุณสมบัติ", "Requirements"), job.needs],
    [t("วันและเวลาทำงาน", "Working days and hours"), job.schedule],
    [t("รายได้เพิ่ม", "Extra income"), job.income],
  ];
  const apply = (
    <Link className="btn b-pri" href={`/careers?job=${job.id}#apply`}>
      {t("สมัครเลย", "Apply now")}
    </Link>
  );
  return (
    <Thai>
      <div className={scrolled ? "jstick seen" : "jstick"}>
        <div>
          <p>
            <b>{plain(job.title)}</b>
            {!job.client && COMPANY.name}
          </p>
          {apply}
          <LineLink id={job.line}>LINE</LineLink>
        </div>
      </div>
      <Link className="jback" href="/careers#jobs">
        <Icon name="back" />
        {t("ตำแหน่งงานทั้งหมด", "All positions")}
      </Link>
      <PhotoShow photos={job.photos} key={job.id} />
      <div className="jbody glass">
        <div className="jhead">
          <Brand job={job} />
          <ShareButton job={job} />
          <SaveButton job={job} />
        </div>
        <h2>{phrases(job.title)}</h2>
        {!job.client && <p className="jco">{COMPANY.name}</p>}
        <Facts job={job} hours />
        <p className="jdate">{posted(t, job)}</p>
        <div className="row" ref={buttons}>
          {apply}
          <LineLink id={job.line}>{t("สมัครผ่าน LINE", "Apply on LINE")}</LineLink>
        </div>
        <h3>{t("รายละเอียดงาน", "Job details")}</h3>
        {lists.map(
          ([name, items]) =>
            items && (
              <section key={name}>
                <h4>{name}</h4>
                <ol>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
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
        <h3>{t("เกี่ยวกับบริษัท", "About the company")}</h3>
        <p>{job.client?.about ?? aboutMic(t)}</p>
        <Workplace job={job} />
      </div>
      {others.length > 0 && (
        <div className="jalso glass">
          <h3>{t("งานที่คุณอาจสนใจ", "Jobs you may like")}</h3>
          <div>
            {others.map((other) => (
              <Link className="jmini" href={`/careers#${other.id}`} scroll={false} key={other.id}>
                <Brand job={other} />
                <b>{phrases(other.title)}</b>
                {!other.client && <span className="jco">{COMPANY.name}</span>}
                <Facts job={other} />
              </Link>
            ))}
          </div>
        </div>
      )}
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

type FilterProps = FieldProps & { all: Job[]; bookmarks: number };

/** "More filters" under the search: lowest pay, urgent positions and bookmarks. */
function MoreFilters({ all, bookmarks, find, onChange }: FilterProps) {
  const t = useSay();
  const [open, setOpen] = useState(false);
  const used = [find.pay, find.urgent, find.saved].filter(Boolean).length;
  const top = Math.max(...all.map((job) => job.salary));
  const steps = [0, ...PAY_STEPS.filter((step) => step <= top)];
  return (
    <div className="jbar">
      <div className="wrap">
        <button
          className="jmoreb"
          type="button"
          aria-expanded={open}
          aria-controls="job-filters"
          onClick={() => setOpen(!open)}
        >
          <Icon name="sliders" />
          {t("ตัวกรองเพิ่มเติม", "More filters")}
          {used > 0 && <span className="chip c-grad">{used}</span>}
        </button>
        {JSON.stringify(find) !== JSON.stringify(EMPTY) && (
          <button className="jclear" type="button" onClick={() => onChange(EMPTY)}>
            {t("ล้างตัวกรอง", "Clear filters")}
          </button>
        )}
        <div className="jfilters" id="job-filters" hidden={!open}>
          <fieldset>
            <legend>{t("ค่าจ้างต่อเดือน", "Monthly pay")}</legend>
            {steps.map((step) => (
              <button
                key={step}
                type="button"
                aria-pressed={find.pay === step}
                onClick={() => onChange({ ...find, pay: step })}
              >
                {step
                  ? t(`${step.toLocaleString("en-US")} บาทขึ้นไป`, `${step.toLocaleString("en-US")} baht or more`)
                  : t("ทั้งหมด", "All")}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>{t("แสดงเฉพาะ", "Show only")}</legend>
            <button
              type="button"
              aria-pressed={find.urgent}
              onClick={() => onChange({ ...find, urgent: !find.urgent })}
            >
              {t("รับสมัครด่วน", "Urgent")}
            </button>
            <button type="button" aria-pressed={find.saved} onClick={() => onChange({ ...find, saved: !find.saved })}>
              {t(`งานที่บันทึกไว้ (${bookmarks})`, `Saved jobs (${bookmarks})`)}
            </button>
          </fieldset>
        </div>
      </div>
    </div>
  );
}

/**
 * Search, list and details for the careers page. A link such as /careers#customer-service opens that position.
 * Phones show either the list or one position ("open"). Wide screens show both; the details scroll on their own.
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
            <p className="eb">Work With Us</p>
            <form className="jfind glass" role="search" onSubmit={onSubmit}>
              <TextField find={find} onChange={onChange} />
              <ChoiceMenu name="type" find={find} onChange={onChange} />
              <ChoiceMenu name="area" find={find} onChange={onChange} />
              <button className="btn b-pri" type="submit">
                {t("หางาน", "Search")}
                <Icon name="down" />
              </button>
            </form>
          </div>
        </div>
        <MoreFilters
          all={all}
          bookmarks={all.filter((job) => saved.includes(job.id)).length}
          find={find}
          onChange={onChange}
        />
        <div className="wrap">
          <div className="jgrid" ref={results}>
            <div className="jside">
              <div className="jcount">
                <p role="status">
                  {t(`เปิดรับ ${found.length} ตำแหน่ง`, `${found.length} open position${found.length === 1 ? "" : "s"}`)}
                </p>
                <label>
                  <Icon name="sort" />
                  <span className="sr">{t("เรียงตาม", "Sort by")}</span>
                  <select value={byPay ? "pay" : "new"} onChange={(event) => setByPay(event.target.value === "pay")}>
                    <option value="new">{t("ล่าสุด", "Newest")}</option>
                    <option value="pay">{t("ค่าจ้างสูงสุด", "Highest pay")}</option>
                  </select>
                </label>
              </div>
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
                className="jshow"
                id={picked.id}
                key={picked.id}
                ref={detail}
                aria-label={t("รายละเอียดตำแหน่ง", "Job details")}
              >
                <JobDetail job={picked} others={all.filter((job) => job !== picked)} />
              </section>
            )}
          </div>
        </div>
      </div>
    </Thai>
  );
}
