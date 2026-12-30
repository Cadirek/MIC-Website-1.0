import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("เริ่มต้นจาก “ปัญหา” ไม่ใช่จาก “เครื่องมือ”", "Start with the problem, not the tool"),
  t("7 กลุ่มเครื่องมือ AI สำหรับงานสรรหาที่ HR ควรรู้จัก", "7 groups of AI recruitment tools HR should know"),
  t("วิธีการทดสอบระบบด้วยข้อมูลของตัวเอง (Proof of Concept)", "How to test a system with your own data (proof of concept)"),
  t("ตารางให้คะแนนก่อนตัดสินใจซื้อระบบ (Vendor Scorecard)", "A scorecard to complete before you buy"),
  t("สัญญาณเตือนที่ควรชะลอการซื้อ", "Warning signs that you should wait"),
  t("บทสรุป", "Conclusion"),
];

const problems = (t: Say): Item[] => [
  [
    t("ประกาศงานแล้วมีคนสมัครน้อย:", "Few people apply to your ads:"),
    t(
      "ควรดูกลุ่มเครื่องมือช่วยเขียนประกาศ หรือค้นหาผู้สมัครเชิงรุก",
      "look at tools that help write job ads or actively search for candidates",
    ),
  ],
  [
    t("ใบสมัครมากจนอ่านไม่ทัน:", "Too many applications to read:"),
    t("ควรดูกลุ่มเครื่องมือคัดกรองเรซูเม่", "look at résumé screening tools"),
  ],
  [
    t("ผู้สมัครเงียบหายก่อนวันสัมภาษณ์:", "Applicants go quiet before the interview:"),
    t("ควรดูกลุ่มเครื่องมือแชตและนัดหมายอัตโนมัติ", "look at chat and automatic scheduling tools"),
  ],
  [
    t("สัมภาษณ์แล้วยังไม่รู้ว่าทำงานได้จริงหรือไม่:", "After the interview, you still do not know if they can do the job:"),
    t("ควรดูกลุ่มเครื่องมือทดสอบทักษะ", "look at skill assessment tools"),
  ],
  [
    t("ผู้สัมภาษณ์หลายคนให้ความเห็นไม่ตรงกัน:", "Interviewers disagree:"),
    t(
      "ควรดูกลุ่มเครื่องมือสัมภาษณ์ผ่านวิดีโอ หรือสรุปการสัมภาษณ์",
      "look at video interview tools or tools that summarise interviews",
    ),
  ],
];

const tools = (t: Say): Item[] => [
  [
    t("กลุ่มช่วยเขียนประกาศงาน (Augmented Writing):", "Job ad writing (augmented writing):"),
    t(
      "เช่น Textio ช่วยปรับถ้อยคำในประกาศรับสมัครงานให้มีความชัดเจนและไม่กีดกันผู้สมัคร เหมาะกับองค์กรที่ลงประกาศภาษาอังกฤษเป็นประจำ",
      "for example, Textio helps make the wording of job ads clear and free of language that shuts people out. It suits companies that often advertise in English.",
    ),
  ],
  [
    t("กลุ่มค้นหาผู้สมัคร (Talent Sourcing):", "Finding candidates (talent sourcing):"),
    t(
      "เช่น LinkedIn Hiring Assistant ช่วยค้นหาและติดต่อผู้ที่มีคุณสมบัติใกล้เคียงกับตำแหน่งงาน เหมาะกับตำแหน่งงานสำนักงานและผู้เชี่ยวชาญเฉพาะด้าน",
      "for example, LinkedIn Hiring Assistant helps find and contact people whose background is close to the position. It suits office jobs and specialists.",
    ),
  ],
  [
    t("กลุ่มคัดกรองและจัดการใบสมัคร (ATS & Resume Screening):", "Screening and managing applications (ATS):"),
    t(
      "เช่น Manatal และ SmartRecruiters (ซึ่ง SAP เข้าซื้อกิจการในปี 2568) ช่วยรวบรวมใบสมัครไว้ในที่เดียวและช่วยจับคู่คุณสมบัติกับตำแหน่งงาน",
      "for example, Manatal and SmartRecruiters (acquired by SAP in 2025) keep applications in one place and help match people’s qualifications with positions.",
    ),
  ],
  [
    t("กลุ่มแชตและนัดหมาย (Conversational AI & Scheduling):", "Chat and scheduling (conversational AI):"),
    t(
      "เช่น Paradox ช่วยตอบคำถามเบื้องต้นและจัดการนัดหมายเวลาสัมภาษณ์อัตโนมัติ เหมาะกับงานที่ต้องการรับคนจำนวนมาก (High-Volume Hiring)",
      "for example, Paradox answers basic questions and arranges interview times automatically. It suits high-volume hiring.",
    ),
  ],
  [
    t("กลุ่มทดสอบทักษะ (Skill Assessment):", "Skill assessment:"),
    t(
      "เช่น TestGorilla และ Vervoe เปิดโอกาสให้ผู้สมัครทำแบบทดสอบหรือโจทย์ที่ใกล้เคียงกับการปฏิบัติงานจริงเพื่อวัดความสามารถ",
      "for example, TestGorilla and Vervoe measure ability by giving applicants tests or tasks close to the real work.",
    ),
  ],
  [
    t("กลุ่มสัมภาษณ์ผ่านวิดีโอ (Video Interviewing):", "Video interviewing:"),
    t(
      "เช่น HireVue ช่วยให้ผู้สมัครสามารถตอบคำถามชุดเดียวกันตามเวลาที่สะดวก ทำให้ทีมสรรหาเปรียบเทียบผู้สมัครได้ง่ายขึ้น",
      "for example, HireVue lets applicants answer the same set of questions at a time that suits them, so the recruitment team can compare them more easily.",
    ),
  ],
  [
    t("กลุ่มสรุปการสัมภาษณ์ (Interview Intelligence):", "Interview summaries (interview intelligence):"),
    t(
      "ช่วยถอดเสียงการสนทนาและเรียบเรียงประเด็นสำคัญตามเกณฑ์ที่ตั้งไว้ ซึ่งมีทั้งรูปแบบเครื่องมือเฉพาะทางและฟีเจอร์เสริมในโปรแกรมประชุมออนไลน์ที่องค์กรอาจใช้งานอยู่แล้ว",
      "these transcribe the conversation and arrange the main points under your criteria. Some are specialist tools. Others are extra features in online meeting programs you may already use.",
    ),
  ],
];

