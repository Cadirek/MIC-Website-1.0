import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("งบประมาณเพิ่ม แต่ต้นทุนต่อหัวก็เพิ่มขึ้นด้วย", "Budgets are rising, but so is the cost per person"),
  t("ผู้จัดงานทั่วโลกปรับตัวรับมืออย่างไร?", "How are organisers around the world adapting?"),
  t("การแบ่งงบประมาณออกเป็น 5 กองหลัก", "Divide the budget into 5 main pots"),
  t("ตัวอย่างสมมติ: แนวทางจัดการเมื่อราคาต้นทุนขึ้น 20%", "An invented example: what to do when costs rise by 20%"),
  t("วิธีนำเสนองบประมาณให้ผู้บริหารตัดสินใจได้ง่าย", "How to present a budget that is easy to decide on"),
  t("การดูแลกระแสเงินสดของผู้จัดงาน", "Looking after the organiser’s cash flow"),
  t("บทสรุป", "Conclusion"),
];

const pots = (t: Say) => [
  {
    pot: t("1. แกนประสบการณ์", "1. Core experience"),
    share: "45–55%",
    use: t(
      "สิ่งที่ผู้ร่วมงานต้องจดจำได้ เช่น สถานีทดลอง เวที และวิทยากร",
      "What guests must remember, such as trial stations, the stage and the speakers",
    ),
  },
  {
    pot: t("2. คนและความปลอดภัย", "2. People and safety"),
    share: "20–25%",
    use: t(
      "ทีมงานหน้างาน พยาบาล รปภ. ประกันภัย และการตรวจโครงสร้าง",
      "On-site staff, nurses, security guards, insurance and structural checks",
    ),
  },
  {
    pot: t("3. สื่อและเนื้อหา", "3. Media and content"),
    share: "10–15%",
    use: t(
      "การโปรโมตเชิญคน การถ่ายทำ และตัดต่อเนื้อหาไว้ใช้หลังจบงาน",
      "Promotion to bring people in, filming, and editing content to use after the event",
    ),
  },
  {
    pot: t("4. วัดผลและติดตาม", "4. Measuring and follow-up"),
    share: "5–8%",
    use: t(
      "ระบบลงทะเบียน แบบสอบถาม และการติดตามผลลูกค้าหลังงาน",
      "The registration system, surveys and following up with customers after the event",
    ),
  },
  {
    pot: t("5. เงินสำรอง (Contingency)", "5. Contingency"),
    share: "8–10%",
    use: t(
      "รองรับราคาเปลี่ยน สภาพอากาศ หรือการปรับแบบที่จำเป็น",
      "Price changes, the weather or design changes that have to be made",
    ),
  },
];

