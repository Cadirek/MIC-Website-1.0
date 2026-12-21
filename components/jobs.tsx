"use client";

import { useEffect, useState } from "react";
import { jobs, type Job } from "@/content/jobs";
import type { Say } from "@/lib/lang";
import { phrases, plain, Thai } from "@/lib/thai";
import { useHash } from "@/lib/use-hash";
import { useSay } from "./lang";
import { Link } from "./link";
import { Waiting } from "./waiting";

/* An empty area or type means all of them. */
const EMPTY = { text: "", area: "", type: "" };

const noMatch = (t: Say) =>
  t("ยังไม่มีตำแหน่งที่ตรงกับการค้นหา ลองเปลี่ยนคำค้นหรือพื้นที่", "No positions match your search. Try another word or area.");

const search = (all: Job[], { text, area, type }: typeof EMPTY) =>
  all.filter(
    (job) =>
      plain(job.title).toLowerCase().includes(text.trim().toLowerCase()) &&
      (!area || job.area === area) &&
      (!type || job.type === type),
  );

function TextAndArea({ find, onChange }: { find: typeof EMPTY; onChange: (find: typeof EMPTY) => void }) {
  const t = useSay();
  const areas = [...new Set(jobs(t).map((job) => job.area))];
  return (
    <>
      <label>
        {t("ค้นหาตำแหน่ง", "Search positions")}
        <input
          type="search"
          placeholder={t("เช่น พนักงานขาย ธุรการ Staff", "e.g. sales, admin, crew")}
          value={find.text}
          onChange={(event) => onChange({ ...find, text: event.target.value })}
        />
      </label>
      <label>
        {t("พื้นที่", "Area")}
        <select value={find.area} onChange={(event) => onChange({ ...find, area: event.target.value })}>
          <option value="">{t("ทุกพื้นที่", "All areas")}</option>
          {areas.map((area) => (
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
                {job.area} · {job.type}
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

function JobRow({ job }: { job: Job }) {
  const t = useSay();
  return (
    <Thai>
      <details className="glass" name="job" id={job.id}>
        <summary>
          <span>
            <b>{phrases(job.title)}</b>
            <small>
              {job.area} · {job.type}
            </small>
          </span>
        </summary>
        <div className="jd">
          <div>
            <h3 className="lab">{t("หน้าที่", "Duties")}</h3>
            <ul>
              {job.duties.map((duty) => (
                <li key={duty}>{duty}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="lab">{t("คุณสมบัติ", "Requirements")}</h3>
            <ul>
              {job.needs.map((need) => (
                <li key={need}>{need}</li>
              ))}
            </ul>
          </div>
          <div className="ap">
            <div>
              <h3 className="lab">{t("ค่าจ้าง", "Pay")}</h3>
              <p>{job.pay || <Waiting>{t("รอใส่ช่วงค่าจ้างจริง", "Actual pay range to be added")}</Waiting>}</p>
            </div>
            <Link className="btn b-pri sm" href={`/careers?job=${job.id}#apply`}>
              {t("สมัครตำแหน่งนี้", "Apply for this job")}
            </Link>
          </div>
        </div>
      </details>
    </Thai>
  );
}

/** Full list for the careers page. A link such as /careers#pc opens that position. */
export function JobBoard() {
  const t = useSay();
  const all = jobs(t);
  const types = [...new Set(all.map((job) => job.type))];
  const { key, hash } = useHash();
  const linked = all.some((job) => job.id === hash);
  const [state, setState] = useState({ key, find: EMPTY });
  const find = linked && state.key !== key ? EMPTY : state.find;
  const onChange = (next: typeof EMPTY) => setState({ key, find: next });
  const found = search(all, find);

  useEffect(() => {
    if (!linked) return;
    const row = document.getElementById(hash) as HTMLDetailsElement | null;
    if (!row) return;
    row.open = true;
    row.scrollIntoView();
  }, [key, hash, linked]);

  return (
    <Thai>
      <div className="jtools">
        <TextAndArea find={find} onChange={onChange} />
        <label>
          {t("รูปแบบงาน", "Job type")}
          <select value={find.type} onChange={(event) => onChange({ ...find, type: event.target.value })}>
            <option value="">{t("ทุกรูปแบบ", "All types")}</option>
            {types.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="jlist">
        {found.map((job) => (
          <JobRow job={job} key={job.id} />
        ))}
        {!found.length && <p className="none glass">{noMatch(t)}</p>}
      </div>
    </Thai>
  );
}
