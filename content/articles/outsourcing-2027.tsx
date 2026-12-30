import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("สัญญาณสำคัญที่เห็นได้ชัดก่อนก้าวเข้าสู่ปี 2570", "Clear signals before we enter 2027"),
  t("ตลาดแรงงานประเทศไทยกำลังเดินไปในทิศทางไหน?", "Which way is the Thai labour market heading?"),
  t("6 คำถามสำคัญสำหรับทบทวนสัญญาก่อนเข้าปี 2570", "6 key questions for reviewing your contract before 2027"),
  t("4 สิ่งที่ผู้ให้บริการต้องสามารถพิสูจน์ได้", "4 things a provider must be able to prove"),
  t("แผนเริ่มต้นทบทวนสัญญาภายใน 30 วัน", "A plan to start your contract review within 30 days"),
  t("บทสรุป", "Conclusion"),
];

const questions = (t: Say) => [
  {
    question: t("1. เรารู้วิธีวัดคุณค่าหรือยัง?", "1. Do we know how to measure value yet?"),
    reason: t(
      "หากวัดได้แค่จำนวนคน จะต่อรองได้แค่เรื่องราคา",
      "If you can only measure headcount, you can only negotiate on price",
    ),
    action: t("เลือกผลลัพธ์หลัก 2–3 ข้อที่ธุรกิจให้ความสำคัญ", "Choose 2–3 main results that matter to the business"),
  },
  {
    question: t("2. วิธีคิดราคายังเหมาะสมไหม?", "2. Does the pricing method still fit?"),
    reason: t("งานที่ใช้คนน้อยลง แต่ยังคงจ่ายเงินตามจำนวนหัว", "The work needs fewer people, but you still pay per head"),
    action: t("แยกโครงสร้างราคาคน ระบบ และผลลัพธ์ออกจากกัน", "Separate the prices of people, systems and results"),
  },
  {
    question: t("3. ผู้ให้บริการใช้ AI ตรงจุดไหน?", "3. Where does the provider use AI?"),
    reason: t("ข้อมูลพนักงานและลูกค้าอาจถูกนำไปประมวลผล", "Staff and customer data may be processed"),
    action: t(
      "ให้แจ้งจุดที่ใช้ ผู้ตรวจสอบ และข้อห้ามให้ชัดเจน",
      "Have the provider state clearly where AI is used, who checks it and what is not allowed",
    ),
  },
  {
    question: t("4. งานใดควรดึงเก็บไว้ทำเอง?", "4. Which work should we keep in-house?"),
    reason: t("องค์ความรู้สำคัญอาจสูญหายไปกับผู้ให้บริการ", "Important know-how may be lost to the provider"),
    action: t("ทบทวนรายการงานแกนหลักขององค์กรปีละ 1 ครั้ง", "Review the list of your core work once a year"),
  },
  {
    question: t("5. หากต้องเลิกสัญญา ออกได้ไหม?", "5. If we have to end the contract, can we get out?"),
    reason: t("ระบบและข้อมูลอาจผูกติดอยู่กับผู้ให้บริการรายเดิม", "Systems and data may be tied to the current provider"),
    action: t(
      "เขียนแผนการส่งมอบและออกจากสัญญา (Exit Plan) ไว้ให้ชัด",
      "Write a clear plan for handover and leaving the contract (exit plan)",
    ),
  },
  {
    question: t("6. ใครคือผู้ดูแลภาพรวมทั้งหมด?", "6. Who looks after the whole picture?"),
    reason: t("มีผู้ให้บริการหลายราย แต่ไม่มีเจ้าภาพรับผิดชอบ", "There are several providers, but nobody takes the lead"),
    action: t("แต่งตั้งเจ้าของเรื่องหลัก 1 คนที่มีอำนาจตัดสินใจ", "Appoint 1 main owner with the authority to decide"),
  },
];

