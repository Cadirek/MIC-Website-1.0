import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("มั่นใจว่าวัดผลได้ แต่กลับวัดไม่ตรงเรื่อง", "Sure they can measure, but measuring the wrong thing"),
  t("กรอบการวัดผลอีเวนต์ 3 ชั้น (3-Tier Measurement Framework)", "A 3-tier framework for measuring events"),
  t("เลือกตัวชี้วัดให้ตรงกับชนิดของงาน", "Choose measures that fit the type of event"),
  t(
    "ตัวอย่างสมมติ: การคำนวณความคุ้มค่าของงานขายองค์กร (B2B)",
    "An invented example: working out the value of a B2B sales event",
  ),
  t("5 ขั้นตอนเตรียมความพร้อมเพื่อให้วัดผลได้ตั้งแต่ก่อนวันงาน", "5 steps before the event so that you can measure it"),
  t("บทสรุป", "Conclusion"),
];

const tiers = (t: Say) => [
  {
    tier: t("1. สัญญาณความสนใจ", "1. Signs of interest"),
    measure: t(
      "ระยะเวลาที่อยู่ คำถามที่ถาม จำนวนคนทดลองสินค้า และคนที่กลับมาซ้ำ",
      "How long people stay, the questions they ask, how many try the product and who comes back",
    ),
    when: t("วันงาน และภายใน 7 วัน", "On the day and within 7 days"),
  },
  {
    tier: t("2. การขยายผล", "2. Wider reach"),
    measure: t(
      "การบอกต่อ เนื้อหาที่ผู้ร่วมงานแชร์เอง และคนที่พาเพื่อนมาร่วมงาน",
      "Word of mouth, content that guests share themselves and people who bring friends",
    ),
    when: t("7–30 วันหลังงาน", "7–30 days after the event"),
  },
  {
    tier: t("3. ผลทางธุรกิจ", "3. Business results"),
    measure: t(
      "จำนวนนัดหมาย ใบเสนอราคา ยอดซื้อจริง และการต่อสัญญา",
      "Meetings booked, quotations, real purchases and contract renewals",
    ),
    when: t("30–180 วันหลังงาน", "30–180 days after the event"),
  },
];

const kinds = (t: Say): Item[] => [
  [
    t("งานเปิดตัวสินค้า:", "Product launches:"),
    t(
      "วัดจากจำนวนผู้ทดลองใช้จริง ความเข้าใจในจุดขายหลัก และยอดซื้อภายใน 30 วันแรก",
      "measure how many people really try the product, whether they understand its main selling point, and sales in the first 30 days.",
    ),
  ],
  [
    t("งานแสดงสินค้า:", "Trade shows:"),
    t(
      "วัดจากจำนวนนัดหมายที่มีคุณภาพ มูลค่าโอกาสในการขาย (Pipeline) และระยะเวลาที่ใช้ในการปิดการขาย",
      "measure the number of good meetings, the value of the sales pipeline and how long it takes to close a sale.",
    ),
  ],
  [
    t("งานพนักงานภายใน:", "Staff events:"),
    t(
      "วัดจากความเข้าใจในทิศทางของบริษัท ความผูกพันต่อองค์กร และสิ่งที่พนักงานนำไปลงมือทำจริงหลังจบงาน",
      "measure how well people understand the company’s direction, how committed they feel, and what they really do after the event.",
    ),
  ],
  [
    t("งานเทศกาลหรือชุมชน:", "Festivals or community events:"),
    t(
      "วัดจากยอดการใช้จ่ายหมุนเวียนในพื้นที่ จำนวนร้านค้าที่ได้รับประโยชน์ และสัดส่วนผู้ที่อยากกลับมาอีก",
      "measure the money spent in the area, how many shops benefit, and the share of people who want to come again.",
    ),
  ],
];

