import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import type { CSSProperties } from "react";
import { Link } from "@/components/link";
import { Icon } from "@/components/icon";
import { Photo, WorkPhoto, Scene } from "@/components/media";
import { Ticks, FaqList } from "@/components/ui";
import { WorkCard } from "@/components/cards";
import { TabSet, TabList, Tab, TabPanel } from "@/components/tabs";
import { BriefForm } from "@/components/forms/brief-form";
import { Thai } from "@/lib/thai";
import { eventTypes, pillars, timeline, eventsFaq } from "@/content/events";
import { findWork } from "@/content/works";

export const eventsMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/events", {
    title: "Events",
    description: t(
      "จัดงานเปิดตัวสินค้า Roadshow บูธแสดงสินค้า สัมมนา และงานเลี้ยง โดย MIC Organize",
      "Product launches, roadshows, exhibition booths, seminars and parties by MIC Organize",
    ),
  });
};

/* Position of a bar on the 14-column timeline. */
const columns = (from: number, to = from) => ({ "--a": from, "--b": to }) as CSSProperties;
const RECENT = ["fest", "band", "iris"];

export function EventsPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  const types = eventTypes(t);
  const tabLinks = Object.fromEntries(types.map(({ id }) => [id, id]));
  return (
    <Thai>
      <div className="inner">
        <section className="ph show">
          <figure className="pic">
            <Photo
              first
              name="band"
              alt={t("นักร้องและวงดนตรีสดบนเวทีใต้แสงสีน้ำเงิน", "Singers and a live band on stage under blue light")}
            />
          </figure>
          <div className="wrap">
            <div className="tx">
              <p className="eb">Marketing &amp; Creative Events</p>
              <h1>
                {t(
                  <>
                    อีเวนต์ที่ทำให้ <span className="g nw">คนจำแบรนด์ได้</span>
                  </>,
                  <>
                    Events that make people <span className="g">remember your brand</span>
                  </>,
                )}
              </h1>
              <p className="lead">
                {t(
                  <>
                    วางแผน ออกแบบ และดูแลหน้างานด้วยทีมเดียว ทั้งงานเปิดตัวสินค้า Roadshow บูธ สัมมนา{" "}
                    <span className="nw">และงานเลี้ยง</span>
                  </>,
                  <>
                    One team plans, designs and runs it all: product launches, roadshows, booths, seminars and parties
                  </>,
                )}
              </p>
              <div className="row">
                <Link className="btn b-pri" href="/events#brief">
                  {t("ส่ง Brief งาน", "Send a brief")}
                  <Icon name="arrow" />
                </Link>
                <Link className="btn b-glass" href="/works">
                  {t("ดูผลงาน", "See our work")}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="types" aria-labelledby="e-ty">
          {types.map(({ id }) => (
            <span className="anchor" id={id} key={id} />
          ))}
          <div className="wrap">
            <div className="hl">
              <p className="eb">Event Types</p>
              <h2 className="t" id="e-ty">
                {t(
                  <>
                    งานแบบไหน<span className="g nw">ที่คุณกำลังวางแผน</span>
                  </>,
                  <>
                    What kind of event <span className="g">are you planning?</span>
                  </>,
                )}
              </h2>
            </div>
            <TabSet first={types[0].id} links={tabLinks}>
              <div className="et">
                <TabList className="etl" label={t("ประเภทงานอีเวนต์", "Event types")}>
                  {types.map(({ id, title, short }) => (
                    <Tab id={id} key={id}>
                      <b>{title}</b>
                      <small>{short}</small>
                    </Tab>
                  ))}
                </TabList>
                <div>
                  {types.map((type) => {
                    const work = type.photoOf ? findWork(t, type.photoOf) : undefined;
                    return (
                      <TabPanel id={type.id} key={type.id}>
                        <div className="etp glass">
                          <div className="im">
                            {work ? <WorkPhoto work={work} /> : type.scene && <Scene name={type.scene} />}
                          </div>
                          <div className="bx">
                            <h3>{type.title}</h3>
                            <p>{type.text}</p>
                            <Ticks items={type.work} />
                            <div className="row">
                              <Link
                                className="btn b-pri sm"
                                href={{ pathname: "/events", query: { type: type.title }, hash: "brief" }}
                              >
                                {t("ส่ง Brief งานแบบนี้", "Send a brief for this type")}
                              </Link>
                              {work && (
                                <Link className="btn b-glass sm" href={`/works/${work.id}`}>
                                  {t("ดูงานจริง", "See a real event")}
                                </Link>
                              )}
                            </div>
                          </div>
                        </div>
                      </TabPanel>
                    );
                  })}
                </div>
              </div>
            </TabSet>
          </div>
        </section>

        <section className="sec" id="scope" aria-labelledby="e-sc">
          <div className="wrap quad">
            <div>
              <p className="eb">What We Handle</p>
              <h2 className="t" id="e-sc">
                {t(
                  <>
                    <span className="nw">ดูแลครบ 4 ด้าน</span> <span className="g nw">ในทีมเดียว</span>
                  </>,
                  <>
                    Four areas covered <span className="g">by one team</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  "คุณคุยกับผู้ประสานงานคนเดียว ส่วนเราจัดการผู้รับจ้างและทีมงานที่เหลือ",
                  "You talk to one coordinator. We manage the suppliers and the rest of the team.",
                )}
              </p>
            </div>
            <div className="q4">
              {pillars(t).map(({ icon, title, text }) => (
                <div key={title}>
                  <span className="ico">
                    <Icon name={icon} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="timeline" aria-labelledby="e-tl">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Timeline</p>
              <h2 className="t" id="e-tl">
                {t(
                  <>
                    12 สัปดาห์ก่อนงาน <span className="g nw">ต้องทำอะไรบ้าง</span>
                  </>,
                  <>
                    12 weeks before the event: <span className="g">what needs doing</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  "ตัวอย่างแผนงานเปิดตัวสินค้าขนาดกลาง งานที่เล็กกว่าใช้เวลาน้อยกว่านี้ได้",
                  "A sample plan for a mid-size product launch. Smaller events can take less time.",
                )}
              </p>
            </div>
            <ol className="gan glass">
              <li className="gh" aria-hidden="true">
                <b />
                <div>
                  <span style={columns(1)}>{t("12 สัปดาห์", "12 weeks")}</span>
                  <span style={columns(5)}>8</span>
                  <span style={columns(9)}>4</span>
                  <span className="now">{t("วันงาน", "Event")}</span>
                </div>
              </li>
              {timeline(t).map(({ title, when, from, to }) => (
                <li key={title}>
                  <div>
                    <b>{title}</b>
                    <small>{when}</small>
                  </div>
                  <div className="tr" aria-hidden="true">
                    <i style={columns(from, to)} />
                  </div>
                </li>
              ))}
            </ol>
            <p className="small">
              {t(
                <>
                  ดูรายการที่ต้องทำในแต่ละช่วงได้ที่{" "}
                  <Link className="tl" href="/insights/launch-checklist">
                    เช็กลิสต์งานเปิดตัวสินค้า
                  </Link>
                </>,
                <>
                  See the to-do list for each stage in the{" "}
                  <Link className="tl" href="/insights/launch-checklist">
                    product launch checklist
                  </Link>
                </>,
              )}
            </p>
          </div>
        </section>

        <section className="sec" id="ops" aria-labelledby="e-op">
          <div className="wrap">
            <div className="hl">
              <p className="eb">On Site</p>
              <h2 className="t" id="e-op">
                {t(
                  <>
                    วันงานราบรื่น{" "}
                    <span className="g">
                      <span className="nw">เพราะเตรียมคน</span>
                      <span className="nw">และเอกสารไว้ก่อน</span>
                    </span>
                  </>,
                  <>
                    A smooth event day <span className="g">starts with prepared people and paperwork</span>
                  </>,
                )}
              </h2>
            </div>
            <div className="ops" style={{ marginTop: "34px" }}>
              <div>
                <figure className="pic">
                  <Photo
                    name="brother"
                    alt={t("MC ถือไมโครโฟนแนะนำสินค้าในร้าน", "An MC with a microphone presenting products in a store")}
                  />
                </figure>
                <h3>{t("ทีมหน้างานของ MIC เอง", "MIC’s own on-site team")}</h3>
                <p>
                  {t(
                    "พิธีกร Promoter และ Staff มาจากฝั่ง Outsourcing ของเรา จึงอบรมสินค้าและซ้อมคิวได้ก่อนวันงาน",
                    "MCs, promoters and crew come from our Outsourcing side, so they can learn the product and rehearse before the event day",
                  )}
                </p>
                <div className="pills">
                  <span>{t("พิธีกร (MC)", "MC")}</span>
                  <span>Promoter</span>
                  <span>{t("Staff ลงทะเบียน", "Registration staff")}</span>
                  <span>{t("ทีมต้อนรับ", "Welcome team")}</span>
                  <span>{t("ทีมติดตั้ง", "Set-up crew")}</span>
                  <span>{t("หัวหน้าทีมหน้างาน", "On-site team leader")}</span>
                </div>
                <div className="row">
                  <Link className="btn b-glass" href="/outsourcing#positions">
                    {t("ดูตำแหน่งที่จัดหาได้", "See positions we can fill")}
                  </Link>
                </div>
              </div>
              <div>
                <h3>{t("ใบอนุญาตที่งานอีเวนต์มักต้องใช้", "Permits events often need")}</h3>
                <p>
                  {t(
                    "แจ้งเราตั้งแต่ตอน Brief ว่ามีกิจกรรมแบบไหน จะได้เตรียมเอกสารทัน",
                    "Tell us about your activities in the brief so there is time to prepare the documents",
                  )}
                </p>
                <dl className="permit">
                  <div>
                    <dt>{t("ชิงโชคหรือจับรางวัล", "Lucky draws and prize raffles")}</dt>
                    <dd>
                      {t(
                        <>
                          ต้องมีใบอนุญาตก่อนเริ่มกิจกรรม กรุงเทพฯ ยื่นที่กรมการปกครอง จังหวัดอื่นยื่นที่อำเภอ เผื่อเวลาพิจารณาอย่างน้อย 15
                          วันทำการ{" "}
                          <Link className="tl" href="/insights/lucky-draw">
                            อ่านรายละเอียด
                          </Link>
                        </>,
                        <>
                          You need a permit before the activity starts. In Bangkok, apply to the Department of
                          Provincial Administration; in other provinces, to the district office. Allow at least 15
                          working days for review.{" "}
                          <Link className="tl" href="/insights/lucky-draw">
                            Read the details
                          </Link>
                        </>,
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>{t("เครื่องขยายเสียงเพื่อโฆษณา", "Loudspeakers for advertising")}</dt>
                    <dd>
                      {t(
                        "ยื่นแบบ ฆ.ษ.1 ที่สถานีตำรวจในพื้นที่ แล้วนำไปขอใบอนุญาต (ฆ.ษ.2) ที่สำนักงานเขต เทศบาล อบต. หรืออำเภอ",
                        "Submit form Kho. So. 1 (ฆ.ษ.1) at the local police station, then use it to apply for the permit (ฆ.ษ.2) at the district office, municipality or subdistrict administration",
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>{t("พื้นที่ห้าง ฮอลล์ และที่สาธารณะ", "Malls, halls and public areas")}</dt>
                    <dd>
                      {t(
                        "ขออนุญาตเจ้าของพื้นที่ พร้อมแบบบูธ น้ำหนัก และกำลังไฟที่ใช้",
                        "Ask the venue owner for permission, with the booth design, weight and power needed",
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>{t("ข้อมูลผู้ร่วมงาน", "Attendee data")}</dt>
                    <dd>
                      {t(
                        "แจ้งว่าเก็บไปทำอะไร และขอความยินยอมก่อนใช้ทำการตลาด ตาม PDPA",
                        "Say what the data is for, and ask for consent before using it for marketing, as the PDPA requires",
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="brief" aria-labelledby="e-br">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Quick Brief</p>
              <h2 className="t" id="e-br">
                {t(
                  <>
                    ส่ง Brief <span className="g nw">ใน 1 นาที</span>
                  </>,
                  <>
                    Send a brief <span className="g">in 1 minute</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  <>
                    เลือกเท่าที่รู้ ข้อไหนยังไม่แน่ใจ<span className="nw">ข้ามไปก่อนได้</span>
                  </>,
                  <>Answer what you know and skip what you are not sure about</>,
                )}
              </p>
            </div>
            <BriefForm />
          </div>
        </section>

        <section className="sec" aria-labelledby="e-wk">
          <div className="wrap">
            <div className="wh" style={{ marginTop: 0 }}>
              <h2 className="t" id="e-wk" style={{ marginTop: 0 }}>
                {t(
                  <>
                    งานที่<span className="g nw">ทำมาแล้ว</span>
                  </>,
                  <>
                    Events <span className="g">we have done</span>
                  </>,
                )}
              </h2>
              <Link className="btn b-glass" href="/works">
                {t("ดูผลงานทั้งหมด", "See all work")}
                <Icon name="arrow" />
              </Link>
            </div>
            <div className="works" id="e-works">
              {RECENT.map((id) => findWork(t, id)).map(
                (work) => work && <WorkCard lang={lang} work={work} key={work.id} />,
              )}
            </div>
          </div>
        </section>

        <section className="sec" id="faq" aria-labelledby="e-fq">
          <div className="wrap faq">
            <div>
              <p className="eb">FAQ</p>
              <h2 className="t" id="e-fq">
                {t(
                  <>
                    คำถามก่อน<span className="g nw">เริ่มวางแผน</span>
                  </>,
                  <>
                    Questions before <span className="g">you start planning</span>
                  </>,
                )}
              </h2>
              <p className="small">
                {t("คำตอบเป็นร่าง ให้ปรับตามแนวทางจริงของ MIC", "Draft answers. Adjust them to how MIC actually works.")}
              </p>
            </div>
            <div>
              <FaqList items={eventsFaq(t)} />
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
