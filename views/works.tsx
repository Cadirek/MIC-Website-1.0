import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Link } from "@/components/link";
import { Icon } from "@/components/icon";
import { WorkCard } from "@/components/cards";
import { WorksPage } from "@/components/filter-list";
import { Thai } from "@/lib/thai";
import { workKinds, works } from "@/content/works";

export const worksMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/works", {
    title: t("ผลงาน", "Our Work"),
    description: t(
      "ผลงานบูธ Roadshow งานเลี้ยง ทีมงานเทศกาล และทีมประจำจุดขายของ MIC Organize",
      "Booths, roadshows, parties, festival crews and in-store teams by MIC Organize",
    ),
  });
};

export function WorksIndex({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner">
        <WorksPage
          header={
            <Thai>
              <p className="eb">Our Work</p>
              <h1>
                {t(
                  <>
                    ผลงาน<span className="g nw">จากหน้างานจริง</span>
                  </>,
                  <>
                    Our work, <span className="g">from real sites</span>
                  </>,
                )}
              </h1>
              <p className="lead">
                {t(
                  <>
                    บูธ Roadshow งานเลี้ยง ทีมงานเทศกาล และทีมประจำจุดขาย <span className="nw">กดที่ภาพเพื่อดูรายละเอียด</span>
                  </>,
                  <>Booths, roadshows, parties, festival crews and in-store teams. Select a photo for details.</>,
                )}
              </p>
            </Thai>
          }
          kinds={workKinds(t)}
          items={works(t).map((work, i) => ({
            id: work.id,
            kind: work.kind,
            card: (
              <WorkCard
                lang={lang}
                work={work}
                heading="h2"
                sizes={i ? undefined : "(max-width: 1080px) 100vw, 66vw"}
              />
            ),
          }))}
        />
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="cta on">
              <div>
                <h2>{t("มีงานที่อยากให้เราช่วย", "Have a project we can help with?")}</h2>
                <p>
                  {t(
                    "ส่ง Brief สั้นๆ ใน 1 นาที หรือบอกจำนวนพนักงานที่ต้องการ",
                    "Send a short brief in 1 minute, or tell us how many staff you need",
                  )}
                </p>
              </div>
              <div className="row">
                <Link className="btn b-pri" href="/events#brief">
                  {t("ส่ง Brief งานอีเวนต์", "Send an event brief")}
                  <Icon name="arrow" />
                </Link>
                <Link className="btn b-glass" href="/contact?service=outsourcing">
                  {t("ขอพนักงาน Outsource", "Request outsourced staff")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
