import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("วิวัฒนาการ: จากการส่งคนไปสู่การดูแลทั้งระบบ", "How it changed: from sending people to looking after the whole system"),
  t("8 องค์ประกอบสำคัญที่บริการ 360 องศาควรมี", "8 key parts a 360-degree service should have"),
  t("คำว่า “ครบวงจร” ไม่ได้แปลว่าองค์กรต้องซื้อทุกอย่าง", "“Full-service” does not mean you have to buy everything"),
  t("4 หน้าที่สำคัญที่ยังคงเป็นความรับผิดชอบของผู้ว่าจ้าง", "4 important duties that stay with the hiring company"),
  t("6 คำถามสำคัญก่อนตกลงเซ็นสัญญากับผู้ให้บริการ", "6 important questions before you sign with a provider"),
  t("บทสรุป", "Conclusion"),
];

const parts = (t: Say) => [
  {
    part: t("1. การวางแผนคน", "1. Workforce planning"),
    work: t(
      "ประเมินจำนวน ตำแหน่ง กะการทำงาน และช่วงเวลาที่ต้องเสริมคน",
      "Estimate headcount, positions, shifts and the periods that need extra people",
    ),
    proof: t("แผนกำลังคนรายเดือน", "A monthly workforce plan"),
  },
  {
    part: t("2. การสรรหา", "2. Recruitment"),
    work: t("ประกาศงาน คัดกรอง สัมภาษณ์ และตรวจสอบเอกสาร", "Advertise jobs, screen, interview and check documents"),
    proof: t("สถิติระยะเวลาที่ใช้เติมตำแหน่งย้อนหลัง", "Past figures on how long it takes to fill a position"),
  },
  {
    part: t("3. เอกสารจ้างงาน", "3. Employment documents"),
    work: t(
      "จัดทำสัญญาจ้าง ขึ้นทะเบียนประกันสังคม และจัดเก็บข้อมูล",
      "Prepare employment contracts, register staff for social security and keep records",
    ),
    proof: t("ตัวอย่างสัญญาและรายการเอกสารประกอบ", "A sample contract and a list of supporting documents"),
  },
  {
    part: t("4. การปฐมนิเทศ", "4. Orientation"),
    work: t("ฝึกอบรมก่อนเริ่มงานและนำเข้าสู่พื้นที่หน้างาน", "Train people before they start and bring them into the workplace"),
    proof: t("หลักสูตรและทะเบียนรายชื่อผู้ผ่านการอบรม", "The course outline and a list of people who passed the training"),
  },
  {
    part: t("5. ระบบเงินเดือน", "5. Payroll"),
    work: t(
      "คำนวณเวลาทำงาน ล่วงเวลา (OT) หักและนำส่งเงินตามกฎหมาย",
      "Calculate working time and overtime (OT), and deduct and pay in what the law requires",
    ),
    proof: t("สลิปเงินเดือนตัวอย่างและหลักฐานการนำส่ง", "A sample payslip and proof of payment to the authorities"),
  },
  {
    part: t("6. การดูแลหน้างาน", "6. On-site care"),
    work: t(
      "มีผู้ประสานงาน จัดหาคนทดแทน และแก้ไขข้อร้องเรียน",
      "Provide a coordinator, find replacements and resolve complaints",
    ),
    proof: t("ชื่อผู้ดูแลหลักและระยะเวลาการตอบกลับ (SLA)", "The name of the main contact and the response time (SLA)"),
  },
  {
    part: t("7. การพัฒนาคน", "7. Developing people"),
    work: t(
      "ประเมินผลการปฏิบัติงาน อบรมเพิ่มเติม และย้ายไปงานที่เหมาะ",
      "Assess performance, give more training and move people to work that suits them",
    ),
    proof: t("ผลการประเมินและแผนการฝึกอบรม", "Assessment results and a training plan"),
  },
  {
    part: t("8. การรายงานผล", "8. Reporting"),
    work: t("สรุปอัตราการเติมคน การขาดงาน การลาออก และค่าใช้จ่าย", "Summarise fill rate, absence, resignations and costs"),
    proof: t("รายงานประจำเดือนฉบับจริง", "A real monthly report"),
  },
];

