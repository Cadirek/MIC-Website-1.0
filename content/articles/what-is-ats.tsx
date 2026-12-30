import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("การติดตามผู้สมัคร 1 คนผ่านระบบ ATS", "Following 1 applicant through an ATS"),
  t("องค์กรแบบใดที่ควรเริ่มต้นใช้งาน ATS?", "Which companies should start using an ATS?"),
  t("ความเข้าใจผิดที่พบบ่อยเกี่ยวกับระบบ ATS", "A common misunderstanding about ATS"),
  t("ฟีเจอร์ที่ควรมีตั้งแต่วันแรก vs. ฟีเจอร์ที่รอเพิ่มภายหลังได้", "Features to have from day one, and features that can wait"),
  t("แผนการวางระบบ ATS ให้ใช้งานได้จริงภายใน 6 สัปดาห์", "A 6-week plan to set up an ATS that people really use"),
  t("ตัวเลข 4 ตัวชี้วัด (KPI) ที่ควรติดตามทุกเดือน", "4 measures (KPIs) to follow every month"),
  t("บทสรุป", "Conclusion"),
];

const stages = (t: Say): Item[] => [
  [
    t("สมัครแล้ว (Applied):", "Applied:"),
    t(
      "ระบบทำหน้าที่รวบรวมใบสมัครจากทุกช่องทางและตรวจสอบรายชื่อซ้ำ ส่วนคนทำหน้าที่ตรวจสอบว่าตำแหน่งงานดังกล่าวยังคงเปิดรับสมัครอยู่หรือไม่",
      "the system gathers applications from every channel and finds repeated names. People check whether the position is still open.",
    ),
  ],
  [
    t("คัดกรอง (Screening):", "Screening:"),
    t(
      "ระบบช่วยจัดกลุ่มผู้สมัครตามคำตอบและคุณสมบัติที่ตั้งไว้ ส่วนคนทำหน้าที่อ่านรายละเอียดเชิงลึกและคัดเลือกผู้ที่เหมาะสมเข้าสู่รอบสัมภาษณ์",
      "the system groups applicants by their answers and the requirements you set. People read the details and choose who goes on to an interview.",
    ),
  ],
  [
    t("สัมภาษณ์ (Interview):", "Interview:"),
    t(
      "ระบบช่วยส่งจดหมายนัดหมาย แจ้งเตือน และจัดเก็บแบบประเมินผล ส่วนคนทำหน้าที่สัมภาษณ์พูดคุยและลงคะแนนประเมิน",
      "the system sends invitations and reminders, and keeps the assessment forms. People hold the interview and give the scores.",
    ),
  ],
  [
    t("เสนองาน (Offer):", "Offer:"),
    t(
      "ระบบช่วยจัดเตรียมเอกสารและบันทึกขั้นตอนการอนุมัติ ส่วนคนทำหน้าที่เจรจาเงื่อนไขการทำงานและตอบข้อสงสัยให้กับผู้สมัคร",
      "the system prepares documents and records each approval. People discuss the working conditions and answer the applicant’s questions.",
    ),
  ],
  [
    t("เริ่มงาน (Hired / Onboarding):", "Hired and onboarding:"),
    t(
      "ระบบช่วยส่งต่อข้อมูลผู้สมัครไปยังระบบ HR และระบบเงินเดือน (Payroll) โดยอัตโนมัติ ส่วนคนทำหน้าที่ต้อนรับและปฐมนิเทศสอนงาน",
      "the system passes the applicant’s data to the HR and payroll systems automatically. People welcome the new employee, introduce the company and teach the job.",
    ),
  ],
];

const suited = (t: Say) => [
  t(
    "เปิดรับสมัครงานหลายตำแหน่งพร้อมกัน หรือมีหลายสาขาที่ต้องบริหารจัดการ",
    "You recruit for several positions at once, or have several branches to manage",
  ),
  t("มีผู้เกี่ยวข้องในกระบวนการคัดเลือกมากกว่า 2 คนขึ้นไป", "More than 2 people are involved in choosing applicants"),
  t(
    "มีการเปิดรับตำแหน่งงานเดิมซ้ำๆ ตลอดทั้งปี และต้องการดึงฐานข้อมูลผู้สมัครเก่ากลับมาพิจารณาใหม่",
    "You recruit for the same positions all year and want to look again at earlier applicants",
  ),
  t(
    "จำเป็นต้องจัดทำรายงานวัดผลว่าองค์กรใช้เวลาและค่าใช้จ่ายในการสรรหาบุคลากรไปเท่าไร",
    "You have to report how much time and money recruitment takes",
  ),
];

