import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ทำไมแผนกำลังคนแค่ “ปีเดียว” จึงไม่เพียงพอ?", "Why is a workforce plan for just “one year” not enough?"),
  t(
    "หมุดเวลาสำคัญที่องค์กรควรบันทึกไว้ในปฏิทิน (พ.ศ. 2570–2575)",
    "Key dates your company should put in its calendar (2027–2032)",
  ),
  t("วางแผนรับมือล่วงหน้าด้วย 3 ฉากทัศน์ (Scenario Planning)", "Prepare in advance with 3 scenarios (scenario planning)"),
  t("5 ข้อสัญญาสำคัญที่ช่วยเพิ่มความยืดหยุ่นให้กับองค์กร", "5 key contract terms that make your company more flexible"),
  t("เตรียม “ทางออก” (Exit Plan) ให้พร้อมตั้งแต่วันแรกที่เซ็นสัญญา", "Prepare the “way out” (exit plan) from the day you sign"),
  t("บทสรุป", "Conclusion"),
];

const timeline = (t: Say) => [
  {
    year: t("2570", "2027"),
    known: t("เริ่มต้นจัดเก็บเงินกองทุนสงเคราะห์ลูกจ้าง", "Collection for the Employee Welfare Fund begins"),
    prepare: t(
      "ปรับปรุงระบบเงินเดือนและโครงสร้างราคาค่าบริการ",
      "Update the payroll system and the structure of service fees",
    ),
  },
  {
    year: t("2571", "2028"),
    known: t(
      "ปีสุดท้ายของเพดานค่าจ้างประกันสังคม 17,500 บาท",
      "The last year of the 17,500 baht social security wage ceiling",
    ),
    prepare: t("เจรจาเงื่อนไขการปรับราคาล่วงหน้าก่อนต่อสัญญา", "Negotiate price adjustment terms before renewing the contract"),
  },
  {
    year: t("2572", "2029"),
    known: t(
      "เพดานขยับเป็น 20,000 บาท และ IDC คาดว่าบริษัทใหญ่ครึ่งหนึ่งจะขอจ่ายตามผลลัพธ์",
      "The ceiling moves to 20,000 baht, and IDC expects half of large companies to ask to pay by results",
    ),
    prepare: t("จัดเตรียมข้อมูลสถิติผลงานย้อนหลังอย่างน้อย 2 ปี", "Prepare at least 2 years of past performance data"),
  },
  {
    year: t("2573–2574", "2030–2031"),
    known: t(
      "ระบบอัตโนมัติเข้าทำงานซ้ำมากขึ้น ขณะที่คนวัยทำงานลดลง",
      "Automation takes on more repetitive work, while the working-age population falls",
    ),
    prepare: t(
      "วางแผนโยกย้ายคนไปงานใหม่ และเปิดรับคนทุกช่วงวัย",
      "Plan how to move people to new work, and welcome people of all ages",
    ),
  },
  {
    year: t("2575", "2032"),
    known: t(
      "เพดานขยับเป็น 23,000 บาท กองทุนสงเคราะห์ลูกจ้างปรับเป็นฝ่ายละ 0.5%",
      "The ceiling moves to 23,000 baht, and the Employee Welfare Fund rises to 0.5% from each side",
    ),
    prepare: t(
      "ทบทวนสัดส่วนผสมกำลังคน (Workforce Portfolio) ทั้งองค์กร",
      "Review the workforce mix (workforce portfolio) of the whole organisation",
    ),
  },
];

const scenarios = (t: Say): Item[] => [
  [
    t("ฉากทัศน์ปกติ:", "Normal scenario:"),
    t(
      "ปริมาณงานใกล้เคียงกับปัจจุบัน มุ่งเน้นไปที่การลดอัตราการลาออกและยกระดับคุณภาพงาน",
      "the volume of work is close to today’s. Focus on lowering the resignation rate and raising the quality of work.",
    ),
  ],
  [
    t("ฉากทัศน์เติบโต:", "Growth scenario:"),
    t(
      <>
        ปริมาณงานเพิ่มขึ้น <strong>30%</strong> องค์กรต้องทราบชัดเจนว่าผู้ให้บริการสามารถเพิ่มคนได้รวดเร็วแค่ไหน และมีโครงสร้างราคาอย่างไร
      </>,
      <>
        the volume of work rises by <strong>30%</strong>. Your company must know clearly how fast the provider can add
        people, and how the prices are structured.
      </>,
    ),
  ],
  [
    t("ฉากทัศน์หดตัวหรือใช้ระบบแทน:", "Shrinking or automation scenario:"),
    t(
      <>
        ปริมาณงานลดลง <strong>30%</strong> องค์กรต้องทราบแผนการโยกย้ายพนักงาน และระบุให้ชัดว่าฝ่ายใดเป็นผู้รับผิดชอบค่าชดเชย
      </>,
      <>
        the volume of work falls by <strong>30%</strong>. Your company must know the plan for moving staff, and state
        clearly which side is responsible for severance pay.
      </>,
    ),
  ],
];

