import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ช่องว่างในการบริหารจัดการที่พบได้ทั่วโลก", "A management gap found all over the world"),
  t("เลือกติดตามแค่ 6 ตัวชี้วัดนี้ก็เพียงพอแล้ว", "Following just these 6 measures is enough"),
  t("แยกให้ออก: SLA กับ KPI ใช้งานต่างกันอย่างไร?", "Know the difference: how are SLAs and KPIs used?"),
  t("จังหวะการดูแลและประชุมติดตามผลตลอดทั้งปี", "The rhythm of care and follow-up meetings through the year"),
  t("4 ขั้นตอนเริ่มต้นจัดตั้ง “ทีมกลาง” ขนาดเล็ก", "4 steps to start a small “central team”"),
  t("บทสรุป", "Conclusion"),
];

const measures = (t: Say) => [
  {
    measure: t("1. อัตราเติมเต็ม (Fill Rate)", "1. Fill rate"),
    formula: t("จำนวนกะที่มีคนทำ ÷ จำนวนกะที่ขอ × 100", "Shifts filled ÷ shifts requested × 100"),
    meaning: t("ผู้ให้บริการส่งคนได้ครบตามต้องการหรือไม่", "Whether the provider sends as many people as you need"),
  },
  {
    measure: t("2. เวลาเติมคน (Time-to-Fill)", "2. Time to fill"),
    formula: t("วันที่พนักงานเริ่มงาน − วันที่แจ้งขอคน", "The day the person starts − the day you made the request"),
    meaning: t("ความรวดเร็วของกระบวนการสรรหา", "How fast recruitment is"),
  },
  {
    measure: t("3. อัตราออกใน 30 วัน", "3. Resignations within 30 days"),
    formula: t("จำนวนคนที่ออกใน 30 วัน ÷ คนเริ่มใหม่ × 100", "People who leave within 30 days ÷ new starters × 100"),
    meaning: t("คัดคนตรงงานและต้อนรับวันแรกดีหรือไม่", "Whether people suit the job and are welcomed well on day one"),
  },
  {
    measure: t("4. ความถูกต้องของเงินเดือน", "4. Payroll accuracy"),
    formula: t("จำนวนสลิปที่ไม่ต้องแก้ ÷ สลิปทั้งหมด × 100", "Payslips that need no correction ÷ all payslips × 100"),
    meaning: t("ความน่าเชื่อถือและแม่นยำของระบบ", "How reliable and accurate the system is"),
  },
  {
    measure: t("5. คุณภาพการทำงาน", "5. Quality of work"),
    formula: t("คะแนนตรวจงานตามเกณฑ์มาตรฐานของผู้ว่าจ้าง", "Inspection scores based on the hiring company’s standards"),
    meaning: t("ผลงานที่ออกมาได้มาตรฐานจริงหรือไม่", "Whether the work really meets the standard"),
  },
  {
    measure: t("6. ระยะเวลาแก้ปัญหา", "6. Time to solve problems"),
    formula: t("เวลาตั้งแต่แจ้งเรื่องจนกระทั่งปิดเรื่องสำเร็จ", "The time from reporting an issue until it is closed"),
    meaning: t("ความใส่ใจและความรับผิดชอบของผู้ดูแล", "How attentive and responsible the account team is"),
  },
];

const terms = (t: Say): Item[] => [
  [
    t("SLA (Service Level Agreement):", "SLA (Service Level Agreement):"),
    t(
      <>
        คือ <strong>“ระดับบริการขั้นต่ำ”</strong> ที่ทั้งสองฝ่ายตกลงกันไว้ หากทำได้ต่ำกว่าเกณฑ์นี้จะต้องมีผลตามสัญญา เช่น
        ต้องส่งคนทดแทนเข้าพื้นที่ภายใน 24 ชั่วโมง
      </>,
      <>
        this is <strong>“the minimum level of service”</strong> that both sides have agreed on. Falling below it must
        have consequences under the contract. For example, a replacement must reach the site within 24 hours.
      </>,
    ),
  ],
  [
    t("KPI (Key Performance Indicator):", "KPI (Key Performance Indicator):"),
    t(
      <>
        คือ <strong>“ตัวเลขที่ใช้ดูแนวโน้มและปรับปรุงร่วมกัน”</strong> เช่น อัตราการลาออกใน 30 วันแรก
        ซึ่งผลลัพธ์ขึ้นอยู่กับความร่วมมือของทั้งสองฝ่าย จึงไม่ควรนำไปผูกเป็นค่าปรับทั้งหมดไว้กับฝั่งผู้ให้บริการเพียงฝ่ายเดียว
      </>,
      <>
        this is <strong>“a figure for watching trends and improving together”</strong>, such as the resignation rate in
        the first 30 days. The result depends on both sides working together, so it should not all be tied to penalties
        on the provider alone.
      </>,
    ),
  ],
];

