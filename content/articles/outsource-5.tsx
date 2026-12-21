import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("1. คุณอาจเป็นนายจ้างตามกฎหมายด้วย", "1. You may also be the employer by law"),
  t("2. คนที่ทำงานแบบเดียวกัน ต้องได้สวัสดิการที่เป็นธรรม", "2. People doing the same work must get fair benefits"),
  t("3. ขอหลักฐานการจ่ายเงินทุกเดือน", "3. Ask for proof of payment every month"),
  t("4. เขียนเวลาหาคนแทนเป็นตัวเลข", "4. Put the replacement time in numbers"),
  t("5. ตกลงเรื่องข้อมูลส่วนบุคคล", "5. Agree on personal data"),
];

export default function Outsource5({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{t("1. คุณอาจเป็นนายจ้างตามกฎหมายด้วย", "1. You may also be the employer by law")}</h2>
        <p>
          {t(
            "มาตรา 11/1 ของ พ.ร.บ.คุ้มครองแรงงาน พ.ศ. 2541 ระบุว่า ถ้าคุณให้บริษัทอื่นจัดหาคนมาทำงานที่เป็นส่วนหนึ่งของการผลิตหรือธุรกิจของคุณ กฎหมายถือว่าคุณเป็นนายจ้างของคนกลุ่มนั้น ไม่ว่าใครจะเป็นคนคุมงานหรือจ่ายเงินเดือน",
            "Section 11/1 of the Labour Protection Act B.E. 2541 (1998) says that if another company supplies people to do work that is part of your production or business, the law treats you as their employer, no matter who supervises the work or pays the wages.",
          )}
        </p>
        <p>
          {t(
            <>สัญญาที่เขียนว่า &quot;พนักงานเป็นลูกจ้างของผู้ให้บริการเท่านั้น&quot; จึงไม่ได้ทำให้หน้าที่ส่วนนี้หายไป</>,
            <>A contract that says “staff are employees of the provider only” does not remove this duty.</>,
          )}
        </p>
        <h2 id="part-2">
          {t(
            <>
              2. คนที่ทำงานแบบเดียวกัน <span className="nw">ต้องได้สวัสดิการที่เป็นธรรม</span>
            </>,
            <>2. People doing the same work must get fair benefits</>,
          )}
        </h2>
        <p>
          {t(
            "มาตราเดียวกันกำหนดว่า พนักงาน Outsource ที่ทำงานลักษณะเดียวกับพนักงานประจำ ต้องได้สิทธิประโยชน์และสวัสดิการที่เป็นธรรมโดยไม่เลือกปฏิบัติ ผู้ฝ่าฝืนมีโทษปรับไม่เกิน 100,000 บาท และในปี 2555 ศาลฎีกาเคยตัดสินให้บริษัทผู้ว่าจ้างต้องให้สวัสดิการเท่ากับพนักงานประจำ",
            "The same section says that outsourced staff who do the same kind of work as your permanent staff must receive fair benefits and welfare without discrimination. Breaking this rule carries a fine of up to 100,000 baht. In 2012 the Supreme Court ruled that a hiring company had to give the same benefits as it gave its permanent staff.",
          )}
        </p>
        <p>
          {t(
            <>
              <strong>ทำอย่างไร:</strong> ทำตารางเทียบสวัสดิการของสองกลุ่มก่อนขอใบเสนอราคา เช่น ค่าครองชีพ ค่าอาหาร และค่าเดินทาง
              แล้วให้ผู้ให้บริการคิดราคาจากสวัสดิการที่ถูกต้องตั้งแต่แรก
            </>,
            <>
              <strong>What to do:</strong> before asking for a quote, make a table that compares the benefits of both
              groups, such as cost-of-living, meal and travel allowances. Then have the provider price the correct
              benefits from the start.
            </>,
          )}
        </p>
        <h2 id="part-3">{t("3. ขอหลักฐานการจ่ายเงินทุกเดือน", "3. Ask for proof of payment every month")}</h2>
        <p>
          {t(
            "ถ้าผู้ให้บริการจ่ายค่าจ้างช้าหรือไม่ส่งประกันสังคม ปัญหาจะย้อนกลับมาที่หน้างานของคุณ ระบุในสัญญาว่าต้องส่งเอกสารเหล่านี้ทุกงวด",
            "If the provider pays wages late or does not pay social security contributions, the problem comes back to your site. State in the contract that these documents must be sent every pay period:",
          )}
        </p>
        <ul>
          <li>{t("หลักฐานการโอนค่าจ้าง", "Proof of wage transfers")}</li>
          <li>{t("หลักฐานนำส่งเงินสมทบประกันสังคม", "Proof of social security contributions")}</li>
          <li>{t("รายชื่อพนักงานเข้าและออกในเดือนนั้น", "List of staff who joined and left that month")}</li>
        </ul>
        <p>
          {t(
            "ตกลงด้วยว่าใครรับผิดชอบค่าชดเชยเมื่อเลิกจ้าง และจะนับอายุงานอย่างไรเมื่อเปลี่ยนผู้ให้บริการ",
            "Also agree on who pays severance when employment ends, and how length of service is counted when you change provider.",
          )}
        </p>
        <h2 id="part-4">{t("4. เขียนเวลาหาคนแทนเป็นตัวเลข", "4. Put the replacement time in numbers")}</h2>
        <p>
          {t(
            <>คำว่า &quot;โดยเร็วที่สุด&quot; วัดผลไม่ได้ สัญญาที่ใช้งานได้จริงควรระบุ 3 เรื่องนี้</>,
            <>
              “As soon as possible” cannot be measured. A contract that works in practice should state these 3 things:
            </>,
          )}
        </p>
        <ul>
          <li>
            {t("หาคนแทนได้ภายในกี่วันทำการ แยกตามตำแหน่ง", "How many working days a replacement takes, for each position")}
          </li>
          <li>{t("ตำแหน่งไหนต้องมีคนสำรองที่มาแทนได้ในวันเดียวกัน", "Which positions need a stand-in on the same day")}</li>
          <li>{t("ลดค่าบริการเท่าไรเมื่อคนไม่ครบ", "How much the fee is reduced when the team is short")}</li>
        </ul>
        <h2 id="part-5">{t("5. ตกลงเรื่องข้อมูลส่วนบุคคล", "5. Agree on personal data")}</h2>
        <p>
          {t(
            "ใบสมัคร ผลสัมภาษณ์ และข้อมูลเงินเดือนเป็นข้อมูลส่วนบุคคลตาม PDPA ทั้งสองบริษัทควรตกลงกันก่อนว่าใครเก็บอะไร เก็บนานเท่าไร ลบเมื่อไร และแจ้งกันอย่างไรเมื่อข้อมูลรั่ว",
            "Job applications, interview results and pay records are personal data under the PDPA. Both companies should agree in advance who keeps what, for how long, when it is deleted and how to inform each other if data leaks.",
          )}
        </p>
        <div className="box">
          <h2>{t("คำถามที่ควรถามผู้ให้บริการทุกราย", "Questions to ask every provider")}</h2>
          <ul>
            <li>
              {t(
                "พนักงานกลุ่มนี้จะได้สวัสดิการอะไร ต่างจากพนักงานประจำของเราตรงไหน",
                "What benefits will these staff get, and how do they differ from those of our permanent staff?",
              )}
            </li>
            <li>
              {t(
                "ขอดูตัวอย่างสลิปเงินเดือนและหลักฐานนำส่งประกันสังคมได้ไหม",
                "Can we see a sample payslip and proof of social security contributions?",
              )}
            </li>
            <li>
              {t(
                "หาคนแทนได้ภายในกี่วันทำการ ถ้าเกินกำหนดจะชดเชยอย่างไร",
                "How many working days does a replacement take, and what is the compensation if it takes longer?",
              )}
            </li>
            <li>{t("ใครเป็นผู้ประสานงาน และติดต่อได้ช่วงเวลาไหน", "Who is our coordinator, and when can we reach them?")}</li>
          </ul>
        </div>
        <p className="src">
          {t(
            <>
              ที่มา:{" "}
              <a href="https://www.thaipr.net/?p=3108545" target="_blank" rel="noopener">
                กระทรวงแรงงาน แจงสิทธิของลูกจ้างรับเหมาค่าแรง
              </a>{" "}
              และ{" "}
              <a
                href="https://www.tilleke.com/insights/subcontracted-workers-and-employer-liability/19/"
                target="_blank"
                rel="noopener"
              >
                Tilleke &amp; Gibbins, Subcontracted Workers and Employer Liability
              </a>
              <br />
              บทความนี้ให้ข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย
            </>,
            <>
              Sources:{" "}
              <a href="https://www.thaipr.net/?p=3108545" target="_blank" rel="noopener">
                Ministry of Labour on the rights of subcontracted workers (in Thai)
              </a>{" "}
              and{" "}
              <a
                href="https://www.tilleke.com/insights/subcontracted-workers-and-employer-liability/19/"
                target="_blank"
                rel="noopener"
              >
                Tilleke &amp; Gibbins, Subcontracted Workers and Employer Liability
              </a>
              <br />
              This article is general information, not legal advice.
            </>,
          )}
        </p>
      </div>
    </Thai>
  );
}
