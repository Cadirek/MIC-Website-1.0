import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ห้างสรรพสินค้าไทยกำลังเปลี่ยนมาขาย “ประสบการณ์”", "Thai shopping centres are turning to selling “experiences”"),
  t("เส้นทาง 5 จุดเชื่อมต่อ จากคนเดินผ่านสู่ลูกค้าประจำ", "A path of 5 connecting points, from passer-by to regular customer"),
  t("ให้โค้ดและคูปองเป็นตัวบอกว่ากิจกรรมใดได้ผลจริง", "Let codes and coupons tell you which activity really works"),
  t("ทีมหน้างานคือสะพานเชื่อมที่สำคัญที่สุด", "The on-site team is the most important bridge"),
  t("ขอข้อมูลให้น้อย กระชับ และชัดเจนตามกฎหมาย PDPA", "Ask for little data, briefly and clearly, in line with the PDPA"),
  t("บทสรุป", "Conclusion"),
];

const path = (t: Say) => [
  {
    point: t("1. หยุดดู", "1. Stop and look"),
    result: t("ผู้คนเข้าใจได้ภายใน 5 วินาทีว่ามีอะไรให้ลอง", "People see within 5 seconds what there is to try"),
    tools: t("ป้ายข้อความเดียวที่ชัดเจน และทีมงานชวนคุย", "One clear sign, and staff who start a conversation"),
  },
  {
    point: t("2. ได้ลอง", "2. Try it"),
    result: t("ได้ทดลองใช้ ชิม หรือทำกิจกรรมด้วยตัวเอง", "They use it, taste it or take part themselves"),
    tools: t("จุดทดลองสินค้า ผู้สาธิต และเกมสั้นๆ", "A trial point, a demonstrator and short games"),
  },
  {
    point: t("3. ฝากตัวตน", "3. Leave a contact"),
    result: t("ยอมให้ช่องทางติดต่อกลับเพราะเห็นประโยชน์", "They agree to be contacted because they see a benefit"),
    tools: t("คิวอาร์โค้ดเพิ่มเพื่อน LINE OA หรือคูปองสิทธิ์", "A QR code to add your LINE OA, or a coupon"),
  },
  {
    point: t("4. ซื้อสินค้า", "4. Buy"),
    result: t("รู้ชัดเจนว่าซื้อได้ที่ไหนและได้รับสิทธิ์อะไร", "They know exactly where to buy and what offer they get"),
    tools: t(
      "ชั้นวางสินค้าใกล้บูธ และโค้ดส่วนลดที่ใช้ได้ทั้งสองทาง",
      "Shelves near the booth, and a discount code that works both online and in store",
    ),
  },
  {
    point: t("5. กลับมาซื้อซ้ำ", "5. Buy again"),
    result: t("ได้รับข้อมูลหรือโปรโมชันที่ตรงกับสิ่งที่เคยลอง", "They get information or offers that match what they tried"),
    tools: t("ข้อความติดตามผลในวันที่ 3 และวันที่ 14", "Follow-up messages on day 3 and day 14"),
  },
];

const team = (t: Say): Item[] => [
  [
    t("ทีมงานชวนคุยหน้าบูธ:", "Staff who talk to people at the booth:"),
    t(
      "ต้องมีความรู้เรื่องราคา จุดเด่นสินค้า และจุดจำหน่ายที่ชัดเจน ไม่ใช่รู้เพียงแค่วิธีเล่นเกมเท่านั้น",
      "must know the price, the product’s strong points and exactly where it is sold, not just how the game works.",
    ),
  ],
  [
    t("พนักงานขายประจำสาขา:", "Sales staff in the store:"),
    t(
      "ต้องได้รับข้อมูลล่วงหน้าว่ากำลังมีกิจกรรมอะไรจัดขึ้น และมีเงื่อนไขการใช้สิทธิ์อย่างไรบ้าง",
      "must be told in advance which activity is on and what the conditions of the offer are.",
    ),
  ],
  [
    t("การเติมสินค้า:", "Restocking:"),
    t(
      "ควรมีเจ้าหน้าที่คอยตรวจสอบสต๊อกและเติมสินค้าทุกๆ 2 ชั่วโมง เพราะการที่สินค้าหมดระหว่างวันถือเป็นโอกาสทางธุรกิจที่สูญเสียไปทันที",
      "someone should check the stock and refill it every 2 hours, because running out during the day is business lost at once.",
    ),
  ],
  [
    t("การส่งต่อข้อมูล:", "Passing on information:"),
    t(
      "เมื่อจบวันงาน ให้ทีมหน้างานจดบันทึกคำถามที่ลูกค้าสอบถามบ่อยที่สุด 3 ข้อ เพื่อส่งต่อให้ทีมออนไลน์นำไปใช้ตอบคำถามหรือสร้างเนื้อหาต่อไป",
      "at the end of the day, the on-site team should write down the 3 questions customers asked most, so the online team can use them in replies or new content.",
    ),
  ],
];

