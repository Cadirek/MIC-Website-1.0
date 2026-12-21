import { say, type Lang, type Say } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Link } from "@/components/link";
import { Icon, type IconName } from "@/components/icon";
import { Photo } from "@/components/media";
import { Soon } from "@/components/soon";
import { Waiting } from "@/components/waiting";
import { Thai, phrases } from "@/lib/thai";
import { COMPANY, hours, TEAM, address } from "@/content/company";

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

const values = (t: Say): { icon: IconName; title: string; text: string }[] => [
  {
    icon: "pay",
    title: t("ราคาโปร่งใส", "Transparent pricing"),
    text: t(
      "แจกแจงทุกรายการก่อนเริ่มงาน [ได้งานคุณภาพ][ในงบที่ตกลงกัน]",
      "Every item is listed before work starts, so you get quality within the agreed budget",
    ),
  },
  {
    icon: "clip",
    title: t("วางแผนจากข้อมูล", "Planning based on data"),
    text: t(
      "เริ่มจากเป้าหมายของแบรนด์ แล้ววัดผลได้หลังจบงาน",
      "We start from your brand’s goals and measure the results after the event",
    ),
  },
  {
    icon: "team",
    title: t("ทีมงานมืออาชีพ", "Professional team"),
    text: t(
      "โปรดิวเซอร์ นักออกแบบ และทีมหน้างาน[ที่ใส่ใจรายละเอียด]",
      "Producers, designers and on-site crew who care about the details",
    ),
  },
];

export function AboutPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner">
        <section className="ph">
          <div className="wrap split">
            <div>
              <p className="eb">About MIC Organize</p>
              <h1>
                {t(
                  <>
                    ทุกงานคือโอกาส<span className="g nw">เล่าเรื่องแบรนด์</span>
                  </>,
                  <>
                    Every event is a chance to <span className="g">tell your brand’s story</span>
                  </>,
                )}
              </h1>
              <p className="lead">
                {t(
                  <>
                    MIC Organize ก่อตั้งขึ้นเพื่อยกระดับมาตรฐานการจัดงานในประเทศไทย{" "}
                    <span className="nw">วันนี้เราดูแลทั้งงานอีเวนต์</span> <span className="nw">และทีมพนักงาน</span>
                    <span className="nw">ที่ทำงานให้ลูกค้าทุกวัน</span>
                  </>,
                  <>
                    MIC Organize was founded to raise the standard of events in Thailand. Today we run events and also
                    look after the staff who work for our clients every day.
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
            <figure className="pic" style={{ aspectRatio: "8/5.6" }}>
              <Photo
                first
                name="iris"
                alt={t(
                  "ทีมงานถ่ายรูปรวมหน้าบูธในงานกิจกรรมกลางแจ้ง",
                  "The team in a group photo in front of a booth at an outdoor event",
                )}
              />
            </figure>
          </div>
        </section>

        <section aria-label={t("MIC โดยสรุป", "MIC at a glance")}>
          <div className="wrap">
            <div className="tri glass">
              <div>
                <b className="g">500+</b>
                <span>{t("โครงการที่ทำสำเร็จ", "projects completed")}</span>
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
                    งานอีเวนต์ที่ดีต้องมีทีมหน้างานที่พร้อม ส่วนทีมขายหน้าร้านก็ขายได้ดีขึ้น<span className="nw">เมื่อมีกิจกรรมช่วยดึงคน</span>{" "}
                    <span className="nw">เราจึงดูแลทั้งสองด้านเอง</span> ลูกค้าไม่ต้องประสานหลายบริษัท
                  </>,
                  <>
                    A good event needs a well-prepared on-site team, and in-store sales teams sell more when an activity
                    draws people in. That is why we run both sides ourselves, so you don’t have to coordinate several
                    companies.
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

        <section className="sec" aria-labelledby="a-vl">
          <div className="wrap">
            <div className="hl">
              <p className="eb">What to Expect</p>
              <h2 className="t" id="a-vl">
                {t(
                  <>
                    สิ่งที่ลูกค้า<span className="g nw">คาดหวังได้</span>
                  </>,
                  <>
                    What clients <span className="g">can expect</span>
                  </>,
                )}
              </h2>
            </div>
            <div className="vals">
              {values(t).map(({ icon, title, text }) => (
                <div key={title}>
                  <span className="ico">
                    <Icon name={icon} />
                  </span>
                  <h3>{title}</h3>
                  <p>{phrases(text)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="team" aria-labelledby="a-tm">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Our Team</p>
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
            </div>
            <div className="tm">
              {TEAM.map(({ name, role, initials }) => (
                <div className="glass" key={role}>
                  <span className={initials ? "av" : "av no"} aria-hidden="true">
                    {initials || <Icon name="user" />}
                  </span>
                  <b>{name || <Waiting>{t("รอใส่ชื่อ", "Name to be added")}</Waiting>}</b>
                  <small>{role}</small>
                </div>
              ))}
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
                  <dt>{t("ใบอนุญาตจัดหางาน", "Recruitment licence")}</dt>
                  <dd>
                    {COMPANY.recruitmentLicence || (
                      <Waiting>{t("รอใส่เลขที่ ถ้าให้บริการสรรหา", "Number to be added if recruitment is offered")}</Waiting>
                    )}
                  </dd>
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
                <Link className="btn b-glass" href="/careers">
                  {t("ร่วมงานกับ MIC", "Work at MIC")}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