const rhythm = (t: Say): Item[] => [
  [
    t("ทุกวันหรือทุกสัปดาห์:", "Every day or every week:"),
    t(
      "ผู้ประสานงานของทั้งสองฝ่ายพูดคุยเรื่องปัญหาคนขาดและเหตุการณ์หน้างาน",
      "coordinators from both sides talk about missing staff and events on site.",
    ),
  ],
  [
    t("ทุกเดือน:", "Every month:"),
    t(
      <>
        ประชุมทบทวนตัวชี้วัดทั้ง 6 ตัวและติดตามเรื่องคงค้าง โดยใช้เวลาไม่เกิน <strong>1 ชั่วโมง</strong>
      </>,
      <>
        review the 6 measures and follow up open issues, in no more than <strong>1 hour</strong>.
      </>,
    ),
  ],
  [
    t("ทุกไตรมาส:", "Every quarter:"),
    t(
      "ผู้บริหารร่วมกันดูแนวโน้ม ต้นทุน ความเสี่ยง และพิจารณาข้อเสนอเพื่อการปรับปรุงอย่างน้อย 2 ข้อ",
      "executives look together at trends, costs and risks, and consider at least 2 proposals for improvement.",
    ),
  ],
  [
    t("ทุกปี:", "Every year:"),
    t(
      "ทบทวนขอบเขตงาน ราคา เกณฑ์ตัวชี้วัด และตัดสินใจว่าจะต่อสัญญา ปรับปรุงเงื่อนไข หรือเปิดคัดเลือกผู้ให้บริการรายใหม่",
      "review the scope, price and measures, and decide whether to renew the contract, change its terms or open a selection for a new provider.",
    ),
  ],
];

const steps = (t: Say): Item[] => [
  [
    t("แต่งตั้งเจ้าของเรื่อง 1 คน:", "Appoint 1 owner:"),
    t(
      "เลือกผู้ที่มีอำนาจตัดสินใจได้จริง และจัดสรรเวลาให้ดูแลเรื่องนี้อย่างน้อยสัปดาห์ละ 1 วัน",
      "choose someone who can really make decisions, and give that person at least 1 day a week for this work.",
    ),
  ],
  [
    t("รวมข้อมูลไว้ที่เดียว:", "Put the data in one place:"),
    t(
      "รวบรวมเอกสารสัญญา รายชื่อผู้ดูแล วันหมดอายุสัญญา และค่าใช้จ่ายของผู้ให้บริการทุกรายไว้ในตารางเดียวกัน",
      "collect the contracts, contact names, contract end dates and costs of every provider in the same table.",
    ),
  ],
  [
    t("ใช้แบบฟอร์มรายงานมาตรฐาน:", "Use a standard report form:"),
    t(
      "กำหนดให้ผู้ให้บริการทุกรายส่งรายงานด้วยรูปแบบเดียวกัน เพื่อให้องค์กรสามารถเปรียบเทียบประสิทธิภาพกันได้ง่าย",
      "have every provider report in the same format, so that you can easily compare how well they perform.",
    ),
  ],
  [
    t("รับฟังเสียงจากพนักงาน:", "Listen to the staff:"),
    t(
      "จัดทำแบบสอบถามหรือพูดคุยกับพนักงานจัดจ้างโดยตรงปีละ 2 ครั้ง เพราะปัญหาหลายอย่างมักไม่ปรากฏให้เห็นในตัวเลขรายงาน",
      "survey or talk to outsourced staff directly twice a year, because many problems never show up in the report figures.",
    ),
  ],
];

const references = (): Source[] => [
  [
    "Deloitte, Global Outsourcing Survey 2024",
    "https://www.deloitte.com/global/en/issues/work/global-outsourcing-survey.html",
  ],
  [
    "CIO, Take the training wheels off your vendor-management office",
    "https://www.cio.com/article/215780/take-the-training-wheels-off-your-vendor-management-office.html",
  ],
];

