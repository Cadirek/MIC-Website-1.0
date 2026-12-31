import { COMPANY } from "@/content/company";
import { aboutMic, jobs, type Job } from "@/content/jobs";
import { eventDate } from "@/lib/event-date";
import { say, type Lang, type Say } from "@/lib/lang";
import { phrases, plain, Thai } from "@/lib/thai";
import { Icon } from "./icon";
import { SaveButton, ShareButton } from "./job-buttons";
import type { JobLine } from "./job-line";
import { FullList, ShortList } from "./job-list";
import { LineLink } from "./line-link";
import { Link } from "./link";
import { Photo } from "./media";
import { PhotoShow } from "./photo-show";

/*
 * The positions, written here so that visitors do not download the text of every job as code.
 * The parts that react to the visitor are in job-list.tsx, job-buttons.tsx and job-line.tsx.
 */

/** The place, with its province when the place does not name it. */
const where = ({ place, area }: Job) => (place.includes(area) ? place : `${place} · ${area}`);

const posted = (t: Say, job: Job) =>
  t(`ประกาศเมื่อ ${eventDate(t, [job.posted])}`, `Posted ${eventDate(t, [job.posted])}`);

const listed = (job: Job) => ({
  id: job.id,
  text: plain(`${job.title} ${where(job)} ${job.type}`).toLowerCase(),
  area: job.area,
  type: job.type,
  salary: job.salary,
  urgent: !!job.urgent,
});

const noMatch = (t: Say) => (
  <Thai>
    {t(
      "ยังไม่มีตำแหน่งที่ตรงกับการค้นหา ลองเปลี่ยนคำค้น เงินเดือน หรือพื้นที่",
      "No positions match your search. Try another word, salary or area.",
    )}
  </Thai>
);

/** For the LINE buttons in job-line.tsx. */
export const jobLines = (t: Say): JobLine[] =>
  jobs(t).map(({ id, title, line }) => ({ id, title: plain(title), line }));

/** Short list for the home page. */
export function JobSearch({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <ShortList
      none={noMatch(t)}
      jobs={jobs(t).map((job) => ({
        ...listed(job),
        card: (
          <Thai>
            <li className="glass">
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
          </Thai>
        ),
      }))}
    />
  );
}

/** Search, list and details for the careers page. */
export function JobBoard({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <FullList
      none={noMatch(t)}
      jobs={jobs(t).map((job) => ({
        ...listed(job),
        logo: <Logo job={job} />,
        title: <Thai>{phrases(job.title)}</Thai>,
        facts: (
          <Thai>
            <b>{job.pay}</b>
            <p>{where(job)}</p>
            <p>{posted(t, job)}</p>
            <p className="jtype">
              <span>{t("ประเภทของการจ้างงาน :", "Employment type :")}</span>
              <span className="chip">{job.type}</span>
              <Urgent job={job} t={t} />
            </p>
          </Thai>
        ),
        detail: <JobDetail job={job} t={t} />,
      }))}
    />
  );
}

type Part = { job: Job; t: Say };

/** The logo of the client or MIC on a white tile. */
function Logo({ job }: { job: Job }) {
  return (
    <span className="jtile">
      {job.client ? (
        <img loading="lazy" {...job.client.logo} alt={job.client.name} />
      ) : (
        <img loading="lazy" className="mic" src="/logo.webp" width={271} height={150} alt={COMPANY.name} />
      )}
    </span>
  );
}

const Urgent = ({ job, t }: Part) => job.urgent && <span className="chip c-hot">{t("รับสมัครด่วน", "Urgent")}</span>;

/** A Google map of the workplace, with how to get in touch. */
function Workplace({ job, t }: Part) {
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

function JobDetail({ job, t }: Part) {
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
        <PhotoShow>
          {job.photos.map((photo) => (
            <Photo {...photo} key={photo.name} />
          ))}
        </PhotoShow>
        <div className="jbody">
          <p className="jco">
            {job.client?.name ?? COMPANY.name}
            <Urgent job={job} t={t} />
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
            <SaveButton id={job.id} />
            <ShareButton id={job.id} title={plain(job.title)} />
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
          <Workplace job={job} t={t} />
        </div>
      </article>
    </Thai>
  );
}