const clauses = (t: Say): Item[] => [
  [
    t("อายุสัญญาและเงื่อนไขต่ออายุ:", "Contract term and renewal conditions:"),
    t(
      "กำหนดอายุสัญญาหลักไว้ที่ 2–3 ปี โดยมีการทบทวนทุกปี และระบุเงื่อนไขการต่ออายุที่สามารถวัดผลได้จริง",
      "set the main term at 2–3 years with a review every year, and state renewal conditions that can really be measured.",
    ),
  ],
  [
    t("ช่วงจำนวนคนและราคา:", "Ranges for headcount and price:"),
    t(
      "กำหนดกรอบจำนวนคนขั้นต่ำและสูงสุด พร้อมอัตราค่าบริการในแต่ละช่วง และระยะเวลาที่ต้องแจ้งล่วงหน้าเมื่อมีการปรับจำนวน",
      "set the minimum and maximum headcount, the service rate for each range, and how far in advance changes must be notified.",
    ),
  ],
  [
    t("เงื่อนไขการปรับราคาตามกฎหมาย:", "Price adjustment when the law changes:"),
    t(
      "ระบุให้ชัดว่าจะปรับราคาอย่างไรเมื่ออัตราค่าจ้างขั้นต่ำหรือเงินสมทบตามกฎหมายเปลี่ยนแปลง พร้อมระบุเอกสารหลักฐานที่ใช้ยืนยัน",
      "state clearly how prices will change when the minimum wage or legal contributions change, and which documents will be used as proof.",
    ),
  ],
  [
    t("การแบ่งปันประโยชน์:", "Sharing the benefits:"),
    t(
      "กำหนดเงื่อนไขการแบ่งปันส่วนต่าง เมื่อผู้ให้บริการนำระบบอัตโนมัติเข้ามาช่วยจนสามารถใช้จำนวนคนทำงานลดลงได้",
      "set out how savings are shared when the provider brings in automation and can work with fewer people.",
    ),
  ],
  [
    t("การปรับเปลี่ยนบทบาทและพัฒนาทักษะ:", "Changing roles and developing skills:"),
    t(
      "เปิดช่องให้สามารถปรับเปลี่ยนหน้าที่และฝึกอบรมพนักงานเพิ่มเติมได้ โดยไม่ลดทอนสิทธิประโยชน์เดิมของพนักงาน",
      "leave room to change duties and give staff more training, without reducing the benefits they already have.",
    ),
  ],
];

