import { say, type Lang, type Say } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Link } from "@/components/link";
import { Icon, type IconName } from "@/components/icon";
import { Photo } from "@/components/media";
import { Soon } from "@/components/soon";
import { Waiting } from "@/components/waiting";
import { Thai, phrases } from "@/lib/thai";
import { COMPANY, hours, team, address } from "@/content/company";

export const aboutMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/about", {
    title: t("เกี่ยวกับเรา", "About Us"),
    description: t(
      "MIC Organize ดูแลทั้งงานอีเวนต์และทีมพนักงาน Outsource ในบริษัทเดียว",
      "MIC Organize runs events and supplies outsourced staff, all in one company",
    ),
  });
};

const purpose = (t: Say) => [
  {
    label: t("วิสัยทัศน์", "Vision"),
    text: t(
      "เป็นทีมแรกที่แบรนด์นึกถึง [เมื่อต้องการทั้งคน][และงานอีเวนต์]",
      "To be the first team brands think of when they need both people and events",
    ),
    more: t(
      "เราอยากให้ชื่อ MIC หมายถึงทีมที่พร้อมทำงาน งานที่เสร็จตามกำหนด และผลลัพธ์ที่อธิบายได้",
      "We want the name MIC to mean a team that is ready, work that is done on time and results we can explain",
    ),
  },
  {
    label: t("พันธกิจ", "Mission"),
    text: t(
      "ทำให้แบรนด์ทำงานง่ายขึ้น [ด้วยทีมงานที่พร้อม][และงานที่วัดผลได้]",
      "To make work easier for brands, with a team that is ready and results they can measure",
    ),
    more: t(
      "เราเปลี่ยนเป้าหมายของลูกค้าให้เป็นแผนที่ลงมือทำได้จริง แล้วรับผิดชอบตั้งแต่วันแรกจนส่งมอบงาน",
      "We turn a client’s goals into a plan that works on the ground, and stay responsible from day one to handover",
    ),
  },
];

const promises = (t: Say): { icon: IconName; title: string; text: string }[] => [
  {
    icon: "mega",
    title: t("แบรนด์และองค์กร", "Brands and companies"),
    text: t(
      "แผนที่ชัดเจนทั้งงบ เวลา และตัวชี้วัด พร้อมผู้ประสานงานคนเดียวที่ตอบได้ทุกเรื่อง",
      "A clear plan with budget, timing and targets, and one coordinator who can answer for all of it",
    ),
  },
  {
    icon: "team",
    title: t("พนักงานและทีมงาน", "Staff and crew"),
    text: t(
      "งานที่รู้รายละเอียดก่อนเริ่ม ค่าจ้างที่ถูกต้อง และคนของ MIC ที่ปรึกษาได้ตลอดสัญญา",
      "Jobs with clear details before they start, correct pay, and someone at MIC to turn to throughout the contract",
    ),
  },
  {
    icon: "spark",
    title: t("คนที่มาร่วมงาน", "People who attend"),
    text: t(
      "กิจกรรมที่สนุก ปลอดภัย และทำให้จำแบรนด์ได้หลังกลับบ้าน",
      "Activities that are fun, safe and make the brand worth remembering afterwards",
    ),
  },
  {
    icon: "scale",
    title: t("คู่ค้าและสังคม", "Partners and society"),
    text: t(
      "การทำงานที่ซื่อตรง เคารพกฎหมายแรงงาน และดูแลข้อมูลส่วนบุคคลตาม PDPA",
      "Honest dealings that respect labour law and protect personal data under the PDPA",
    ),
  },
];

/* The first letters spell MIC, so the titles stay in English on the Thai page too. */
const values = (t: Say) => [
  {
    title: "Make it clear",
    text: t("ชัดเจนตั้งแต่วันแรก ลูกค้าไม่ต้องเดา", "Clear from day one, so nobody has to guess"),
    how: [
      t("แยกทุกรายการในใบเสนอราคา", "Every item shown on the quote"),
      t("ตกลงตัวชี้วัดก่อนเริ่มงาน", "Targets agreed before work starts"),
      t("สรุปผลหลังจบงาน พร้อมสิ่งที่ควรปรับ", "A summary afterwards, with what to improve"),
    ],
  },
  {
    title: "In it together",
    text: t("ลูกค้า พนักงาน และเรา เป็นทีมเดียวกัน", "Clients, staff and MIC work as one team"),
    how: [
      t("มีผู้ประสานงานคนเดียวตลอดโครงการ", "One coordinator for the whole project"),
      t("สอนงานทีมก่อนลงพื้นที่จริง", "The team is briefed before going on site"),
      t("ฟังทั้งลูกค้าและคนหน้างาน", "We listen to clients and to the crew"),
    ],
  },
  {
    title: "Count on us",
    text: t("รับงานแล้ว เราดูแลจนจบ", "When we take a job, we see it through"),
    how: [
      t("มีแผนสำรองสำหรับเรื่องไม่คาดคิด", "A back-up plan for the unexpected"),
      t("อยู่หน้างานตั้งแต่ติดตั้งจนเก็บงาน", "On site from set-up to take-down"),
      t("แจ้งปัญหาพร้อมทางแก้", "Problems reported together with a solution"),
    ],
  },
];

