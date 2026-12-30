import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("งานแบบใดที่เหมาะกับการนำ AI มาช่วยในบริการ Outsourcing", "Which outsourced work suits AI"),
  t(
    "ผลลัพธ์ที่องค์กรควรเห็นจากการใช้ AI (Key Performance Indicators)",
    "Results you should see from AI (key performance indicators)",
  ),
  t("ความโปร่งใสและการตกลงเรื่องข้อมูลส่วนบุคคล (PDPA & Data Privacy)", "Transparency and agreements on personal data (PDPA)"),
  t("กลยุทธ์ในการเริ่มต้นใช้งาน: เริ่มจากงานเดียวแล้วค่อยขยาย", "How to begin: start with one task, then expand"),
  t("บทสรุป", "Conclusion"),
];

const roles = (t: Say): Item[] => [
  [
    t("การสรรหาและคัดเลือกบุคลากร (Recruitment & Selection):", "Recruitment and selection:"),
    t(
      "AI สามารถช่วยสรุปข้อมูลใบสมัคร เปรียบเทียบคุณสมบัติกับเกณฑ์ที่ตั้งไว้ และช่วยจัดการนัดหมายสัมภาษณ์ได้อย่างรวดเร็ว ส่วนบทบาทที่คนต้องดูแลคือการสัมภาษณ์เชิงลึกและการตัดสินใจรับเข้าทำงาน เพื่อให้แน่ใจว่าผู้สมัครเหมาะกับวัฒนธรรมองค์กร",
      "AI can quickly summarise applications, compare qualifications with your criteria and help arrange interviews. People should hold the in-depth interviews and make the hiring decision, to be sure the candidate fits the company’s culture.",
    ),
  ],
  [
    t("การเริ่มงานและการจัดการเอกสาร (Onboarding & Documentation):", "Onboarding and documents:"),
    t(
      "AI ช่วยตรวจสอบความครบถ้วนของเอกสารและส่งการแจ้งเตือนวันหมดอายุต่างๆ ได้อย่างแม่นยำ ในขณะที่คนจะทำหน้าที่อธิบายรายละเอียดสัญญาจ้างและตอบข้อสงสัยให้กับพนักงานใหม่",
      "AI checks that documents are complete and sends accurate reminders of expiry dates, while people explain the employment contract and answer new employees’ questions.",
    ),
  ],
  [
    t("การจัดการเวลาทำงานและเงินเดือน (Time Attendance & Payroll):", "Time attendance and payroll:"),
    t(
      "AI มีความสามารถในการค้นหารายการที่ผิดปกติในระบบได้อย่างรวดเร็ว ส่วนการแก้ไขกรณีพิเศษและการอนุมัติยอดจ่ายเงินเดือนยังคงต้องอาศัยความรอบคอบและการตัดสินใจจากคน",
      "AI can quickly find unusual entries in the system. Handling special cases and approving salary payments still need people’s care and judgement.",
    ),
  ],
  [
    t("การบริการลูกค้า (Customer Service):", "Customer service:"),
    t(
      "AI ช่วยตอบคำถามที่เกิดขึ้นซ้ำๆ และสรุปใจความสำคัญของบทสนทนาได้ตลอดเวลา ทำให้ทีมงานสามารถมุ่งเน้นไปที่การจัดการเรื่องร้องเรียนและกรณียกเว้นที่ต้องใช้ความเข้าใจและมนุษยสัมพันธ์ได้ดียิ่งขึ้น",
      "AI answers repeated questions and summarises conversations at any hour, so the team can focus on complaints and exceptions that need understanding and people skills.",
    ),
  ],
  [
    t("การรายงานผลและการวิเคราะห์ข้อมูล (Reporting & Analytics):", "Reporting and analytics:"),
    t(
      "AI ช่วยรวบรวมข้อมูลจำนวนมากและจัดทำร่างรายงานได้อย่างเป็นระบบ ส่วนคนจะทำหน้าที่อธิบายสาเหตุของข้อมูลที่เกิดขึ้น และวางแผนกลยุทธ์ในการแก้ไขปัญหาหรือพัฒนาการทำงานต่อไป",
      "AI gathers large amounts of data and drafts reports in an orderly way. People explain what is behind the numbers and plan how to solve problems or improve the work.",
    ),
  ],
];

