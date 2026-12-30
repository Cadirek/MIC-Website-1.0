import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ภาพรวมตลาดแรงงานไทยถึงปี 2575", "The Thai labour market up to 2032"),
  t("กลุ่มงานที่ลดลง vs. กลุ่มงานที่เพิ่มขึ้นในไทย", "Jobs that are shrinking vs. jobs that are growing in Thailand"),
  t("4 กลุ่มทักษะสำคัญที่ควรเริ่มต้นพัฒนาก่อน", "4 important skill groups to develop first"),
  t("ใครควรเป็นคนจ่าย และใครควรเป็นคนสอน?", "Who should pay, and who should teach?"),
  t("แผนพัฒนาทักษะพนักงานจัดจ้างใน 12 เดือน", "A 12-month skills plan for outsourced staff"),
  t("บทสรุป", "Conclusion"),
];

const training = (t: Say): Item[] => [
  [
    t("31 คน:", "31 people:"),
    t("สามารถเพิ่มทักษะ (Upskill) และทำงานในตำแหน่งเดิมต่อไปได้", "can upskill and keep working in the same position."),
  ],
  [
    t("20 คน:", "20 people:"),
    t("ต้องได้รับการฝึกทักษะใหม่ (Reskill) เพื่อย้ายไปทำงานในตำแหน่งอื่น", "need to reskill in order to move to another position."),
  ],
  [t("13 คน:", "13 people:"), t("มีแนวโน้มที่จะไม่ได้รับการอบรมที่จำเป็น", "are likely not to receive the training they need.")],
];

const roles = (t: Say) => [
  {
    role: t("บันทึกข้อมูล (Data Entry)", "Data entry"),
    trend: t("ลดลง 25%", "Down 25%"),
    meaning: t(
      "ต้องย้ายบทบาทไปสู่การตรวจสอบความถูกต้องและจัดการข้อยกเว้น",
      "The role must move to checking accuracy and handling exceptions",
    ),
  },
  {
    role: t("ผู้ช่วยธุรการ (Admin)", "Administrative assistants"),
    trend: t("ลดลง 23%", "Down 23%"),
    meaning: t(
      "ต้องเพิ่มทักษะด้านการประสานงานและการใช้เครื่องมือ AI",
      "They need more skills in coordination and in using AI tools",
    ),
  },
  {
    role: t("บัญชีและเงินเดือน (Payroll)", "Accounting and payroll"),
    trend: t("ลดลง 21%", "Down 21%"),
    meaning: t(
      "ต้องขยับไปสู่การตรวจสอบ อธิบายข้อมูล และดูแลข้อกฎหมาย",
      "They need to move to checking, explaining data and looking after legal points",
    ),
  },
  {
    role: t("นักวิเคราะห์ข้อมูล", "Data analysts"),
    trend: t("เพิ่มขึ้น 13%", "Up 13%"),
    meaning: t(
      "ตลาดต้องการบุคลากรที่เข้าใจข้อมูลจริงจากหน้างาน",
      "The market needs people who understand real data from the workplace",
    ),
  },
  {
    role: t("ผู้เชี่ยวชาญด้าน AI", "AI specialists"),
    trend: t("เพิ่มขึ้น 23%", "Up 23%"),
    meaning: t(
      "มักใช้วิธีจ้างเป็นโครงการเฉพาะกิจ หรือใช้ผู้เชี่ยวชาญภายนอก",
      "Often hired for specific projects, or as outside experts",
    ),
  },
];

const skills = (t: Say) => [
  t(
    "สามารถใช้งานเครื่องมือดิจิทัลและ AI ในงานประจำวันได้ และรู้ว่าจังหวะใดที่ต้องตรวจสอบข้อมูลซ้ำ",
    "Being able to use digital and AI tools in daily work, and knowing when the information must be checked again.",
  ),
  t(
    "สามารถอ่านตัวเลขพื้นฐานที่เกี่ยวข้องกับงานของตนเองได้ เช่น ยอดคงเหลือ เวลาเฉลี่ย หรืออัตราความผิดพลาด",
    "Being able to read the basic figures of their own work, such as balances, average times or error rates.",
  ),
  t(
    "มีทักษะการแก้ไขปัญหาเฉพาะหน้า และการสื่อสารกับลูกค้าที่อยู่ในภาวะอารมณ์ตึงเครียด",
    "Solving problems on the spot, and communicating with customers who are under emotional stress.",
  ),
  t(
    "มีความรู้ความเข้าใจเรื่องความปลอดภัยในการทำงานและการดูแลคุ้มครองข้อมูลส่วนบุคคล (PDPA)",
    "Knowing about safety at work and the protection of personal data (PDPA).",
  ),
];

