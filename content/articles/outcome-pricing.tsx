import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ความต้องการใช้งานสูง แต่การนำมาใช้จริงยังน้อย", "High demand, but little real use so far"),
  t("เปรียบเทียบ 5 รูปแบบการคิดค่าบริการ", "Comparing 5 pricing models"),
  t("ผลลัพธ์แบบใดที่เหมาะกับการนำมาผูกในงานจัดจ้าง?", "Which results are suitable to tie to outsourced work?"),
  t("ตัวอย่างสมมติ: โครงสร้างค่าบริการแบบผสม (Hybrid Pricing)", "An invented example: a hybrid pricing structure"),
  t("4 ช่วงขั้นตอนการเริ่มต้นใช้งานแบบคุมความเสี่ยง", "4 steps to start while keeping the risk under control"),
  t("บทสรุป", "Conclusion"),
];

const models = (t: Say) => [
  {
    model: t("1. ต่อคนต่อเดือน", "1. Per person per month"),
    basis: t("จำนวนคนและอัตราจ้าง", "Number of people and the rate"),
    benefit: t("ตรวจสอบง่าย งบประมาณนิ่ง", "Easy to check, steady budget"),
    caution: t("ไม่จูงใจให้พัฒนาคุณภาพงาน", "No incentive to improve the quality of work"),
  },
  {
    model: t("2. ต่อหน่วยงาน", "2. Per unit of work"),
    basis: t("จำนวนกะ ชิ้นงาน หรือสายโทร", "Number of shifts, items or calls"),
    benefit: t("จ่ายเงินตามปริมาณงานจริง", "You pay for the real volume of work"),
    caution: t("อาจเร่งทำจำนวนจนคุณภาพตก", "Rushing for numbers may lower quality"),
  },
  {
    model: t("3. แบ่งส่วนที่ประหยัด", "3. Shared savings"),
    basis: t("ต้นทุนที่สามารถลดได้จริง", "Costs that are really reduced"),
    benefit: t("ได้รับประโยชน์ร่วมกันทั้งสองฝ่าย", "Both sides benefit"),
    caution: t("ต้องตกลงตัวเลขฐานเริ่มต้นให้ชัด", "You must agree clearly on the starting figures"),
  },
  {
    model: t("4. ตามผลลัพธ์", "4. By results"),
    basis: t("งานที่สำเร็จตามเกณฑ์กำหนด", "Work completed to the agreed criteria"),
    benefit: t("เม็ดเงินผูกตรงกับสิ่งที่ต้องการ", "Money is tied directly to what you want"),
    caution: t("มีปัจจัยที่ผู้ให้บริการคุมไม่ได้", "Some factors are outside the provider’s control"),
  },
  {
    model: t("5. แบบผสม (Hybrid)", "5. Hybrid"),
    basis: t("ค่าคงที่ บวก ส่วนแปรผัน", "A fixed fee plus a variable part"),
    benefit: t("ช่วยสร้างสมดุลความเสี่ยง", "Helps balance the risk"),
    caution: t("สูตรคำนวณต้องไม่ซับซ้อนเกินไป", "The formula must not be too complicated"),
  },
];

const outcomes = (t: Say): Item[] => [
  [
    t("งานหน้าร้าน:", "In-store work:"),
    t(
      "ใช้ความพร้อมของชั้นวางสินค้า คะแนนการตรวจมาตรฐานร้าน และจำนวนกะที่มีคนทำงานครบ",
      "how well the shelves are stocked, store standard inspection scores and the number of fully staffed shifts.",
    ),
  ],
  [
    t("งานคลังสินค้า:", "Warehouse work:"),
    t(
      "ใช้ความถูกต้องแม่นยำในการหยิบสินค้า และจำนวนชิ้นที่จัดการได้ต่อชั่วโมง",
      "picking accuracy and the number of items handled per hour.",
    ),
  ],
  [
    t("งานบริการลูกค้า:", "Customer service:"),
    t(
      "ใช้จำนวนเรื่องที่ปิดจบได้ในครั้งเดียว ควบคู่กับอัตราที่ลูกค้าต้องติดต่อกลับมาซ้ำ",
      "the number of issues closed in one contact, together with the rate of customers who have to contact you again.",
    ),
  ],
  [
    t("งานสรรหาบุคลากร:", "Recruitment:"),
    t(
      <>
        ใช้จำนวนพนักงานที่ทำงานผ่านเกณฑ์ <strong>90 วัน</strong> แทนการนับเพียงจำนวนใบสมัคร
      </>,
      <>
        the number of employees who pass the <strong>90-day</strong> mark, instead of just counting applications.
      </>,
    ),
  ],
];

