import Image from "next/image";
import { say, type Lang } from "@/lib/lang";
import { Link } from "@/components/link";
import { Icon } from "@/components/icon";
import { HomeBanner } from "./home-banner";
import { Photo, Scene } from "@/components/media";
import { Soon } from "@/components/soon";
import { Ticks } from "@/components/ui";
import { CountUp } from "@/components/count-up";
import { WorkCard, PostCard } from "@/components/cards";
import { WorksWithHeading } from "@/components/filter-list";
import { TabSet, TabList, Tab, TabPanel } from "@/components/tabs";
import { JobSearch } from "@/components/jobs";
import { ContactSection } from "@/components/forms/contact-section";
import { GoalTiles } from "@/components/goal-tiles";
import { Thai, phrases } from "@/lib/thai";
import { stats } from "@/content/company";
import { steps, flow, jobPerks } from "@/content/home";
import { services } from "@/content/outsourcing";
import { workKinds, works } from "@/content/works";
import { posts } from "@/content/posts";
import { UNIT_CHIP } from "@/content/types";

/* Client logos, from public/clients, in the order shown: six to a row, three on a phone. */
const CLIENTS = [
  { name: "Panasonic", file: "panasonic.webp", width: 480, height: 73 },
  { name: "Panasonic Energy", file: "panasonic-energy.svg", width: 1053, height: 332 },
  { name: "Dahua Technology", file: "dahua.webp", width: 480, height: 143 },
  { name: "Brother", file: "brother.webp", width: 480, height: 106 },
  { name: "Blackmores", file: "blackmores.webp", width: 480, height: 52 },
  { name: "IRIS OHYAMA", file: "iris-ohyama-full.webp", width: 480, height: 130 },
  { name: "SCGP", file: "scgp.webp", width: 389, height: 114 },
  { name: "SVOA", file: "svoa.webp", width: 480, height: 121 },
  { name: "SiS Distribution", file: "sis.webp", width: 140, height: 100 },
  { name: "SurfsTek", file: "surfstek.webp", width: 376, height: 78 },
  { name: "Pantum", file: "pantum.webp", width: 480, height: 55 },
  { name: "Iwatani", file: "iwatani.webp", width: 480, height: 99 },
  { name: "Wonderfruit", file: "wonderfruit.webp", width: 480, height: 139 },
  { name: "S2O Songkran Music Festival", file: "s2o-mark.webp", width: 480, height: 349 },
  { name: "Kolour", file: "kolour.svg", width: 3517, height: 481 },
  { name: "MIDA", file: "mida-mark.webp", width: 480, height: 153 },
  { name: "Astra", file: "astra.webp", width: 222, height: 188 },
  { name: "Motorhomes & Caravans", file: "motorhomes-caravans.webp", width: 210, height: 105, scale: 1.1 },
];