const duties = (t: Say): Item[] => [
  [
    t("ผู้ให้บริการ (Agency):", "The provider (agency):"),
    t(
      "ดูแลการอบรมทักษะพื้นฐานที่พนักงานสามารถนำไปใช้ได้กับลูกค้าทุกราย",
      "looks after training in basic skills that staff can use with every client.",
    ),
  ],
  [
    t("ผู้ว่าจ้าง (Client):", "The hiring company (client):"),
    t(
      "ดูแลการสอนทักษะเฉพาะทางที่เกี่ยวข้องกับระบบงานและสินค้าขององค์กรตนเอง",
      "teaches the specific skills for its own systems and products.",
    ),
  ],
  [
    t("การฝึกเพื่อย้ายสายงาน:", "Training to move to another field:"),
    t(
      <>
        ทั้งสองฝ่ายร่วมกันรับผิดชอบค่าใช้จ่าย และควรนับเวลาการอบรมที่บังคับให้เข้าเรียนเป็น <strong>“เวลาทำงานปกติ”</strong> เสมอ
      </>,
      <>
        both sides share the cost, and training time that staff are required to attend should always count as{" "}
        <strong>“normal working time”</strong>.
      </>,
    ),
  ],
];

const plan = (t: Say): Item[] => [
  [
    t("เดือนที่ 1–2:", "Months 1–2:"),
    t(
      "จัดทำรายการเนื้องานของพนักงานจัดจ้างทุกตำแหน่ง และระบุจุดที่ระบบอัตโนมัติจะเข้ามาช่วยงานได้",
      "list the tasks of every outsourced position, and mark where automation can help.",
    ),
  ],
  [
    t("เดือนที่ 3–4:", "Months 3–4:"),
    t(
      "ประเมินทักษะที่มีอยู่จริงด้วยโจทย์การทำงานสั้นๆ หน้างาน แทนการใช้ข้อสอบทฤษฎีเพียงอย่างเดียว",
      "assess the skills people really have with short work tasks on site, instead of using only theory tests.",
    ),
  ],
  [
    t("เดือนที่ 5–9:", "Months 5–9:"),
    t(
      <>
        จัดอบรมแบบกระชับครั้งละไม่เกิน <strong>2 ชั่วโมง</strong> แล้วเปิดโอกาสให้นำความรู้นั้นไปใช้กับงานจริงภายในสัปดาห์เดียวกัน
      </>,
      <>
        hold compact training of no more than <strong>2 hours</strong> at a time, then let people use what they learned
        in real work within the same week.
      </>,
    ),
  ],
  [
    t("เดือนที่ 10–12:", "Months 10–12:"),
    t(
      "โยกย้ายพนักงานที่มีความพร้อมขึ้นสู่บทบาทใหม่ และวัดผลลัพธ์เปรียบเทียบกับช่วงก่อนการอบรม",
      "move the people who are ready into new roles, and measure the results against the time before the training.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    t(
      "ฐานเศรษฐกิจ, WEF Future of Jobs Report 2027 ส่วนของประเทศไทย (4 ธันวาคม 2569)",
      "Thansettakij, WEF Future of Jobs Report 2027: the Thailand section (4 December 2026, in Thai)",
    ),
    "https://www.thansettakij.com/economy/675286",
  ],
  [
    "The Nation, Thailand’s skills mismatch deepens as AI reshapes job market ahead of 2027",
    "https://www.nationthailand.com/business/economy/40073893",
  ],
];

