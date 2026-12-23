import { eventDate } from "@/lib/event-date";
import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Link } from "@/components/link";
import { notFound } from "next/navigation";
import { WorkCard } from "@/components/cards";
import { Icon } from "@/components/icon";
import { WorkPhoto } from "@/components/media";
import { Waiting } from "@/components/waiting";
import { findWork, works } from "@/content/works";
import { Thai } from "@/lib/thai";

export const workMeta = (lang: Lang, id: string) => {
  const work = findWork(say(lang), id);
  return work ? pageMeta(lang, `/works/${id}`, { title: work.title, description: work.text }) : {};
};

export function WorkDetail({ lang, id }: { lang: Lang; id: string }) {
  const t = say(lang);
  const work = findWork(t, id);
  if (!work) notFound();
  const staffing = work.unit === "outsourcing";
  const all = works(t);
  const at = all.findIndex((other) => other.id === work.id);
  const others = [...all.slice(at + 1), ...all.slice(0, at)].slice(0, 3);
  const facts = [
    { label: t("ลูกค้า", "Client"), value: work.client || <Waiting /> },
    { label: t("สถานที่", "Place"), value: work.place || <Waiting /> },
    { label: t("วันที่จัด", "Date"), value: work.days ? eventDate(t, work.days) : <Waiting /> },
    { label: t("ทีมงาน", "Team"), value: <Waiting>{t("รอใส่จำนวนคน", "Headcount to be added")}</Waiting> },
    {
      label: t("บริการ", "Service"),
      value: (
        <Link className="tl" href={staffing ? "/outsourcing#staff" : "/events"}>
          {staffing ? "Outsourcing" : "Events"}
        </Link>
      ),
    },
  ];
  const story = [
    {
      title: t("โจทย์", "The brief"),
      text: t("ลูกค้าต้องการอะไร ภายในเวลาและงบเท่าไร", "What the client needed, by when and on what budget"),
    },
    {
      title: t("สิ่งที่ MIC ทำ", "What MIC did"),
      text: staffing
        ? t("จำนวนคน การอบรมสินค้า และระยะเวลาประจำจุด", "Headcount, product training and length of the assignment")
        : t("ออกแบบ ผลิต จัดทีม หรือดูแลส่วนไหนของงาน", "Which parts we designed, produced, staffed or ran"),
    },
    {
      title: t("ผลลัพธ์", "The result"),
      text: staffing
        ? t("ยอดขายหรือจำนวนลูกค้าที่ได้รับคำแนะนำ", "Sales, or the number of customers advised")
        : t("จำนวนผู้ร่วมงาน ยอดขาย หรือรายชื่อลูกค้าใหม่", "Attendance, sales or new leads"),
    },
  ];
  return (
    <Thai>
      <div className="inner">
        <section className="ph">
          <div className="wrap">
            <Link className="back" href="/works">
              <Icon name="back" />
              {t("ผลงานทั้งหมด", "All work")}
            </Link>
            <h1>{work.title}</h1>
            <div className="mt" style={{ marginTop: 14 }}>
              <span className="chip c-grad">{work.kind}</span>
              <span>{work.client || t("ชื่อลูกค้า", "Client name")}</span>
            </div>
            <div className="wd">
              <figure className="pic">
                <WorkPhoto work={work} first sizes="(max-width: 900px) 100vw, 62vw" />
              </figure>
              <aside className="side glass">
                <dl className="fx">
                  {facts.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  className="btn b-pri"
                  href={{
                    pathname: "/contact",
                    query: {
                      service: work.unit,
                      topic: t(`สนใจงานแบบ ${work.title}`, `Interested in an event like ${work.title}`),
                    },
                  }}
                >
                  {t("สนใจงานแบบนี้", "I want something like this")}
                  <Icon name="arrow" />
                </Link>
              </aside>
            </div>
            <p className="see">{work.text}</p>
            <div className="fill3">
              {story.map(({ title, text }) => (
                <div className="fill" key={title}>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="sec flush">
          <div className="wrap">
            <h2 className="t" style={{ marginTop: 0 }}>
              {t(
                <>
                  ผลงาน<span className="g nw">อื่น</span>
                </>,
                <>
                  More <span className="g">work</span>
                </>,
              )}
            </h2>
            <div className="works" id="wk-more">
              {others.map((other) => (
                <WorkCard lang={lang} work={other} key={other.id} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
