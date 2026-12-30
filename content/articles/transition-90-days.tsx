import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ผู้ว่าจ้างต้องเป็น “เจ้าของ” การเปลี่ยนผ่านด้วยตนเอง", "The hiring company must “own” the transition itself"),
  t("โครงสร้างแผนเปลี่ยนผ่าน 90 วัน (90-Day Transition Plan)", "The structure of a 90-day transition plan"),
  t("การย้ายพนักงานต้องระมัดระวังเรื่อง “ความยินยอม” ตามกฎหมาย", "Moving staff: take care with “consent” under the law"),
  t("5 ประเด็นสำคัญที่ต้องสื่อสารกับพนักงานให้ชัดเจน", "5 key points to explain clearly to staff"),
  t(
    "การเตรียม “ทางถอย” (Fallback Plan) เผื่อเกิดเหตุไม่คาดคิด",
    "Prepare a “way back” (fallback plan) in case something unexpected happens",
  ),
  t("บทสรุป", "Conclusion"),
];

const plan = (t: Say) => [
  {
    days: t("วันที่ 1–15", "Days 1–15"),
    work: t(
      "ตั้งทีมทำงาน 2 ฝ่าย ยืนยันขอบเขตงาน รวบรวมรายชื่อคน กะการทำงาน และเงื่อนไขการจ้างเดิม",
      "Set up a team from both sides, confirm the scope, and collect the names, shifts and existing employment terms",
    ),
    pass: t("รายชื่อและเงื่อนไขตรงกันครบถ้วนทุกคน", "Names and terms match for every person"),
  },
  {
    days: t("วันที่ 16–30", "Days 16–30"),
    work: t(
      "สื่อสารกับพนักงาน ขอความยินยอม และจัดทำเอกสารสัญญา",
      "Talk to staff, ask for their consent and prepare the contract documents",
    ),
    pass: t("พนักงานได้รับคำตอบเป็นลายลักษณ์อักษร", "Staff have received answers in writing"),
  },
  {
    days: t("วันที่ 31–45", "Days 31–45"),
    work: t(
      "โอนย้ายข้อมูล ตั้งค่าระบบลงเวลา และระบบคำนวณเงินเดือน",
      "Transfer data, and set up the time recording and payroll systems",
    ),
    pass: t("ทดลองคำนวณเงินเดือนย้อนหลังแล้วยอดตรงกัน", "A test run of past payroll gives the same totals"),
  },
  {
    days: t("วันที่ 46–60", "Days 46–60"),
    work: t("เริ่มใช้งานจริงนำร่องใน 1 สาขา หรือ 1 แผนก", "Start real use with a pilot in 1 branch or 1 department"),
    pass: t("ผ่านครบ 1 รอบเงินเดือนโดยไม่มีข้อผิดพลาดสำคัญ", "One full payroll cycle with no major errors"),
  },
  {
    days: t("วันที่ 61–80", "Days 61–80"),
    work: t(
      "ขยายผลเพิ่มทีละกลุ่ม พร้อมประชุมติดตามงานสั้นๆ ทุกวัน",
      "Expand group by group, with short follow-up meetings every day",
    ),
    pass: t("อัตราการเติมคนและคุณภาพไม่ต่ำกว่าก่อนย้าย", "Fill rate and quality are no lower than before the move"),
  },
  {
    days: t("วันที่ 81–90", "Days 81–90"),
    work: t(
      "ปิดประเด็นคงค้าง ส่งมอบคู่มือ และเริ่มรอบการรายงานผลปกติ",
      "Close open issues, hand over the manual and start the normal reporting cycle",
    ),
    pass: t("ทั้งสองฝ่ายลงนามรับมอบงานอย่างเป็นทางการ", "Both sides formally sign to accept the handover"),
  },
];

