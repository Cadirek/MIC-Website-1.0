import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("สถิติจริง: ผู้จัดงานทั่วโลกใช้ AI หาสถานที่กันแล้ว", "The figures: planners already use AI to find venues"),
  t("ถามทุกสถานที่ด้วยคำถามชุดเดียวกัน (Standardized RFP)", "Ask every venue the same questions (standardised RFP)"),
  t("ตัวอย่างสมมติ: ราคาเริ่มต้น vs. ราคาที่ต้องจ่ายจริง", "Made-up example: starting price vs. what you really pay"),
  t("การคาดการณ์ปริมาณอาหารจากข้อมูลจริง", "Forecasting food from real data"),
  t("4 ขั้นตอนการตัดสินใจด้วยคะแนน แต่ต้องไปดูสถานที่จริง", "Deciding by score in 4 steps, but always visit the venue"),
  t("บทสรุป", "Conclusion"),
];

const oftenMissed = (t: Say): Item[] => [
  [
    t("เวลาเข้าติดตั้งและรื้อถอน:", "Set-up and take-down times:"),
    t("รวมถึงค่าใช้จ่ายเพิ่มเติมหากต้องการเข้าพื้นที่ก่อนวันงานจริง", "including any extra charge for entering before the event day"),
  ],
  [
    t("ค่าใช้จ่ายระบบและบริการเสริม:", "Systems and extra services:"),
    t("ค่าไฟฟ้าเพิ่ม ค่าอินเทอร์เน็ต ค่าที่จอดรถ และค่ารักษาความปลอดภัย", "extra electricity, internet, parking and security"),
  ],
  [
    t("ข้อบังคับและข้อจำกัด:", "Rules and limits:"),
    t(
      "กฎเรื่องผู้รับเหมา อาหารจากภายนอก ระดับเสียง และน้ำหนักที่พื้นสามารถรับได้",
      "rules on contractors and outside food, noise levels and how much weight the floor can carry",
    ),
  ],
  [
    t("เงื่อนไขทางการเงิน:", "Financial terms:"),
    t(
      "ข้อตกลงในการเลื่อนวันงาน การยกเลิก และเงื่อนไขเงินมัดจำ",
      "what happens if the event is postponed or cancelled, and the deposit terms",
    ),
  ],
  [
    t("ความจุที่ใช้งานได้จริง:", "Usable capacity:"),
    t(
      "จำนวนที่นั่งตามรูปแบบการจัดงานจริง ไม่ใช่ตัวเลขความจุสูงสุดของห้อง",
      "the number of seats in your actual layout, not the room’s maximum capacity",
    ),
  ],
];

const costs = (t: Say) => {
  const included = t("รวมแล้ว", "Included");
  return [
    { item: t("ค่าเช่าตามใบเสนอราคา", "Hire fee in the quote"), a: "180,000", b: "230,000" },
    { item: t("เข้าติดตั้งก่อนวันงาน", "Set-up before the event day"), a: "40,000", b: included },
    { item: t("ไฟฟ้าเพิ่มสำหรับแสงและจอ", "Extra power for lights and screens"), a: "25,000", b: included },
    { item: t("ล่วงเวลาตอนรื้อถอน", "Overtime for take-down"), a: "20,000", b: "10,000" },
  ];
};