const steps = (t: Say): Item[] => [
  [
    t("เลือกเป้าหมายหลัก:", "Choose the main goal:"),
    t(
      "กำหนดผลลัพธ์หลักเพียง 1 ข้อ และเลือกตัวชี้วัดเสริมไม่เกิน 4 ตัว",
      "set just 1 main result, with no more than 4 supporting measures.",
    ),
  ],
  [
    t("เก็บข้อมูลฐาน (Baseline):", "Record the baseline:"),
    t(
      "จดบันทึกค่าก่อนวันงานไว้เปรียบเทียบ เช่น ยอดขายเฉลี่ยหรือระดับความเข้าใจในแบรนด์",
      "note the figures before the event to compare with later, such as average sales or how well people understand the brand.",
    ),
  ],
  [
    t("ตกลงกับทีมขาย:", "Agree with the sales team:"),
    t(
      "กำหนดวิธีการบันทึกแหล่งที่มาของลูกค้าให้เป็นมาตรฐานเดียวกัน",
      "set one standard way to record where each customer came from.",
    ),
  ],
  [
    t("ออกแบบแบบสอบถามให้กระชับ:", "Keep the survey short:"),
    t(
      <>
        ใช้คำถามไม่เกิน 5 ข้อ โดยต้องมีข้อที่สอบถามว่า <em>“หลังจบงานนี้จะลงมือทำอะไรต่อ”</em>
      </>,
      <>
        ask no more than 5 questions, and one of them must be <em>“What will you do next after this event?”</em>
      </>,
    ),
  ],
  [
    t("กำหนดวันรายงานผล 2 รอบ:", "Set 2 reporting dates:"),
    t(
      <>
        นัดหมายสรุปผลรอบแรกที่ <strong>2 สัปดาห์</strong> และรอบติดตามผลทางธุรกิจที่ <strong>3 เดือน</strong> หลังจบงาน
      </>,
      <>
        plan the first summary <strong>2 weeks</strong> after the event and the business follow-up{" "}
        <strong>3 months</strong> after it.
      </>,
    ),
  ],
];

const references = (t: Say): Source[] => [
  ["Cvent, How to Measure Trust in Events", "https://www.cvent.com/en/blog/events/how-to-measure-trust"],
  [
    "Cvent, Events Are a Revenue Engine (2026 Event-Led Growth Report)",
    "https://www.cvent.com/en/blog/events/events-are-revenue-engine",
  ],
  [
    t(
      "ผู้จัดการออนไลน์, ทีเส็บกับทิศทางงานแสดงสินค้าไทยปี 2570",
      "MGR Online, TCEB and the direction of Thai trade shows in 2027 (in Thai)",
    ),
    "https://mgronline.com/business/detail/9690000121410",
  ],
  [
    t(
      "ฐานเศรษฐกิจ, ทีเส็บปรับตัวชี้วัดจากจำนวนคนเป็นผลกระทบทางเศรษฐกิจ",
      "Thansettakij, TCEB changes its measure from headcount to economic impact (in Thai)",
    ),
    "https://www.thansettakij.com/business/tourism/673797",
  ],
];