export default function VendorGovernance({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const formula = t("วิธีการคำนวณ", "How to calculate it");
  const meaning = t("ใช้บอกอะไรกับองค์กร", "What it tells you");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              สัญญาจัดจ้างพนักงาน (Outsource) ส่วนใหญ่มักมีตารางตัวชี้วัดผลงานแนบเอาไว้ในภาคผนวก แต่หลังจากเซ็นสัญญาผ่านไปได้เพียง 6 เดือน
              กลับแทบไม่มีใครเปิดเอกสารนั้นขึ้นมาดูอีกเลย ฝ่ายจัดซื้อมองแค่เรื่องราคา ฝ่ายบุคคลดูแค่จำนวนคน
              ทีมหน้างานดูแค่ว่าวันนี้มีคนมาทำงานครบหรือไม่ และไม่มีใครในองค์กรที่มองเห็น <strong>“ภาพรวมทั้งหมด”</strong> เลย
            </>,
            <>
              Most staff outsourcing contracts have a table of performance measures attached as an appendix. But only 6
              months after signing, hardly anyone opens that document again. Procurement looks only at price, HR looks
              only at headcount, the site team looks only at whether everyone turned up today, and nobody in the company
              sees <strong>“the whole picture”</strong>.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปทำความเข้าใจแนวทางการกำกับดูแลผู้ให้บริการจัดจ้างที่สามารถนำไปปฏิบัติได้จริง ตั้งแต่การคัดเลือกตัวชี้วัดที่จำเป็นเพียงไม่กี่ตัว วิธีการคำนวณ รอบการประชุมติดตามผล ไปจนถึงการจัดตั้งทีมกลางขนาดเล็กที่เข้ามาดูแลภาพรวมเรื่องนี้โดยตรง",
            "This article explains practical ways to oversee an outsourcing provider: choosing only the few measures you need, how to calculate them, how often to meet, and how to set up a small central team that looks after the whole picture directly.",
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              ผลสำรวจจาก <em>Deloitte</em> พบว่า <strong>70% ของผู้บริหารยอมรับว่าหน่วยงานดูแลผู้ให้บริการของตนยังไม่พร้อมเต็มที่</strong>{" "}
              และมีเพียง <strong>20% เท่านั้น</strong> ที่มอบหมายให้หน่วยงานนี้เป็นผู้ดูแลกลยุทธ์ด้านกำลังคนภายนอกทั้งหมด
              สะท้อนให้เห็นว่าหลายองค์กรขยับมาใช้การจ้างภายนอกมากขึ้น แต่วิธีการกำกับดูแลกลับยังตามไม่ทัน
            </>,
            <>
              A <em>Deloitte</em> survey found that{" "}
              <strong>70% of executives admit that their vendor management office is not yet fully mature</strong>, and{" "}
              <strong>only 20%</strong> give that office charge of the whole strategy for the external workforce. Many
              companies now use outsourcing more, but their oversight has not kept up.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              อย่างไรก็ตาม สำหรับบริษัทขนาดกลาง คำตอบไม่จำเป็นต้องเป็นการตั้งแผนกใหม่ขึ้นมาเสมอไป โดยบทความจาก <em>CIO</em>{" "}
              ได้ระบุหน้าที่หลักของการดูแลผู้ให้บริการเอาไว้ <strong>7 ด้าน</strong> ได้แก่ สัญญา การเงิน ความสัมพันธ์ ผลงาน
              การปฏิบัติตามกฎระเบียบ การกำกับดูแล และคุณค่าที่ได้รับ ซึ่งพนักงานหนึ่งคนสามารถรับผิดชอบหลายด้านควบคู่กันได้ ขอเพียงแค่ทุกด้านมี{" "}
              <strong>“เจ้าของ”</strong> ที่ชัดเจน
            </>,
            <>
              For a medium-sized company, however, the answer does not always have to be a new department. An article in{" "}
              <em>CIO</em> lists <strong>7 areas</strong> of vendor management: contracts, finance, relationships,
              performance, compliance, governance and the value received. One person can cover several areas at the same
              time, as long as every area has a clear <strong>“owner”</strong>.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            "องค์กรไม่จำเป็นต้องมีตัวชี้วัดเป็นสิบๆ ข้อจนไม่มีใครอยากอ่าน แต่ควรเลือกเฉพาะ 6 ตัวชี้วัดหลักที่สะท้อนสุขภาพของงานได้จริง ดังนี้:",
            "You do not need dozens of measures that nobody wants to read. Choose only 6 main measures that really show the health of the work:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ตัวชี้วัด", "Measure")}</th>
              <th scope="col">{formula}</th>
              <th scope="col">{meaning}</th>
            </tr>
          </thead>
          <tbody>
            {measures(t).map((row) => (
              <tr key={row.measure}>
                <th scope="row">{row.measure}</th>
                <td data-l={formula}>{row.formula}</td>
                <td data-l={meaning}>{row.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <p>
          {t(
            <>
              <strong>ตัวอย่างสมมติ:</strong> ในหนึ่งเดือน องค์กรร้องขอพนักงานจำนวน <strong>1,200 กะ</strong>{" "}
              และมีพนักงานเข้ามาทำงานจริง <strong>1,152 กะ</strong> จะคิดเป็นอัตราเติมเต็มเท่ากับ <strong>96%</strong>{" "}
              หากสัญญากำหนดเกณฑ์ขั้นต่ำไว้ที่ 95% ก็ถือว่าสอบผ่าน แต่เมื่อลองกางตัวเลขแยกดูรายสาขา อาจพบความจริงว่ากะที่ขาดไปทั้ง 48 กะนั้น
              กระจุกตัวอยู่ใน 2 สาขาถึง <strong>40 กะ</strong> นั่นแปลว่า <strong>“ตัวเลขค่าเฉลี่ยที่ดีอาจกำลังซ่อนปัญหาจริงเอาไว้”</strong>{" "}
              ดังนั้น รายงานสรุปผลจึงควรแยกดูตามรายสาขาและช่วงเวลาอยู่เสมอ
            </>,
            <>
              <strong>An invented example:</strong> in one month a company requests <strong>1,200 shifts</strong> and{" "}
              <strong>1,152 shifts</strong> are actually filled, so the fill rate is <strong>96%</strong>. If the
              contract sets a minimum of 95%, the provider passes. But when you break the figures down by branch, you
              may find that of the 48 missing shifts, <strong>40 shifts</strong> are concentrated in 2 branches. That
              means <strong>“a good average may be hiding a real problem”</strong>. Reports should therefore always be
              broken down by branch and by period.
            </>,
          )}
        </p>{" "}
        <h2 id="part-4">{titles[3]}</h2> <ul>{lines(terms(t))}</ul>{" "}
        <p>
          {t(
            <>
              หลักคิดง่ายๆ ที่นำไปใช้ได้ทันที คือ <strong>ผูกเงื่อนไขเรื่องเงินเฉพาะประเด็นที่ผู้ให้บริการสามารถควบคุมได้จริงเท่านั้น</strong>{" "}
              ส่วนเรื่องที่จำเป็นต้องร่วมมือกันแก้ไข ให้ใช้เวทีการประชุมและแผนปรับปรุงงานแทน
            </>,
            <>
              A simple principle you can use right away:{" "}
              <strong>tie money only to things the provider can really control</strong>. For things that need both sides
              to solve, use meetings and improvement plans instead.
            </>,
          )}
        </p>{" "}
        <h2 id="part-5">{titles[4]}</h2> <ul>{lines(rhythm(t))}</ul> <h2 id="part-6">{titles[5]}</h2>{" "}
        <ol>{lines(steps(t))}</ol> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            <>
              การกำกับดูแลผู้ให้บริการจัดจ้างที่ดี ไม่ใช่การคอยจับผิดเพื่อหักค่าปรับ แต่คือการ{" "}
              <strong>“มีฐานข้อมูลชุดเดียวกัน พูดคุยกันตามรอบเวลาที่กำหนด และร่วมกันแก้ไขปัญหาก่อนที่จะบานปลาย”</strong> เพราะตัวชี้วัดเพียง 6
              ตัวที่ทุกคนเข้าใจตรงกัน ย่อมมีประโยชน์ยิ่งกว่าตัวชี้วัด 30 ตัวที่ไม่มีใครเปิดอ่าน
            </>,
            <>
              Good oversight of an outsourcing provider is not about looking for faults in order to charge penalties. It
              is about{" "}
              <strong>
                “having the same set of data, talking on a fixed schedule, and solving problems together before they
                grow”
              </strong>
              . Just 6 measures that everyone understands in the same way are more useful than 30 that nobody opens.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "สำหรับองค์กรที่มีการใช้บริการจากผู้ให้บริการมากกว่า 1 ราย ควรเริ่มต้นจากการแต่งตั้งเจ้าของเรื่องหลักหนึ่งคนและจัดทำแบบรายงานกลางขึ้นมาใช้งานก่อน จากนั้นจึงค่อยๆ เพิ่มเติมเครื่องมือหรือระบบเข้ามาช่วยเมื่อวิธีการทำงานลงตัวแล้ว",
            "If your company uses more than 1 provider, start by appointing one main owner and creating a common report form. Then add tools or systems step by step once the way of working has settled.",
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