const features = (t: Say): Item[] => [
  [
    t("ควรมีตั้งแต่วันแรก (Must-Have):", "From day one (must have):"),
    t(
      "แบบฟอร์มสมัครงานที่ใช้งานบนมือถือได้สะดวก, ระบบค้นหาภาษาไทยได้อย่างถูกต้อง, การกำหนดสิทธิ์การเข้าถึงรายตำแหน่งหรือรายสาขา, ข้อความแจ้งความเป็นส่วนตัว (PDPA) พร้อมระบบตั้งวันลบข้อมูล และความสามารถในการส่งออก (Export) ข้อมูลทั้งหมดได้",
      "an application form that is easy to use on a phone, search that handles Thai correctly, access rights by position or branch, a privacy notice (PDPA) with dates set for deleting data, and the ability to export all your data.",
    ),
  ],
  [
    t("เพิ่มภายหลังได้ (Nice-to-Have):", "Can be added later (nice to have):"),
    t(
      "ฟีเจอร์จับคู่ผู้สมัครกับตำแหน่งด้วย AI, ระบบสัมภาษณ์ผ่านวิดีโอในตัว, รายงานเชิงลึกแบบปรับแต่งเอง, ระบบลงประกาศหลายเว็บไซต์พร้อมกัน และแชตบอตสำหรับตอบคำถามผู้สมัคร",
      "AI that matches applicants with positions, built-in video interviews, detailed custom reports, posting to several websites at once, and a chatbot that answers applicants’ questions.",
    ),
  ],
];

const plan = (t: Say): Item[] => [
  [
    t("สัปดาห์ที่ 1:", "Week 1:"),
    t(
      "วาดผังขั้นตอนการสรรหาที่ใช้งานอยู่จริง และตัดขั้นตอนที่ไม่จำเป็นหรือไม่มีใครนำผลลัพธ์ไปใช้จริงออกไป",
      "draw the recruitment steps you really use, and remove any that are not needed or whose results nobody uses",
    ),
  ],
  [
    t("สัปดาห์ที่ 2:", "Week 2:"),
    t(
      "กำหนดสถานะในระบบ ผู้รับผิดชอบหลัก และระยะเวลามาตรฐานของแต่ละขั้นตอน",
      "set the stages in the system, the main person responsible and the standard time for each step",
    ),
  ],
  [
    t("สัปดาห์ที่ 3:", "Week 3:"),
    t(
      "ตั้งค่าแบบฟอร์มสมัครงาน ข้อความแจ้งเตือนอัตโนมัติ และกำหนดสิทธิ์การเข้าถึงข้อมูลของผู้เกี่ยวข้อง",
      "set up the application form, the automatic messages and each person’s access to data",
    ),
  ],
  [
    t("สัปดาห์ที่ 4:", "Week 4:"),
    t(
      "ทดลองใช้งานจริงกับ 1 ตำแหน่งงาน โดยให้พนักงานในบริษัทลองจำลองการสมัครผ่านโทรศัพท์มือถือ",
      "try it with 1 real position, and ask your own staff to go through a practice application on their phones",
    ),
  ],
  [
    t("สัปดาห์ที่ 5:", "Week 5:"),
    t(
      "จัดอบรมหัวหน้างาน โดยเน้นเพียง 2 เรื่องหลักคือ วิธีการเปิดดูใบสมัคร และวิธีการลงคะแนนประเมินผล",
      "train supervisors in just 2 things: how to open an application and how to enter their scores",
    ),
  ],
  [
    t("สัปดาห์ที่ 6:", "Week 6:"),
    t(
      "เปิดใช้งานกับทุกตำแหน่งงาน และหยุดรับใบสมัครผ่านช่องทางเดิมอย่างเด็ดขาด",
      "use it for every position, and stop accepting applications through the old channels completely",
    ),
  ],
];