const topics = (t: Say): Item[] => [
  [t("การเปลี่ยนแปลง:", "The change:"), t("จะมีการเปลี่ยนแปลงอะไรบ้าง และเริ่มมีผลเมื่อใด", "what will change, and from when.")],
  [
    t("โครงสร้างนายจ้าง:", "Who the employer is:"),
    t(
      "ใครคือนายจ้างตามสัญญาจ้าง และใครคือผู้สั่งงานประจำวันหน้างาน",
      "who is the employer under the contract, and who gives the daily instructions on site.",
    ),
  ],
  [
    t("สิทธิประโยชน์:", "Benefits:"),
    t(
      "อัตราค่าจ้าง สวัสดิการ อายุงาน และวันลาสะสมจะถูกจัดการอย่างไร",
      "how pay, welfare, length of service and unused leave will be handled.",
    ),
  ],
  [
    t("ช่องทางติดต่อ:", "Who to contact:"),
    t(
      "หากมีข้อสงสัยหรือข้อร้องเรียนต้องติดต่อใคร และจะได้รับคำตอบภายในกี่วัน",
      "who to ask if there is a question or a complaint, and within how many days they will get an answer.",
    ),
  ],
  [
    t("ทางเลือกของพนักงาน:", "The staff’s choices:"),
    t(
      "หากพนักงานไม่ประสงค์จะโอนย้ายไปอยู่กับนายจ้างใหม่ จะมีทางเลือกใดรองรับบ้าง",
      "what the options are for people who do not wish to move to the new employer.",
    ),
  ],
];