const references: Source[] = [
  [
    "CBRE, Bangkok Retail Market H1 2026: Experience Is Now the Product",
    "https://www.cbre.com/insights/articles/bangkok-retail-market-h1-2026",
  ],
  [
    "Thairath English, The Mall Group Launches Full-Scale Retailtainment Strategy",
    "https://en.thairath.co.th/money/business_marketing/trends/2917525",
  ],
  [
    "Thairath English, MINISO Develops New Flagship Concept",
    "https://en.thairath.co.th/money/business_marketing/marketing_trends/2907395",
  ],
];

export default function EventToStore({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const result = t("สิ่งที่ต้องเกิดขึ้น", "What must happen");
  const tools = t("เครื่องมือที่ใช้ได้", "What you can use");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              ในหลายแคมเปญการตลาด บูธกิจกรรมหน้าห้างอาจมีผู้คนมุงดูหนาแน่นตลอดทั้งวัน และของตัวอย่างถูกแจกจนหมดเกลี้ยงก่อนบ่ายสาม
              แต่ยอดขายในสัปดาห์ถัดมากลับแทบไม่ขยับ ปัญหานี้เกิดขึ้นบ่อยครั้งเนื่องจาก <strong>“กิจกรรมหน้างาน”</strong> กับ{" "}
              <strong>“การปิดการขาย”</strong> ถูกวางไว้คนละแผนกัน ทำให้คนที่สนใจสินค้าจริงๆ เดินกลับบ้านไปโดยที่แบรนด์ไม่รู้ว่าพวกเขาเป็นใคร
              และไม่รู้ว่าควรตามไปซื้อสินค้าต่อได้ที่ไหน
            </>,
            <>
              In many campaigns, the booth outside the shopping centre is crowded all day and the samples are gone
              before 3 p.m., yet sales the following week hardly move. This often happens because{" "}
              <strong>“the activity on site”</strong> and <strong>“closing the sale”</strong> sit in two separate plans.
              People who really want the product go home without the brand knowing who they are, and without knowing
              where to buy it.
            </>,
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปทำความเข้าใจแนวทางการเชื่อมโยงกิจกรรมอีเวนต์เข้ากับช่องทางออนไลน์และหน้าร้านอย่างเป็นระบบ โดยถอดบทเรียนจากความเคลื่อนไหวจริงในศูนย์การค้าไทย พร้อมวิธีวัดผลที่สามารถเริ่มต้นทำได้ทันทีโดยไม่จำเป็นต้องลงทุนระบบราคาแพง",
            "This article explains how to connect events with online channels and stores in a systematic way. It draws lessons from what Thai shopping centres are really doing, and shows ways to measure results that you can start using now, without paying for an expensive system.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              <em>CBRE</em> ได้วิเคราะห์ตลาดค้าปลีกกรุงเทพมหานครในช่วงครึ่งแรกของปี 2569 ว่า
              หน้าร้านในปัจจุบันไม่ได้แข่งขันกับห้างสรรพสินค้าอื่นเป็นหลักอีกต่อไป แต่กำลังแข่งขันกับโซเชียลมีเดีย แพลตฟอร์มสตรีมมิง และเกม เพื่อช่วงชิง{" "}
              <strong>“เวลา”</strong> ของผู้บริโภค ส่งผลให้เจ้าของพื้นที่เริ่มวัดความสำเร็จจากระยะเวลาที่คนอยู่ในห้าง การมีส่วนร่วม
              และการกลับมาใช้บริการซ้ำ ไม่ใช่ดูเพียงแค่ตัวเลขยอดขายต่อตารางเมตรอย่างเดียว
            </>,
            <>
              In its analysis of Bangkok retail in the first half of 2026, <em>CBRE</em> says that stores no longer
              compete mainly with other shopping centres. They compete with social media, streaming platforms and games
              for people’s <strong>“time”</strong>. Owners have therefore begun to measure success by how long people
              stay, how much they take part and whether they return, not just by sales per square metre.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ผู้ค้าปลีกรายใหญ่ในไทยต่างขยับตัวไปในทิศทางเดียวกัน เช่น <strong>เดอะมอลล์ กรุ๊ป</strong> ที่เปิดตัวแคมเปญหน้าร้อนปี 2569
              โดยดึงตัวละครยอดนิยมจากหน้าจอออกมาสร้างเป็นพื้นที่ประสบการณ์จริง พร้อมตั้งเป้าหมายเพิ่มจำนวนคนเข้าห้างอย่างน้อย 15% ขณะที่{" "}
              <strong>MINISO</strong> เลือกใช้สาขาสยามสแควร์เป็นศูนย์กลางในการจัดกิจกรรม
              โดยให้หน้าร้านทำหน้าที่เป็นแกนหลักและใช้ช่องทางออนไลน์ช่วยดึงดูดให้ผู้คนเดินทางเข้ามาสัมผัสจริง
            </>,
            <>
              Large retailers in Thailand are moving the same way. <strong>The Mall Group</strong> launched a summer
              2026 campaign that brought popular characters off the screen and into a real space, aiming to raise
              visitor numbers by at least 15%. <strong>MINISO</strong> made its Siam Square branch the centre of its
              activities, with the store as the core and online channels drawing people in to experience it for
              themselves.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้การลงทุนจัดกิจกรรมหน้างานสร้างผลลัพธ์ทางธุรกิจได้ต่อเนื่อง องค์กรควรออกแบบเส้นทางของลูกค้า (Customer Journey) ทั้ง 5 จุดให้ทำงานเชื่อมโยงต่อกัน ดังนี้:",
            "For on-site activities to keep producing business results, design the customer journey so that all 5 points work together:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("จุดเชื่อมต่อ", "Point")}</th>
              <th scope="col">{result}</th>
              <th scope="col">{tools}</th>
            </tr>
          </thead>
          <tbody>
            {path(t).map((row) => (
              <tr key={row.point}>
                <th scope="row">{row.point}</th>
                <td data-l={result}>{row.result}</td>
                <td data-l={tools}>{row.tools}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            <>
              วิธีการวัดผลที่ทำได้ง่ายและแม่นยำที่สุด คือการกำหนดรหัสโค้ดหรือคูปองที่แตกต่างกันในแต่ละจุดกิจกรรม แต่ละสาขา และแต่ละวัน
              เมื่อลูกค้านำสิทธิ์ไปใช้ที่หน้าร้านหรือสั่งซื้อทางออนไลน์ ทีมงานจะทราบทันทีว่ายอดขายนั้นมาจากกิจกรรมจุดใด
              โดยร้านค้าที่ยังไม่มีระบบเชื่อมต่อกันก็สามารถเริ่มต้นได้ง่ายๆ ด้วยการใช้ <strong>“คูปองกระดาษคนละสี”</strong>
            </>,
            <>
              The easiest and most accurate way to measure is to use a different code or coupon for each activity point,
              each branch and each day. When customers use the offer in store or online, the team knows at once which
              activity the sale came from. Stores without a connected system can start simply with{" "}
              <strong>“paper coupons in different colours”</strong>.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              <strong>ตัวอย่างสมมติ:</strong> งานอีเวนต์ระยะเวลา 2 วัน มีคนหยุดดู <strong>2,000 คน</strong> เข้ามาร่วมทดลองสินค้า{" "}
              <strong>800 คน</strong> สแกนเพิ่มเพื่อน <strong>320 คน</strong> และนำคูปองมาใช้งานภายใน 14 วันจำนวน{" "}
              <strong>96 คน</strong> หากมียอดซื้อเฉลี่ยคนละ 450 บาท จะคิดเป็นยอดขายที่ติดตามได้จำนวน <strong>43,200 บาท</strong>{" "}
              เมื่อเทียบกับงบประมาณจัดงาน 120,000 บาท จะเห็นได้ว่ายอดขายในช่วงแรกยังไม่คุ้มทุน
              ทีมงานจึงจำเป็นต้องวิเคราะห์ต่อว่ากลุ่มลูกค้าที่เพิ่มเพื่อนไว้ทั้ง 320 คนนั้นมีอัตราการซื้อซ้ำหรือไม่ และในเส้นทาง 5 จุดข้างต้น
              มีจุดใดที่คนหลุดออกจากกระบวนการมากที่สุด
            </>,
            <>
              <strong>A made-up example:</strong> at a 2-day event, <strong>2,000 people</strong> stop to look,{" "}
              <strong>800</strong> try the product, <strong>320</strong> scan to add you as a friend and{" "}
              <strong>96</strong> use the coupon within 14 days. If each spends 450 baht on average, the sales you can
              trace come to <strong>43,200 baht</strong>. Against an event budget of 120,000 baht, the first sales do
              not cover the cost. The team then needs to find out whether the 320 people who added you buy again, and at
              which of the 5 points above most people drop out.
            </>,
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <ul>{lines(team(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "ในขั้นตอนการฝากตัวตน องค์กรควรขอเฉพาะข้อมูลที่จำเป็นต้องใช้งานจริงเท่านั้น พร้อมทั้งแจ้งให้ชัดเจนว่าจะนำข้อมูลไปใช้ทำอะไร ที่สำคัญต้องแยกช่องยินยอมรับข่าวสารการตลาดออกจากการรับของรางวัลหน้างาน ส่วนภาพถ่ายของผู้ร่วมงานที่จะนำไปใช้ในการโฆษณาก็ควรขออนุญาตแยกต่างหาก โดยเฉพาะกรณีที่เป็นภาพเด็กซึ่งจำเป็นต้องได้รับความยินยอมจากผู้ปกครองก่อนเสมอ",
            "When people leave a contact, ask only for data you will really use, and say clearly what you will use it for. Most importantly, keep the tick box for marketing news apart from collecting a prize at the event. Ask separately for permission to use photos of guests in advertising, especially photos of children, which always need a parent’s or guardian’s consent first.",
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "กิจกรรมหน้างานมีหน้าที่สร้างความสนใจ หน้าร้านมีหน้าที่ปิดการขาย และช่องทางออนไลน์มีหน้าที่ดึงดูดให้ลูกค้ากลับมา ทั้งสามส่วนนี้จะสร้างผลลัพธ์ทางธุรกิจได้ดีที่สุดเมื่อถูกวางแผนไปพร้อมๆ กัน และใช้ชุดสิทธิ์ประโยชน์เดียวกันตลอดทั้งเส้นทาง",
            "The activity on site creates interest, the store closes the sale, and online channels bring customers back. The three work best for the business when they are planned together and use the same set of offers all the way through.",
          )}
        </p>
        <p>
          {t(
            "องค์กรสามารถเริ่มต้นได้ง่ายๆ จากการแยกโค้ดส่วนลดตามจุดกิจกรรมและการส่งข้อความติดตามผล 2 ครั้งหลังจบงาน เพียงเท่านี้ก็ช่วยให้มองเห็นได้ชัดเจนแล้วว่าเม็ดเงินในส่วนใดที่พาลูกค้ากลับมาซื้อจริง ก่อนที่จะตัดสินใจลงทุนกับระบบจัดการที่ใหญ่ขึ้นในงานครั้งต่อไป",
            "Start simply, with a separate discount code for each activity point and 2 follow-up messages after the event. That alone shows clearly which part of the money really brings customers back to buy, before you decide to invest in a larger system for the next event.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            {sources(references)}
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
                "Personal Data Protection Act B.E. 2562 (2019), Thailand (PDPA)",
              )}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