const trial = (t: Say) => [
  t(
    "เลือกตำแหน่งงานที่ปิดรับสมัครไปแล้ว ซึ่งองค์กรทราบผลชัดเจนว่าใครผ่านการคัดเลือกและทำงานได้ดี",
    "Choose a position that has already closed, where you know clearly who was selected and who has worked well.",
  ),
  t(
    "นำใบสมัครจำนวน 50 ใบ มาลบชื่อ รูปถ่าย เบอร์โทรศัพท์ และข้อมูลส่วนบุคคลที่ระบุตัวตนออก",
    "Take 50 applications and remove names, photos, phone numbers and any other personal data that identifies someone.",
  ),
  t(
    "ทดสอบใส่ข้อมูลให้ครบทุกรูปแบบ ทั้งใบสมัครภาษาไทย ภาษาอังกฤษ และไฟล์ที่เป็นภาพสแกน",
    "Test every format: applications in Thai, applications in English and scanned images.",
  ),
  t(
    "เปรียบเทียบผลลัพธ์ของระบบกับผลการคัดเลือกจริง พร้อมจดบันทึกว่ามีคนเก่งที่ระบบมองข้ามไปกี่คน",
    "Compare the system’s results with the real selection, and note how many good people it missed.",
  ),
  t(
    "จับเวลาการทำงานจริงทั้งหมดที่ทีมงานต้องใช้ โดยรวมเวลาที่ใช้ในการตรวจสอบและแก้ไขผลลัพธ์จากระบบด้วย",
    "Time all the work your team has to do, including checking and correcting the system’s results.",
  ),
];

const scorecard = (t: Say) => [
  {
    rule: t("แก้ปัญหาหลักได้", "Solves the main problem"),
    weight: "30%",
    detail: t("พิจารณาจากผลทดสอบจริงกับใบสมัครขององค์กร", "Judge by real test results with your own applications"),
  },
  {
    rule: t("รองรับภาษาไทย", "Supports Thai"),
    weight: "20%",
    detail: t(
      "สามารถอ่านชื่อ ที่อยู่ และวุฒิการศึกษาภาษาไทยได้อย่างถูกต้อง",
      "Reads names, addresses and qualifications in Thai correctly",
    ),
  },
  {
    rule: t("ความปลอดภัยของข้อมูล", "Data security"),
    weight: "20%",
    detail: t(
      "ความชัดเจนเรื่องสถานที่เก็บข้อมูล วิธีลบข้อมูล และข้อตกลงการประมวลผลข้อมูล",
      "Clear about where data is kept, how it is deleted and the data processing agreement",
    ),
  },
  {
    rule: t("เชื่อมต่อระบบเดิมได้", "Connects to your current system"),
    weight: "15%",
    detail: t(
      "สามารถส่งข้อมูลเข้าสู่ระบบ HR เดิมได้โดยไม่ต้องพิมพ์ซ้ำ",
      "Sends data to your current HR system without typing it again",
    ),
  },
  {
    rule: t("ต้นทุนรวม", "Total cost"),
    weight: "15%",
    detail: t(
      "พิจารณาทั้งค่าบริการรายปี ค่าติดตั้ง ค่าอบรม และค่าใช้จ่ายหากเลิกใช้งาน",
      "Consider the yearly fee, set-up, training and the cost of leaving",
    ),
  },
];