export default function Skills2032({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const trend = t("แนวโน้มสุทธิ", "Net trend");
  const meaning = t("ความหมายและผลกระทบต่อพนักงานจัดจ้าง", "What it means for outsourced staff");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            "เวลาพูดถึงแผนการพัฒนาทักษะ (Upskill/Reskill) องค์กรส่วนใหญ่มักนึกถึงพนักงานประจำเป็นอันดับแรก ส่วนพนักงานจัดจ้าง (Outsource) มักได้รับเพียงการสอนงานเบื้องต้นเพื่อให้สามารถทำหน้าที่ในวันนี้ให้ผ่านไปได้เท่านั้น แต่ในความเป็นจริง งานที่พนักงานจัดจ้างรับผิดชอบอยู่จำนวนมาก เช่น การบันทึกข้อมูล งานธุรการ และงานบริการลูกค้า คือกลุ่มงานที่กำลังเปลี่ยนแปลงรวดเร็วที่สุด",
            "When companies talk about skills development (upskilling and reskilling), most think of permanent employees first. Outsourced staff often receive only basic training, just enough to get through today’s work. In reality, much of the work that outsourced staff do, such as data entry, administration and customer service, is in the group of jobs that is changing fastest.",
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในบทความนี้ เราได้นำข้อมูลเฉพาะของประเทศไทยจากรายงาน <strong>Future of Jobs Report 2027</strong>{" "}
              ของสภาเศรษฐกิจโลก (WEF) มาวิเคราะห์ให้เห็นว่าในอีก 5 ปีข้างหน้า งานประเภทใดกำลังเพิ่มขึ้นหรืองลดลง
              พร้อมแนวทางการแบ่งหน้าที่ดูแลทักษะระหว่างองค์กรผู้ว่าจ้างและบริษัทผู้ให้บริการ
            </>,
            <>
              In this article we use the Thailand data from the <strong>Future of Jobs Report 2027</strong> by the World
              Economic Forum (WEF) to show which types of work will grow or shrink over the next 5 years, and how the
              hiring company and the provider can share the care of skills.
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              นายจ้างในประเทศไทยที่เข้าร่วมตอบแบบสำรวจของ WEF คาดการณ์ว่า โครงสร้างตำแหน่งงานจะเปลี่ยนแปลงไปถึง <strong>27%</strong>{" "}
              ภายในปี 2575 ซึ่งสูงกว่าค่าเฉลี่ยโลกที่ <strong>23%</strong> และ <strong>37%</strong>{" "}
              ของทักษะหลักที่ใช้งานอยู่ในปัจจุบันจะเปลี่ยนไป อย่างไรก็ตาม นายจ้างถึง <strong>52%</strong> ยังคงคาดว่าจะเพิ่มจำนวนพนักงาน ดังนั้น
              ภาพรวมจึงไม่ใช่การเลิกจ้างลดคนทั้งหมด แต่คือ <strong>“การเคลื่อนย้ายงาน”</strong>
            </>,
            <>
              Employers in Thailand who answered the WEF survey expect <strong>27%</strong> of the job structure to
              change by 2032, higher than the world average of <strong>23%</strong>, and <strong>37%</strong> of the
              core skills used today to change. Even so, <strong>52%</strong> of employers still expect to increase
              their staff. So the overall picture is not one of laying everyone off, but of{" "}
              <strong>“work on the move”</strong>.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              หากมองในสัดส่วน <strong>แรงงานทุกๆ 100 คน</strong> จะมีถึง <strong>64 คน</strong> ที่จำเป็นต้องได้รับการอบรมพัฒนาทักษะ:
            </>,
            <>
              Out of <strong>every 100 workers</strong>, as many as <strong>64 people</strong> need training to develop
              their skills:
            </>,
          )}
        </p>{" "}
        <ul>{lines(training(t))}</ul>{" "}
        <p>
          {t(
            "กลุ่มสุดท้ายจำนวน 13 คนนี้คือกลุ่มที่น่าเป็นห่วงที่สุด และพนักงานจัดจ้างมีความเสี่ยงสูงมากที่จะตกไปอยู่ในกลุ่มนี้หากไม่มีใครแสดงตัวเป็นผู้รับผิดชอบอย่างชัดเจน",
            "This last group of 13 people is the most worrying, and outsourced staff are at very high risk of falling into it if nobody clearly takes responsibility.",
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้องค์กรเตรียมปรับบทบาทของทีมงานได้ทันท่วงที สามารถดูทิศทางการเปลี่ยนแปลงของกลุ่มงานหลักได้จากตารางต่อไปนี้:",
            "To help your company adjust the roles in its team in time, the table below shows the direction of the main job groups:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("กลุ่มงานในประเทศไทย", "Job group in Thailand")}</th>
              <th scope="col">{trend}</th>
              <th scope="col">{meaning}</th>
            </tr>
          </thead>
          <tbody>
            {roles(t).map((row) => (
              <tr key={row.role}>
                <th scope="row">{row.role}</th>
                <td data-l={trend}>{row.trend}</td>
                <td data-l={meaning}>{row.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <p>
          {t(
            <>
              <em>(หมายเหตุ: ตัวเลขชุดนี้เป็นการคาดการณ์ของนายจ้างรายใหญ่ที่ตอบแบบสำรวจ ไม่ใช่ผลลัพธ์ที่เกิดขึ้นแล้วทั้งหมด)</em> อย่างไรก็ตาม
              ทิศทางดังกล่าวสอดคล้องกับข้อมูลประกาศรับสมัครงานของ <em>JOBBKK</em> ในปี 2569 ซึ่งพบว่างานศูนย์บริการลูกค้าทางโทรศัพท์ลดลง{" "}
              <strong>17%</strong> ขณะที่งานช่างเทคนิคกลับปรับตัวเพิ่มขึ้นอย่างชัดเจน
            </>,
            <>
              <em>
                (Note: these figures are forecasts by the large employers who answered the survey. They are not all
                results that have already happened.)
              </em>{" "}
              The direction does, however, match <em>JOBBKK</em> data on job advertisements in 2026, which shows that
              call centre jobs fell <strong>17%</strong> while technician jobs clearly rose.
            </>,
          )}
        </p>{" "}
        <h2 id="part-4">{titles[3]}</h2> <ul>{plainLines(skills(t))}</ul> <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            "สาเหตุหลักที่ทำให้การฝึกอบรมพนักงานจัดจ้างไม่เคยเกิดขึ้นจริง คือการที่ทุกฝ่ายไม่แน่ใจว่าเรื่องนี้เป็นหน้าที่ของใคร แนวทางการแบ่งความรับผิดชอบที่ทำได้จริง คือ:",
            "The main reason training for outsourced staff never really happens is that no side is sure whose duty it is. A practical way to share the responsibility is:",
          )}
        </p>{" "}
        <ul>{lines(duties(t))}</ul>{" "}
        <p>
          {t(
            <>
              นายจ้างไทยในรายงานของ WEF เลือกใช้วิธี <strong>“ปรับหน้าที่ในตำแหน่งเดิม”</strong> เป็นทางเลือกแรก
              ตามมาด้วยการย้ายคนจากงานที่กำลังลดลงไปยังงานที่กำลังเติบโต ดังนั้น
              สัญญาจัดจ้างยุคใหม่จึงควรเปิดช่องให้สามารถปรับเปลี่ยนขอบเขตหน้าที่ได้โดยไม่จำเป็นต้องรื้อทำสัญญาใหม่ทั้งฉบับ
              พร้อมทั้งทบทวนอัตราค่าจ้างเมื่อความรับผิดชอบของพนักงานเพิ่มสูงขึ้น
            </>,
            <>
              In the WEF report, Thai employers choose <strong>“changing the duties within the same position”</strong>{" "}
              as their first option, followed by moving people from shrinking work to growing work. Modern outsourcing
              contracts should therefore leave room to change the scope of duties without rewriting the whole contract,
              and should review the wage rate when an employee’s responsibilities grow.
            </>,
          )}
        </p>{" "}
        <h2 id="part-6">{titles[5]}</h2> <ol>{lines(plan(t))}</ol> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            <>
              ในอีก 5 ปีข้างหน้า งานจำนวนมากจะไม่ได้สูญหายไปไหน แต่จะ <strong>“เปลี่ยนหน้าตาและวิธีการทำงาน”</strong>{" "}
              พนักงานที่ได้รับการสอนให้รู้จักตรวจสอบ แก้ไขปัญหา และใช้เครื่องมือใหม่ๆ จะสามารถขยับไปทำงานที่มีคุณค่ามากขึ้นได้
              ส่วนพนักงานที่ไม่มีใครดูแลทักษะจะตกอยู่ในความเสี่ยงที่สุด
            </>,
            <>
              Over the next 5 years, many jobs will not disappear, but they will{" "}
              <strong>“change their look and the way they are done”</strong>. People who are taught to check, solve
              problems and use new tools will be able to move to work of higher value. People whose skills nobody looks
              after will be the most at risk.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "องค์กรผู้ว่าจ้างที่เริ่มต้นบรรจุพนักงานจัดจ้างไว้ในแผนพัฒนาทักษะตั้งแต่ปี 2570 จะได้ทีมงานที่คุ้นเคยกับระบบและพร้อมปรับตัวไปด้วยกัน แทนที่จะต้องออกไปแข่งขันหาคนใหม่ในตลาดแรงงานที่กำลังแย่งชิงทักษะเดียวกันอย่างดุเดือด",
            "Hiring companies that include outsourced staff in their skills plans from 2027 will have a team that knows the systems and is ready to adapt together with them, instead of having to compete for new people in a labour market that is fighting fiercely for the same skills.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            {sources(references(t))}
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541 และที่แก้ไขเพิ่มเติม",
                "Labour Protection Act B.E. 2541 (1998), Thailand, and its amendments",
              )}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