export function HomePage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <section className="hero">
        <HomeBanner t={t} />
        <div className="wrap">
          <div className="doors">
            <Link className="door glass o" href="/outsourcing">
              <div className="art">
                <Photo
                  name="mic-office"
                  position="95% 25%"
                  sizes="(max-width: 900px) 70vw, 50vw"
                  alt={t(
                    "ทีมพนักงานออฟฟิศและเจ้าหน้าที่สวมหูฟังทำงานกับแล็ปท็อป",
                    "Office staff and headset agents working on laptops",
                  )}
                />
              </div>
              <div className="tx">
                <span className="bdg">
                  <span>
                    Outsourcing<span className="pl"> Services</span>
                  </span>
                </span>
                <h2>
                  {t(
                    <>
                      <span className="nw">บริการจัดหาพนักงาน</span>
                      <span className="nw">สำหรับองค์กร</span>
                    </>,
                    <>Staffing for organizations</>,
                  )}
                </h2>
                <p>
                  {t(
                    <>
                      <span className="nw">สรรหา</span> <span className="nw">จัดจ้าง</span>{" "}
                      <span className="nw">ดูแล</span> <span className="nw">จ่ายเงินเดือน</span>{" "}
                      <span className="nw">นำส่งเอกสาร</span> <span className="nw">จบในที่เดียว</span>{" "}
                      <span className="nw">ลดภาระ HR</span> <span className="nw">ลดต้นทุนให้องค์กร</span>
                    </>,
                    <>
                      Recruitment, hiring, staff care, payroll and paperwork in one place. Less work for HR, lower costs
                      for your organization.
                    </>,
                  )}
                </p>
                <span className="btn b-pri">
                  {t("ดูบริการ Outsourcing", "See Outsourcing")}
                  <Icon name="arrow" />
                </span>
              </div>
            </Link>
            <Link className="door glass e" href="/events">
              <div className="art">
                <Photo
                  name="event-crew"
                  position="60% 50%"
                  sizes="(max-width: 900px) 70vw, 50vw"
                  alt={t("ทีมงานอีเวนต์ถ่ายรูปร่วมกัน", "Event crew posing together")}
                />
              </div>
              <div className="tx">
                <span className="bdg">
                  <span>
                    <span className="pl">Marketing &amp; Creative </span>Events
                  </span>
                </span>
                <h2>
                  {t(
                    <>
                      จัดงานอีเวนต์และ<span className="nw">กิจกรรมการตลาด</span>
                    </>,
                    <>Marketing events and activities</>,
                  )}
                </h2>
                <p>
                  {t(
                    <>
                      <span className="nw">งานเปิดตัวสินค้า</span> <span className="nw">Roadshow และ Activation</span>{" "}
                      <span className="nw">บูธแสดงสินค้า</span> <span className="nw">สัมมนาและงานองค์กร</span>
                    </>,
                    <>Product launches, roadshows and activations, exhibition booths, seminars and corporate events</>,
                  )}
                </p>
                <span className="btn b-pri">
                  {t("ดูบริการอีเวนต์", "See Events")}
                  <Icon name="arrow" />
                </span>
              </div>
            </Link>
          </div>
          <p className="seek">
            {t(
              <>
                กำลังหางานอยู่? <Link href="/careers">ดูตำแหน่งงานและสมัครออนไลน์</Link>
              </>,
              <>
                Looking for a job? <Link href="/careers">See open positions and apply online</Link>
              </>,
            )}
          </p>
        </div>
      </section>

      <section className="trust" aria-label={t("ความน่าเชื่อถือ", "Why trust us")}>
        <div className="wrap">
          <div className="stats">
            {stats(t).map(({ value, label }) => (
              <div key={label}>
                <CountUp className="g" value={value} />
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="logos">
            {CLIENTS.map(({ name, file, width, height, scale }) => (
              <div key={name} className={height > width * 0.45 ? "tall" : undefined}>
                <Image
                  src={`/clients/${file}`}
                  width={width}
                  height={height}
                  alt={name}
                  sizes="140px"
                  style={scale ? { transform: `scale(${scale})` } : undefined}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec pick" aria-labelledby="pick-h">
        <div className="wrap">
          <div className="hd">
            <p className="eb">How We Help</p>
            <h2 className="t" id="pick-h">
              {t(
                <>
                  ให้ MIC ช่วย<span className="g nw">เรื่องอะไร</span>
                </>,
                <>
                  What can <span className="g">MIC help with?</span>
                </>,
              )}
            </h2>
            <p className="lead">
              {t(
                <>
                  เลือกโจทย์ของคุณ แล้วกรอกข้อมูลติดต่อ <span className="nw">ทีมงานจะเตรียมข้อเสนอ</span>ที่ตรงกับงาน
                </>,
                <>Choose what you need and leave your contact details. Our team will prepare a proposal that fits.</>,
              )}
            </p>
          </div>
          <GoalTiles />
        </div>
      </section>

      <section className="sec out" id="outsourcing" aria-labelledby="out-h">
        <TabSet first="employer">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="bdg">Outsourcing Services</span>
                <h2 className="t" id="out-h">
                  {t(
                    <>
                      ทีมงานที่ใช่ <span className="nw">พร้อมระบบดูแลครบ</span>{" "}
                      <span className="g nw">ตั้งแต่สรรหาจนถึงเงินเดือน</span>
                    </>,
                    <>
                      The right team, fully managed <span className="g">from hiring to payroll</span>
                    </>,
                  )}
                </h2>
              </div>
              <TabList label={t("เลือกมุมมอง", "Choose a view")} className="tabs">
                <Tab id="employer">{t("สำหรับองค์กร", "For companies")}</Tab>
                <Tab id="seeker">{t("สำหรับผู้หางาน", "For job seekers")}</Tab>
              </TabList>
            </div>

            <TabPanel id="employer">
              <div className="svc">
                {services(t).map((s) => (
                  <article className="glass lift" key={s.id}>
                    <span className="ico">
                      <Icon name={s.icon} />
                    </span>
                    <h3>
                      <Link className="cov" href={`/outsourcing#${s.id}`}>
                        {s.title}
                      </Link>
                    </h3>
                    <p>{phrases(s.short)}</p>
                    <span className="dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </article>
                ))}
              </div>
              <h3 className="sub">{t("ขั้นตอนการทำงาน", "How we work")}</h3>
              <ol className="steps">
                {steps(t).map(({ title, text }) => (
                  <li key={title}>
                    <b>{title}</b>
                    <span>{phrases(text)}</span>
                  </li>
                ))}
              </ol>
              <div className="two">
                <div>
                  <h3 className="sub">{t("คำถามที่พบบ่อย", "Common questions")}</h3>
                  <details>
                    <summary>
                      {t("ใครเป็นนายจ้างของพนักงาน Outsource", "Who is the employer of outsourced staff?")}
                    </summary>
                    <p>
                      {t(
                        <>
                          MIC เป็นนายจ้างตามสัญญา ดูแลเงินเดือน ประกันสังคม และเอกสารแรงงาน ส่วนองค์กรของคุณมอบหมายงานและดูแลหน้างาน
                          ถ้างานนั้นเป็นส่วนหนึ่งของธุรกิจของคุณ กฎหมายถือว่าคุณเป็นนายจ้างด้วย (มาตรา 11/1){" "}
                          <Link className="tl" href="/insights/outsource-5">
                            อ่านรายละเอียด
                          </Link>
                        </>,
                        <>
                          MIC is the employer under the contract and handles pay, social security and labour documents.
                          Your company assigns the work and supervises on site. If the work is part of your business,
                          the law treats you as an employer too (Section 11/1).{" "}
                          <Link className="tl" href="/insights/outsource-5">
                            Read the details
                          </Link>
                        </>,
                      )}
                    </p>
                  </details>
                  <details>
                    <summary>
                      {t(
                        "ถ้าพนักงานลาหรือลาออก จะหาคนแทนได้เร็วแค่ไหน",
                        "How fast can you replace someone who is on leave or resigns?",
                      )}
                    </summary>
                    <p>
                      {t(
                        "ระบุระยะเวลาหาคนแทนไว้ในสัญญา เช่น ภายใน X วันทำการ พร้อมทีมสำรองสำหรับตำแหน่งที่ต้องมีคนประจำทุกวัน",
                        "The contract states the replacement time, for example within X working days, with a back-up team for positions that must be filled every day.",
                      )}
                    </p>
                  </details>
                  <details>
                    <summary>{t("คิดค่าบริการอย่างไร", "How is the fee calculated?")}</summary>
                    <p>
                      {t(
                        "คิดจากค่าจ้างและสวัสดิการของพนักงาน บวกค่าบริหารจัดการ ขอใบเสนอราคาแบบแจกแจงทุกรายการได้",
                        "Staff pay and benefits plus a management fee. You can ask for a quote that lists every item.",
                      )}
                    </p>
                  </details>
                  <p className="small">
                    {t(
                      "คำตอบเป็นตัวอย่าง ให้ปรับตามเงื่อนไขสัญญาจริง",
                      "Sample answers. Adjust them to the actual contract terms.",
                    )}
                  </p>
                </div>
                <div>
                  <h3 className="sub">{t("อุตสาหกรรมที่ให้บริการ", "Industries we serve")}</h3>
                  <div className="pills">
                    <span>{t("ค้าปลีกและห้างสรรพสินค้า", "Retail and department stores")}</span>
                    <span>{t("สินค้าอุปโภคบริโภค", "Consumer goods")}</span>
                    <span>{t("ยานยนต์", "Automotive")}</span>
                    <span>{t("โรงงานและอุตสาหกรรม", "Factories and industry")}</span>
                    <span>{t("โลจิสติกส์และคลังสินค้า", "Logistics and warehousing")}</span>
                    <span>{t("ธนาคารและประกัน", "Banking and insurance")}</span>
                    <span>{t("เทคโนโลยีและสื่อสาร", "Technology and telecoms")}</span>
                  </div>
                  <div className="row">
                    <Link className="btn b-pri" href="/contact?service=outsourcing">
                      {t("ขอใบเสนอราคา", "Get a quote")}
                      <Icon name="arrow" />
                    </Link>
                    <Link className="btn b-glass" href="/outsourcing">
                      {t("ดูรายละเอียดบริการ", "See service details")}
                    </Link>
                  </div>
                </div>
              </div>
            </TabPanel>
            <TabPanel id="seeker">
              <div className="seekp">
                <div>
                  <h3 className="sub" style={{ marginTop: 0 }}>
                    {t("หางานกับ MIC", "Find work with MIC")}
                  </h3>
                  <p className="lead">
                    {t(
                      <>
                        งานประจำ สัญญาจ้าง และงานพาร์ทไทม์ในองค์กรลูกค้า สมัครได้ทั้งบนเว็บ<span className="nw">และผ่าน LINE</span>
                      </>,
                      <>
                        Permanent, contract and part-time jobs at our clients’ companies. Apply on this site or on LINE.
                      </>,
                    )}
                  </p>
                  <Ticks items={jobPerks(t)} />
                  <div className="row">
                    <Link className="btn b-pri" href="/careers">
                      {t("ดูตำแหน่งงานทั้งหมด", "See all positions")}
                    </Link>
                    <Soon
                      className="btn b-line"
                      message={t(
                        "ยังไม่ได้ใส่ลิงก์ LINE Official Account",
                        "The LINE Official Account link has not been added yet",
                      )}
                    >
                      {t("สมัครผ่าน LINE", "Apply on LINE")}
                    </Soon>
                  </div>
                </div>
                <div className="frame">
                  <Scene name="office" alt={t("ภาพประกอบทีมพนักงาน", "Illustration of a staff team")} />
                </div>
              </div>
            </TabPanel>
          </div>
        </TabSet>
      </section>

      <section className="sec ev" id="events" aria-labelledby="ev-h">
        <div className="wrap">
          <div className="hd">
            <p className="eb">Marketing &amp; Creative Events</p>
            <h2 className="t" id="ev-h">
              {t(
                <>
                  ไอเดีย โปรดักชัน <span className="nw">และทีมหน้างาน</span> <span className="g nw">ครบในงานเดียว</span>
                </>,
                <>
                  Ideas, production and on-site crew, <span className="g">all in one event</span>
                </>,
              )}
            </h2>
            <p className="lead">
              {t(
                <>
                  ตั้งแต่คิดคอนเซ็ปต์ ออกแบบ สร้างเวทีและบูธ <span className="nw">จนถึงดูแลวันงาน</span>{" "}
                  <span className="nw">พร้อมทีมงานหน้างาน</span>
                  <span className="nw">จากฝั่ง Outsourcing</span> ของ MIC เอง
                </>,
                <>
                  From concept, design and stage and booth building to running the event day, with on-site crew from
                  MIC’s own Outsourcing side
                </>,
              )}
            </p>
          </div>
          <div className="reel-wrap">
            <Soon
              className="reel"
              label={t("เล่นวิดีโอรวมผลงาน", "Play the showreel")}
              message={t("ยังไม่มีวิดีโอรวมผลงาน (30–60 วินาที)", "The showreel video (30–60 seconds) is not available yet")}
            >
              <span className="bg">
                <Scene name="showreel" />
              </span>
              <span className="play" aria-hidden="true"></span>
              <span className="cap">{t("ดูวิดีโอรวมผลงาน (Showreel)", "Watch the showreel")}</span>
            </Soon>
          </div>
          <WorksWithHeading
            heading={
              <h3 className="sub" id="works-h">
                {t("ผลงานล่าสุด", "Recent work")}
              </h3>
            }
            kinds={workKinds(t)}
            items={works(t).map((work) => ({
              id: work.id,
              kind: work.kind,
              card: <WorkCard lang={lang} work={work} heading="h4" />,
            }))}
          />
          <p className="small">
            {t(
              <>
                ภาพจากหน้า Portfolio ของ MIC ใน Lovable · ชื่องาน ลูกค้า และสถานที่{" "}
                <span className="nw">เขียนจากสิ่งที่เห็นในภาพ</span> รอยืนยัน
              </>,
              <>
                Photos from MIC’s portfolio page on Lovable · Event names, clients and places are described from what is
                visible in the photos, pending confirmation
              </>,
            )}
          </p>
          <div className="row mid">
            <Link className="btn b-pri" href="/works">
              {t("ดูผลงานทั้งหมด", "See all work")}
              <Icon name="arrow" />
            </Link>
            <Link className="btn b-glass" href="/events#brief">
              {t("ส่ง Brief งานอีเวนต์", "Send an event brief")}
            </Link>
          </div>
        </div>
      </section>

      <section className="sec syn" aria-labelledby="syn-h">
        <div className="wrap">
          <div className="hd">
            <p className="eb">Better Together</p>
            <h2 className="t" id="syn-h">
              {t(
                <>
                  ตั้งแต่วันเปิดตัวจนถึง<span className="nw">ยอดขายหน้าร้าน</span> <span className="g nw">ด้วยทีมเดียว</span>
                </>,
                <>
                  From launch day to in-store sales, <span className="g">with one team</span>
                </>,
              )}
            </h2>
            <p className="lead">
              {t(
                "ตัวอย่างโครงการที่ใช้ทั้งทีมอีเวนต์และทีมพนักงานของ MIC ภายใต้ผู้ประสานงานคนเดียว",
                "An example project that uses both MIC’s event team and staffing team under one coordinator",
              )}
            </p>
          </div>
          <ol className="flow">
            {flow(t).map(({ unit, label, title, text }) => (
              <li className="glass" key={title}>
                <span className={`chip ${UNIT_CHIP[unit]}`}>{label}</span>
                <b>{title}</b>
                <span className="d">{phrases(text)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec cases" aria-labelledby="case-h">
        <div className="wrap">
          <div className="hd">
            <p className="eb">Case Study</p>
            <h2 className="t" id="case-h">
              {t(
                <>
                  ผลงานที่<span className="g nw">วัดผลได้</span>
                </>,
                <>
                  Results <span className="g">you can measure</span>
                </>,
              )}
            </h2>
          </div>
          <div className="duo">
            <article className="case glass">
              <h3>{t("ชื่อโครงการและชื่อลูกค้า", "Project name and client name")}</h3>
              <dl>
                <div>
                  <dt>{t("โจทย์", "The brief")}</dt>
                  <dd>
                    {t("ลูกค้าต้องการอะไร ภายในเวลาและงบเท่าไร", "What the client needed, by when and on what budget")}
                  </dd>
                </div>
                <div>
                  <dt>{t("สิ่งที่ MIC ทำ", "What MIC did")}</dt>
                  <dd>{t("บริการที่ใช้ จำนวนทีมงาน และไฮไลต์ของงาน", "Services used, team size and event highlights")}</dd>
                </div>
                <div>
                  <dt>{t("ผลลัพธ์", "The result")}</dt>
                  <dd>
                    {t(
                      <>
                        ตัวเลขจริง เช่น ยอดขายเพิ่ม X% <span className="nw">ภายใน X สัปดาห์</span> หรือผู้ร่วมงาน{" "}
                        <span className="nw">X,XXX คน</span>
                      </>,
                      <>Real figures, such as sales up X% in X weeks or X,XXX attendees</>,
                    )}
                  </dd>
                </div>
              </dl>
              <Link className="btn b-glass" href="/works/fest">
                {t("ดูตัวอย่างหน้า case study", "See a sample case study page")}
                <Icon name="arrow" />
              </Link>
            </article>
            <figure className="quote on">
              <blockquote>
                {t(
                  <>
                    พื้นที่สำหรับคำรับรอง<span className="nw">จากลูกค้าจริง</span> <span className="nw">1–2 ประโยค</span>
                  </>,
                  <>Space for a testimonial from a real client, 1–2 sentences</>,
                )}
              </blockquote>
              <figcaption>
                {t(
                  <>
                    ชื่อ-นามสกุล · ตำแหน่ง · บริษัท <span className="nw">(ได้รับอนุญาตให้เผยแพร่)</span>
                  </>,
                  <>Full name · Position · Company (with permission to publish)</>,
                )}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="sec car" id="careers" aria-labelledby="car-h">
        <div className="wrap">
          <span className="bdg">{t("ร่วมงานกับเรา", "Work with us")}</span>
          <h2 className="t" id="car-h">
            {t(
              <>
                ตำแหน่งงาน<span className="g nw">ล่าสุด</span>
              </>,
              <>
                Latest <span className="g">job openings</span>
              </>,
            )}
          </h2>
          <div className="cgrid">
            <div>
              <JobSearch />
              <p className="small">{t("ตำแหน่งตัวอย่างสำหรับต้นแบบ", "Sample positions for the prototype")}</p>
            </div>
            <aside className="join on">
              <h3>{t("ไม่เจอตำแหน่งที่ใช่", "Can’t find the right position?")}</h3>
              <p>
                {t(
                  <>
                    ฝากประวัติไว้กับเรา หรือลงทะเบียนเป็น<span className="nw">ทีมงานอีเวนต์</span>
                    <span className="nw">แบบรายวัน</span> แล้วเราจะติดต่อ<span className="nw">เมื่อมีงานที่ตรงกับคุณ</span>
                  </>,
                  <>
                    Leave your details with us, or register as daily event crew. We will contact you when there is work
                    that suits you.
                  </>,
                )}
              </p>
              <Soon
                className="btn b-line"
                message={t(
                  "ยังไม่ได้ใส่ลิงก์ LINE Official Account",
                  "The LINE Official Account link has not been added yet",
                )}
              >
                {t("สมัครผ่าน LINE", "Apply on LINE")}
              </Soon>
              <Link className="btn b-glass" href="/careers#event-staff">
                {t("ลงทะเบียนทีมงานอีเวนต์", "Register as event crew")}
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="sec" id="insights" aria-labelledby="post-h">
        <div className="wrap">
          <div className="hd">
            <p className="eb">Insights</p>
            <h2 className="t" id="post-h">
              {t(
                <>
                  บทความและ<span className="g nw">ความรู้</span>
                </>,
                <>
                  Articles and <span className="g">insights</span>
                </>,
              )}
            </h2>
          </div>
          <div className="posts">
            {posts(t)
              .slice(0, 3)
              .map((post) => (
                <PostCard lang={lang} post={post} key={post.id} />
              ))}
          </div>
          <div className="row mid">
            <Link className="btn b-glass" href="/insights">
              {t("ดูบทความทั้งหมด", "See all articles")}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <ContactSection lang={lang} />
    </Thai>
  );
}