const proofs = (t: Say) => [
  t(
    <>
      สามารถแสดงข้อมูลกำลังคนย้อนหลัง และคาดการณ์แนวโน้มล่วงหน้าได้อย่างน้อย <strong>1 ไตรมาส</strong>
    </>,
    <>
      It can show past workforce data and forecast trends at least <strong>1 quarter</strong> ahead.
    </>,
  ),
  t(
    "อธิบายได้ชัดเจนว่าคัดเลือกคนจากทักษะใด และมีกระบวนการทดสอบอย่างไร",
    "It can explain clearly which skills it selects people on, and how it tests them.",
  ),
  t(
    "แสดงหลักฐานการปฏิบัติตามกฎหมายแรงงานและกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA) ได้ครบถ้วน",
    "It can show complete proof that it follows labour law and the personal data protection law (PDPA).",
  ),
  t(
    "สามารถนำเสนอแนวทางการปรับปรุงงานให้แก่ลูกค้าได้ ไม่ใช่เพียงแค่รอรับคำสั่งอย่างเดียว",
    "It can propose ways to improve the work to its clients, not just wait for orders.",
  ),
];

const plan = (t: Say): Item[] => [
  [
    t("สัปดาห์ที่ 1:", "Week 1:"),
    t(
      "รวบรวมเอกสารสัญญาทุกฉบับ วันหมดอายุสัญญา และยอดค่าใช้จ่ายรวมทั้งปีไว้ในที่เดียว",
      "gather every contract, the contract end dates and the total spending for the year in one place.",
    ),
  ],
  [
    t("สัปดาห์ที่ 2:", "Week 2:"),
    t("นำคำถามทั้ง 6 ข้อข้างต้นไปให้คะแนนประเมินผู้ให้บริการแต่ละราย", "use the 6 questions above to score each provider."),
  ],
  [
    t("สัปดาห์ที่ 3:", "Week 3:"),
    t("นัดหมายพูดคุยเจรจากับผู้ให้บริการรายสำคัญที่สุด 2 รายแรก", "arrange talks with your 2 most important providers."),
  ],
  [
    t("สัปดาห์ที่ 4:", "Week 4:"),
    t(
      <>
        คัดเลือกประเด็นที่จะดำเนินการแก้ไขในสัญญาไม่เกิน <strong>3 เรื่องหลัก</strong>
      </>,
      <>
        choose no more than <strong>3 main points</strong> to change in the contracts.
      </>,
    ),
  ],
];

const references = (): Source[] => [
  [
    "Morgan Lewis, Outsourcing Reimagined: 2026 Year in Review and 2027 Outlook",
    "https://www.morganlewis.com/pubs/2026/12/outsourcing-reimagined-innovation-transformation-and-the-road-ahead",
  ],
  [
    "Deloitte, Global Outsourcing Survey 2024",
    "https://www.deloitte.com/global/en/issues/work/global-outsourcing-survey.html",
  ],
  [
    "Staffing Industry Analysts, Global MSP spend rises 4% to $244B",
    "https://www.staffingindustry.com/editorial/cws-30-contingent-workforce-strategies/global-msp-spend-rises-4-to-244b-strongest-growth-since-2022",
  ],
  [
    "The Nation, Thailand’s skills mismatch deepens as AI reshapes job market ahead of 2027",
    "https://www.nationthailand.com/business/economy/40073893",
  ],
  [
    "Adecco UK, The MSP Landscape in 2026: Beyond Traditional Staffing",
    "https://www.adecco.com/en-gb/client/msp-landscape-2026-beyond-traditional-staffing",
  ],
];

