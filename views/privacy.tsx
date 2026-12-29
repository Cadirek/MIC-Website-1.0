import type { ReactNode } from "react";
import { say, type Lang, type Say } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Icon } from "@/components/icon";
import { Waiting } from "@/components/waiting";
import { Thai } from "@/lib/thai";
import { COMPANY, address } from "@/content/company";

export const privacyMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/privacy", {
    title: t("นโยบายความเป็นส่วนตัว", "Privacy Policy"),
    description: t(
      "MIC Organize เก็บข้อมูลอะไร ใช้ทำอะไร เก็บนานแค่ไหน และคุณมีสิทธิอะไรบ้าง",
      "What MIC Organize collects, why, for how long, and the rights you have",
    ),
  });
};

const summary = (t: Say) => [
  t("เราเก็บเฉพาะข้อมูลที่คุณส่งให้ และที่จำเป็นต่อเรื่องนั้น", "We collect only what you send us and what the matter needs"),
  t("เราไม่ขายข้อมูลของคุณ", "We do not sell your data"),
  t(
    "เราส่งใบสมัครงานให้เฉพาะลูกค้าที่รับคนในตำแหน่งที่คุณสมัคร",
    "We share a job application only with the client hiring for that position",
  ),
  t("คุณขอดู แก้ไข หรือลบข้อมูลของคุณได้", "You can ask to see, correct or delete your data"),
];

/* What the forms ask for is set in worker/index.ts. Change this list when a form changes. */
const collected = (t: Say) => [
  {
    from: t("ติดต่อหรือขอใบเสนอราคา", "Contact and quote requests"),
    data: t("ชื่อ เบอร์โทร อีเมล บริษัท และรายละเอียดงาน", "Name, phone, email, company and project details"),
    use: t("ติดต่อกลับและทำใบเสนอราคา", "To reply and prepare a quote"),
    basis: t("ความยินยอม และการดำเนินการก่อนทำสัญญา", "Consent, and steps before a contract"),
  },
  {
    from: t("สมัครงาน", "Job applications"),
    data: t(
      "ชื่อ เบอร์โทร LINE ID พื้นที่ วันที่เริ่มงานได้ และเรซูเม่ถ้าแนบมา",
      "Name, phone, LINE ID, area, start date, and a résumé if attached",
    ),
    use: t("พิจารณาใบสมัครและนัดสัมภาษณ์", "To review the application and arrange an interview"),
    basis: t("ความยินยอม และการดำเนินการก่อนทำสัญญา", "Consent, and steps before a contract"),
  },
  {
    from: t("ลงทะเบียนทีมงานอีเวนต์", "Event crew registration"),
    data: t(
      "ชื่อ เบอร์โทร LINE ID พื้นที่ งานที่สนใจ และวันที่ว่าง",
      "Name, phone, LINE ID, area, preferred work and available days",
    ),
    use: t("ติดต่อเมื่อมีงานที่ตรงกับคุณ", "To contact you when there is suitable work"),
    basis: t("ความยินยอม", "Consent"),
  },
  {
    from: t("เปิดดูเว็บไซต์", "Visiting the website"),
    data: t("หมายเลข IP และข้อมูลทางเทคนิคของเบราว์เซอร์", "IP address and technical browser details"),
    use: t("รักษาความปลอดภัย และกันการส่งฟอร์มก่อกวน", "To keep the site secure and stop form spam"),
    basis: t("ประโยชน์โดยชอบด้วยกฎหมาย", "Legitimate interest"),
  },
];

/* Suggested periods. Take the <Waiting> marks off once MIC has agreed to them. */
const kept = (t: Say) => [
  {
    what: t("การติดต่อและใบเสนอราคา", "Contact and quote requests"),
    time: t("ไม่เกิน 2 ปีหลังติดต่อกันครั้งล่าสุด", "up to 2 years after our last contact"),
  },
  {
    what: t("ใบสมัครงานที่ยังไม่ได้รับเลือก", "Applications that were not selected"),
    time: t("ไม่เกิน 1 ปีนับจากวันสมัคร", "up to 1 year after you apply"),
  },
  {
    what: t("ทะเบียนทีมงานอีเวนต์", "Event crew register"),
    time: t(
      "จนกว่าคุณจะขอยกเลิก หรือไม่เกิน 2 ปีหลังรับงานครั้งล่าสุด",
      "until you ask to leave, or up to 2 years after your last job",
    ),
  },
];