const wayOut = (t: Say): Item[] => [
  [
    t("รูปแบบข้อมูลส่งคืน:", "Format of returned data:"),
    t(
      "ข้อมูลพนักงาน เวลาทำงาน และสถิติผลงาน ต้องสามารถส่งคืนได้ในรูปแบบไฟล์มาตรฐานที่เปิดใช้งานต่อได้ทั่วไป",
      "staff data, working hours and performance records must be returned in standard file formats that can be opened anywhere.",
    ),
  ],
  [
    t("กรรมสิทธิ์ในคู่มือ:", "Ownership of manuals:"),
    t(
      "คู่มือและขั้นตอนการทำงานที่ถูกสร้างขึ้นระหว่างอายุสัญญา ต้องระบุให้ชัดเจนว่าฝ่ายใดเป็นเจ้าของ",
      "for manuals and work processes created during the contract, state clearly which side owns them.",
    ),
  ],
  [
    t("ช่วงเวลาส่งต่องาน:", "Handover period:"),
    t(
      <>
        กำหนดช่วงเวลาส่งต่องาน <strong>60–90 วัน</strong> โดยผู้ให้บริการเดิมต้องคงระดับมาตรฐานบริการ (SLA) ไว้ตามเดิม
      </>,
      <>
        set a handover period of <strong>60–90 days</strong>, during which the current provider must keep the same
        service level (SLA).
      </>,
    ),
  ],
  [
    t("การดูแลพนักงานช่วงเปลี่ยนผ่าน:", "Care for staff during the change:"),
    t(
      "มีแผนรองรับพนักงานเมื่อต้องเปลี่ยนผู้ให้บริการรายใหม่ รวมถึงขั้นตอนการขอความยินยอมและสิทธิที่ต้องคุ้มครองต่อเนื่อง",
      "have a plan for staff when the provider changes, including how to ask for their consent and which rights must continue to be protected.",
    ),
  ],
  [
    t("การซักซ้อมรายปี:", "A yearly rehearsal:"),
    t(
      "ทดลองขอส่งออก (Export) ข้อมูลคืนปีละ 1 ครั้ง เพื่อให้มั่นใจว่าข้อมูลสามารถนำกลับมาใช้งานต่อได้จริง",
      "ask for a trial export of the data once a year, to be sure that it can really be used again.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    "Staffing Industry Analysts, The staffing industry at a crossroads: How must it evolve?",
    "https://www.staffingindustry.com/editorial/staffing-stream/the-staffing-industry-at-a-crossroads-how-must-it-evolve-",
  ],
  [
    "Morgan Lewis, Outsourcing Reimagined: 2026 Year in Review and 2027 Outlook",
    "https://www.morganlewis.com/pubs/2026/12/outsourcing-reimagined-innovation-transformation-and-the-road-ahead",
  ],
  [
    t(
      "ประชาชาติธุรกิจ, กฎกระทรวงปรับเพดานค่าจ้างประกันสังคม มาตรา 33",
      "Prachachat Turakij, Ministerial regulation adjusts the Section 33 social security wage ceiling (in Thai)",
    ),
    "https://www.prachachat.net/sd/sdplus-hr/news-1936370",
  ],
  [
    t(
      "Hfocus, อัตราเงินสะสมและเงินสมทบกองทุนสงเคราะห์ลูกจ้าง (ตุลาคม 2569)",
      "Hfocus, Savings and contribution rates of the Employee Welfare Fund (October 2026, in Thai)",
    ),
    "https://www.hfocus.org/content/2026/10/39905",
  ],
  [
    "Tilleke & Gibbins, Thailand Preparing Human Rights and Environmental Due Diligence Bill",
    "https://www.tilleke.com/insights/thailand-preparing-human-rights-and-environmental-due-diligence-bill/",
  ],
  [
    t("IDC, What is Outcome-Based Pricing? (ตุลาคม 2569)", "IDC, What is Outcome-Based Pricing? (October 2026)"),
    "https://www.idc.com/resource-center/definitions/what-is-outcome-based-pricing/",
  ],
];

export default function ClientPlan2032({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const known = t("สิ่งที่รู้แน่ชัดหรือคาดการณ์ไว้", "What is known or expected");
  const prepare = t("สิ่งที่องค์กรควรเตรียมพร้อม", "What your company should prepare");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              ไม่มีใครสามารถบอกได้อย่างแม่นยำว่าธุรกิจจะต้องใช้กำลังคนกี่คนในปี <strong>2575</strong>{" "}
              แต่มีหลายปัจจัยที่องค์กรสามารถทราบล่วงหน้าได้แล้ว ไม่ว่าจะเป็นปีที่อัตราเงินสมทบตามกฎหมายจะปรับตัว ทิศทางของสังคมสูงวัย
              หรือการที่ระบบอัตโนมัติจะเข้ามาทำงานซ้ำๆ แทนที่คนมากขึ้น ดังนั้น <strong>“แผน 5 ปี”</strong> จึงไม่ใช่การพยายามทำนายอนาคต
              แต่คือการ <strong>“เตรียมทางเลือก”</strong> ให้พร้อมรับมือ
            </>,
            <>
              Nobody can say exactly how many people a business will need in <strong>2032</strong>. But many factors are
              already known in advance: the years when legal contribution rates will change, the direction of an ageing
              society, and automation taking over more repetitive work. So a <strong>“5-year plan”</strong> is not an
              attempt to predict the future. It is about <strong>“preparing options”</strong> so that you are ready.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "ในบทความนี้ เราได้รวบรวมหมุดเวลาสำคัญที่องค์กรควรบันทึกไว้ในปฏิทิน วิธีวางแผนรับมือในรูปแบบฉากทัศน์ และเงื่อนไขในสัญญาที่จะช่วยให้ธุรกิจสามารถปรับตัวหรือออกจากสัญญาได้อย่างราบรื่นโดยไม่ทำให้งานสะดุด",
            "In this article we have gathered the key dates your company should put in its calendar, how to plan with scenarios, and the contract terms that will help your business adapt or leave a contract smoothly, without interrupting the work.",
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              บทวิเคราะห์ใน <em>Staffing Industry Analysts</em> อ้างอิงข้อมูลจาก <em>Gartner</em> ว่า{" "}
              <strong>61% ของผู้บริหารฝ่ายทรัพยากรบุคคล (HR) วางแผนกำลังคนล่วงหน้าเพียงปีเดียว</strong> และ{" "}
              <strong>66% ไม่สามารถแสดงผลตอบแทนจากการวางแผนกำลังคนได้</strong> ในขณะที่สัญญาจัดจ้างพนักงาน (Outsourcing)
              และการปรับเปลี่ยนระบบงานมักกินเวลายาวนานถึง 2–3 ปี ส่งผลให้ <em>“แผนงาน”</em> กับ <em>“อายุสัญญา”</em>{" "}
              เดินไปคนละจังหวะกัน
            </>,
            <>
              An analysis in <em>Staffing Industry Analysts</em> quotes <em>Gartner</em> data showing that{" "}
              <strong>61% of HR leaders plan their workforce only one year ahead</strong> and{" "}
              <strong>66% cannot show the return on their workforce planning</strong>. Meanwhile, outsourcing contracts
              and changes to work systems often last 2–3 years. As a result, <em>“the plan”</em> and{" "}
              <em>“the contract term”</em> move at different speeds.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้ฝ่ายบริหารสามารถเตรียมความพร้อมและเจรจาสัญญาได้ล่วงหน้า สามารถยึดกรอบเวลาดังต่อไปนี้:",
            "To help management prepare and negotiate contracts in advance, use the following timeline:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ปี", "Year")}</th>
              <th scope="col">{known}</th>
              <th scope="col">{prepare}</th>
            </tr>
          </thead>
          <tbody>
            {timeline(t).map((row) => (
              <tr key={row.year}>
                <th scope="row">{row.year}</th>
                <td data-l={known}>{row.known}</td>
                <td data-l={prepare}>{row.prepare}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <p>
          {t(
            <>
              นอกจากนี้ อีกหนึ่งประเด็นสำคัญที่ต้องติดตามอย่างใกล้ชิดคือ <strong>ร่างกฎหมายการตรวจสอบสิทธิมนุษยชนและสิ่งแวดล้อม</strong>{" "}
              โดยสำนักงานกฎหมาย <em>Tilleke & Gibbins</em> อธิบายว่าร่างกฎหมายนี้มุ่งบังคับใช้กับธุรกิจค้าส่ง ค้าปลีก และบริการที่มีรายได้เกิน{" "}
              <strong>300 ล้านบาทต่อปี</strong> และภาคการผลิตที่มีรายได้เกิน <strong>500 ล้านบาทต่อปี</strong>{" "}
              โดยองค์กรจะต้องดูแลความเสี่ยงตลอดห่วงโซ่อุปทาน ซึ่งรวมถึงผู้ให้บริการแรงงานด้วย{" "}
              <em>(หมายเหตุ: ปัจจุบันยังคงเป็นร่างกฎหมายและอาจมีการแก้ไขเพิ่มเติมได้)</em>
            </>,
            <>
              Another important point to follow closely is the{" "}
              <strong>draft law on human rights and environmental due diligence</strong>. The law firm{" "}
              <em>Tilleke & Gibbins</em> explains that the draft is aimed at wholesale, retail and service businesses
              with revenue of more than <strong>300 million baht a year</strong>, and manufacturers with revenue of more
              than <strong>500 million baht a year</strong>. Companies will have to look after risks along the whole
              supply chain, which includes staffing providers.{" "}
              <em>(Note: this is still a draft law and may be amended.)</em>
            </>,
          )}
        </p>{" "}
        <h2 id="part-4">{titles[3]}</h2> <ul>{lines(scenarios(t))}</ul>{" "}
        <p>
          {t(
            <>
              <em>
                (หมายเหตุ: ตัวเลข 30% เป็นค่าสมมติเพื่อใช้ทดสอบความยืดหยุ่นของแผน องค์กรสามารถปรับเปลี่ยนให้ตรงกับบริบทธุรกิจจริงได้
                ประโยชน์สำคัญคือการบังคับให้ทีมงานต้องตอบคำถามที่ยากตั้งแต่เหตุการณ์ยังไม่เกิดขึ้น)
              </em>
            </>,
            <>
              <em>
                (Note: the 30% figure is an assumption for testing how flexible the plan is. You can change it to match
                your real business. The main benefit is that it makes the team answer hard questions before anything
                happens.)
              </em>
            </>,
          )}
        </p>{" "}
        <h2 id="part-5">{titles[4]}</h2> <ol>{lines(clauses(t))}</ol> <h2 id="part-6">{titles[5]}</h2>{" "}
        <p>
          {t(
            <>
              <em>Morgan Lewis</em> เตือนว่าเมื่อผู้ให้บริการนำระบบของตนเองเข้ามาใช้งานมากขึ้น องค์กรผู้ว่าจ้างจะค่อยๆ พึ่งพาระบบนั้นโดยไม่รู้ตัว
              ทั้งในด้านขั้นตอนการทำงาน คู่มือ และข้อมูลที่สะสมไว้ ดังนั้น จึงควรคิดเรื่องการย้ายข้อมูลและการส่งต่องานไว้ตั้งแต่ขั้นตอนร่างสัญญา
              ไม่ใช่รอจนถึงวันหมดอายุสัญญา:
            </>,
            <>
              <em>Morgan Lewis</em> warns that as providers bring in more of their own systems, hiring companies
              gradually come to depend on those systems without noticing: on their work processes, manuals and collected
              data. So think about moving data and handing over the work from the time you draft the contract, not on
              the day it expires:
            </>,
          )}
        </p>{" "}
        <ul>{lines(wayOut(t))}</ul> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            <>
              แผน 5 ปีที่ดีไม่จำเป็นต้องเป็นเอกสารเล่มหนา ขอเพียงแค่มี{" "}
              <strong>
                หมุดเวลาที่รู้แน่ชัด 3 ฉากทัศน์ที่ผ่านการทดสอบแล้ว และสัญญาที่สามารถปรับเปลี่ยนได้เมื่อความเป็นจริงไม่ตรงกับที่คาดการณ์ไว้
              </strong>{" "}
              ซึ่งผู้ให้บริการที่มีคุณภาพจะไม่รู้สึกกังวลกับข้อตกลงเรื่องทางออก เพราะพวกเขารู้ดีว่าลูกค้าจะเลือกอยู่ต่อด้วยคุณภาพของงาน
            </>,
            <>
              A good 5-year plan does not have to be a thick document. All it needs is{" "}
              <strong>
                dates that are known for certain, 3 scenarios that have been tested, and a contract that can be changed
                when reality does not match the forecast
              </strong>
              . A good provider will not worry about an agreement on the way out, because it knows that clients will
              choose to stay for the quality of the work.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "องค์กรสามารถเริ่มต้นได้จากสัญญาที่กำลังจะหมดอายุเป็นฉบับแรก นำหมุดเวลาและข้อปรับราคาไปใส่ไว้ให้ครบถ้วน แล้วหมั่นกลับมาทบทวนแผนในทุกๆ ปลายปี เพียงเท่านี้องค์กรก็จะสามารถก้าวเดินไปจนถึงปี 2575 ได้อย่างมั่นคง โดยไม่ต้องคอยแก้ไขปัญหาเฉพาะหน้าทุกครั้งที่กฎหมายหรือตลาดแรงงานเปลี่ยนแปลง",
            "Your company can start with the first contract that is about to expire. Put in all the key dates and price adjustment terms, then come back to review the plan at the end of every year. That is all it takes to walk steadily towards 2032, without having to fix urgent problems every time the law or the labour market changes.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references(t))}</ul>
        </div>
      </div>
    </Thai>
  );
}