export default function Outsourcing2027({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const reason = t("เหตุผลที่ต้องถาม", "Why you should ask it");
  const action = t("สิ่งที่องค์กรควรลงมือทำ", "What your company should do");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              ปี <strong>2570 (2027)</strong> คือปีที่สัญญาจ้างภายนอก (Outsourcing) หลายฉบับจำเป็นต้องตอบคำถามใหม่ๆ
              เมื่อผู้ให้บริการเริ่มนำเทคโนโลยี AI เข้ามาใช้งานมากขึ้น รูปแบบการคิดราคากำลังเปลี่ยนไป องค์กรจ้างคนอย่างเลือกสรรมากขึ้น
              และผู้ซื้อบริการต้องการเห็น <strong>“ผลลัพธ์”</strong> มากกว่าการนับเพียงจำนวนคน
            </>,
            <>
              <strong>2027</strong> is the year when many outsourcing contracts will have to answer new questions.
              Providers are using more AI, pricing models are changing, companies are hiring more selectively, and
              buyers want to see <strong>“results”</strong> rather than just a count of heads.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในบทความนี้ เราได้รวบรวมสัญญาณสำคัญจากสำนักงานกฎหมาย บริษัทที่ปรึกษาระดับโลก และทิศทางตลาดแรงงานไทย มาแปลงเป็น{" "}
              <strong>6 คำถามสำคัญ</strong> ที่องค์กรผู้ว่าจ้างสามารถนำไปใช้ทบทวนสัญญาของตนเองได้ก่อนเริ่มต้นปีงบประมาณใหม่
            </>,
            <>
              In this article we have gathered important signals from a law firm, global consultancies and the direction
              of the Thai labour market, and turned them into <strong>6 key questions</strong> that hiring companies can
              use to review their own contracts before the new budget year begins.
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              <em>Morgan Lewis</em> สำนักงานกฎหมายที่ดูแลสัญญาจ้างภายนอกขนาดใหญ่ ได้สรุปไว้เมื่อเดือนธันวาคม 2569 ว่า
              คำถามที่สำคัญที่สุดในยุคนี้ไม่ใช่ <em>“ใครเป็นคนทำงานหรือทำงานที่ไหน”</em> แต่คือ{" "}
              <strong>“งานนั้นจะสามารถออกแบบใหม่ให้ดีขึ้นได้อย่างไร”</strong> การจ้างภายนอกจึงขยับบทบาทขึ้นมาเป็นเครื่องมือปรับโครงสร้างธุรกิจ
              มากกว่าเป็นเพียงเครื่องมือลดต้นทุนอย่างเดียว
            </>,
            <>
              <em>Morgan Lewis</em>, a law firm that handles large outsourcing contracts, concluded in December 2026
              that the most important question today is not <em>“who does the work, or where”</em> but{" "}
              <strong>“how can that work be redesigned to be better”</strong>. Outsourcing has therefore moved up to
              become a tool for reshaping the business, more than just a tool for cutting costs.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              อย่างไรก็ตาม ความคาดหวังกับผลลัพธ์จริงยังคงมีความห่างกันอยู่ โดยผลสำรวจจาก <em>Deloitte</em> พบว่า{" "}
              <strong>83% ของผู้บริหารมีการนำ AI มาใช้ในบริการที่จ้างภายนอกแล้ว</strong> แต่มีเพียง <strong>25% เท่านั้น</strong>{" "}
              ที่เห็นค่าบริการลดลงหรือคุณภาพดีขึ้นจริง ดังนั้น องค์กรจึงควรขอดู <em>“หลักฐานผลลัพธ์”</em> แทนการดูเพียงรายชื่อเครื่องมือ
            </>,
            <>
              There is still a gap, however, between expectations and real results. A <em>Deloitte</em> survey found
              that <strong>83% of executives already use AI in their outsourced services</strong>, but{" "}
              <strong>only 25%</strong> have really seen lower service costs or better quality. So companies should ask
              to see <em>“proof of results”</em> instead of looking only at a list of tools.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในภาพรวม ตลาดการบริหารผู้ให้บริการแรงงานยังคงเติบโตอย่างต่อเนื่อง โดย <em>Staffing Industry Analysts</em> รายงานว่า
              ค่าใช้จ่ายที่อยู่ภายใต้การดูแลของผู้บริหารโปรแกรมแรงงานภายนอก (MSP) ทั่วโลกเพิ่มขึ้น <strong>4%</strong> เป็น{" "}
              <strong>244,000 ล้านดอลลาร์สหรัฐ</strong> ในปี 2568 และคาดว่าจะเติบโตอีก <strong>4%</strong> ในปี 2569
            </>,
            <>
              Overall, the market for managing staffing providers keeps growing. <em>Staffing Industry Analysts</em>{" "}
              reports that spending under the care of managers of external workforce programmes (MSPs) worldwide rose{" "}
              <strong>4%</strong> to <strong>244 billion US dollars</strong> in 2025, and expects it to grow another{" "}
              <strong>4%</strong> in 2026.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            <>
              <em>JOBBKK</em> ได้วิเคราะห์ประกาศรับสมัครงานในช่วง 9 เดือนแรกของปี 2569 และคาดการณ์ว่าการจ้างงานในปี 2570 จะมี{" "}
              <strong>4 แนวโน้มหลัก</strong> ได้แก่ โครงสร้างองค์กรจะเล็กลง คัดกรองคนละเอียดขึ้น จ่ายค่าตอบแทนสูงขึ้นสำหรับทักษะที่หายาก
              และพิจารณาจากความสามารถที่พิสูจน์ได้มากกว่าวุฒิการศึกษา ซึ่งเมื่อองค์กรลดการรับพนักงานประจำลง
              งานที่ยังคงจำเป็นต้องใช้คนจึงมีแนวโน้มถูกส่งต่อให้ผู้ให้บริการจัดจ้างดูแลมากขึ้น
            </>,
            <>
              <em>JOBBKK</em> analysed job advertisements from the first 9 months of 2026 and expects{" "}
              <strong>4 main trends</strong> in hiring in 2027: smaller organisation structures, more careful screening,
              higher pay for skills that are hard to find, and more weight on proven ability than on academic
              qualifications. As companies take on fewer permanent employees, work that still needs people is more
              likely to be passed on to outsourcing providers.
            </>,
          )}
        </p>{" "}
        <h2 id="part-4">{titles[3]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้การใช้งบประมาณเกิดความคุ้มค่าสูงสุด องค์กรผู้ว่าจ้างควรนำคำถามทั้ง 6 ข้อนี้ไปตรวจสอบสัญญาปัจจุบันของตน ดังนี้:",
            "To get the best value from the budget, hiring companies should check their current contracts against these 6 questions:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("คำถามสำคัญ", "Key question")}</th>
              <th scope="col">{reason}</th>
              <th scope="col">{action}</th>
            </tr>
          </thead>
          <tbody>
            {questions(t).map((row) => (
              <tr key={row.question}>
                <th scope="row">{row.question}</th>
                <td data-l={reason}>{row.reason}</td>
                <td data-l={action}>{row.action}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            <>
              <em>Adecco สหราชอาณาจักร</em> (ผู้ให้บริการด้านกำลังคนระดับโลก)
              มองว่าผู้ให้บริการในยุคใหม่ต้องขยับบทบาทจากการควบคุมต้นทุนไปสู่การเป็น <strong>“แหล่งข้อมูลด้านกำลังคน”</strong>{" "}
              ซึ่งองค์กรสามารถนำเกณฑ์ 4 ข้อนี้ไปใช้เป็นข้อสอบคัดเลือกผู้ให้บริการได้:
            </>,
            <>
              <em>Adecco UK</em> (a global workforce provider) believes that modern providers must move from controlling
              costs to being a <strong>“source of workforce intelligence”</strong>. Companies can use these 4 criteria
              as a test when choosing a provider:
            </>,
          )}
        </p>{" "}
        <ul>{plainLines(proofs(t))}</ul> <h2 id="part-6">{titles[5]}</h2> <ol>{lines(plan(t))}</ol>{" "}
        <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            <>
              แนวโน้มในปี 2570 ไม่ได้บังคับว่าทุกองค์กรต้องจ้างภายนอกมากขึ้นหรือน้อยลง แต่กำลังบอกว่าองค์กรจำเป็นต้องรู้ให้ชัดขึ้นว่า{" "}
              <strong>“จ่ายเงินไปเพื่ออะไร วัดผลอย่างไร และหากสถานการณ์เปลี่ยนจะปรับตัวได้เร็วแค่ไหน”</strong>
            </>,
            <>
              The trends of 2027 do not force every company to outsource more or less. They tell us that companies need
              to know more clearly{" "}
              <strong>
                “what they are paying for, how to measure it, and how fast they can adapt if things change”
              </strong>
              .
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "องค์กรผู้ว่าจ้างที่สามารถตอบคำถามทั้ง 6 ข้อนี้ได้ครบถ้วน จะมีอำนาจต่อรองได้มากกว่าแค่เรื่องราคา ส่วนผู้ให้บริการที่มีข้อมูลและหลักฐานพร้อมพิสูจน์ ย่อมได้รับความไว้วางใจให้เข้ามาดูแลภารกิจที่สำคัญมากยิ่งขึ้น",
            "Hiring companies that can answer all 6 questions will have more to negotiate with than price alone. Providers that have data and proof ready will be trusted with more important work.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references())}</ul>
        </div>
      </div>
    </Thai>
  );
}