const results = (t: Say): Item[] => [
  [
    t("ระยะเวลาในการจัดหาบุคลากร:", "Time to hire:"),
    t(
      "จำนวนวันตั้งแต่เริ่มแจ้งขอคนจนกระทั่งพนักงานสามารถเริ่มงานได้จริง",
      "the number of days from your request until the employee actually starts work",
    ),
  ],
  [
    t("อัตราความผิดพลาดของงาน (Error Rate):", "Error rate:"),
    t(
      "เช่น จำนวนเอกสารที่ต้องนำกลับมาแก้ไข หรือยอดเงินเดือนที่ต้องมีการปรับปรุงย้อนหลัง",
      "for example, documents sent back for correction, or salaries that had to be adjusted later",
    ),
  ],
  [
    t("เวลาในการตอบกลับ (Response Time):", "Response time:"),
    t(
      "ระยะเวลาที่ใช้ในการตอบสนองเมื่อพนักงานหรือลูกค้าติดต่อเข้ามา",
      "how long it takes to respond when an employee or customer gets in touch",
    ),
  ],
  [
    t("ชั่วโมงการทำงานของทีมภายใน:", "Your own team’s hours:"),
    t(
      "เวลาที่ทีมงานภายในองค์กรต้องใช้ไปในการตรวจสอบงานของผู้ให้บริการ Outsourcing",
      "the time your internal team spends checking the outsourcing provider’s work",
    ),
  ],
];

const dataQuestions = (t: Say): Item[] => [
  [
    t("ขอบเขตของข้อมูล:", "Scope:"),
    t(
      "ข้อมูลชุดใดบ้างที่ถูกส่งเข้าไปประมวลผลในระบบ AI และมีความจำเป็นต้องส่งข้อมูลทั้งหมดหรือไม่",
      "which data is sent to the AI system, and does all of it need to be sent?",
    ),
  ],
  [
    t("การจัดเก็บและระยะเวลา:", "Storage and duration:"),
    t("ข้อมูลเหล่านั้นถูกจัดเก็บไว้ที่ใด และมีระยะเวลาในการจัดเก็บนานเท่าไร", "where is the data stored, and for how long?"),
  ],
  [
    t("การนำไปฝึกฝนระบบ:", "Training:"),
    t(
      "ผู้พัฒนาระบบจะนำข้อมูลขององค์กรไปใช้ในการฝึกฝน (Train) โมเดล AI ต่อหรือไม่",
      "will the developer use your company’s data to train its AI models?",
    ),
  ],
  [
    t("แผนรับมือเหตุฉุกเฉิน:", "Incident plan:"),
    t(
      "หากเกิดเหตุการณ์ข้อมูลรั่วไหล ใครจะเป็นผู้แจ้งเตือนใคร และต้องแจ้งภายในระยะเวลากี่ชั่วโมง",
      "if data leaks, who tells whom, and within how many hours?",
    ),
  ],
];

const steps = (t: Say): Item[] => [
  [
    t("เลือกงานนำร่อง:", "Choose a pilot task:"),
    t(
      "เริ่มจากงานที่มีปริมาณมากและสามารถวัดผลได้ชัดเจน เช่น การตรวจสอบความครบถ้วนของเอกสารพนักงานใหม่",
      "start with high-volume work that is easy to measure, such as checking that new employees’ documents are complete.",
    ),
  ],
  [
    t("เก็บข้อมูลฐาน (Baseline):", "Record a baseline:"),
    t(
      "เก็บตัวเลขประสิทธิภาพการทำงานก่อนเริ่มใช้ AI อย่างน้อย 1 เดือน เพื่อใช้เป็นเกณฑ์ในการเปรียบเทียบผลลัพธ์",
      "collect performance figures for at least 1 month before using AI, so you have something to compare with.",
    ),
  ],
  [
    t("ทดลองใช้ควบคู่กับการตรวจสอบ:", "Test with full checking:"),
    t(
      "ทดลองนำ AI มาใช้งานจริงโดยให้คนเป็นผู้ตรวจสอบผลลัพธ์ทุกรายการ และจดบันทึกทุกครั้งที่พบว่า AI ทำงานผิดพลาด",
      "use AI on real work while a person checks every result and notes each mistake it makes.",
    ),
  ],
  [
    t("ขยายผลอย่างเป็นระบบ:", "Expand step by step:"),
    t(
      "เมื่อผลลัพธ์มีความคงที่และแม่นยำจึงค่อยลดสัดส่วนการตรวจสอบด้วยคนลง พร้อมทั้งกำหนดอย่างชัดเจนว่าใครคือผู้มีอำนาจสั่งหยุดการทำงานของระบบทันทีเมื่อพบปัญหา",
      "once results are steady and accurate, reduce the share that people check, and state clearly who can stop the system at once if there is a problem.",
    ),
  ],
];