export default function MeasureEvents({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const measure = t("ตัวชี้วัดที่ใช้ได้จริง", "Measures you can really use");
  const when = t("ช่วงเวลาที่ควรวัด", "When to measure");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              รายงานสรุปหลังจบงานอีเวนต์ส่วนใหญ่มักเริ่มต้นด้วยตัวเลขจำนวนผู้เข้าร่วมงาน ตามด้วยภาพถ่ายบรรยากาศและยอดการมองเห็นบนโซเชียลมีเดีย
              แม้ตัวเลขเหล่านี้จะช่วยยืนยันได้ว่างานเกิดขึ้นจริง แต่กลับไม่สามารถตอบคำถามสำคัญได้ว่า{" "}
              <strong>“มีอะไรเปลี่ยนแปลงไปบ้างจากการจัดงานครั้งนี้”</strong>
            </>,
            <>
              Most post-event reports begin with the number of attendees, followed by photos of the atmosphere and views
              on social media. These figures confirm that the event took place, but they cannot answer the key question:{" "}
              <strong>“What has changed because of this event?”</strong>
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              เมื่อผู้บริหารยุคใหม่เริ่มตั้งคำถามถึงผลตอบแทนจากการลงทุน (ROI) มากขึ้น
              ผู้จัดงานจึงจำเป็นต้องวัดผลให้ลึกซึ้งกว่าเดิมโดยไม่ทำให้ทีมงานต้องจมอยู่กับข้อมูลที่ซับซ้อนเกินไป ในบทความนี้ เราจะพาไปทำความเข้าใจ{" "}
              <strong>“กรอบการวัดผล 3 ชั้น”</strong> ตัวชี้วัดที่นำไปใช้งานได้จริง และตัวอย่างการคำนวณความคุ้มค่าที่ตรวจสอบได้
            </>,
            <>
              Today’s managers ask more about return on investment (ROI), so organisers need to measure more deeply
              without burying the team in complicated data. This article explains a{" "}
              <strong>“3-tier measurement framework”</strong>, measures you can really use, and an example of working
              out value that anyone can check.
            </>,
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              ผลสำรวจจาก <em>Cvent</em> ในกลุ่มนักการตลาดและผู้จัดงานจำนวน 901 คน พบว่า{" "}
              <strong>83% กำลังถูกตรวจสอบเรื่องผลตอบแทนมากขึ้น</strong> และแม้จะมีถึง{" "}
              <strong>98% ที่มั่นใจว่าสามารถนำเสนอความคุ้มค่าของงานได้</strong> แต่กลับมีเพียง <strong>28% เท่านั้น</strong> ที่มีกรอบการวัด
              “ความไว้ใจ” (Trust) ที่ใช้งานได้จริง ปัญหาจึงไม่ได้เกิดจากการขาดแคลนเครื่องมือ แต่เกิดจากการที่หลายองค์กรยังคง{" "}
              <strong>“นับจำนวนกิจกรรม แทนการนับผลลัพธ์”</strong>
            </>,
            <>
              A <em>Cvent</em> survey of 901 marketers and event professionals found that{" "}
              <strong>83% face closer checks on returns</strong>. As many as{" "}
              <strong>98% are confident they can show the value of their events</strong>, yet <strong>only 28%</strong>{" "}
              have a working framework for measuring “trust”. The problem is not a lack of tools. It is that many
              organisations still <strong>“count activities instead of results”</strong>.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ในประเทศไทยเองก็เห็นการเปลี่ยนแปลงในทิศทางเดียวกัน โดยสำนักงานส่งเสริมการจัดประชุมและนิทรรศการ (ทีเส็บ / TCEB)
              ได้ประกาศปรับเปลี่ยนเกณฑ์การประเมินผลจากการนับเพียงจำนวนงานและจำนวนผู้เข้าร่วม ไปสู่การวัด{" "}
              <strong>“มูลค่าทางเศรษฐกิจ การลงทุน และโอกาสทางธุรกิจที่เกิดขึ้นจริง”</strong> ดังนั้น
              ผู้จัดงานที่ต้องการขอรับการสนับสนุนหรือเสนองบประมาณจึงควรเตรียมข้อมูลในลักษณะนี้ไว้เสมอ
            </>,
            <>
              Thailand is changing in the same direction. The Thailand Convention and Exhibition Bureau (TCEB) has
              announced that it will no longer judge success only by counting events and participants, but by{" "}
              <strong>“the real economic value, investment and business opportunities created”</strong>. Organisers who
              want to ask for support or propose a budget should therefore always have this kind of data ready.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            <>
              จากแนวคิดของ <em>Cvent</em> ที่แบ่งการวัดผลออกเป็นสัญญาณความไว้ใจ การขยายผล และผลทางธุรกิจ
              สามารถนำมาปรับเป็นตารางที่ใช้งานได้จริงกับงานอีเวนต์ในประเทศไทย ดังนี้:
            </>,
            <>
              <em>Cvent</em> divides measurement into signs of trust, wider reach and business results. Adapted for
              events in Thailand, it becomes this practical table:
            </>,
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ชั้นการวัดผล", "Tier")}</th>
              <th scope="col">{measure}</th>
              <th scope="col">{when}</th>
            </tr>
          </thead>
          <tbody>
            {tiers(t).map((row) => (
              <tr key={row.tier}>
                <th scope="row">{row.tier}</th>
                <td data-l={measure}>{row.measure}</td>
                <td data-l={when}>{row.when}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-4">{titles[3]}</h2>
        <ul>{lines(kinds(t))}</ul>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            <>
              สมมติว่างานหนึ่งใช้งบประมาณ <strong>600,000 บาท</strong> มีผู้เข้าร่วมงาน <strong>200 คน</strong> เกิดการนัดหมาย{" "}
              <strong>40 นัด</strong> มีการเสนอราคา <strong>16 ราย</strong> และสามารถปิดการขายได้ <strong>4 ราย</strong>{" "}
              หากมีกำไรขั้นต้นเฉลี่ยรายละ 250,000 บาท จะคิดเป็นกำไรรวม <strong>1,000,000 บาท</strong> ทำให้มีผลตอบแทนจากการลงทุน
              (ROI) เท่ากับ <strong>(1,000,000 − 600,000) ÷ 600,000</strong> หรือคิดเป็นประมาณ <strong>67%</strong>
            </>,
            <>
              Suppose an event costs <strong>600,000 baht</strong> and has <strong>200 guests</strong>. It leads to{" "}
              <strong>40 meetings</strong>, <strong>16 quotations</strong> and <strong>4 closed sales</strong>. If the
              average gross profit is 250,000 baht per customer, the total profit is <strong>1,000,000 baht</strong>.
              The return on investment (ROI) is <strong>(1,000,000 − 600,000) ÷ 600,000</strong>, or about{" "}
              <strong>67%</strong>.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              อย่างไรก็ตาม หากในจำนวน 4 รายนั้น มี 2 รายที่กำลังพูดคุยกับทีมขายอยู่ก่อนวันงานแล้ว องค์กรควรระบุอย่างตรงไปตรงมาว่า{" "}
              <strong>“งานอีเวนต์ช่วยเร่งการตัดสินใจ”</strong> ไม่ใช่เป็นที่มาทั้งหมดของยอดขาย เพราะการรายงานแบบแยกระหว่าง{" "}
              <em>“ลูกค้าใหม่”</em> กับ <em>“ลูกค้าที่งานช่วยเร่งการปิดดีล”</em> จะทำให้ตัวเลขดูน่าเชื่อถือยิ่งขึ้นในสายตาผู้บริหาร
            </>,
            <>
              However, if 2 of those 4 were already talking to the sales team before the event, say honestly that{" "}
              <strong>“the event helped speed up the decision”</strong>, not that it was the source of the whole sale.
              Reporting <em>“new customers”</em> separately from <em>“customers the event helped to close faster”</em>{" "}
              makes the figures more believable to management.
            </>,
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <ol>{lines(steps(t))}</ol>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "ตัวเลขยอดคนเข้างานยังคงมีประโยชน์เสมอ แต่เป็นเพียงจุดเริ่มต้นเท่านั้น เพราะงานอีเวนต์ที่คุ้มค่าควรสามารถแสดงให้เห็นได้ว่าผู้ร่วมงานสนใจจริง นำไปบอกต่อ และนำไปสู่ผลลัพธ์ที่ธุรกิจต้องการ แม้ผลลัพธ์ในชั้นสุดท้ายอาจต้องใช้เวลาติดตามผลนานหลายเดือนก็ตาม",
            "Attendance figures are always useful, but they are only the starting point. An event worth its cost should be able to show that guests were truly interested, told others about it and led to the results the business wanted, even if the last tier takes many months to follow up.",
          )}
        </p>
        <p>
          {t(
            <>
              สำหรับการจัดงานครั้งต่อไป องค์กรควรลองปรับลดรายงานสรุปให้เหลือเพียง <strong>1 หน้ากระดาษ</strong> โดยบรรจุผลลัพธ์หลัก 1 ข้อ
              กรอบการวัดผล 3 ชั้น และสิ่งที่ทีมงานจะปรับปรุงในครั้งถัดไป เพราะรายงานสั้นๆ ที่นำไปใช้ตัดสินใจได้จริง
              ย่อมมีคุณค่ายิ่งกว่ารายงานหนาเตอะที่มีแต่ภาพถ่ายบรรยากาศ
            </>,
            <>
              For your next event, try cutting the summary report to just <strong>1 page</strong>, with 1 main result,
              the 3-tier framework and what the team will improve next time. A short report that helps people decide is
              worth more than a thick one full of photos of the atmosphere.
            </>,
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
