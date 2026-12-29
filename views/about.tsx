import { say, type Lang, type Say } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { DuoIcon, PlanningArt, WelcomeArt, type DuoName } from "@/components/about-art";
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

const goals = (t: Say): { icon: DuoName; title: string; text: string }[] => [
  {
    icon: "target",
    title: t("วิสัยทัศน์", "Vision"),
    text: t(
      "เป็นทีมแรกที่แบรนด์นึกถึง เมื่อต้องการทั้งคนและงานอีเวนต์",
      "To be the first team brands think of when they need both people and events",
    ),
  },
  {
    icon: "flag",
    title: t("พันธกิจ", "Mission"),
    text: t(
      "สร้างงานที่ดีให้คนทำงาน และสร้างผลลัพธ์ที่วัดได้ให้แบรนด์",
      "To create good jobs for people and measurable results for brands",
    ),
  },
  {
    icon: "people",
    title: t("ด้านบุคลากร", "People"),
    text: t(
      "ดูแลตั้งแต่สรรหา คัดเลือก และอบรม ไปจนถึงสัญญาจ้าง เงินเดือน และประกันสังคม",
      "From recruitment, selection and training to contracts, payroll and social security",
    ),
  },
  {
    icon: "mega",
    title: t("ด้านอีเวนต์", "Events"),
    text: t(
      "วางแผน ออกแบบ ผลิต และดูแลหน้างาน พร้อมสรุปผลตามตัวชี้วัดที่ตกลงร่วมกัน",
      "Planned, designed, produced and managed on site, then reviewed against the targets we agreed",
    ),
  },
];

/* Portraits from MIC, in the order they are shown. */
const CREW: PhotoName[] = ["team-13", "team-16", "team-14", "team-20", "team-17", "team-22", "team-15", "team-25"];

/* The first letters spell MIC, so the titles stay in English on the Thai page too. */
const values = (t: Say): { icon: DuoName; title: string; text: string; more: string }[] => [
  {
    icon: "paper",
    title: "Make it clear",
    text: t("ชัดเจนตั้งแต่วันแรก", "Clear from day one"),
    more: t(
      "บอกราคา ขอบเขตงาน และข้อจำกัดให้ครบก่อนเริ่ม ไม่ให้ใครต้องเดา",
      "We share the price, the scope and the limits before we start, so nobody has to guess",
    ),
  },
  {
    icon: "link",
    title: "In it together",
    text: t("ลูกค้า พนักงาน และเรา เป็นทีมเดียวกัน", "Clients, staff and MIC are one team"),
    more: t(
      "ฟังทั้งคนจ้างและคนทำงาน เพราะงานจะออกมาดีเมื่อทั้งสองฝ่ายไปด้วยกันได้",
      "We listen to those who hire and those who do the work, because good work needs both",
    ),
  },
  {
    icon: "shield",
    title: "Count on us",
    text: t("รับงานแล้ว ดูแลจนจบ", "When we take a job, we see it through"),
    more: t(
      "เตรียมแผนสำรอง อยู่กับหน้างาน และแจ้งปัญหาพร้อมทางแก้",
      "We keep a back-up plan, stay on site and bring a solution with every problem",
    ),
  },
];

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
                    งานที่ดี
                    <br />
                    เริ่มจาก<span className="g nw">คนที่พร้อม</span>
                  </>,
                  <>
                    Good work starts with <span className="g">people who are ready</span>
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
            <PlanningArt
              label={t("ภาพลายเส้นทีมงานสามคนวางแผนงานด้วยกันที่โต๊ะ", "Line drawing of three people planning at a desk")}
            />
          </div>
        </section>

        <section aria-labelledby="a-st">
          <div className="wrap split">
            <figure className="pic">
              <Photo
                name="city-office"
                alt={t(
                  "คนทำงานในออฟฟิศสว่างที่มองเห็นวิวตึกในเมือง",
                  "People at work in a bright office with a view of the city",
                )}
              />
            </figure>
            <div>
              <h2 id="a-st">{t("ที่มาของเรา", "Our story")}</h2>
              <p className="lead">
                {t(
                  "บริษัทก่อตั้งขึ้นด้วยความตั้งใจที่จะยกระดับมาตรฐานการจัดงานในประเทศไทย ตลอดกว่า 10 ปีที่ผ่านมา เราส่งมอบงานแล้วกว่า 500\u00a0โครงการ ให้ลูกค้าองค์กรกว่า 20\u00a0ราย และปัจจุบันมีพนักงานในความดูแลกว่า 200 คน",
                  "The company was founded to raise the standard of events in Thailand. Over more than 10 years we have completed 500+ projects for 20+ corporate clients, and today we have 200+ staff in our care.",
                )}
              </p>
              <p className="lead">
                {t(
                  "เราให้ความสำคัญกับทั้งความสำเร็จของลูกค้าและคุณภาพชีวิตการทำงานของพนักงาน โดยยึดหลักการทำงานที่ชัดเจน ร่วมมือกันเป็นทีมเดียว และรับผิดชอบจนจบงาน",
                  "We care about our clients’ success and our staff’s quality of working life alike. We work clearly, act as one team and stay responsible until the job is done.",
                )}
              </p>
            </div>
          </div>
        </section>

        <section id="purpose" aria-labelledby="a-pp">
          <div className="wrap">
            <h2 id="a-pp">{t("วิสัยทัศน์ พันธกิจ และสิ่งที่เราทำ", "Vision, mission and what we do")}</h2>
            <ul className="goals">
              {goals(t).map(({ icon, title, text }) => (
                <li key={title}>
                  <DuoIcon name={icon} />
                  <h3>{title}</h3>
                  <p>{text}</p>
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

        <section id="way" aria-labelledby="a-wa">
          <div className="wrap">
            <h2 id="a-wa">
              {t(
                <>
                  วิถี <span className="g">MIC</span>
                </>,
                <>
                  The <span className="g">MIC Way</span>
                </>,
              )}
            </h2>
            <ul className="vals">
              {values(t).map(({ icon, title, text, more }) => (
                <li className="glass" key={title}>
                  <DuoIcon name={icon} />
                  <h3 lang="en">{title}</h3>
                  <b>{text}</b>
                  <p>{more}</p>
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