const measures = (t: Say): Item[] => [
  [
    t("ระยะเวลาในการสรรหา (Time to Fill):", "Time to fill:"),
    t(
      "จำนวนวันตั้งแต่เปิดรับสมัครจนกระทั่งผู้สมัครตอบรับข้อเสนอเข้าทำงาน",
      "the number of days from opening the position until an applicant accepts the offer",
    ),
  ],
  [
    t("จุดคอขวดของกระบวนการ:", "Bottleneck:"),
    t("ขั้นตอนที่ผู้สมัครต้องรอคอยหรือค้างสถานะนานที่สุด", "the step where applicants wait, or stay at the same stage, the longest"),
  ],
  [
    t("ประสิทธิภาพของช่องทาง (Quality of Source):", "Quality of source:"),
    t(
      "ช่องทางที่ส่งผู้สมัครเข้ามาแล้วผ่านช่วงทดลองงานได้จริง ไม่ใช่ดูแค่ช่องทางที่ได้จำนวนใบสมัครมากที่สุด",
      "which channels bring people who really pass probation, not only which bring the most applications",
    ),
  ],
  [
    t("อัตราการละทิ้งใบสมัคร (Drop-off Rate):", "Drop-off rate:"),
    t(
      "สัดส่วนของผู้สมัครที่เริ่มต้นกรอกใบสมัครแล้วกดออกกลางทาง",
      "the share of applicants who begin the form and leave before finishing it",
    ),
  ],
];