const reasons = (t: Say) => [
  t("รู้วันเริ่มงาน ค่าจ้าง และสวัสดิการก่อนเซ็นสัญญา", "You know the start date, pay and benefits before you sign"),
  t(
    "หลายตำแหน่งมีการสอนงานก่อนเริ่ม ไม่มีประสบการณ์ก็สมัครได้",
    "Many positions include training, so you can apply without experience",
  ),
  t("มีผู้ดูแลจาก MIC ให้ปรึกษาตลอดสัญญา", "Someone at MIC supports you throughout your contract"),
  t("สมัครฟรีทุกขั้นตอน เราไม่เรียกเก็บเงินจากผู้สมัคร", "Applying is free. We never ask applicants for money"),
];

export function AboutPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner">
        <section className="ph">
          <div className="wrap split">
            <div>
              <p className="eb">Who We Are</p>
              <h1>
                {t(
                  <>
                    เกี่ยวกับ <span className="g nw">MIC</span>
                  </>,
                  <>
                    About <span className="g">MIC</span>
                  </>,
                )}
              </h1>
              <p className="lead">
                {t(
                  <>
                    MIC Organize จัดหาและดูแลพนักงานให้องค์กร <span className="nw">พร้อมวางแผนและจัดงานอีเวนต์</span>
                    ให้แบรนด์ ตลอดกว่า 10 ปี เราส่งมอบงานมาแล้วกว่า 500 โครงการ ให้ลูกค้าองค์กรกว่า 20 ราย{" "}
                    <span className="nw">และวันนี้มีพนักงานในความดูแล</span>กว่า 200 คน
                  </>,
                  <>
                    MIC Organize supplies and looks after staff for companies, and plans and runs events for brands.
                    Over more than 10 years we have completed 500+ projects for 20+ corporate clients, and today we have
                    200+ staff in our care.
                  </>,
                )}
              </p>
              <div className="row">
                <Link className="btn b-pri" href="/works">
                  {t("ดูผลงาน", "See our work")}
                  <Icon name="arrow" />
                </Link>
                <Link className="btn b-glass" href="/about#company">
                  {t("ข้อมูลบริษัท", "Company details")}
                </Link>
              </div>
            </div>
            <figure className="pic" style={{ aspectRatio: "3/2" }}>
              <Photo
                first
                name="city-office"
                alt={t(
                  "คนทำงานในออฟฟิศสว่างที่มองเห็นวิวตึกในเมือง",
                  "People at work in a bright office with a view of the city",
                )}
              />
            </figure>
          </div>
        </section>

        <section aria-label={t("MIC โดยสรุป", "MIC at a glance")}>
          <div className="wrap">
            <div className="tri glass">
              <div>
                <b className="g">10+</b>
                <span>{t("ปีที่ให้บริการ", "years in service")}</span>
              </div>
              <div>
                <b className="g">2</b>
                <span>{t("ธุรกิจในบริษัทเดียว", "businesses in one company")}</span>
              </div>
              <div>
                <b className="g">1</b>
                <span>{t("ผู้ประสานงานต่อหนึ่งโครงการ", "coordinator per project")}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" aria-labelledby="a-wy">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Why Both</p>
              <h2 className="t" id="a-wy">
                {t(
                  <>
                    ทำไมเราทำ<span className="g nw">ทั้งสองธุรกิจ</span>
                  </>,
                  <>
                    Why we run <span className="g">both businesses</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  <>
                    MIC Organize ก่อตั้งขึ้นเพื่อยกระดับมาตรฐานการจัดงานในประเทศไทย <span className="nw">งานที่ดีต้องมีทีมที่พร้อม</span>{" "}
                    ส่วนทีมขายหน้าร้านก็ขายได้ดีขึ้น
                    <span className="nw">เมื่อมีกิจกรรมช่วยดึงคน</span> <span className="nw">เราจึงดูแลทั้งสองด้านเอง</span>{" "}
                    คุณไม่ต้องประสานหลายบริษัท
                  </>,
                  <>
                    MIC Organize was founded to raise the standard of events in Thailand. A good event needs a
                    well-prepared team, and in-store sales teams sell more when an activity draws people in. That is why
                    we run both sides ourselves, so you don’t have to coordinate several companies.
                  </>,
                )}
              </p>
            </div>
            <div className="pair">
              <Link className="glass lift" href="/outsourcing">
                <span className="bdg">Outsourcing Services</span>
                <h3>{t("คนและระบบหลังบ้าน", "People and back office")}</h3>
                <p>
                  {t(
                    "จัดหาพนักงาน สรรหา Payroll และรับงานหลังบ้านแทนองค์กร",
                    "Staffing, recruitment, payroll and back-office work on your behalf",
                  )}
                </p>
                <span className="go2">
                  {t("ดูบริการ Outsourcing", "See Outsourcing services")}
                  <Icon name="arrow" />
                </span>
              </Link>
              <span className="plus" aria-hidden="true">
                +
              </span>
              <Link className="glass lift" href="/events">
                <span className="bdg">Marketing &amp; Creative Events</span>
                <h3>{t("งานที่สร้างการรับรู้", "Events that build awareness")}</h3>
                <p>
                  {t(
                    "เปิดตัวสินค้า Roadshow บูธ สัมมนา และงานเลี้ยง",
                    "Product launches, roadshows, booths, seminars and parties",
                  )}
                </p>
                <span className="go2">
                  {t("ดูบริการ Events", "See Events services")}
                  <Icon name="arrow" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="sec" id="purpose" aria-labelledby="a-pp">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Our Purpose</p>
              <h2 className="t" id="a-pp">
                {t(
                  <>
                    เป้าหมาย<span className="g nw">ของเรา</span>
                  </>,
                  <>
                    What we <span className="g">work towards</span>
                  </>,
                )}
              </h2>
            </div>
            <dl className="aim on">
              {purpose(t).map(({ label, text, more }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{phrases(text)}</dd>
                  <dd>{more}</dd>
                </div>
              ))}
            </dl>
            <h3 className="vow">{t("สิ่งที่เราตั้งใจทำให้", "What we set out to do for")}</h3>
            <div className="q4 vows">
              {promises(t).map(({ icon, title, text }) => (
                <div key={title}>
                  <span className="ico">
                    <Icon name={icon} />
                  </span>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="way" aria-labelledby="a-wa">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Our Values</p>
              <h2 className="t" id="a-wa">
                {t(
                  <>
                    วิถี <span className="g">MIC</span>
                  </>,
                  <>
                    The <span className="g">MIC Way</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  "ค่านิยม 3 ข้อที่ใช้ตัดสินใจทุกวัน พร้อมสิ่งที่คุณจะเห็นได้ในงานจริง",
                  "Three values that guide our decisions, and what you will see of them in practice",
                )}
              </p>
            </div>
            <ul className="way">
              {values(t).map(({ title, text, how }) => (
                <li className="glass" key={title}>
                  <span className="g" aria-hidden="true">
                    {title[0]}
                  </span>
                  <h3 lang="en">{title}</h3>
                  <p>{text}</p>
                  <ul className="ticks">
                    {how.map((line) => (
                      <li key={line}>
                        <Icon name="check" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec" id="people" aria-labelledby="a-tm">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Our People</p>
              <h2 className="t" id="a-tm">
                {t(
                  <>
                    ทีม<span className="g nw">ผู้บริหาร</span>
                  </>,
                  <>
                    Our <span className="g">management team</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  "คนที่กำหนดทิศทางของบริษัท และรับผิดชอบทุกโครงการร่วมกับทีมหน้างาน",
                  "The people who set the company’s direction and answer for every project together with the on-site teams",
                )}
              </p>
            </div>
            <div className="tm">
              {team(t).map(({ name, role, initials, duty }) => (
                <div className="glass" key={role}>
                  <span className={initials ? "av" : "av no"} aria-hidden="true">
                    {initials || <Icon name="user" />}
                  </span>
                  <b>{name || <Waiting>{t("รอใส่ชื่อ", "Name to be added")}</Waiting>}</b>
                  <small>{role}</small>
                  <p>{duty}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="join" aria-labelledby="a-jn">
          <div className="wrap">
            <div className="reg">
              <div>
                <p className="eb">Careers</p>
                <h2 className="t" id="a-jn">
                  {t(
                    <>
                      ร่วมงาน<span className="g nw">กับ MIC</span>
                    </>,
                    <>
                      Work <span className="g">with MIC</span>
                    </>,
                  )}
                </h2>
                <p className="lead">
                  {t(
                    "มีทั้งงานขายหน้าร้าน งานสำนักงาน คลังสินค้า และทีมงานอีเวนต์ ไม่ว่าจะเป็นงานแรกหรือมีประสบการณ์แล้ว เราอยากให้คุณเริ่มงานอย่างมั่นใจ",
                    "In-store sales, office work, warehouses and event crews. Whether it is your first job or you have experience, we want you to start with confidence.",
                  )}
                </p>
                <div className="row">
                  <Link className="btn b-pri" href="/careers">
                    {t("ดูตำแหน่งงาน", "See open positions")}
                    <Icon name="arrow" />
                  </Link>
                  <Link className="btn b-glass" href="/careers#event-staff">
                    {t("ลงทะเบียนทีมงานอีเวนต์", "Join the event crew")}
                  </Link>
                </div>
              </div>
              <ul className="ticks gist glass">
                {reasons(t).map((line) => (
                  <li key={line}>
                    <Icon name="check" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="sec" id="company" aria-labelledby="a-co">
          <div className="wrap">
            <div className="reg">
              <div>
                <p className="eb">Company Profile</p>
                <h2 className="t" id="a-co">
                  {t(
                    <>
                      ข้อมูลสำหรับ<span className="g nw">ขึ้นทะเบียนผู้ขาย</span>
                    </>,
                    <>
                      Details for <span className="g">vendor registration</span>
                    </>,
                  )}
                </h2>
                <p className="lead">
                  {t(
                    <>
                      ฝ่ายจัดซื้อใช้ข้อมูลนี้ได้ทันที หรือดาวน์โหลด<span className="nw">เอกสารแนะนำบริษัทฉบับเต็ม</span>
                    </>,
                    <>Your purchasing team can use these details right away, or download the full company profile</>,
                  )}
                </p>
                <div className="row">
                  <Soon
                    className="btn b-pri"
                    message={t("ยังไม่มีไฟล์ Company Profile", "The Company Profile file is not available yet")}
                  >
                    <Icon name="file" />
                    {t("ดาวน์โหลด Company Profile", "Download Company Profile")}
                  </Soon>
                </div>
              </div>
              <dl className="fx glass">
                <div>
                  <dt>{t("ชื่อนิติบุคคล", "Registered company name")}</dt>
                  <dd>
                    {COMPANY.legalName || (
                      <Waiting>{t("รอใส่ตามหนังสือรับรอง", "To be added from the company certificate")}</Waiting>
                    )}
                  </dd>
                </div>
                <div>
                  <dt>{t("เลขทะเบียนนิติบุคคล", "Company registration number")}</dt>
                  <dd>{COMPANY.registrationNumber || <Waiting />}</dd>
                </div>
                <div>
                  <dt>{t("สำนักงานใหญ่", "Head office")}</dt>
                  <dd>{address(t)}</dd>
                </div>
                <div>
                  <dt>{t("โทรศัพท์", "Phone")}</dt>
                  <dd>
                    <a className="tl" href={COMPANY.phoneHref}>
                      {COMPANY.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{t("อีเมล", "Email")}</dt>
                  <dd>
                    <a className="tl" href={`mailto:${COMPANY.email}`}>
                      {COMPANY.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{t("เวลาทำการ", "Office hours")}</dt>
                  <dd>{hours(t)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="cta on">
              <div>
                <h2>{t("พร้อมเริ่มงานด้วยกัน", "Ready to work together?")}</h2>
                <p>
                  {t(
                    "เล่าโครงการของคุณให้เราฟัง แล้วมาสร้างงานที่คนจดจำ",
                    "Tell us about your project and let’s create something people remember",
                  )}
                </p>
              </div>
              <div className="row">
                <Link className="btn b-pri" href="/contact">
                  {t("ติดต่อเรา", "Contact us")}
                  <Icon name="arrow" />
                </Link>
                <Link className="btn b-glass" href="/works">
                  {t("ดูผลงาน", "See our work")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