export default function AiOutsourcing({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่การทำงานและธุรกิจถูกขับเคลื่อนด้วยเทคโนโลยี มาตรฐานของงาน Outsourcing Service ได้เปลี่ยนแปลงไปอย่างรวดเร็ว จากเดิมที่องค์กรเคยมองเพียงจำนวนคนที่ส่งเข้าไปทำงาน แต่วันนี้องค์กรต้องการคำตอบที่ลึกซึ้งและแม่นยำกว่านั้น เช่น หาคนได้เร็วแค่ไหน งานผิดพลาดกี่ครั้ง และสามารถมองเห็นผลงานได้เมื่อไร",
            "Technology now drives how we work and do business, and the standard expected of outsourcing services has changed quickly. Companies used to look only at how many people were sent in. Today they want deeper, more precise answers: how fast can you find people, how often do mistakes happen, and when can we see results?",
          )}
        </p>
        <p>
          {t(
            "เทคโนโลยีและปัญญาประดิษฐ์ (AI) ได้เข้ามามีบทบาทสำคัญในการช่วยให้ตอบคำถามเหล่านี้ได้รวดเร็วและเพิ่มประสิทธิภาพในการดำเนินงาน แต่ถึงอย่างไร AI ก็ไม่ได้เหมาะกับทุกขั้นตอนของงาน ในบทความนี้ เราจะพาไปสำรวจและแยกแยะให้เห็นอย่างชัดเจนว่า งานส่วนใดควรให้ AI เข้ามาช่วย งานส่วนใดต้องให้มนุษย์เป็นผู้ดูแล รวมถึงข้อตกลงสำคัญที่องค์กรควรพูดคุยกับผู้ให้บริการก่อนเริ่มต้นใช้งานจริง",
            "Technology and artificial intelligence (AI) now play a major part in answering these questions quickly and making the work more efficient. Even so, AI does not suit every step. This article shows which work AI should help with, which work people must look after, and what to agree with your provider before you start using it.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "การนำ AI มาใช้ให้เกิดประสิทธิภาพสูงสุด จำเป็นต้องเลือกใช้กับงานที่มีลักษณะร่วมกัน 3 ข้อ ได้แก่ เป็นงานที่ทำซ้ำบ่อย มีเกณฑ์การพิจารณาที่ชัดเจน และสามารถตรวจสอบผลลัพธ์ได้ง่าย หากงานใดขาดข้อใดข้อหนึ่งไป ควรให้บุคลากรหรือมนุษย์เป็นหลักในการดูแล และใช้ AI เป็นเพียงผู้ช่วยเท่านั้น โดยสามารถแบ่งบทบาทการทำงานในบริการ Outsourcing ทั่วไปได้ดังนี้",
            "AI works best on tasks that share 3 features: they repeat often, they have clear criteria, and the results are easy to check. If any one is missing, people should lead and AI should only assist. In a typical outsourcing service, the work can be divided like this:",
          )}
        </p>
        <ol>{lines(roles(t))}</ol>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "การที่ผู้ให้บริการระบุว่า “มีเทคโนโลยี AI” ยังไม่ใช่ผลลัพธ์ที่จับต้องได้ องค์กรควรขอเปรียบเทียบตัวเลขก่อนและหลังการใช้งานจริงในเรื่องเดียวกัน อย่างน้อย 4 ตัวชี้วัดสำคัญ ได้แก่",
            "A provider saying “we have AI” is not a result you can touch. Ask to compare figures from before and after real use, on the same work, for at least these 4 key measures:",
          )}
        </p>
        <ul>{lines(results(t))}</ul>
        <p>
          {t(
            "หากนำเทคโนโลยีมาใช้ไปหลายเดือนแล้วตัวเลขเหล่านี้ยังไม่ดีขึ้น มักเป็นสัญญาณว่าองค์กรเพียงแค่เพิ่มเครื่องมือใหม่เข้าไป โดยที่ยังไม่ได้เข้าไปแก้ไขขั้นตอนการทำงานที่เป็นปัญหาอย่างแท้จริง",
            "If these figures have not improved after several months, it is often a sign that a new tool was added without fixing the step that causes the problem.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "การจ้างงานแบบ Outsourcing ทำให้ข้อมูลส่วนบุคคลของพนักงานหรือลูกค้าต้องผ่านมือผู้ให้บริการ ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) องค์กรผู้ว่าจ้างมักมีฐานะเป็น “ผู้ควบคุมข้อมูลส่วนบุคคล” ส่วนผู้ให้บริการที่ทำงานตามคำสั่งจะเป็น “ผู้ประมวลผลข้อมูลส่วนบุคคล” ซึ่งทั้งสองฝ่ายจำเป็นต้องมีข้อตกลงระหว่างกันอย่างชัดเจน และเมื่อมีเทคโนโลยี AI เข้ามาเกี่ยวข้อง องค์กรควรสอบถามเพิ่มเติมใน 4 ประเด็นสำคัญดังนี้",
            "With outsourcing, personal data about your employees or customers passes through the provider’s hands. Under Thailand’s Personal Data Protection Act B.E. 2562 (2019), or PDPA, the hiring company is usually the “data controller”, and a provider working on its instructions is the “data processor”. The two sides must have a clear agreement. When AI is involved, ask about 4 more points:",
          )}
        </p>
        <ul>{lines(dataQuestions(t))}</ul>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "เพื่อให้การปรับใช้เทคโนโลยี AI ในบริการ Outsourcing เป็นไปอย่างราบรื่นและลดความเสี่ยง องค์กรสามารถทำตาม 4 ขั้นตอนง่ายๆ ดังนี้",
            "To bring AI into an outsourcing service smoothly and with less risk, follow these 4 simple steps:",
          )}
        </p>
        <ol>{lines(steps(t))}</ol>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI สามารถทำให้งาน Outsourcing Service รวดเร็วขึ้นและตรวจสอบได้แม่นยำมากขึ้นเมื่อนำมาปรับใช้กับงานที่ทำซ้ำและมีเกณฑ์ชัดเจน อย่างไรก็ตาม การตัดสินใจที่สำคัญในเรื่องคน เรื่องเงิน และเรื่องร้องเรียน ยังคงจำเป็นต้องมีผู้รับผิดชอบที่เป็นมนุษย์คอยกำกับดูแลเสมอ",
            "AI can make outsourcing services faster and easier to check accurately when it is used on repeated work with clear criteria. Important decisions about people, money and complaints, however, always need a person in charge.",
          )}
        </p>
        <p>
          {t(
            "สำหรับองค์กรที่ต้องการเพิ่มขีดความสามารถในการแข่งขันและได้รับประโยชน์จากการใช้ AI อย่างแท้จริง กุญแจสำคัญไม่ได้เริ่มต้นจากการมองหาเครื่องมือที่ล้ำสมัยที่สุด แต่เริ่มต้นจากการเลือกงานหนึ่งงานให้ถูกจุด การมีตัวเลขวัดผลที่ชัดเจน และการทำข้อตกลงเรื่องข้อมูลส่วนบุคคลที่ครบถ้วนและรัดกุม เพื่อให้ธุรกิจสามารถเติบโตได้อย่างมีประสิทธิภาพและยั่งยืนในยุคดิจิทัลนี้",
            "For companies that want to be more competitive and truly benefit from AI, the key is not finding the most advanced tool. It is choosing the right first task, having clear figures to measure it by, and making a complete and careful agreement on personal data, so the business can grow efficiently and sustainably in this digital age.",
          )}
        </p>
        <p className="src">
          {t(
            "อ้างอิง: พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
            "Reference: Personal Data Protection Act B.E. 2562 (2019), Thailand (PDPA)",
          )}
        </p>
      </div>
    </Thai>
  );
}