const warnings = (t: Say) => [
  t(
    "ผู้ขายกล่าวอ้างว่าระบบสามารถตัดสินใจรับหรือไม่รับคนแทนมนุษย์ได้ทั้งหมด",
    "The vendor claims the system can make every hiring decision in place of people",
  ),
  t(
    "ไม่สามารถตอบได้อย่างชัดเจนว่าข้อมูลผู้สมัครถูกเก็บไว้ที่ใดหรือมีขั้นตอนการลบอย่างไร",
    "They cannot say clearly where applicants’ data is kept or how it is deleted",
  ),
  t("ปฏิเสธไม่ให้องค์กรทดลองใช้งานระบบด้วยชุดข้อมูลของตัวเอง", "They refuse to let you try the system with your own data"),
  t(
    "นำสีหน้าหรือน้ำเสียงมาใช้ให้คะแนนบุคลิกภาพโดยไม่มีหลักฐานยืนยันว่าเกี่ยวข้องกับผลงานจริง",
    "The system scores personality from facial expressions or tone of voice, with no evidence of a link to real performance",
  ),
  t(
    "บังคับทำสัญญาระยะยาวเพียงอย่างเดียว และไม่อนุญาตให้ส่งออก (Export) ข้อมูลออกมาได้",
    "They offer only a long contract and do not allow you to export your data",
  ),
];