const sections = (t: Say): { id: string; title: string; body: ReactNode }[] => {
  const data = t("ข้อมูลที่เก็บ", "What we collect");
  const use = t("ใช้เพื่อ และฐานกฎหมาย", "Purpose and legal basis");
  const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;
  return [
    {
      id: "controller",
      title: t("ใครดูแลข้อมูลของคุณ", "Who looks after your data"),
      body: (
        <>
          <p>
            {COMPANY.legalName || <Waiting>{t("รอใส่ชื่อตามหนังสือรับรอง", "Registered name to be added")}</Waiting>}{" "}
            {t(
              "(“MIC Organize” หรือ “เรา”) เป็นผู้ควบคุมข้อมูลส่วนบุคคลที่เก็บผ่านเว็บไซต์นี้ ติดต่อเรื่องข้อมูลส่วนบุคคลได้ที่",
              "(“MIC Organize” or “we”) is the data controller for personal data collected through this website. For anything about your data, contact us at:",
            )}
          </p>
          <ul>
            <li>{address(t)}</li>
            <li>{mail}</li>
            <li>
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "collect",
      title: t("ข้อมูลที่เราเก็บและเหตุผล", "What we collect and why"),
      body: (
        <>
          <table className="tb">
            <thead>
              <tr>
                <th scope="col">{t("เมื่อคุณ", "When you use")}</th>
                <th scope="col">{data}</th>
                <th scope="col">{use}</th>
              </tr>
            </thead>
            <tbody>
              {collected(t).map((row) => (
                <tr key={row.from}>
                  <th scope="row">{row.from}</th>
                  <td data-l={data}>
                    <span>{row.data}</span>
                  </td>
                  <td data-l={use}>
                    <span>
                      {row.use} ({row.basis})
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            {t(
              "ชื่อและเบอร์โทรเป็นข้อมูลที่จำเป็น ถ้าไม่ให้ไว้ เราจะติดต่อกลับไม่ได้ ข้อมูลอื่นให้หรือไม่ให้ก็ได้",
              "We need your name and phone number to reply to you. Everything else is optional.",
            )}
          </p>
          <p>
            {t(
              "ในขั้นสมัครงาน กรุณาอย่าส่งสำเนาบัตรประชาชน เลขบัญชีธนาคาร หรือข้อมูลอ่อนไหว เช่น ศาสนา สุขภาพ และประวัติอาชญากรรม ถ้าคุณได้เข้าทำงาน เราจะขอเอกสารที่จำเป็นและแจ้งรายละเอียดอีกครั้ง",
              "When you apply, please do not send a copy of your ID card, your bank account number or sensitive data such as religion, health or criminal records. If you are hired, we will ask for the documents we need and explain their use then.",
            )}
          </p>
          <p>
            {t(
              "ถ้าคุณยังไม่บรรลุนิติภาวะ กรุณาให้ผู้ปกครองอ่านหน้านี้และยินยอมก่อนส่งข้อมูล",
              "If you are a minor, please ask a parent or guardian to read this page and agree before you send us anything.",
            )}
          </p>
        </>
      ),
    },
    {
      id: "keep",
      title: t("เราเก็บข้อมูลนานแค่ไหน", "How long we keep it"),
      body: (
        <>
          <ul>
            {kept(t).map(({ what, time }) => (
              <li key={what}>
                <strong>{what}</strong> <Waiting>{time}</Waiting>
              </li>
            ))}
          </ul>
          <p>
            {t(
              "เมื่อครบกำหนด เราจะลบข้อมูลหรือทำให้ระบุตัวคุณไม่ได้ ยกเว้นข้อมูลที่กฎหมายกำหนดให้เก็บนานกว่านั้น",
              "After that we delete the data or make it anonymous, unless the law requires us to keep it longer.",
            )}
          </p>
        </>
      ),
    },
    {
      id: "share",
      title: t("เราส่งข้อมูลให้ใครบ้าง", "Who we share it with"),
      body: (
        <>
          <ul>
            <li>
              {t(
                "ลูกค้าที่รับคนในตำแหน่งที่คุณสมัคร เพื่อพิจารณาใบสมัคร",
                "The client hiring for the position you apply for, to review your application",
              )}
            </li>
            <li>
              {t(
                "ผู้ให้บริการระบบ ได้แก่ Cloudflare สำหรับเว็บไซต์และการส่งฟอร์ม และ Google สำหรับอีเมลที่รับฟอร์ม",
                "Our system providers: Cloudflare for the website and form delivery, and Google for the mailbox that receives the forms",
              )}
            </li>
            <li>{t("หน่วยงานของรัฐ เมื่อกฎหมายกำหนด", "Government agencies, when the law requires it")}</li>
          </ul>
          <p>
            {t(
              "ผู้ให้บริการระบบอาจเก็บข้อมูลบนเซิร์ฟเวอร์นอกประเทศไทย เราจึงส่งเท่าที่จำเป็นต่อการให้บริการ",
              "System providers may keep data on servers outside Thailand, so we send only what the service needs.",
            )}
          </p>
          <p>
            {t(
              "ถ้าคุณติดต่อเราทาง LINE หรือเปิดหน้าที่มีแผนที่ Google ผู้ให้บริการนั้นจะได้รับข้อมูลตามนโยบายของเขาเอง",
              "If you contact us on LINE or open a page with a Google map, that provider receives data under its own policy.",
            )}
          </p>
        </>
      ),
    },
    {
      id: "protect",
      title: t("เราดูแลข้อมูลอย่างไร", "How we protect it"),
      body: (
        <>
          <ul>
            <li>
              {t(
                "เว็บไซต์และฟอร์มใช้การเชื่อมต่อแบบเข้ารหัส (HTTPS)",
                "The website and its forms use an encrypted connection (HTTPS)",
              )}
            </li>
            <li>
              {t(
                "ฟอร์มส่งตรงถึงอีเมลของทีมงาน ไม่เก็บสำเนาไว้บนเว็บไซต์",
                "Forms go straight to our team’s mailbox; no copy stays on the website",
              )}
            </li>
            <li>{t("เปิดดูได้เฉพาะคนที่ดูแลเรื่องของคุณ", "Only the people handling your request can open it")}</li>
          </ul>
          <p>
            {t(
              "ถ้าข้อมูลรั่วไหลและมีความเสี่ยงต่อสิทธิของคุณ เราจะแจ้งสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) ภายใน 72 ชั่วโมงหลังทราบเหตุ และแจ้งคุณโดยเร็วถ้ามีความเสี่ยงสูง",
              "If a data breach puts your rights at risk, we will notify the Personal Data Protection Committee office (PDPC) within 72 hours of finding out, and tell you promptly if the risk is high.",
            )}
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      title: t("คุกกี้และสิ่งที่เบราว์เซอร์จำไว้", "Cookies and browser storage"),
      body: (
        <>
          <p>
            {t(
              "เว็บไซต์นี้ไม่ใช้คุกกี้เพื่อโฆษณาหรือติดตามพฤติกรรม เบราว์เซอร์ของคุณจำไว้เพียง 3 อย่าง",
              "This website does not use cookies for advertising or tracking. Your browser remembers three things only:",
            )}
          </p>
          <ul>
            <li>{t("โหมดสว่างหรือโหมดมืดที่คุณเลือก", "Your choice of light or dark mode")}</li>
            <li>{t("ตำแหน่งงานที่คุณบันทึกไว้", "The jobs you saved")}</li>
            <li>{t("คำตอบใน Brief งานที่ยังไม่ได้ส่ง", "Answers in an event brief you have not sent yet")}</li>
          </ul>
          <p>
            {t(
              "ข้อมูลเหล่านี้อยู่ในเครื่องของคุณ และลบได้ด้วยการล้างข้อมูลเว็บไซต์ในเบราว์เซอร์ ส่วน Cloudflare และแผนที่ Google อาจใช้คุกกี้ที่จำเป็นต่อบริการของเขา",
              "These stay on your device, and you can remove them by clearing this site’s data in your browser. Cloudflare and Google Maps may set cookies their own services need.",
            )}
          </p>
        </>
      ),
    },
    {
      id: "photos",
      title: t("ภาพถ่ายจากงานอีเวนต์", "Photos from events"),
      body: (
        <p>
          {t(
            "เราใช้ภาพบรรยากาศงานบางส่วนเป็นผลงานบนเว็บไซต์ ถ้าคุณอยู่ในภาพและไม่ต้องการให้ใช้ ส่งลิงก์ของภาพมาให้เรา แล้วเราจะนำออก",
            "Some photos of our events appear on this website as examples of our work. If you are in one and do not want it used, send us the link and we will take it down.",
          )}
        </p>
      ),
    },
    {
      id: "rights",
      title: t("สิทธิของคุณ", "Your rights"),
      body: (
        <>
          <ul>
            <li>{t("ถอนความยินยอมเมื่อไรก็ได้", "Withdraw your consent at any time")}</li>
            <li>{t("ขอดูและขอสำเนาข้อมูลของคุณ", "See your data and get a copy")}</li>
            <li>{t("ขอให้แก้ไขข้อมูลที่ผิดหรือไม่ครบ", "Have wrong or incomplete data corrected")}</li>
            <li>{t("ขอให้ลบ หรือระงับการใช้ข้อมูล", "Have your data deleted, or its use restricted")}</li>
            <li>{t("คัดค้านการใช้ข้อมูล", "Object to how your data is used")}</li>
            <li>{t("ขอให้ส่งข้อมูลไปยังผู้ให้บริการรายอื่น", "Have your data sent to another provider")}</li>
            <li>{t("ร้องเรียนต่อ สคส. ถ้าเห็นว่าเราทำไม่ถูกต้อง", "Complain to the PDPC if you think we got it wrong")}</li>
          </ul>
          <p>
            {t(
              <>
                ส่งคำขอมาที่ {mail} พร้อมชื่อและเบอร์โทรที่เคยให้ไว้ เราจะยืนยันตัวตนของคุณภายใน 15 วัน และดำเนินการภายใน 30 วัน
                ถ้าต้องใช้เวลานานกว่านั้น เราจะแจ้งเหตุผลให้ทราบ
              </>,
              <>
                Send your request to {mail} with the name and phone number you gave us. We confirm your identity within
                15 days and act on the request within 30 days. If we need longer, we will tell you why.
              </>,
            )}
          </p>
          <p>
            {t(
              "การถอนความยินยอมไม่กระทบสิ่งที่ทำไปก่อนหน้านั้น แต่อาจทำให้เราติดต่อคุณเรื่องงานหรือใบเสนอราคาต่อไม่ได้",
              "Withdrawing consent does not affect what was done before, but we may no longer be able to contact you about work or a quote.",
            )}
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: t("เมื่อนโยบายนี้เปลี่ยน", "Changes to this policy"),
      body: (
        <p>
          {t(
            "เราจะประกาศฉบับใหม่ในหน้านี้พร้อมวันที่ปรับปรุง ถ้าเปลี่ยนวิธีใช้ข้อมูลที่คุณเคยยินยอมไว้ เราจะขอความยินยอมใหม่",
            "We will post the new version here with its date. If we want to use your data in a way you have not agreed to, we will ask you again.",
          )}
        </p>
      ),
    },
  ];
};

export function PrivacyPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  const parts = sections(t);
  return (
    <Thai>
      <div className="inner">
        <section className="ph">
          <div className="wrap">
            <p className="eb">Privacy Policy</p>
            <h1>
              {t(
                <>
                  นโยบาย<span className="g nw">ความเป็นส่วนตัว</span>
                </>,
                <>
                  Privacy <span className="g">policy</span>
                </>,
              )}
            </h1>
            <p className="lead">
              {t(
                "ข้อมูลของคุณเป็นของคุณ หน้านี้บอกว่าเราเก็บอะไร ใช้ทำอะไร และคุณขอให้เราทำอะไรได้บ้าง ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
                "Your data belongs to you. This page explains what we collect, why, and what you can ask us to do with it under Thailand’s Personal Data Protection Act B.E. 2562 (PDPA).",
              )}
            </p>
            <p className="meta">
              {t("มีผลตั้งแต่ ", "In effect from ")}
              <Waiting>{t("รอใส่วันที่", "date to be added")}</Waiting>
            </p>
            <ul className="ticks gist wide glass" aria-label={t("สรุปนโยบาย", "The policy in short")}>
              {summary(t).map((line) => (
                <li key={line}>
                  <Icon name="check" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="ax">
              <nav className="toc" aria-label={t("หัวข้อในนโยบาย", "Sections in this policy")}>
                <b>{t("ในหน้านี้", "On this page")}</b>
                {parts.map(({ id, title }) => (
                  <a href={`#${id}`} key={id}>
                    {title}
                  </a>
                ))}
              </nav>
              <div className="prose">
                {parts.map(({ id, title, body }) => (
                  <section key={id} aria-labelledby={id}>
                    <h2 id={id}>{title}</h2>
                    {body}
                  </section>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