const conditions = (t: Say) => [
  t(
    <>
      อัตราการเติมเต็มคน (Fill Rate) ไม่ต่ำกว่า <strong>97%</strong>
    </>,
    <>
      A fill rate of at least <strong>97%</strong>
    </>,
  ),
  t(
    <>
      คะแนนการตรวจสอบคุณภาพงานไม่ต่ำกว่า <strong>90 คะแนน</strong>
    </>,
    <>
      A quality inspection score of at least <strong>90 points</strong>
    </>,
  ),
  t(
    <>
      อัตราการลาออกภายใน 30 วันแรกไม่เกิน <strong>8%</strong>
    </>,
    <>
      A resignation rate within the first 30 days of no more than <strong>8%</strong>
    </>,
  ),
];

const steps = (t: Say): Item[] => [
  [
    t("เขียนนิยามให้ชัดเจน:", "Write clear definitions:"),
    t(
      "ตกลงกันให้ชัดว่าสิ่งใดนับว่า “สำเร็จ” สิ่งใดไม่นับ และใครคือผู้มีอำนาจตัดสิน",
      "agree on what counts as “successful”, what does not, and who has the authority to decide.",
    ),
  ],
  [
    t("เก็บข้อมูลฐาน (Baseline):", "Collect baseline data:"),
    t(
      <>
        บันทึกสถิติการทำงานเดิมย้อนหลัง <strong>3–6 เดือน</strong> เพื่อนำมาใช้เป็นตัวเลขเริ่มต้น
      </>,
      <>
        record past performance for <strong>3–6 months</strong> to use as the starting figures.
      </>,
    ),
  ],
  [
    t("ช่วงราคาเงา (Shadow Pricing):", "Shadow pricing period:"),
    t(
      <>
        ทดลองจำลองการคิดเงินแบบใหม่คู่ขนานไปกับการจ่ายเงินแบบเดิมเป็นเวลา <strong>1 ไตรมาส</strong> ตามคำแนะนำของ{" "}
        <em>Everest Group</em>
      </>,
      <>
        try out the new way of charging on paper, alongside the existing payments, for <strong>1 quarter</strong>, as
        advised by <em>Everest Group</em>.
      </>,
    ),
  ],
  [
    t("เริ่มผูกเงินส่วนน้อยก่อน:", "Tie a small amount first:"),
    t(
      "เริ่มต้นจากการผูกเงินสัดส่วนเล็กๆ ก่อน แล้วจึงค่อยขยับเพิ่มสัดส่วนเมื่อทั้งสองฝ่ายเชื่อมั่นในตัวเลขชุดเดียวกัน",
      "start with a small share of the money, then raise it once both sides trust the same set of figures.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    t("IDC, What is Outcome-Based Pricing? (ตุลาคม 2569)", "IDC, What is Outcome-Based Pricing? (October 2026)"),
    "https://www.idc.com/resource-center/definitions/what-is-outcome-based-pricing/",
  ],
  [
    "HFS Research, CX buyers want outcome-based pricing, yet their contracts still pay for effort",
    "https://www.hfsresearch.com/research/outcome-based-pricing-effort-based-contracts/",
  ],
  [
    "Everest Group, Solving for Outcome Pricing’s Predictability Problem in CX",
    "https://www.everestgrp.com/blogs/solving-for-outcome-pricings-predictability-problem-in-cx/",
  ],
];

export default function OutcomePricing({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const basis = t("คิดเงินจากอะไร", "What you pay for");
  const benefit = t("ข้อดีหลัก", "Main advantage");
  const caution = t("ข้อควรระวังสำคัญ", "Point to watch");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              โครงสร้างค่าบริการจัดจ้างพนักงาน (Outsourcing) ส่วนใหญ่ยังคงใช้วิธีคำนวณแบบเดิมมานาน นั่นคือการนำ{" "}
              <strong>“จำนวนคน คูณ อัตราต่อเดือน”</strong> แล้วบวกด้วยค่าบริหารจัดการ วิธีนี้เข้าใจง่ายและตรวจสอบได้สะดวกก็จริง
              แต่กลับไม่สามารถบอกได้เลยว่างานที่ออกมานั้นดีหรือไม่ ที่สำคัญคือเมื่อผู้ให้บริการเริ่มนำเทคโนโลยีหรือระบบอัตโนมัติเข้ามาช่วยจนใช้คนน้อยลง
              ทั้งสองฝ่ายก็มักตกลงกันได้ยากว่าส่วนต่างที่ประหยัดได้นั้นควรเป็นของใคร
            </>,
            <>
              Most outsourcing fees are still worked out in the same way as they have been for years:{" "}
              <strong>“number of people times a monthly rate”</strong>, plus a management fee. This is easy to
              understand and convenient to check, but it cannot tell you whether the work is good or not. More
              importantly, when the provider brings in technology or automation and needs fewer people, the two sides
              often find it hard to agree on who should keep the savings.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              แนวคิดเรื่อง <strong>“การจ่ายตามผลลัพธ์” (Outcome-Based Pricing)</strong> จึงเริ่มถูกพูดถึงมากยิ่งขึ้น ในบทความนี้
              เราจะพาไปทำความเข้าใจรูปแบบค่าบริการแต่ละแบบ ข้อดีข้อควรระวัง
              รวมถึงแนวทางการเริ่มต้นใช้งานอย่างเป็นขั้นตอนโดยไม่สร้างความเสี่ยงเกินตัวสำหรับงานจัดจ้างในประเทศไทย
            </>,
            <>
              The idea of <strong>“paying for results” (outcome-based pricing)</strong> is therefore being discussed
              more and more. This article explains each pricing model, its advantages and the points to watch, and how
              to start step by step, without taking on too much risk, for outsourced work in Thailand.
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              <em>IDC</em> คาดการณ์ว่าภายในปี <strong>2572</strong> ครึ่งหนึ่งของบริษัทขนาดใหญ่ระดับโลกจำนวน 2,000 แห่ง
              จะต้องการสัญญาบริการที่คิดราคาตาม <strong>“งานที่ทำสำเร็จ”</strong> โดยในปัจจุบันมีงานบริการด้าน AI ถึง{" "}
              <strong>21%</strong> แล้วที่ทำสัญญาในรูปแบบนี้
            </>,
            <>
              <em>IDC</em> predicts that by <strong>2029</strong>, half of the world’s 2,000 largest companies will want
              service contracts priced on <strong>“work completed successfully”</strong>. Today, <strong>21%</strong> of
              AI services are already contracted in this way.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              อย่างไรก็ตาม ในกลุ่มงานบริการลูกค้า <em>HFS Research</em> กลับพบช่องว่างที่ชัดเจน กล่าวคือ{" "}
              <strong>76% ของผู้ซื้อบริการเปิดรับการจ่ายตามผลลัพธ์หรือการแบ่งส่วนที่ประหยัดได้</strong> แต่มีเพียง <strong>5% เท่านั้น</strong>{" "}
              ที่ใช้งานสัญญาแบบนี้เป็นหลัก สัญญาส่วนใหญ่ยังคงคิดเงินตามปริมาณงานหรือตามเวลาทำงาน
              โดยมีสาเหตุหลักมาจากการที่ทั้งสองฝ่ายยังไม่สามารถตกลงวิธีการวัดผลร่วมกันได้
            </>,
            <>
              In customer service, however, <em>HFS Research</em> found a clear gap:{" "}
              <strong>76% of buyers are open to paying for results or sharing the savings</strong>, but{" "}
              <strong>only 5%</strong> mainly use this kind of contract. Most contracts still charge by volume of work
              or by working time. The main reason is that the two sides have not yet been able to agree on how to
              measure results.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้องค์กรเลือกใช้โครงสร้างราคาที่สอดคล้องกับลักษณะงานจริง สามารถเปรียบเทียบทั้ง 5 รูปแบบได้ดังนี้:",
            "To help you choose a pricing structure that matches the real nature of the work, here are the 5 models side by side:",
          )}
        </p>{" "}
        <table className="tb plan">
          <thead>
            <tr>
              <th scope="col">{t("รูปแบบค่าบริการ", "Pricing model")}</th>
              <th scope="col">{basis}</th>
              <th scope="col">{benefit}</th>
              <th scope="col">{caution}</th>
            </tr>
          </thead>
          <tbody>
            {models(t).map((row) => (
              <tr key={row.model}>
                <th scope="row">{row.model}</th>
                <td data-l={basis}>{row.basis}</td>
                <td data-l={benefit}>{row.benefit}</td>
                <td data-l={caution}>{row.caution}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-4">{titles[3]}</h2>{" "}
        <p>
          {t(
            <>
              <em>Everest Group</em> แนะนำไว้อย่างชัดเจนว่า{" "}
              <strong>ควรผูกค่าบริการไว้เฉพาะกับสิ่งที่ผู้ให้บริการมีอำนาจควบคุมได้จริงเท่านั้น</strong>{" "}
              หากองค์กรนำโบนัสของพนักงานหน้าร้านไปผูกไว้กับยอดขายรวมของทั้งสาขา ผู้ให้บริการจะต้องแบกรับผลกระทบจากโปรโมชัน ทำเลที่ตั้ง
              และปัญหาสินค้าขาดสต๊อกไปด้วย ซึ่งไม่ยุติธรรมและมักจบลงด้วยข้อโต้แย้ง
            </>,
            <>
              <em>Everest Group</em> gives clear advice:{" "}
              <strong>tie the fee only to things the provider really has the power to control</strong>. If you tie the
              bonus of in-store staff to the total sales of the whole branch, the provider has to carry the effects of
              promotions, location and out-of-stock products as well. That is not fair, and it often ends in a dispute.
            </>,
          )}
        </p>{" "}
        <p>{t("ตัวอย่างตัวชี้วัดที่เหมาะสมกับแต่ละประเภทงาน ได้แก่:", "Examples of measures that suit each type of work:")}</p>{" "}
        <ul>{lines(outcomes(t))}</ul> <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            <>
              สมมติว่าค่าบริหารจัดการเดิมอยู่ที่เดือนละ <strong>100,000 บาท</strong> ทั้งสองฝ่ายอาจตกลงปรับโครงสร้างใหม่โดยกำหนดให้{" "}
              <strong>85,000 บาทเป็นค่าคงที่</strong> และอีก <strong>15,000 บาทเป็นส่วนแปรผัน</strong> ซึ่งผูกอยู่กับเงื่อนไข 3 เรื่อง
              (เรื่องละ 5,000 บาท) ได้แก่:
            </>,
            <>
              Suppose the current management fee is <strong>100,000 baht</strong> a month. The two sides may agree on a
              new structure with <strong>85,000 baht as a fixed fee</strong> and another{" "}
              <strong>15,000 baht as a variable part</strong>, tied to 3 conditions (5,000 baht each):
            </>,
          )}
        </p>{" "}
        <ol>{plainLines(conditions(t))}</ol>{" "}
        <p>
          {t(
            <>
              หากในเดือนนั้นผู้ให้บริการทำผ่านเกณฑ์ 2 เรื่อง องค์กรจะจ่ายค่าบริหารจัดการเป็นเงิน <strong>95,000 บาท</strong>{" "}
              และหากสามารถทำได้เกินเป้าหมายครบทั้ง 3 เรื่องติดต่อกันเป็นเวลา 1 ไตรมาส อาจมีการกำหนดเงินรางวัลเพิ่มเติมให้
            </>,
            <>
              If the provider meets 2 of the conditions that month, the company pays a management fee of{" "}
              <strong>95,000 baht</strong>. If the provider beats all 3 targets for a full quarter, an extra reward may
              be agreed.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              <strong>ข้อสำคัญทางกฎหมาย:</strong> ส่วนที่ผันแปรตามผลงานนี้{" "}
              <strong>ควรเกิดขึ้นเฉพาะในส่วนของค่าบริหารจัดการของผู้ให้บริการเท่านั้น</strong> ส่วนค่าจ้าง ค่าล่วงเวลา (OT) และเงินใดๆ
              ที่กฎหมายคุ้มครองแรงงานกำหนด พนักงานทุกคนยังคงต้องได้รับครบถ้วนเสมอ ไม่ว่าผลงานของผู้ให้บริการจะเป็นอย่างไรก็ตาม
            </>,
            <>
              <strong>An important legal point:</strong> the part that varies with performance{" "}
              <strong>should come only from the provider’s management fee</strong>. Wages, overtime (OT) and any money
              required by the labour protection law must always be paid to every employee in full, whatever the
              provider’s performance.
            </>,
          )}
        </p>{" "}
        <h2 id="part-6">{titles[5]}</h2> <ol>{lines(steps(t))}</ol>{" "}
        <p>
          {t(
            <>
              นอกจากนี้ <em>IDC</em> ยังเสริมว่า <strong>องค์กรผู้ว่าจ้างควรเป็นเจ้าของนิยามผลลัพธ์และประวัติการวัดผลทั้งหมด</strong>{" "}
              เพราะหากข้อมูลเหล่านี้ถูกเก็บไว้กับผู้ให้บริการเพียงฝ่ายเดียว เมื่อถึงเวลาต้องเปลี่ยนผู้ให้บริการรายใหม่
              องค์กรก็จะต้องกลับไปเริ่มต้นนับหนึ่งใหม่ทั้งหมด
            </>,
            <>
              <em>IDC</em> adds that{" "}
              <strong>
                the hiring company should own the definitions of the results and the whole measurement history
              </strong>
              . If this information is kept only by the provider, the company will have to start again from zero when
              the time comes to change providers.
            </>,
          )}
        </p>{" "}
        <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            "การจ่ายตามผลลัพธ์ไม่ใช่คำตอบที่เหมาะสมกับงานทุกประเภท งานที่ต้องการความพร้อมของกำลังคนประจำจุดตลอดเวลาอาจยังคงเหมาะกับการคิดเงินต่อหัวตามเดิม ส่วนงานที่สามารถนับผลงานได้อย่างชัดเจนจึงค่อยขยับมาใช้รูปแบบผสมผสาน",
            "Paying for results is not the right answer for every type of work. Work that needs people ready at their posts all the time may still suit a price per head, while work with results that can be counted clearly can move step by step to a hybrid model.",
          )}
        </p>{" "}
        <p>
          {t(
            <>
              หัวใจสำคัญของความสำเร็จอยู่ที่ <strong>นิยามที่ตรงกัน ข้อมูลที่ทั้งสองฝ่ายเชื่อถือ และการไม่ผลักภาระความเสี่ยงไปให้กับพนักงาน</strong>{" "}
              หากองค์กรทำทั้ง 3 เรื่องนี้ได้ครบถ้วน รูปแบบการคิดราคาแบบใหม่จะช่วยยกระดับคุณภาพงานให้ดีขึ้นได้จริง
              ไม่ใช่เป็นเพียงการปรับสัญญาให้ดูทันสมัยเท่านั้น
            </>,
            <>
              The key to success is{" "}
              <strong>shared definitions, data that both sides trust, and not pushing the risk onto employees</strong>.
              If your company does all 3 of these, a new pricing model can really raise the quality of work, and will
              not be just a contract change that looks modern.
            </>,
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
