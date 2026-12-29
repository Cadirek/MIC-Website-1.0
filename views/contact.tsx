import { say, type Lang, type Say } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Link } from "@/components/link";
import { Icon, type IconName } from "@/components/icon";
import { MiniSteps } from "@/components/ui";
import { Soon } from "@/components/soon";
import { Waiting } from "@/components/waiting";
import { ContactSection } from "@/components/forms/contact-section";
import { Thai } from "@/lib/thai";
import { COMPANY, address, hours } from "@/content/company";

export const contactMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/contact", {
    title: t("ติดต่อเรา", "Contact Us"),
    description: t(
      "ขอใบเสนอราคา ส่ง Brief งานอีเวนต์ หรือติดต่อ MIC Organize",
      "Ask for a quote, send an event brief or contact MIC Organize",
    ),
  });
};

const reasons = (t: Say): { icon: IconName; title: string; text: string; href: string }[] => [
  {
    icon: "team",
    title: t("ขอใบเสนอราคา Outsourcing", "Get an Outsourcing quote"),
    text: t("จัดหาพนักงาน สรรหา Payroll และ BPO", "Staffing, recruitment, payroll and BPO"),
    href: "/contact?service=outsourcing#form",
  },
  {
    icon: "mega",
    title: t("ส่ง Brief งานอีเวนต์", "Send an event brief"),
    text: t("เลือกประเภทงาน วันที่ และงบใน 1 นาที", "Choose the event type, date and budget in 1 minute"),
    href: "/events#brief",
  },
  {
    icon: "case",
    title: t("สมัครงาน", "Apply for a job"),
    text: t("ดูตำแหน่งที่เปิดรับ หรือลงทะเบียนทีมงานอีเวนต์", "See open positions or register as event crew"),
    href: "/careers",
  },
  {
    icon: "mail",
    title: t("ลูกค้าและพนักงานปัจจุบัน", "Current clients and staff"),
    text: COMPANY.supportEmail,
    href: `mailto:${COMPANY.supportEmail}`,
  },
];

const afterSending = (t: Say) => [
  {
    title: t("ทีมงานติดต่อกลับ", "Our team replies"),
    text: t("ทางโทรศัพท์หรืออีเมล ภายใน X ชั่วโมงทำการ", "By phone or email within X business hours"),
  },
  {
    title: t("คุยรายละเอียด", "We discuss the details"),
    text: t("สรุปโจทย์ งบ และวันเริ่มงาน หรือนัดดูสถานที่", "The brief, budget and start date, or a site visit"),
  },
  {
    title: t("รับใบเสนอราคา", "You receive a quote"),
    text: t("แจกแจงทุกรายการ พร้อมแผนงานเบื้องต้น", "Every item listed, with a first work plan"),
  },
];

export function ContactPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner">
        <section className="ph cen">
          <div className="wrap">
            <p className="eb">Contact</p>
            <h1>
              {t(
                <>
                  เริ่มคุยกับ <span className="g nw">MIC</span>
                </>,
                <>
                  Start a conversation <span className="g">with MIC</span>
                </>,
              )}
            </h1>
            <p className="lead">
              {t(
                <>
                  เลือกเรื่องที่ต้องการ หรือกรอกฟอร์มด้านล่าง<span className="nw">ได้เลย</span>
                </>,
                <>Choose a topic, or fill in the form below</>,
              )}
            </p>
            <div className="rcs">
              {reasons(t).map(({ icon, title, text, href }) => (
                <Link className="glass lift" href={href} key={title}>
                  <span className="ico">
                    <Icon name={icon} />
                  </span>
                  <b>{title}</b>
                  <small>{text}</small>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <ContactSection lang={lang} compact />
        <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="k-af">
          <div className="wrap">
            <div className="aft">
              <div>
                <h2 className="t" id="k-af" style={{ marginTop: 0 }}>
                  {t(
                    <>
                      หลังส่งข้อมูล<span className="g nw">แล้วเกิดอะไรขึ้น</span>
                    </>,
                    <>
                      What happens <span className="g">after you send it</span>
                    </>,
                  )}
                </h2>
                <MiniSteps items={afterSending(t)} />
              </div>
              <div className="map">
                <span className="pin">
                  <Icon name="pin" />
                </span>
                <h3>{t("สำนักงานใหญ่", "Head office")}</h3>
                <p>{address(t)}</p>
                <a
                  className="btn b-glass"
                  style={{ marginTop: "10px" }}
                  href={COMPANY.mapUrl}
                  target="_blank"
                  rel="noopener"
                >
                  {t("เปิดใน Google Maps", "Open in Google Maps")}
                  <Icon name="ext" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="company" aria-labelledby="k-co">
          <div className="wrap">
            <div className="reg">
              <div>
                <p className="eb">Company Profile</p>
                <h2 className="t" id="k-co">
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
      </div>
    </Thai>
  );
}
