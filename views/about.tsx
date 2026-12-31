import { say, type Lang, type Say } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { WelcomeArt } from "@/components/about-art";
import { Link } from "@/components/link";
import { Icon } from "@/components/icon";
import { Photo, type PhotoName } from "@/components/media";
import { Thai } from "@/lib/thai";

export const aboutMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/about", {
    title: t("เกี่ยวกับเรา", "About Us"),
    description: t(
      "เอ็มไอซี ออแกไนซ์ เป็นบริษัทผู้ให้บริการด้านบุคลากรและกิจกรรมทางการตลาดแบบครบวงจร ทั้ง Outsourcing และจัดงานอีเวนต์",
      "MIC Organize provides complete staffing and event marketing services: outsourcing and creative events in one company",
    ),
  });
};

const fields = (t: Say): { title: string; text: string }[] => [
  {
    title: t("ด้านบุคลากร", "People"),
    text: t(
      "เราดูแลตั้งแต่การสรรหา คัดเลือก และอบรม ไปจนถึงสัญญาจ้าง เงินเดือน และประกันสังคม ครอบคลุมพนักงานขายหน้าร้าน พนักงานสำนักงาน คลังสินค้า และทีมงานอีเวนต์ เพื่อให้องค์กรมีเวลากับธุรกิจหลักได้อย่างเต็มที่",
      "We take care of everything from recruitment, selection and training to contracts, payroll and social security. This covers in-store sales staff, office staff, warehouse staff and event crews, so companies have their full time for their core business.",
    ),
  },
  {
    title: t("ด้านอีเวนต์", "Events"),
    text: t(
      "เราวางแผน ออกแบบ ผลิต และดูแลหน้างาน ทั้งงานเปิดตัวสินค้า Roadshow บูธแสดงสินค้า สัมมนา และงานเลี้ยง พร้อมสรุปผลตามตัวชี้วัดที่ตกลงร่วมกัน",
      "We plan, design, produce and manage events on site: product launches, roadshows, exhibition booths, seminars and parties. We then report the results against the targets we agreed.",
    ),
  },
  {
    title: t("ความมุ่งมั่น", "Our commitment"),
    text: t(
      "เราเชื่อว่างานที่ดีเริ่มจากคนที่พร้อม จึงให้ความสำคัญกับทั้งความสำเร็จของลูกค้าและคุณภาพชีวิตการทำงานของพนักงาน โดยยึดหลักการทำงานที่ชัดเจน ร่วมมือกันเป็นทีมเดียว และรับผิดชอบจนจบงาน เพื่อเป็นทีมแรกที่แบรนด์นึกถึง เมื่อต้องการทั้งคนและงานอีเวนต์",
      "We believe good work starts with people who are ready, so we care about our clients’ success and our staff’s quality of working life alike. We work clearly, act as one team and stay responsible until the job is done, to be the first team brands think of when they need both people and events.",
    ),
  },
];

/* Portraits from MIC, in the order they are shown. */
const CREW: PhotoName[] = ["team-13", "team-16", "team-14", "team-20", "team-17", "team-22", "team-15", "team-25"];

export function AboutPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner abp">
        <section className="ph">
          <div className="wrap split">
            <div>
              <p className="eb">About MIC</p>
              <h1>
                {t(
                  <>
                    ทำความรู้จัก <span className="g">MIC</span>
                  </>,
                  <>
                    Get to know <span className="g">MIC</span>
                  </>,
                )}
              </h1>
              <p className="lead">
                {t(
                  <>
                    <b>เอ็มไอซี ออแกไนซ์</b> เป็นบริษัทผู้ให้บริการด้านบุคลากรและกิจกรรมทางการตลาดแบบครบวงจร ดำเนินธุรกิจหลัก 2 ด้าน ได้แก่
                    บริการจัดจ้างพนักงานและบริหารจัดการกระบวนการทางธุรกิจ (Outsourcing Services)
                    และบริการจัดงานอีเวนต์และกิจกรรมทางการตลาด (Marketing &amp; Creative Event Organizer)
                  </>,
                  <>
                    <b>MIC Organize</b> provides complete staffing and event marketing services. We run two main
                    businesses: staffing and business process management (Outsourcing Services), and events and
                    marketing activities (Marketing &amp; Creative Event Organizer).
                  </>,
                )}
              </p>
            </div>
            <figure className="pic">
              <Photo
                name="about-10-years"
                alt={t(
                  "ทีมงานแปดคนยืนหน้าเวทีที่มีฉากหลังครบรอบ 10 ปี MIC ORGANIZE",
                  "Eight team members in front of a stage with a MIC ORGANIZE 10th anniversary backdrop",
                )}
                first
              />
            </figure>
          </div>
        </section>

        <section aria-labelledby="a-st">
          <div className="wrap split">
            <figure className="pic">
              <Photo
                name="about-group"
                position="50% 92%"
                alt={t(
                  "คนทำงานแปดคนในออฟฟิศที่มองเห็นวิวตึกในเมือง",
                  "Eight people at work in an office with a view of the city",
                )}
              />
            </figure>
            <div>
              <h2 id="a-st">{t("เกี่ยวกับเรา", "About us")}</h2>
              <p className="lead">
                {t(
                  "บริษัทก่อตั้งขึ้นด้วยความตั้งใจที่จะยกระดับมาตรฐานการจัดงานในประเทศไทย ตลอดกว่า 10 ปีที่ผ่านมา เราส่งมอบงานแล้วกว่า 500\u00a0โครงการ ให้ลูกค้าองค์กรกว่า 20\u00a0ราย และปัจจุบันมีพนักงานในความดูแลกว่า 200 คน",
                  "The company was founded to raise the standard of events in Thailand. Over more than 10 years we have completed 500+ projects for 20+ corporate clients, and today we have 200+ staff in our care.",
                )}
              </p>
            </div>
          </div>
        </section>

        <section aria-label={t("สิ่งที่เราทำและความมุ่งมั่น", "What we do and our commitment")}>
          <div className="wrap">
            <ul className="rail">
              {fields(t).map(({ title, text }) => (
                <li key={title}>
                  <h2>{title}</h2>
                  <p className="lead">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="people" aria-labelledby="a-tm">
          <div className="wrap">
            <h2 id="a-tm">{t("ทีมงานของเรา", "Our team")}</h2>
            <ul className="crew">
              {CREW.map((name) => (
                <li key={name}>
                  <Photo
                    name={name}
                    alt={t("ทีมงาน MIC", "MIC team member")}
                    sizes="(max-width: 600px) 46vw, (max-width: 1140px) 24vw, 250px"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="join" aria-labelledby="a-jn">
          <div className="wrap">
            <div className="hire">
              <WelcomeArt />
              <div>
                <h2 id="a-jn">{t("ร่วมงานกับ MIC", "Work with MIC")}</h2>
                <p className="lead">
                  {t(
                    "ไม่ว่าจะเป็นงานแรกหรือมีประสบการณ์แล้ว เราอยากให้คุณเริ่มงานอย่างมั่นใจ",
                    "Whether it is your first job or you have experience, we want you to start with confidence",
                  )}
                </p>
                <div className="row">
                  <Link className="btn b-pri" href="/careers">
                    {t("ดูตำแหน่งงาน", "See open positions")}
                    <Icon name="arrow" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