const fallback = (t: Say): Item[] => [
  [
    t("รันระบบคู่ขนาน:", "Run both systems side by side:"),
    t(
      "ทดลองคำนวณเงินเดือน 2 ระบบคู่กันอย่างน้อย 1 รอบบิลก่อนที่จะยกเลิกระบบเดิมอย่างถาวร",
      "calculate payroll in 2 systems for at least 1 cycle before you close the old one for good.",
    ),
  ],
  [
    t("ทีมสนับสนุนช่วงรอยต่อ:", "A support team during the changeover:"),
    t(
      "เก็บทีมงานเดิมหรือผู้ให้บริการรายเดิมไว้คอยช่วยเหลือและส่งต่องานอย่างน้อย 30 วันหลังเริ่มใช้งานจริง",
      "keep the old team or the old provider to help and hand over work for at least 30 days after real use begins.",
    ),
  ],
  [
    t("กำหนดเกณฑ์หยุดขยายผล (Stop Criteria):", "Set stop criteria:"),
    t(
      "ตั้งเงื่อนไขที่ชัดเจน เช่น หากอัตราคนขาดเกิน 10% หรือเกิดความผิดพลาดในการจ่ายเงินเดือนเกิน 5 ราย ให้ชะลอการขยายผลเพื่อแก้ไขทันที",
      "agree on clear conditions, such as slowing the expansion to fix the problem at once if more than 10% of positions are short or if more than 5 people are paid wrongly.",
    ),
  ],
  [
    t("คุ้มครองข้อมูลตามกฎหมาย PDPA:", "Protect data under the PDPA:"),
    t(
      "ส่งมอบข้อมูลส่วนบุคคลของพนักงานเท่าที่จำเป็นเท่านั้น ผ่านช่องทางที่ปลอดภัย และต้องมีการทำข้อตกลงประมวลผลข้อมูล (Data Processing Agreement) รองรับเสมอ",
      "hand over only the personal data of staff that is needed, through a safe channel, and always have a data processing agreement in place.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    "SHRM, Transition to Outsourcing: How To Minimize Risk",
    "https://www.shrm.org/topics-tools/news/organizational-employee-development/transition-to-outsourcing-how-to-minimize-risk",
  ],
  [
    t(
      "Legardy, ลูกจ้าง Outsource และรับเหมาช่วง ใครเป็นนายจ้างตาม ม.11/1",
      "Legardy, Outsourced and subcontracted workers: who is the employer under Section 11/1? (in Thai)",
    ),
    "https://legardy.com/blogs/outsourcing-subcontracting-labour-liability-thailand",
  ],
];

export default function Transition90Days({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const work = t("งานสำคัญที่ต้องดำเนินการให้เสร็จ", "Key work to finish");
  const pass = t("เกณฑ์การผ่าน (Pass Criteria)", "Pass criteria");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              หลังจากการลงนามในสัญญา หลายองค์กรมักเข้าใจว่าภาระหน้าที่ทั้งหมดต่อจากนี้ตกเป็นของผู้ให้บริการจัดจ้าง (Outsource) แต่ในความเป็นจริง{" "}
              <strong>ช่วงเวลาที่มีความเสี่ยงที่สุดเพิ่งจะเริ่มต้นขึ้นเท่านั้น</strong> เพราะทั้งบุคลากร ข้อมูล ระบบจ่ายเงินเดือน
              และขั้นตอนการทำงานจะต้องถูกส่งต่อเปลี่ยนมือภายในเวลาเดียวกัน ซึ่งหากเกิดข้อผิดพลาดขึ้น เช่น การจ่ายเงินเดือนงวดแรกไม่ถูกต้อง
              ความเชื่อใจที่อุตส่าห์สร้างสมมาจะพังทลายลงทันที
            </>,
            <>
              After signing the contract, many companies think that everything from now on is the outsourcing provider’s
              duty. In reality, <strong>the riskiest period is only just beginning</strong>. People, data, the payroll
              system and working steps all have to change hands at the same time. If something goes wrong, such as
              mistakes in the first payroll, the trust you worked hard to build collapses at once.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในบทความนี้ เราจะพาไปวางโครงสร้าง <strong>“แผนเปลี่ยนผ่าน 90 วัน” (90-Day Transition Plan)</strong>{" "}
              ที่สามารถนำไปปรับใช้ได้ทั้งกรณีเปลี่ยนจากทำเองมาใช้ผู้ให้บริการ และการเปลี่ยนจากผู้ให้บริการรายเดิมไปสู่รายใหม่
              พร้อมจุดข้อกฎหมายสำคัญที่องค์กรจำเป็นต้องตรวจสอบก่อนย้ายพนักงาน
            </>,
            <>
              This article shows how to set up a <strong>“90-day transition plan”</strong> that you can use both when
              you move from doing the work yourself to using a provider and when you change from one provider to
              another. It also points out the key legal points to check before you move staff.
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              <em>SHRM</em> (สมาคมวิชาชีพด้านทรัพยากรบุคคลของสหรัฐอเมริกา) อธิบายไว้อย่างชัดเจนว่า
              ช่วงเปลี่ยนผ่านคือช่วงที่เสี่ยงที่สุดของกระบวนการจ้างภายนอก และ{" "}
              <strong>องค์กรผู้ว่าจ้างจำเป็นต้องเป็นเจ้าของการเปลี่ยนผ่านนี้เอง</strong> แม้ว่าผู้ให้บริการจะเป็นฝ่ายลงแรงปฏิบัติงานส่วนใหญ่ก็ตาม
              นั่นเป็นเพราะมีเพียงผู้ว่าจ้างเท่านั้นที่เข้าใจความต้องการที่แท้จริงและดูแลความสัมพันธ์กับทุกฝ่ายภายในองค์กร
            </>,
            <>
              <em>SHRM</em> (the professional association for human resources in the United States) explains clearly
              that the transition is the riskiest part of outsourcing, and that{" "}
              <strong>the hiring company needs to own this transition itself</strong>, even though the provider does
              most of the hands-on work. That is because only the hiring company understands its real needs and looks
              after relationships with everyone inside the organisation.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              อีกหนึ่งข้อผิดพลาดที่พบได้บ่อยคือ <em>“การเริ่มต้นช้าเกินไป”</em> โดยแผนเปลี่ยนผ่านควรถูกบรรจุไว้ในเอกสารเชิญเสนอราคา (RFP)
              ตั้งแต่แรก เพื่อให้ผู้เสนอราคาทุกรายส่งแผนงานเข้ามาเปรียบเทียบกันได้ ไม่ใช่เพิ่งจะมานั่งคิดกันหลังจากเซ็นสัญญาเรียบร้อยแล้ว
            </>,
            <>
              Another common mistake is <em>“starting too late”</em>. The transition plan should be part of the request
              for proposal (RFP) from the beginning, so that every bidder sends in a plan you can compare. It should not
              be something you only start to think about after the contract is signed.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้สามารถตรวจสอบความคืบหน้าได้อย่างเป็นรูปธรรม องค์กรควรแบ่งระยะเวลาการทำงานออกเป็น 6 ช่วง พร้อมกำหนดเกณฑ์ผ่าน (Pass Criteria) ในแต่ละระยะ ดังนี้:",
            "To check progress in a concrete way, divide the work into 6 periods and set pass criteria for each one:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ช่วงเวลา", "Period")}</th>
              <th scope="col">{work}</th>
              <th scope="col">{pass}</th>
            </tr>
          </thead>
          <tbody>
            {plan(t).map((row) => (
              <tr key={row.days}>
                <th scope="row">{row.days}</th>
                <td data-l={work}>{row.work}</td>
                <td data-l={pass}>{row.pass}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-4">{titles[3]}</h2>{" "}
        <p>
          {t(
            <>
              หากแผนเปลี่ยนผ่านครอบคลุมถึงการโอนย้ายพนักงานเดิมไปอยู่ภายใต้นายจ้างใหม่ องค์กรจำเป็นต้องตรวจสอบ{" "}
              <strong>มาตรา 13 แห่งพระราชบัญญัติคุ้มครองแรงงาน</strong> อย่างเคร่งครัด โดยบทความกฎหมายของ <em>Legardy</em>{" "}
              สรุปไว้อย่างชัดเจนว่า การเปลี่ยนตัวนายจ้างจะต้องได้รับความยินยอมจากลูกจ้างคนนั้นก่อน สิทธิที่ลูกจ้างมีต่อนายจ้างเดิมยังคงอยู่
              และนายจ้างใหม่จะต้องรับไปทั้งสิทธิและหน้าที่ต่อเนื่องกัน
            </>,
            <>
              If the transition plan includes moving existing staff to a new employer, you must check{" "}
              <strong>Section 13 of the Labour Protection Act</strong> strictly. A legal article by <em>Legardy</em>{" "}
              sums it up clearly: a change of employer needs the consent of each employee first, the rights the employee
              had with the old employer remain, and the new employer must take on both the rights and the duties without
              a break.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ดังนั้น <strong>อายุงาน วันลาพักร้อนสะสม และสิทธิประโยชน์อื่นๆ ไม่ควรถูกเริ่มนับหนึ่งใหม่โดยอัตโนมัติ</strong>{" "}
              และวิธีการให้พนักงานเขียนใบลาออกแล้วเซ็นสัญญาใหม่เพื่อตัดอายุงานก็มีความเสี่ยงทางกฎหมายตาม <strong>มาตรา 20</strong> อีกด้วย
              องค์กรจึงควรส่งแผนงานให้ที่ปรึกษากฎหมายตรวจสอบความถูกต้องก่อนที่จะนำไปสื่อสารกับพนักงานเสมอ
            </>,
            <>
              So{" "}
              <strong>
                length of service, unused annual leave and other benefits should not automatically start again from zero
              </strong>
              . Having staff write a resignation letter and sign a new contract in order to cut their length of service
              also carries legal risk under <strong>Section 20</strong>. Always have a legal adviser check the plan
              before you explain it to staff.
            </>,
          )}
        </p>{" "}
        <h2 id="part-5">{titles[4]}</h2> <ol>{lines(topics(t))}</ol> <h2 id="part-6">{titles[5]}</h2>{" "}
        <ul>{lines(fallback(t))}</ul> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            <>
              ความสำเร็จของการเปลี่ยนผ่านไม่ได้วัดกันที่ความรวดเร็วในการดำเนินการ แต่วัดกันที่ว่า{" "}
              <strong>“ลูกค้าไม่รู้สึกสะดุด พนักงานได้รับเงินเดือนถูกต้อง และทุกคนรู้ชัดเจนว่าต้องสอบถามข้อมูลจากใคร”</strong> ดังนั้น
              ผู้ว่าจ้างจึงจำเป็นต้องมีทีมงานของตนเองคอยกำกับดูแลแผนงาน ไม่ใช่เป็นเพียงผู้รอรับรายงานสรุปเพียงอย่างเดียว
            </>,
            <>
              A successful transition is not measured by how fast it goes. It is measured by whether{" "}
              <strong>
                “customers notice no disruption, staff are paid correctly, and everyone knows clearly who to ask”
              </strong>
              . The hiring company therefore needs its own team to oversee the plan, and must not only wait for summary
              reports.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "การเริ่มต้นจากพื้นที่นำร่องขนาดเล็ก มีเกณฑ์ผ่านที่วัดผลได้ มีทางถอยสำรองไว้ล่วงหน้า และตรวจสอบข้อกฎหมายเรื่องการโอนย้ายพนักงานให้เรียบร้อยก่อนประกาศใช้ จะช่วยให้ 90 วันแรกกลายเป็นรากฐานที่มั่นคงสำหรับความร่วมมือตลอดอายุสัญญา",
            "Start with a small pilot, use pass criteria you can measure, prepare a way back in advance, and settle the legal points about moving staff before you announce the plan. Then the first 90 days become a firm foundation for working together throughout the contract.",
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
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
                "Personal Data Protection Act B.E. 2562 (2019) (PDPA), Thailand",
              )}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