const decisionSteps = (t: Say): Item[] => [
  [
    t("กำหนดเกณฑ์และน้ำหนักก่อนเห็นราคา:", "Set the criteria and their weight before you see prices:"),
    t(
      "เช่น งบประมาณ ความสะดวกในการเดินทาง พื้นที่ใช้สอย และความยืดหยุ่นของเงื่อนไข",
      "for example, budget, ease of travel, usable space and flexible terms.",
    ),
  ],
  [
    t("คัดกรองเงื่อนไขบังคับ:", "Screen for the essentials:"),
    t(
      "ตัดสถานที่ที่ไม่ผ่านเงื่อนไขจำเป็นออกก่อนเริ่มต้นการให้คะแนน",
      "remove venues that do not meet the essential conditions before you start scoring.",
    ),
  ],
  [
    t("ลงพื้นที่สำรวจจริง (Site Inspection):", "Inspect the site:"),
    t(
      "ไปดูสถานที่จริงในช่วงเวลาเดียวกับที่จะจัดงาน เพื่อตรวจสอบเรื่องเสียง แสง ที่จอดรถ และเส้นทางการขนของ",
      "go at the same time of day as your event to check sound, light, parking and the loading route.",
    ),
  ],
  [
    t("ยืนยันเป็นลายลักษณ์อักษร:", "Get it in writing:"),
    t(
      "ให้สถานที่ยืนยันทุกเงื่อนไขและราคาที่ตกลงกันเป็นลายลักษณ์อักษรให้ครบถ้วนก่อนดำเนินการวางเงินมัดจำ",
      "have the venue confirm every agreed term and price in writing before you pay a deposit.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    "Cvent, 2026 Global Planner Sourcing Report",
    "https://www.cvent.com/en/blog/hospitality/2026-Global-Cvent-Planner-Sourcing-Report",
    t("(สำรวจเดือนกรกฎาคม 2568)", "(survey in July 2025)"),
  ],
  [
    "PCMA, Study Identifies Missed Opportunities to Use AI in Event Planning",
    "https://www.pcma.org/study-missed-opportunities-use-ai-event-planning/",
  ],
  [
    "TriplePundit, Hilton is Reducing Hotel Food Waste With Creative Cooking and AI",
    "https://www.triplepundit.com/story/2025/hilton-hotel-food-waste-ai/824446",
    t("(2568)", "(2025)"),
  ],
];

export default function AiVenueBudget({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const venueA = t("สถานที่ ก", "Venue A");
  const venueB = t("สถานที่ ข", "Venue B");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในงานอีเวนต์ “สถานที่จัดงาน” ถือเป็นค่าใช้จ่ายก้อนใหญ่ที่สุด และเป็นองค์ประกอบที่เปลี่ยนแปลงได้ยากหากตัดสินใจไปแล้ว ผู้จัดงานจำนวนมากมักต้องปวดหัวกับการเปรียบเทียบใบเสนอราคาจากหลายแห่งที่เขียนรูปแบบไม่เหมือนกัน รวมรายการไม่เท่ากัน และมีเงื่อนไขเล็กๆ น้อยๆ ซ่อนอยู่ท้ายเอกสาร งานลักษณะนี้เหมาะอย่างยิ่งที่จะนำเทคโนโลยีปัญญาประดิษฐ์ (AI) เข้ามาช่วย เพราะข้อมูลทั้งหมดมีอยู่แล้ว เพียงแค่ต้องจัดระเบียบให้อยู่ในรูปแบบเดียวกัน",
            "For an event, “the venue” is the largest single cost and hard to change once you have decided. Many planners struggle to compare quotes from several places that are written in different formats, include different items and hide small conditions at the end. Artificial intelligence (AI) suits this kind of work very well: all the information is already there and only needs to be put into the same format.",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปดูแนวทางการใช้ AI ช่วยคัดเลือกสถานที่ เปรียบเทียบราคาจริง และคาดการณ์ปริมาณอาหารอย่างแม่นยำ พร้อมทั้งชี้จุดสำคัญที่จำเป็นต้องคำนวณและยืนยันด้วยคนเสมอ",
            "This article shows how to use AI to choose a venue, compare real prices and forecast food accurately. It also points out what a person must always calculate and confirm.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              จากการสำรวจของ Cvent ในกลุ่มผู้จัดงาน 1,650 คนจาก 6 ภูมิภาคเมื่อเดือนกรกฎาคม 2568 พบว่า{" "}
              <strong>ราว 3 ใน 4 มีการใช้งาน AI ในการจัดหาสถานที่</strong> โดยแบ่งเป็นใช้ช่วยค้นหาและเลือกสถานที่ 43%
              ใช้วิเคราะห์ข้อมูลผู้ร่วมงานเพื่อหาพื้นที่ที่เหมาะสม 41% และใช้เปรียบเทียบข้อเสนอ 40% แต่ที่น่าสนใจคือยังมีผู้จัดงานอีก 57% ที่ยังไม่แน่ใจว่า
              AI จะช่วยพัฒนาไปได้มากกว่านี้อย่างไร
            </>,
            <>
              Cvent surveyed 1,650 planners in 6 regions in July 2025 and found that{" "}
              <strong>about 3 in 4 use AI when sourcing venues</strong>: 43% to find and choose venues, 41% to analyse
              attendee data for the best fit and 40% to compare bids. Interestingly, 57% are still not sure how AI could
              help them further.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              นอกจากนี้ รายงานเดียวกันยังพบว่า 97% ของผู้จัดงานสามารถประหยัดได้ทั้งเวลาและงบประมาณเมื่อมีขั้นตอนการขอราคาที่เป็นระบบ
              ซึ่งสะท้อนให้เห็นว่า <strong>“ความเป็นระบบต้องมาก่อน เทคโนโลยี AI จึงจะเข้ามาช่วยได้จริง”</strong>{" "}
              <em>(หมายเหตุ: เนื่องจาก Cvent เป็นผู้จำหน่ายระบบด้านนี้โดยตรง จึงควรอ่านตัวเลขดังกล่าวในฐานะแนวโน้มมากกว่าข้อสรุปตายตัว)</em>
            </>,
            <>
              The same report found that 97% of planners save both time and money when they follow a structured process
              for requesting quotes. In other words,{" "}
              <strong>“order comes first, and only then can AI really help”</strong>.{" "}
              <em>
                (Note: Cvent sells systems of this kind, so read these figures as a trend and not as a fixed
                conclusion.)
              </em>
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อป้องกันไม่ให้เปรียบเทียบราคาผิดพลาด ทีมงานควรให้ AI ช่วยร่างแบบฟอร์มขอราคา (RFP) จากบรีฟของลูกค้า แล้วส่งคำถามชุดเดียวกันให้สถานที่ทุกแห่ง เมื่อได้รับใบเสนอราคากลับมา ให้ AI ดึงข้อมูลลงในตารางเปรียบเทียบเดียวกันและทำเครื่องหมายในช่องที่ยังไม่มีคำตอบ โดยรายการสำคัญที่มักตกหล่น ได้แก่:",
            "To avoid comparing prices wrongly, let AI draft a request for proposal (RFP) from the client’s brief, then send the same questions to every venue. When the quotes come back, have AI put the information into one comparison table and mark the boxes with no answer. The important items most often missed are:",
          )}
        </p>
        <ul>{lines(oftenMissed(t))}</ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เพื่อให้เห็นภาพชัดเจนขึ้น ลองพิจารณาตัวอย่างการเปรียบเทียบใบเสนอราคาระหว่าง 2 สถานที่ ดังนี้:",
            "To make this clearer, compare the quotes from 2 venues:",
          )}
        </p>
        <table className="tb sums">
          <thead>
            <tr>
              <th scope="col">{t("รายการ (บาท)", "Item (baht)")}</th>
              <th scope="col">{venueA}</th>
              <th scope="col">{venueB}</th>
            </tr>
          </thead>
          <tbody>
            {costs(t).map(({ item, a, b }) => (
              <tr key={item}>
                <th scope="row">{item}</th>
                <td data-l={venueA}>{a}</td>
                <td data-l={venueB}>{b}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">{t("รวมที่ต้องจ่ายจริง", "Total you really pay")}</th>
              <td data-l={venueA}>
                <strong>265,000</strong>
              </td>
              <td data-l={venueB}>
                <strong>240,000</strong>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          {t(
            <>
              จะเห็นได้ว่า <strong>สถานที่ ก</strong> ดูเหมือนจะถูกกว่าถึง 50,000 บาทในหน้าแรก
              แต่เมื่อรวมรายการที่จำเป็นต้องใช้งานจริงกลับมีราคาแพงกว่าสถานที่ ข ถึง 25,000 บาท แม้ AI จะเก่งในการช่วยค้นหาว่ามีรายการใดหายไป
              แต่สำหรับ{" "}
              <strong>การบวกลบตัวเลขควรทำในโปรแกรมตารางคำนวณ (Excel / Google Sheets) และให้มนุษย์ตรวจสอบซ้ำเสมอ</strong>{" "}
              เพราะโมเดลภาษาอาจคำนวณตัวเลขผิดพลาดได้แม้ข้อความจะดูน่าเชื่อถือก็ตาม
            </>,
            <>
              <strong>Venue A</strong> looks 50,000 baht cheaper on the first page, but once you add what you really
              need, it costs 25,000 baht more than Venue B. AI is good at finding which items are missing, but{" "}
              <strong>
                do the sums in a spreadsheet (Excel or Google Sheets) and always have a person check them again
              </strong>
              , because a language model can get numbers wrong even when its text sounds convincing.
            </>,
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "งบประมาณค่าอาหารเป็นอีกหนึ่งก้อนใหญ่ที่สามารถควบคุมได้อย่างแม่นยำด้วยข้อมูล รายงานจาก Soundings ได้ยกตัวอย่างผู้จัดงานอิสระรายหนึ่งที่นำ AI มาช่วยวิเคราะห์ปริมาณการบริโภคของงานประชุมในปีก่อนๆ แล้วสร้างเป็นสูตรคาดการณ์สำหรับงานถัดไป ส่งผลให้สามารถยืนยันยอดอาหารกับโรงแรมได้แม่นยำขึ้นและใช้เวลาวางแผนน้อยลง",
            "Food is another large cost that data can help you control accurately. A report from Soundings gives the example of a freelance planner who used AI to analyse how much was eaten and drunk at past conferences, then built formulas to forecast the next one. The numbers confirmed with the hotel became more accurate and planning took less time.",
          )}
        </p>
        <p>
          {t(
            <>
              ในฝั่งของโรงแรมเองก็มีการนำข้อมูลมาใช้ลดของเหลือเช่นเดียวกัน โดย Hilton ได้ติดตั้งระบบกล้องและเครื่องชั่งที่ใช้ AI
              เพื่อบันทึกปริมาณอาหารเหลือในโรงแรมกว่า 200 แห่ง ผู้บริหารเล่าว่าในช่วงเดือนรอมฎอนปีแรกที่โรงแรมในดูไบ พบว่า 74%
              ของอาหารที่เหลือคือขนมปังและเพสทรี เมื่อเปลี่ยนรูปแบบมาเป็นเสิร์ฟตามคำขอ ปริมาณอาหารเหลือก็ลดลงอย่างเห็นได้ชัด
              บทเรียนสำคัญสำหรับผู้จัดงานคือ{" "}
              <strong>ควรขอข้อมูลปริมาณอาหารเหลือจากสถานที่หลังจบงาน แล้วเก็บไว้เป็นฐานข้อมูลสำหรับวางแผนในครั้งต่อไป</strong>
            </>,
            <>
              Hotels use data to cut leftovers too. Hilton has installed cameras and scales that use AI to record food
              waste in more than 200 hotels. An executive said that in the programme’s first Ramadan at a hotel in
              Dubai, 74% of the waste was bread and pastry. When the hotel began serving it on request, waste fell
              sharply. The lesson for planners:{" "}
              <strong>
                ask the venue for leftover figures after the event and keep them for planning the next one
              </strong>
              .
            </>,
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <ol>{lines(decisionSteps(t))}</ol>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            <>
              เทคโนโลยี AI ช่วยให้กระบวนการเปรียบเทียบสถานที่และการคุมงบประมาณงานอีเวนต์เป็นไปอย่างรวดเร็วยิ่งขึ้น
              เมื่อผู้จัดงานเริ่มต้นจากการถามทุกแห่งด้วยคำถามชุดเดียวกัน และเปรียบเทียบจาก <strong>“ยอดที่ต้องจ่ายจริง”</strong>{" "}
              ไม่ใช่เพียงราคาเริ่มต้นในหน้าแรก
            </>,
            <>
              AI makes comparing venues and controlling an event budget faster when you ask every venue the same
              questions and compare <strong>“what you really pay”</strong>, not just the starting price on the first
              page.
            </>,
          )}
        </p>
        <p>
          {t(
            "อย่างไรก็ตาม ตัวเลขทุกตัวที่ใช้ประกอบการตัดสินใจจะต้องสามารถย้อนกลับไปตรวจสอบกับเอกสารต้นทางได้เสมอ และการตัดสินใจขั้นสุดท้ายควรเกิดขึ้นหลังจากที่ทีมงานได้ลงพื้นที่ไปเดินดูสถานที่จริงเรียบร้อยแล้วเท่านั้น",
            "Every number behind the decision, however, must be traceable to the original document, and the final decision should come only after your team has walked through the venue.",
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