const tips = (t: Say): Item[] => [
  [
    t("เสนอทางเลือก 3 ขนาด:", "Offer 3 sizes:"),
    t(
      <>
        จัดทำข้อเสนอเป็น 3 ระดับ ได้แก่ <em>จำเป็น (Basic)</em>, <em>แนะนำ (Recommended)</em> และ{" "}
        <em>เต็มรูปแบบ (Full Option)</em> พร้อมระบุให้ชัดเจนว่าแต่ละระดับจะสร้างผลลัพธ์ที่แตกต่างกันอย่างไร
      </>,
      <>
        prepare the proposal at 3 levels, <em>Basic</em>, <em>Recommended</em> and <em>Full Option</em>, and say clearly
        how the results of each level will differ.
      </>,
    ),
  ],
  [
    t("ระบุวันหมดอายุของราคา:", "Say when the prices expire:"),
    t(
      "แจ้งให้ชัดเจนว่าราคาที่เสนอมีผลถึงเมื่อใด และระบุรายการสำคัญที่ควรรีบจองล่วงหน้าเพื่อล็อกราคา เช่น สถานที่จัดงานและงานโครงสร้าง",
      "state how long the quoted prices are valid, and list the key items to book early to lock in the price, such as the venue and the structures.",
    ),
  ],
  [
    t("แสดงต้นทุนต่อผลลัพธ์ (Cost per Outcome):", "Show the cost per outcome:"),
    t(
      "นำเสนอตัวเลขเปรียบเทียบ เช่น ต้นทุนต่อผู้ทดลองสินค้า แทนการให้ผู้บริหารดูเพียงยอดงบประมาณรวมก้อนเดียว",
      "present figures that can be compared, such as the cost per person who tries the product, instead of showing management only one total.",
    ),
  ],
  [
    t("ขอเกณฑ์อนุมัติเงินสำรองล่วงหน้า:", "Agree on the contingency rules in advance:"),
    t(
      "กำหนดเงื่อนไขการเบิกจ่ายเงินสำรองไว้ตั้งแต่ต้น เพื่อไม่ให้ทีมงานต้องเสียเวลารอการเซ็นอนุมัติในวันที่เกิดเหตุฉุกเฉินหน้างาน",
      "set the conditions for using the contingency money from the start, so that the team does not lose time waiting for a signature on the day of an emergency on site.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    "Luxury Travel Advisor, Amex GBT 2027 Global Meetings and Events Forecast",
    "https://www.luxurytraveladvisor.com/your-business/amex-gbt-personalization-beats-instagram-bait-2027-meetings-forecast",
  ],
  [
    "Voyages d’Affaires, Amex GBT Meetings & Events Forecast: MICE 2027",
    "https://www.voyages-d-affaires.com/en/amex-gbt-meetings-events-forecast-mice",
  ],
  [
    t("THE STANDARD WEALTH, อีเวนต์ไทยโตแบบไม่มีกำไร", "THE STANDARD WEALTH, Thai events grow without profit (in Thai)"),
    "https://thestandard.co/thai-event-industry-struggles-index-expands/",
  ],
  [
    t("ฐานเศรษฐกิจ, ซีเอ็มโอมองตลาดอีเวนต์ปี 2569", "Thansettakij, CMO’s view of the event market in 2026 (in Thai)"),
    "https://www.thansettakij.com/business/marketing/648364",
  ],
];

export default function EventBudget2027({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const share = t("ช่วงสัดส่วนแนะนำ", "Suggested share");
  const use = t("ใช้ดำเนินการอะไรบ้าง", "What it pays for");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ผู้จัดงานอีเวนต์และฝ่ายการตลาดจำนวนมากกำลังเผชิญกับสถานการณ์เดียวกัน นั่นคืองบประมาณที่ได้รับยังคงเท่าเดิมหรือเพิ่มขึ้นเพียงเล็กน้อย แต่ค่าขนส่ง ค่าแรง และค่าอุปกรณ์กลับพุ่งสูงขึ้นอย่างรวดเร็ว หากทีมงานเลือกใช้วิธีแก้ไขปัญหาด้วยการเฉลี่ยปรับลดงบลงเท่าๆ กันในทุกหมวดหมู่ ผลลัพธ์ที่ออกมาคืองานจะดูด้อยคุณภาพลงในทุกจุดจนไม่มีใครพึงพอใจ",
            "Many event organisers and marketing teams face the same situation: the budget stays the same or rises only slightly, while transport, labour and equipment costs climb fast. If the team answers by cutting every category equally, the event looks poorer at every point and nobody is happy.",
          )}
        </p>
        <p>
          {t(
            <>
              ในบทความนี้ เราจะพาไปทำความเข้าใจแนวทางการตั้งงบประมาณแบบ <strong>“เริ่มต้นจากผลลัพธ์”</strong>{" "}
              โดยแยกส่วนที่ห้ามตัดลดออกจากส่วนที่สามารถปรับเปลี่ยนได้ รวมถึงวิธีจัดเตรียมเงินสำรองล่วงหน้าก่อนที่ราคาต้นทุนจะเปลี่ยนแปลง
            </>,
            <>
              This article explains how to set a budget that <strong>“starts from the result”</strong>. It separates
              what must not be cut from what can change, and shows how to set money aside before costs move.
            </>,
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              ผลสำรวจของ <em>Amex GBT</em> พบว่า <strong>91% ของผู้จัดงาน</strong> คาดการณ์ว่างบประมาณในปี 2570 จะปรับตัวเพิ่มขึ้น
              แต่ในขณะเดียวกันส่วนใหญ่ก็คาดการณ์ว่า <strong>“ต้นทุนต่อผู้ร่วมงาน”</strong> จะเพิ่มสูงขึ้นตามไปด้วย
              โดยเฉพาะกลุ่มงานเปิดตัวสินค้าที่พุ่งสูงถึง 91% และงานประชุมที่มีการแสดงสินค้าอยู่ที่ 84%
              นั่นหมายความว่างบประมาณที่เพิ่มขึ้นอาจไม่ได้แปลว่าทีมงานจะสามารถทำงานได้มากขึ้นเสมอไป
            </>,
            <>
              <em>Amex GBT</em>’s survey found that <strong>91% of planners</strong> expect budgets to rise in 2027. At
              the same time, most also expect the <strong>“cost per attendee”</strong> to go up: 91% say so for product
              launches, and 84% for conferences with trade shows. A bigger budget, then, does not always mean the team
              can do more.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              สถานการณ์ในประเทศไทยก็ไปในทิศทางเดียวกัน โดยผู้ก่อตั้ง <em>อินเด็กซ์ ครีเอทีฟ วิลเลจ</em> ได้ให้สัมภาษณ์ไว้ในปี 2569
              ว่าต้นทุนการดำเนินงานปรับตัวสูงขึ้นราว <strong>20–30%</strong> จากราคาน้ำมันและค่าขนส่ง
              ขณะที่ลูกค้าองค์กรกลับปรับลดงบการตลาดลงในสัดส่วนใกล้เคียงกัน สอดคล้องกับทาง <em>ซีเอ็มโอ</em> ที่ระบุว่าค่าแรง เทคโนโลยี
              ความปลอดภัย และมาตรฐานด้านสิ่งแวดล้อม ล้วนเป็นปัจจัยสำคัญที่ทำให้ต้นทุนการจัดงานสูงขึ้น
            </>,
            <>
              Thailand is moving the same way. In a 2026 interview, the founder of <em>Index Creative Village</em> said
              that operating costs had risen by around <strong>20–30%</strong> because of fuel and transport prices,
              while corporate clients had cut their marketing budgets by a similar share. <em>CMO</em> also says that
              labour, technology, safety and environmental standards are all important reasons why events cost more.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            <>
              จากผลสำรวจชุดเดียวกันพบว่า เมื่อต้องเผชิญกับแรงกดดันด้านต้นทุน ผู้จัดงานส่วนใหญ่เลือกใช้วิธี <strong>“ปรับรูปแบบ”</strong>{" "}
              มากกว่าการยกเลิกงาน โดย <strong>36%</strong> เลือกเพิ่มสัดส่วนการจัดงานออนไลน์ ราว 1 ใน 3
              เลือกเปลี่ยนสถานที่หรือลดจำนวนผู้เข้าร่วมงาน <strong>31%</strong> ปรับลดค่าอาหารต่อหัว และมีเพียง{" "}
              <strong>25% เท่านั้น</strong> ที่ตัดสินใจลดจำนวนการจัดงานลง
            </>,
            <>
              The same survey found that under cost pressure, most planners choose to{" "}
              <strong>“change the format”</strong> rather than cancel. <strong>36%</strong> move more of the event
              online, about 1 in 3 change the venue or invite fewer people, <strong>31%</strong> spend less on food per
              person, and <strong>only 25%</strong> decide to hold fewer events.
            </>,
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เพื่อให้การบริหารจัดการเงินทุนมีความโปร่งใสและอธิบายต่อผู้บริหารได้ง่าย ทีมงานสามารถแบ่งสัดส่วนงบประมาณออกเป็น 5 กอง ดังนี้:",
            "To keep the money clear and easy to explain to management, the team can divide the budget into 5 pots:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("กองงบประมาณ", "Pot")}</th>
              <th scope="col">{share}</th>
              <th scope="col">{use}</th>
            </tr>
          </thead>
          <tbody>
            {pots(t).map((row) => (
              <tr key={row.pot}>
                <th scope="row">{row.pot}</th>
                <td data-l={share}>{row.share}</td>
                <td data-l={use}>{row.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <em>
            {t(
              "(หมายเหตุ: ช่วงตัวเลขข้างต้นเป็นจุดเริ่มต้นที่ผู้เขียนเสนอเพื่อใช้พูดคุยวางแผนร่วมกัน ไม่ใช่ค่ามาตรฐานตายตัวของอุตสาหกรรม โดยงานกลางแจ้งอาจต้องกันเงินสำรองมากขึ้น ส่วนงานประชุมในโรงแรมอาจใช้สัดส่วนน้อยกว่า)",
              "(Note: these ranges are the author’s starting point for planning together, not a fixed industry standard. An outdoor event may need a larger contingency, and a hotel meeting a smaller one.)",
            )}
          </em>
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            <>
              สมมติว่างานอีเวนต์หนึ่งเคยใช้งบประมาณ <strong>1,000,000 บาท</strong> หากราคาต้นทุนทุกอย่างปรับขึ้น 20%
              การจัดงานรูปแบบเดิมจะต้องใช้งบสูงถึง <strong>1,200,000 บาท</strong> แต่องค์กรได้รับอนุมัติงบมาเพียง{" "}
              <strong>1,050,000 บาท</strong> ทำให้ยังขาดอยู่อีก <strong>150,000 บาท</strong>
            </>,
            <>
              Suppose an event used to cost <strong>1,000,000 baht</strong>. If every cost rises by 20%, the same event
              now needs <strong>1,200,000 baht</strong>. But only <strong>1,050,000 baht</strong> has been approved, so
              the budget is still <strong>150,000 baht</strong> short.
            </>,
          )}
        </p>
        <p>
          {t(
            "แทนที่จะเฉลี่ยตัดลดทุกหมวด ทีมงานสามารถเลือกปรับลดในส่วนที่ไม่กระทบหัวใจหลัก เช่น ลดขนาดเวทีลงประหยัดได้ 60,000 บาท เลือกใช้โครงสร้างแบบเช่าซ้ำประหยัดได้ 50,000 บาท และตัดของแจกที่ไม่มีคนนำไปใช้จริงออกประหยัดได้ 40,000 บาท โดยยังคงรักษางบประมาณด้านความปลอดภัยและการติดตามผลหลังจบงานไว้ครบถ้วนเหมือนเดิม",
            "Instead of cutting every category equally, the team can cut what does not touch the heart of the event. For example, a smaller stage saves 60,000 baht, reusable rented structures save 50,000 baht, and dropping giveaways that nobody really uses saves 40,000 baht. The budget for safety and for follow-up after the event stays complete.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <ul>{lines(tips(t))}</ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "ในการดำเนินงานจริง ผู้จัดงานมักจำเป็นต้องสำรองจ่ายเงินให้กับผู้รับช่วงงาน (Subcontractors) ก่อนที่จะได้รับเงินงวดจากลูกค้า ดังนั้น การระบุเงื่อนไขในสัญญาให้แบ่งชำระเป็นงวดตามความคืบหน้า เช่น เมื่อลงนามสัญญา เมื่ออนุมัติแบบ และหลังส่งมอบงานเสร็จสิ้น จะช่วยให้ทีมงานได้รับเงินตรงเวลาและลดความเสี่ยงที่โครงการจะสะดุดกลางคัน",
            "In practice, organisers often have to pay subcontractors before the client’s instalments arrive. A contract that sets payments by progress, for example on signing, on approval of the design and after handover, helps the team get paid on time and lowers the risk of the project stopping halfway.",
          )}
        </p>
        <h2 id="part-8">{titles[7]}</h2>
        <p>
          {t(
            <>
              เมื่อต้นทุนการจัดงานปรับตัวสูงขึ้น สิ่งที่องค์กรควรตัดสินใจปรับลดคือ <strong>“ส่วนที่ไม่มีใครจดจำได้”</strong>{" "}
              ไม่ใช่เรื่องความปลอดภัยของคนหรือการติดตามผลหลังจบงาน การแบ่งงบประมาณออกเป็นกองที่ชัดเจนพร้อมมีเงินสำรองรองรับ
              จะช่วยให้ทีมงานตัดสินใจได้อย่างรวดเร็วและสามารถอธิบายเหตุผลได้ทุกขั้นตอน
            </>,
            <>
              When events cost more, what you should cut is <strong>“the part nobody remembers”</strong>, not people’s
              safety or the follow-up after the event. Clear pots, with a contingency behind them, help the team decide
              quickly and explain the reason at every step.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ก่อนที่จะส่งแผนงบประมาณปี 2570 ให้ผู้บริหารพิจารณา ลองนำรายการงานของปีก่อนมาคำนวณด้วยราคาต้นทุนใหม่ จัดทำข้อเสนอเป็น 3 ขนาด
              และผูกแต่ละขนาดเข้ากับผลลัพธ์ทางธุรกิจให้ชัดเจน เพียงเท่านี้บทสนทนาในห้องประชุมก็จะเปลี่ยนจาก <em>“การขอเงินเพิ่ม”</em> ไปเป็น{" "}
              <em>“การเลือกผลลัพธ์ที่องค์กรต้องการ”</em> แทน
            </>,
            <>
              Before you send the 2027 budget to management, work out last year’s list of events again at the new
              prices. Prepare the proposal in 3 sizes and tie each one clearly to a business result. That alone will
              turn the talk in the meeting room from <em>“asking for more money”</em> into{" "}
              <em>“choosing the result we want”</em>.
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