export default function WhatIsAts({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่องค์กรต้องแข่งขันกันสรรหาบุคลากรที่มีความสามารถ หากข้อมูลใบสมัครยังคงกระจัดกระจายอยู่ทั้งในอีเมล แอปพลิเคชันแชต และแฟ้มเอกสารกระดาษ คำถามพื้นฐานอย่าง “ผู้สมัครคนนี้ดำเนินงานถึงขั้นตอนไหนแล้ว” อาจต้องเสียเวลาสอบถามกันหลายคน กว่าจะได้คำตอบก็อาจพลาดผู้สมัครที่ใช่ไปเสียแล้ว ระบบ ATS (Applicant Tracking System) จึงถูกพัฒนาขึ้นเพื่อเข้ามาตอบโจทย์และแก้ไขปัญหานี้โดยเฉพาะ",
            "Companies are competing for capable people. If applications are still scattered across email, chat apps and paper files, even a basic question such as “Which stage has this applicant reached?” may mean asking several people. By the time you have the answer, you may have lost the right person. An applicant tracking system (ATS) was developed to solve exactly this problem.",
          )}
        </p>
        <p>
          {t(
            "ATS คือระบบศูนย์กลางที่ช่วยรวบรวมข้อมูลผู้สมัครทุกคนไว้ในที่เดียว และติดตามสถานะของแต่ละคนตั้งแต่เริ่มยื่นใบสมัครจนถึงวันเริ่มงานจริง ในบทความนี้ เราจะพาไปทำความเข้าใจว่าระบบนี้ช่วยยกระดับงานสรรหาได้อย่างไร องค์กรขนาดใดที่ควรเริ่มต้นใช้งาน และมีแนวทางในการวางระบบอย่างไรไม่ให้กลายเป็นภาระเพิ่มให้กับทีมงาน",
            "An ATS is a central system that keeps every applicant’s information in one place and follows each person from application to first working day. This article explains how it improves recruitment, what size of company should start using one, and how to set it up without giving your team more work.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "เพื่อให้การจัดการเป็นไปอย่างเป็นระบบและตรวจสอบได้ การทำงานใน ATS จะแบ่งออกเป็น 5 สถานะหลัก ดังนี้",
            "To keep the process organised and easy to check, work in an ATS is divided into 5 main stages:",
          )}
        </p>
        <ol>{lines(stages(t))}</ol>
        <p>
          {t(
            "ทั้งนี้ ในทุกๆ สถานะควรกำหนดผู้รับผิดชอบหลักจำนวน 1 คน และกำหนดระยะเวลาการทำงาน (SLA) ไว้อย่างชัดเจน เช่น ต้องคัดกรองใบสมัครให้เสร็จสิ้นภายใน 2 วันทำการ เพราะระบบจะสามารถส่งการแจ้งเตือนได้ก็ต่อเมื่อรู้ว่าจุดใดคือความล่าช้า",
            "Give every stage 1 main person responsible and a clear time limit (SLA), such as screening applications within 2 working days. The system can send a reminder only when it knows what counts as late.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "ไม่ใช่ทุกองค์กรที่จำเป็นต้องลงทุนระบบขนาดใหญ่ทันที โดยองค์กรที่เหมาะแก่การนำ ATS มาใช้งานมักมีลักษณะดังต่อไปนี้",
            "Not every company needs to invest in a large system straight away. An ATS usually suits companies like these:",
          )}
        </p>
        <ul>{plainLines(suited(t))}</ul>
        <p>
          {t(
            "ในทางกลับกัน หากองค์กรเปิดรับพนักงานเพียงปีละไม่กี่ตำแหน่ง การใช้ตารางออนไลน์ที่แชร์ร่วมกันพร้อมการจำกัดสิทธิ์การเข้าถึงอย่างเหมาะสมก็เพียงพอแล้ว เพราะการซื้อระบบที่ใหญ่เกินความจำเป็นมักจบลงด้วยการที่ทีมงานไม่ใช้งานและกลับไปใช้แชตส่วนตัวเหมือนเดิม",
            "If you fill only a few positions a year, a shared online spreadsheet with properly limited access is enough. When a system is bigger than you need, the team often stops using it and goes back to private chats.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ผู้สมัครและฝ่ายบุคคลจำนวนมากมักเข้าใจผิดว่าระบบ ATS จะทำหน้าที่ปฏิเสธผู้สมัครโดยอัตโนมัติทันทีหากไม่พบคำสำคัญ (Keywords) ในเรซูเม่ แต่ในความเป็นจริง ผลลัพธ์ขึ้นอยู่กับการตั้งค่าของแต่ละองค์กรเป็นหลัก ระบบส่วนใหญ่ทำหน้าที่เพียงช่วยจัดเรียงและค้นหาข้อมูลเท่านั้น ส่วนการคัดออกอัตโนมัติจะเกิดขึ้นจาก “คำถามบังคับ” (Knockout Questions) ที่องค์กรเป็นคนกำหนดขึ้นมาเอง ดังนั้น ฝ่ายบุคคลจึงควรตั้งคำถามบังคับเฉพาะเงื่อนไขที่จำเป็นต่อการปฏิบัติงานจริงๆ เท่านั้น",
            "Many applicants and HR teams believe an ATS automatically rejects anyone whose résumé lacks certain keywords. In fact, the result depends mainly on how each company sets it up. Most systems only sort and search the information. Automatic rejection comes from “knockout questions” that the company writes itself, so HR should use them only for conditions the job really requires.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "เพื่อให้งบประมาณการลงทุนเกิดความคุ้มค่าที่สุด องค์กรควรแบ่งลำดับความสำคัญของฟีเจอร์ดังนี้",
            "To get the best value from your budget, put the features in order of importance:",
          )}
        </p>
        <ul>{lines(features(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <ul>{lines(plan(t))}</ul>
        <p>
          {t(
            "ทั้งนี้ ขั้นตอนสุดท้ายถือเป็นจุดที่สำคัญที่สุด เพราะหากองค์กรยังคงอนุญาตให้มีการรับใบสมัครผ่านแชตส่วนตัวควบคู่กันไป ข้อมูลในระบบจะไม่สมบูรณ์และจะไม่มีใครเชื่อถือรายงานสรุปผลจากระบบอีกต่อไป",
            "The last step matters most. If you still allow applications through private chats at the same time, the data in the system will be incomplete and nobody will trust its reports.",
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <ol>{lines(measures(t))}</ol>
        <h2 id="part-8">{titles[7]}</h2>
        <p>
          {t(
            "ระบบ ATS ไม่ได้ทำหน้าที่หาคนเก่งให้องค์กรโดยอัตโนมัติ แต่ช่วยให้มั่นใจได้ว่าจะไม่มีผู้สมัครคนใดตกหล่น ทำให้ทุกคนในทีมมองเห็นสถานะเดียวกัน และช่วยให้องค์กรรู้ชัดเจนว่างานสรรหาเกิดความล่าช้าที่ขั้นตอนใด",
            "An ATS does not find good people for you automatically. It makes sure no applicant is missed, lets everyone in the team see the same status, and shows clearly which step of recruitment is causing delay.",
          )}
        </p>
        <p>
          {t(
            "ก่อนตัดสินใจเลือกระบบ องค์กรควรวาดขั้นตอนการทำงานของตัวเองให้ชัดเจนและกำหนดผู้รับผิดชอบในทุกสถานะให้เรียบร้อย เพราะเมื่อฐานรากนี้พร้อมแล้ว จะเริ่มต้นจากระบบขนาดเล็กก่อนแล้วค่อยต่อยอดเพิ่มเทคโนโลยี AI เข้ามาในภายหลังก็ไม่สายเกินไป",
            "Before you choose a system, draw your own steps clearly and name the person responsible for every stage. Once that foundation is ready, it is not too late to start with a small system and add AI afterwards.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
                "Personal Data Protection Act B.E. 2562 (2019), Thailand (PDPA)",
              )}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