export default function AiRecruitmentTools({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const weight = t("น้ำหนัก", "Weight");
  const detail = t("รายละเอียด", "Details");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่เทคโนโลยีด้านทรัพยากรบุคคล (HR Tech) พัฒนาไปอย่างรวดเร็ว รายชื่อเครื่องมือ AI สำหรับงานสรรหามีให้อ่านมากมาย แต่รายชื่อเหล่านั้นก็มักเก่าเร็ว เพราะบริษัทผู้พัฒนาถูกซื้อกิจการ เปลี่ยนชื่อ หรือปรับโครงสร้างราคาอยู่เสมอ สิ่งที่จะช่วยให้องค์กรตัดสินใจได้ยั่งยืนกว่าคือการเข้าใจว่าเครื่องมือ AI มีกี่กลุ่ม และแต่ละกลุ่มเข้ามาช่วยแก้ปัญหาอะไรในกระบวนการทำงาน",
            "HR technology is developing quickly. There are many lists of AI recruitment tools to read, but they soon go out of date, because the companies behind the tools are bought, renamed or change their prices all the time. What helps you decide in the longer term is knowing which groups of tools exist and which problem each group solves.",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะมาแบ่งเครื่องมือ AI สำหรับงานสรรหาออกเป็น 7 กลุ่มตามปัญหาที่ช่วยแก้ไข พร้อมยกตัวอย่างเครื่องมือจริง วิธีการทดสอบด้วยข้อมูลขององค์กรเอง และแบบฟอร์มให้คะแนนก่อนตัดสินใจลงทุนซื้อระบบ",
            "This article sorts AI recruitment tools into 7 groups by the problem they solve. It gives examples of real tools, a way to test them with your own data and a scorecard to complete before you invest.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ก่อนที่จะตัดสินใจดูระบบหรือเครื่องมือใดๆ องค์กรควรระบุให้ชัดเจนก่อนว่าคอขวดของงานสรรหาอยู่ที่ขั้นตอนไหน เพื่อเลือกกลุ่มเครื่องมือได้ตรงจุด ดังนี้",
            "Before you look at any system or tool, be clear about which step of recruitment is holding you up. Then you can choose the right group:",
          )}
        </p>
        <ul>{lines(problems(t))}</ul>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "(หมายเหตุ: ชื่อเครื่องมือที่ยกมาเป็นเพียงตัวอย่างเพื่อให้เห็นภาพ ไม่ใช่การจัดอันดับหรือคำแนะนำให้ซื้อ ความสามารถ ราคา และการรองรับภาษาไทยควรตรวจสอบกับผู้ให้บริการอีกครั้ง)",
            "(Note: the tools named here are only examples. This is not a ranking or advice to buy. Please check features, prices and Thai language support with each provider.)",
          )}
        </p>
        <ol>{lines(tools(t))}</ol>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "การสาธิตระบบ (Demo) จากผู้ขายมักใช้ชุดข้อมูลที่ถูกเตรียมมาเป็นอย่างดี ดังนั้นองค์กรจึงควรทดสอบระบบด้วยตนเองตาม 5 ขั้นตอนต่อไปนี้",
            "A vendor’s demo usually runs on carefully prepared data, so test the system yourself in these 5 steps:",
          )}
        </p>
        <ol>{plainLines(trial(t))}</ol>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "เพื่อไม่ให้ความน่าตื่นตาตื่นใจของเทคโนโลยีมาทำให้เกณฑ์การตัดสินใจเปลี่ยนกลางทาง องค์กรควรตกลงค่าน้ำหนักคะแนนร่วมกันก่อนดูการสาธิต ดังนี้",
            "Impressive technology can change your criteria halfway through. To prevent that, agree on the weight of each score before you see a demo:",
          )}
        </p>
        <table className="tb slim">
          <thead>
            <tr>
              <th scope="col">{t("เกณฑ์", "Criterion")}</th>
              <th scope="col">{weight}</th>
              <th scope="col">{detail}</th>
            </tr>
          </thead>
          <tbody>
            {scorecard(t).map((row) => (
              <tr key={row.rule}>
                <th scope="row">{row.rule}</th>
                <td data-l={weight}>{row.weight}</td>
                <td data-l={detail}>{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "หากพบลักษณะต่อไปนี้ในการนำเสนอของผู้ขาย องค์กรควรชะลอการตัดสินใจและพิจารณาอย่างรอบคอบ",
            "If you see any of these in a vendor’s presentation, delay your decision and think carefully:",
          )}
        </p>
        <ul>{plainLines(warnings(t))}</ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "เครื่องมือ AI สำหรับงานสรรหาบุคลากรมีให้เลือกหลากหลาย แต่องค์กรส่วนใหญ่ไม่จำเป็นต้องลงทุนใช้งานให้ครบทั้ง 7 กลุ่ม เพียงแค่เลือกเริ่มต้นจาก 1 กลุ่มที่ช่วยแก้ปัญหาหลักขององค์กรได้จริง ทดสอบด้วยใบสมัครของตัวเอง และวัดผลจากเวลาที่ประหยัดได้จริง",
            "There are many AI recruitment tools to choose from, but most companies do not need all 7 groups. Start with the 1 group that really solves your main problem, test it with your own applications, and measure the time it actually saves.",
          )}
        </p>
        <p>
          {t(
            "สำหรับองค์กรที่มีปริมาณการรับคนไม่มากนักหรือเป็นเพียงความต้องการในช่วงสั้นๆ การเลือกใช้บริการผู้ให้บริการ Outsourcing ที่มีทีมงานและเครื่องมือ AI พร้อมใช้งานอยู่แล้ว อาจเป็นทางเลือกที่คุ้มค่ากว่าการลงทุนซื้อระบบมาดูแลเองในระยะยาว",
            "If you do not hire many people, or need them only for a short time, an outsourcing provider that already has a team and AI tools in place may be better value in the long run than buying a system and looking after it yourself.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              <a
                href="https://www.shrm.org/topics-tools/news/technology/augmented-writing-technology-boosts-diversity-initiatives"
                target="_blank"
                rel="noopener"
              >
                SHRM, Augmented Writing Technology Boosts Diversity Initiatives
              </a>
            </li>
            <li>
              <a
                href="https://news.linkedin.com/2025/hiring-assistant-globally-available"
                target="_blank"
                rel="noopener"
              >
                LinkedIn, Hiring Assistant to launch globally in English
              </a>{" "}
              {t("(2568)", "(2025)")}
            </li>
            <li>
              <a
                href="https://www.smartrecruiters.com/news/sap-completes-acquisition-of-smartrecruiters/"
                target="_blank"
                rel="noopener"
              >
                SmartRecruiters, SAP Completes Acquisition of SmartRecruiters
              </a>{" "}
              {t("(2568)", "(2025)")}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