const duties = (t: Say): Item[] => [
  [
    t("การกำหนดมาตรฐานงาน:", "Setting the standard of work:"),
    t(
      "กำหนดให้ชัดว่าผลงานที่ดีมีหน้าตาอย่างไร ผู้ให้บริการสามารถช่วยออกแบบได้ แต่ไม่สามารถตัดสินใจแทนได้",
      "say clearly what good work looks like. The provider can help design it, but cannot decide for you.",
    ),
  ],
  [
    t("ความปลอดภัยในพื้นที่:", "Safety on site:"),
    t(
      "ดูแลสภาพแวดล้อมการทำงานให้ปลอดภัย และแจ้งความเสี่ยงให้ผู้ให้บริการทราบล่วงหน้าก่อนส่งพนักงานเข้ามาปฏิบัติงาน",
      "keep the workplace safe, and tell the provider about risks before staff are sent in.",
    ),
  ],
  [
    t("ความเป็นธรรมตามกฎหมาย:", "Fairness under the law:"),
    t(
      <>
        ดูแลสิทธิประโยชน์ของพนักงานจัดจ้างที่ทำงานในลักษณะเดียวกับพนักงานประจำขององค์กรให้เป็นไปตาม <strong>มาตรา 11/1</strong>{" "}
        ของพระราชบัญญัติคุ้มครองแรงงาน
      </>,
      <>
        make sure outsourced staff who do the same kind of work as your permanent employees receive the benefits
        required by <strong>Section 11/1</strong> of the Labour Protection Act.
      </>,
    ),
  ],
  [
    t("ผู้มีอำนาจประสานงาน:", "A coordinator with authority:"),
    t(
      "แต่งตั้งผู้ประสานงานที่สามารถตัดสินใจได้จริง ไม่ปล่อยให้หัวหน้างานแต่ละแผนกสั่งเปลี่ยนแปลงเงื่อนไขการทำงานด้วยตนเอง",
      "appoint a coordinator who can really make decisions, and do not let the supervisors of each department change working conditions on their own.",
    ),
  ],
];

const questions = (t: Say) => [
  t(
    <>
      คำว่า “ครบวงจร” ของผู้ให้บริการครอบคลุมงานใดบ้าง และไม่รวมงานใดบ้าง <em>(ขอเป็นรายการลายลักษณ์อักษร)</em>
    </>,
    <>
      Which work does the provider’s “full-service” cover, and which does it not? <em>(Ask for a written list.)</em>
    </>,
  ),
  t(
    "มีส่วนงานใดที่ดำเนินการเองทั้งหมด และมีส่วนใดที่ส่งต่อให้บริษัทอื่นดูแล",
    "Which parts does the provider do entirely by itself, and which does it pass on to other companies?",
  ),
  t(
    "ใครคือผู้ดูแลบัญชี (Account Manager) หลักของเรา และปัจจุบันดูแลลูกค้าอื่นอยู่อีกกี่ราย",
    "Who is our main account manager, and how many other clients does that person look after now?",
  ),
  t(
    "หากเกิดกรณีพนักงานขาดงานกะทันหัน ใช้ระยะเวลานานเท่าใดจึงจะสามารถส่งคนทดแทนเข้าพื้นที่ได้",
    "If someone is suddenly absent, how long does it take to send a replacement to the site?",
  ),
  t(
    "องค์กรสามารถเข้าถึงข้อมูลใดได้ด้วยตนเองบ้าง และจะได้รับข้อมูลคืนในรูปแบบใดเมื่อสิ้นสุดสัญญา",
    "Which data can our company see by itself, and in what format will we get the data back when the contract ends?",
  ),
  t(
    "สามารถขอพูดคุยอ้างอิงกับลูกค้าปัจจุบันที่มีขนาดและลักษณะงานใกล้เคียงกันได้หรือไม่",
    "Can we talk to a current client of similar size and with similar work as a reference?",
  ),
];

const references = (t: Say): Source[] => [
  [
    "Staffing Industry Analysts, The staffing industry at a crossroads: How must it evolve?",
    "https://www.staffingindustry.com/editorial/staffing-stream/the-staffing-industry-at-a-crossroads-how-must-it-evolve-",
  ],
  [
    "KellyOCG, Why one size does not fit all in workforce strategies",
    "https://www.kellyocg.com/insights/one-size-does-not-fit-all-new-realities-reshape-how-companies-develop-workforce-strategies/",
  ],
  [
    t(
      "อินโฟเควสท์, PRTR ส่งสัญญาณ Q4/69 เติบโตต่อ (2569)",
      "InfoQuest, PRTR signals continued growth in Q4 2026 (2026, in Thai)",
    ),
    "https://infoquest.co.th/2026/686088",
  ],
];

export default function Outsourcing360({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const work = t("สิ่งที่ผู้ให้บริการควรดำเนินการ", "What the provider should do");
  const proof = t("หลักฐานที่ควรขอดู", "Proof to ask for");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              ในอดีต การใช้บริการจัดจ้างพนักงาน (Outsourcing) มักมีความหมายเพียงมิติเดียว คือการขอคนให้ครบตามจำนวนและตามวันที่ต้องการ
              แต่ในปัจจุบัน องค์กรผู้ว่าจ้างคาดหวังมากกว่านั้น ตั้งแต่การสรรหา การดูแลเอกสารการจ้างงาน การจ่ายเงินเดือน การฝึกอบรม
              การติดตามผลการปฏิบัติงาน ไปจนถึงการจัดทำรายงานที่นำไปใช้ตัดสินใจทางธุรกิจได้จริง
              ผู้ให้บริการจำนวนมากจึงเริ่มนิยามบริการของตนเองว่าเป็นแบบ <strong>“ครบวงจร”</strong> หรือ <strong>“360 องศา”</strong>
            </>,
            <>
              In the past, outsourcing staff often meant only one thing: asking for enough people, on the day you needed
              them. Today, companies expect more, from hiring, employment documents, payroll, training and following up
              on performance to reports that really help business decisions. Many providers have therefore started to
              call their service <strong>“full-service”</strong> or <strong>“360-degree”</strong>.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "อย่างไรก็ตาม คำเหล่านี้ยังไม่มีมาตรฐานกลางกำหนดไว้ ทำให้แต่ละบริษัทนำไปใช้ในความหมายที่ไม่เท่ากัน ในบทความนี้ เราจะพาไปทำความเข้าใจว่าบริการจัดจ้างพนักงานแบบ 360 องศาควรประกอบด้วยอะไรบ้าง ส่วนใดที่ยังคงเป็นหน้าที่ของผู้ว่าจ้าง และคำถามสำคัญที่ควรถามก่อนตกลงใช้บริการ",
            "However, there is no common standard for these words, so each company uses them to mean something different. This article explains what a 360-degree staff outsourcing service should include, which parts are still the hiring company’s duty, and the important questions to ask before you agree to use one.",
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              บทวิเคราะห์ใน <em>Staffing Industry Analysts</em> ชี้ให้เห็นว่า
              การจับคู่คนเข้ากับงานในระดับพื้นฐานจะถูกทดแทนด้วยระบบอัตโนมัติมากยิ่งขึ้น ส่งผลให้ธุรกิจจัดหาพนักงานจำเป็นต้องขยับบทบาทขึ้นมาเป็น{" "}
              <strong>“คู่คิดด้านกำลังคน”</strong> ที่เน้นคุณภาพและความแม่นยำตรงตามความต้องการของลูกค้าแต่ละรายมากกว่าการเน้นเพียงจำนวน
            </>,
            <>
              An analysis in <em>Staffing Industry Analysts</em> points out that basic matching of people to jobs will
              be automated more and more. Staffing businesses therefore need to move up to become{" "}
              <strong>“workforce partners”</strong> that focus on quality and a close fit with each client’s needs,
              rather than on numbers alone.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในฝั่งของผู้ให้บริการเองก็มีการขยายขอบเขตงานไปในทิศทางเดียวกัน โดย <em>KellyOCG</em> ผู้ให้บริการระดับโลกเปิดเผยว่า
              เส้นแบ่งระหว่างงานบริหารพนักงานชั่วคราว งานสรรหา งานที่ปรึกษา และงานจ่ายเงินเดือนกำลังเลือนหายไป ส่วนในประเทศไทย{" "}
              <em>PRTR</em> ก็วางโครงสร้างธุรกิจเป็นบริการทรัพยากรบุคคลแบบบูรณาการ โดยมีงานจัดจ้างพนักงานเป็นรายได้หลัก
              ควบคู่ไปกับบริการสรรหา การฝึกอบรม และระบบบริหารงานบุคคล
            </>,
            <>
              Providers are widening their work in the same direction. <em>KellyOCG</em>, a global provider, says the
              lines between managing temporary staff, recruitment, consulting and payroll are disappearing. In Thailand,{" "}
              <em>PRTR</em> has also set up its business as an integrated human resources service, with staff
              outsourcing as its main income, alongside recruitment, training and HR management systems.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้องค์กรสามารถประเมินคุณภาพของผู้ให้บริการได้อย่างเป็นรูปธรรม บริการแบบ 360 องศาที่ดีควรครอบคลุม 8 ส่วนหลัก พร้อมหลักฐานที่สามารถขอดูได้จริง ดังนี้:",
            "To help you judge the quality of a provider in a concrete way, a good 360-degree service should cover 8 main parts, each with proof you can really ask to see:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ส่วนของบริการ", "Part of the service")}</th>
              <th scope="col">{work}</th>
              <th scope="col">{proof}</th>
            </tr>
          </thead>
          <tbody>
            {parts(t).map((row) => (
              <tr key={row.part}>
                <th scope="row">{row.part}</th>
                <td data-l={work}>{row.work}</td>
                <td data-l={proof}>{row.proof}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-4">{titles[3]}</h2>{" "}
        <p>
          {t(
            <>
              <em>KellyOCG</em> ได้ให้คำแนะนำไว้อย่างชัดเจนว่า <strong>ไม่ควรให้รูปแบบบริการของผู้ขายมากำหนดเป้าหมายขององค์กร</strong>{" "}
              แต่ให้เริ่มต้นจากปัญหาที่องค์กรต้องการแก้ไข แล้วเลือกใช้เฉพาะส่วนที่จำเป็นเท่านั้น เช่น
              บริษัทที่มีฝ่ายเงินเดือนแข็งแรงอยู่แล้วอาจต้องการเพียงบริการสรรหาและผู้ดูแลพนักงานหน้างาน
              ขณะที่บริษัทซึ่งกำลังขยายสาขาพร้อมกันหลายแห่งอาจจำเป็นต้องใช้ครบทั้ง 8 ส่วน
            </>,
            <>
              <em>KellyOCG</em> gives clear advice:{" "}
              <strong>do not let the seller’s service model set your company’s goals</strong>. Start from the problem
              you want to solve, then use only the parts you need. For example, a company with a strong payroll
              department may need only recruitment and someone to look after staff on site, while a company opening
              several branches at once may need all 8 parts.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ข้อดีของการรวมงานไว้กับผู้ให้บริการรายเดียวคือ มีผู้รับผิดชอบหลักเพียงคนเดียวและข้อมูลเชื่อมโยงกันอย่างต่อเนื่อง
              แต่ข้อเสียคือหากผู้ให้บริการรายนั้นทำงานบางส่วนได้ไม่ดี องค์กรจะเปลี่ยนเฉพาะส่วนได้ยาก ดังนั้น{" "}
              <strong>ในสัญญาจึงควรแยกราคาและตัวชี้วัด (KPI) ของแต่ละส่วนออกจากกันอย่างชัดเจนตั้งแต่ต้น</strong>
            </>,
            <>
              The advantage of giving all the work to one provider is that a single party is responsible and the data
              stays connected. The drawback is that if the provider does some parts badly, it is hard to change only
              those parts. So{" "}
              <strong>the contract should clearly separate the price and the KPIs of each part from the start</strong>.
            </>,
          )}
        </p>{" "}
        <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            "แม้จะจ้างผู้ให้บริการดูแลแบบครบวงจรแล้ว แต่ยังมีภาระหน้าที่สำคัญที่องค์กรผู้ว่าจ้างไม่สามารถผลักภาระไปให้ผู้ให้บริการทำแทนได้ ได้แก่:",
            "Even with a full-service provider, there are important duties that the hiring company cannot pass on:",
          )}
        </p>{" "}
        <ul>{lines(duties(t))}</ul> <h2 id="part-6">{titles[5]}</h2> <ol>{plainLines(questions(t))}</ol>{" "}
        <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            "บริการจัดจ้างพนักงานแบบ 360 องศาที่มีคุณภาพ คือบริการที่มีผู้รับผิดชอบชัดเจนตลอดเส้นทาง ตั้งแต่ขั้นตอนการวางแผนกำลังคนไปจนถึงการจัดทำรายงานสรุปผล และมีหลักฐานที่สามารถตรวจสอบได้จริงในทุกส่วน ไม่ใช่เป็นเพียงคำโฆษณาทางการตลาด",
            "A good 360-degree staff outsourcing service has someone clearly responsible all the way, from planning the workforce to the final report, with proof you can check for every part. It is not just an advertising phrase.",
          )}
        </p>{" "}
        <p>
          {t(
            "องค์กรผู้ว่าจ้างควรเริ่มต้นจากปัญหาที่แท้จริงของตนเอง เลือกซื้อเฉพาะส่วนบริการที่จำเป็น แยกราคาและตัวชี้วัดในสัญญาให้ชัดเจน พร้อมทั้งตระหนักอยู่เสมอว่ามาตรฐานของงาน ความปลอดภัย และความเป็นธรรมต่อพนักงาน ยังคงเป็นเรื่องที่ต้องดูแลร่วมกันทั้งสองฝ่าย",
            "Start from your company’s real problem, buy only the parts you need, and separate the price and KPIs clearly in the contract. And always remember that the standard of work, safety and fairness to staff are still things both sides must look after together.",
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
