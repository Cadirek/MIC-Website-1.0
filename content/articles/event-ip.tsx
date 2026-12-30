import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ทำไมการรับจ้างจัดงานอย่างเดียวจึงเริ่มไม่เพียงพอ?", "Why is running events for clients no longer enough?"),
  t(
    "องค์ประกอบแบบใดของงานอีเวนต์ที่กลายเป็น “ทรัพย์สินทางปัญญา” ได้?",
    "Which parts of an event can become “intellectual property”?",
  ),
  t("โมเดลรายได้ของงานเทศกาลที่มีมากกว่าแค่ “ค่าบัตร”", "How a festival earns money from more than “tickets”"),
  t("4 ขั้นตอนเริ่มต้นสร้างงานของตัวเองแบบคุมความเสี่ยง", "4 steps to start your own event with the risk under control"),
  t("บทสรุป", "Conclusion"),
];

const parts = (t: Say) => [
  {
    part: t("ชื่อและโลโก้", "Name and logo"),
    example: t("ชื่อเทศกาล สัญลักษณ์ มาสคอต", "The festival’s name, symbol and mascot"),
    protect: t(
      "ตรวจสอบชื่อซ้ำ และจดทะเบียนเครื่องหมายการค้า",
      "Check that the name is not taken, then register the trademark",
    ),
  },
  {
    part: t("งานสร้างสรรค์", "Creative work"),
    example: t("เพลงประกอบ ภาพกราฟิก ฉาก วิดีโอ", "Music, graphics, sets and videos"),
    protect: t(
      "ทำสัญญาโอนสิทธิ์ หรือสัญญาอนุญาตให้ใช้สิทธิ์",
      "Sign a contract that transfers the rights, or a licence to use them",
    ),
  },
  {
    part: t("รูปแบบงาน (Format)", "Event format"),
    example: t("ลำดับกิจกรรม ผังพื้นที่ คู่มือจัดงาน", "The order of activities, the floor plan and the event manual"),
    protect: t("จัดทำคู่มือมาตรฐาน (Playbook) และคุ้มครองเป็นความลับ", "Write a standard playbook and keep it confidential"),
  },
  {
    part: t("ข้อมูลและชุมชน", "Data and community"),
    example: t("ฐานผู้ร่วมงาน ร้านค้า และศิลปิน", "The base of guests, shops and artists"),
    protect: t(
      "ขอความยินยอม (PDPA) และดูแลความสัมพันธ์ต่อเนื่อง",
      "Ask for consent (PDPA) and look after the relationship over time",
    ),
  },
  {
    part: t("ชื่อเสียงและภาพจำ", "Reputation and image"),
    example: t("ความเชื่อมั่นและรีวิวสะสมหลายปี", "Trust and reviews built up over many years"),
    protect: t("รักษามาตรฐานคุณภาพให้สม่ำเสมอทุกเมืองทุกครั้ง", "Keep the same quality in every city, every time"),
  },
];

const income = (t: Say): Item[] => [
  [
    t("ผู้สนับสนุน (Sponsorship):", "Sponsorship:"),
    t(
      "ทั้งผู้สนับสนุนหลักของงาน และผู้สนับสนุนเฉพาะโซนกิจกรรม",
      "main sponsors of the event, and sponsors of a single activity zone",
    ),
  ],
  [
    t("พื้นที่และยอดขาย:", "Space and sales:"),
    t(
      "ค่าเช่าพื้นที่ออกบูธ หรือส่วนแบ่งยอดขาย (GP) จากร้านค้าภายในงาน",
      "booth rental, or a share of sales (GP) from the shops at the event",
    ),
  ],
  [
    t("บัตรและสินค้า:", "Tickets and goods:"),
    t(
      "รายได้จากบัตรเข้างาน กิจกรรมพิเศษ (VIP Experience) และสินค้าที่ระลึก (Merchandise)",
      "income from entry tickets, special activities (VIP experiences) and merchandise",
    ),
  ],
  [
    t("สื่อและการต่อยอดสิทธิ์:", "Media and licensing:"),
    t(
      "รายได้จากเนื้อหาวิดีโอ และการนำตัวละครหรือชื่อเทศกาลไปร่วมผลิตสินค้า (Licensing)",
      "income from video content, and from products made with the festival’s characters or name",
    ),
  ],
  [
    t("ค่าสิทธิ์และที่ปรึกษา:", "Rights and consulting fees:"),
    t(
      "รายได้เมื่อเมืองอื่นหรือต่างประเทศซื้อสิทธิ์นำไปจัดงานต่อ",
      "income when another city or country buys the right to hold the event",
    ),
  ],
];

const steps = (t: Say): Item[] => [
  [
    t("เลือกเรื่องที่รู้จริงและมีชุมชนรองรับ:", "Choose a subject you know well, with a community behind it:"),
    t(
      "เริ่มจากหัวข้อที่ทีมงานเชี่ยวชาญและมีฐานผู้ติดตามอยู่แล้ว ไม่ใช่เลือกเพียงเพราะเป็นกระแสชั่วคราว",
      "start with a topic the team is expert in and that already has followers, not one chosen only because it is popular for now.",
    ),
  ],
  [
    t("ทดลองจัดขนาดเล็ก:", "Try it small:"),
    t(
      "จัดงานต้นแบบ 1 วันกับกลุ่มคนหลักร้อย เพื่อเก็บข้อมูลต้นทุนจริง คะแนนความพึงพอใจ และสัดส่วนคนที่อยากกลับมาอีก",
      "hold a 1-day pilot for a few hundred people to learn the real cost, the satisfaction score and the share of people who want to come again.",
    ),
  ],
  [
    t("จัดซ้ำเพื่อปรับมาตรฐาน:", "Repeat it to set the standard:"),
    t(
      "จัดงานซ้ำอย่างน้อย 2 ครั้งโดยใช้คู่มือการทำงานฉบับเดียวกัน แล้วนำข้อผิดพลาดมาแก้ไขให้ลงตัว",
      "hold the event at least 2 more times with the same manual, and correct the mistakes until it runs well.",
    ),
  ],
  [
    t("ขยายด้วยผู้ร่วมทุนหรือผู้สนับสนุน:", "Grow with investors or sponsors:"),
    t(
      "เมื่อมีตัวเลขผลลัพธ์จริงที่พิสูจน์ได้แล้ว จึงค่อยเปิดรับผู้สนับสนุนหรือร่วมทุน พร้อมกำหนดเพดานเงินลงทุนที่ยอมรับความเสี่ยงได้",
      "bring in sponsors or partners only when you have real results you can prove, and set a limit on how much you can afford to risk.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    t("THE STANDARD WEALTH, อีเวนต์ไทยโตแบบไม่มีกำไร", "THE STANDARD WEALTH, Thai events grow without profit (in Thai)"),
    "https://thestandard.co/thai-event-industry-struggles-index-expands/",
  ],
  [
    "Thailand NOW, CEA Forum 2026: From Cultural Capital to Creative IP Economy",
    "https://www.thailandnow.in.th/?p=18638",
  ],
  [
    t(
      "มิติหุ้น, อินเด็กซ์ฯ ร่วมทุนกรังด์ปรีซ์ ตั้ง IGP Global",
      "Mitihoon, Index and Grand Prix form the joint venture IGP Global (in Thai)",
    ),
    "https://www.mitihoon.com/2026/03/27/629141/",
  ],
];

export default function EventIp({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const example = t("ตัวอย่างในงานอีเวนต์", "Examples at an event");
  const protect = t("แนวทางการคุ้มครองและจัดการ", "How to protect and manage it");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ธุรกิจรับจัดงานอีเวนต์ส่วนใหญ่มักต้องเริ่มต้นนับหนึ่งใหม่อยู่เสมอในทุกโครงการ ชนะการประกวดราคาจึงจะมีรายได้ เมื่อจบงานก็ต้องออกตามหางานถัดไป ที่สำคัญคือความคิดสร้างสรรค์ที่ทุ่มเทสร้างขึ้นมามักตกเป็นกรรมสิทธิ์ของลูกค้า และไม่สามารถสร้างรายได้ต่อเนื่องให้กับผู้คิดได้อีก",
            "Most event businesses start again from zero with every project. There is income only after winning a bid, and when one event ends, the search for the next begins. More importantly, the creative ideas they worked so hard on usually become the client’s property and earn nothing more for the people who thought of them.",
          )}
        </p>
        <p>
          {t(
            <>
              ปัจจุบัน ผู้จัดงานรายใหญ่ของไทยจึงเริ่มขยับตัวมาสร้าง <strong>“งานอีเวนต์ของตัวเอง”</strong> ที่สามารถจัดซ้ำ ขยายสเกล
              และขายสิทธิ์แฟรนไชส์ได้ ในบทความนี้ เราจะพาไปทำความเข้าใจว่างานอีเวนต์จะกลายเป็นทรัพย์สินทางปัญญา (IP) ได้อย่างไร
              มีช่องทางสร้างรายได้จากไหนบ้าง และผู้จัดงานหรือแบรนด์ขนาดกลางจะเริ่มต้นอย่างไรโดยไม่แบกรับความเสี่ยงจนเกินตัว
            </>,
            <>
              Large Thai organisers have therefore begun to create <strong>“events of their own”</strong> that can be
              repeated, scaled up and franchised. This article explains how an event becomes intellectual property (IP),
              where the income comes from, and how a mid-size organiser or brand can begin without taking on too much
              risk.
            </>,
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              ผู้ก่อตั้ง <em>อินเด็กซ์ ครีเอทีฟ วิลเลจ</em> ได้อธิบายภาพรวมตลาดในปี 2569 ไว้อย่างชัดเจนว่า แม้จำนวนงานอีเวนต์จะยังคงเพิ่มขึ้น
              แต่กำไรกลับลดลงเนื่องจากต้นทุนที่สูงขึ้นและไม่สามารถลดทอนคุณภาพลงได้
              ส่งผลให้บริษัทตัดสินใจหันไปขยายตลาดต่างประเทศควบคู่กับการสร้างแพลตฟอร์มงานของตนเอง
            </>,
            <>
              The founder of <em>Index Creative Village</em> has described the 2026 market clearly: the number of events
              is still rising, but profits are falling, because costs are higher and quality cannot be reduced. The
              company therefore decided to expand abroad while building event platforms of its own.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ตัวอย่างที่ชัดเจนคืองาน <strong>“ปลาร้าหมอลำ”</strong> ซึ่งเริ่มต้นจัดที่จังหวัดขอนแก่นและมีผู้เข้าร่วมงานกว่า 20,000 คน
              ก่อนจะขยับเข้ามาจัดที่เซ็นทรัลเวิลด์ในเดือนพฤษภาคม 2569 โดยบริษัทวางแผนจัดสัญจรปีละ 2–4 ครั้ง
              สร้างรายได้จากผู้สนับสนุนและส่วนแบ่งยอดขายจากร้านค้า พร้อมตั้งเป้าหมายระยะยาวให้ต่างประเทศซื้อสิทธิ์ (License) นำไปจัดงานต่อเองได้
            </>,
            <>
              A clear example is the <strong>“Pla Ra Mor Lam”</strong> festival, named after fermented fish and Isan
              folk music. It began in Khon Kaen with more than 20,000 visitors, then moved to CentralWorld in May 2026.
              The company plans to take it on tour 2–4 times a year, with income from sponsors and a share of the shops’
              sales. The long-term goal is for other countries to buy a licence and hold it themselves.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              นอกจากนี้ นโยบายภาครัฐก็กำลังหนุนทิศทางนี้อย่างเต็มที่ โดยสำนักงานส่งเสริมเศรษฐกิจสร้างสรรค์ (CEA) ได้ขับเคลื่อนแนวคิด{" "}
              <em>“จากทุนวัฒนธรรมสู่เศรษฐกิจ IP สร้างสรรค์”</em> ตั้งเป้าหมายให้เกิดทรัพย์สินทางปัญญาใหม่อย่างน้อย 350 รายการ
              และผลักดันเทศกาลให้เป็นเครื่องมือพัฒนาเมือง โดยอ้างอิงมูลค่าอุตสาหกรรมสร้างสรรค์ของไทยที่สูงถึง{" "}
              <strong>1.44 ล้านล้านบาท</strong> หรือคิดเป็น <strong>8.01% ของ GDP</strong>
            </>,
            <>
              Government policy fully supports this direction. The Creative Economy Agency (CEA) is driving the idea{" "}
              <em>“From Cultural Capital to Creative IP Economy”</em>, with a target of at least 350 new pieces of
              intellectual property, and is promoting festivals as a tool for developing cities. It puts the value of
              Thailand’s creative industries at <strong>1.44 trillion baht</strong>, or <strong>8.01% of GDP</strong>.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้สามารถต่อยอดและปกป้องสิทธิ์ทางธุรกิจได้จริง ผู้จัดงานควรจัดระบบทรัพย์สินของงานแยกตามองค์ประกอบ ดังนี้:",
            "To build on an event and really protect your business rights, organise its assets part by part:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("องค์ประกอบ", "Part")}</th>
              <th scope="col">{example}</th>
              <th scope="col">{protect}</th>
            </tr>
          </thead>
          <tbody>
            {parts(t).map((row) => (
              <tr key={row.part}>
                <th scope="row">{row.part}</th>
                <td data-l={example}>{row.example}</td>
                <td data-l={protect}>{row.protect}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {t(
            <>
              ทั้งนี้ <strong>กฎหมายลิขสิทธิ์ให้ความคุ้มครองเฉพาะงานที่สร้างสรรค์ออกมาเป็นรูปธรรมแล้ว ไม่ได้คุ้มครองตัวความคิด (Idea)</strong>{" "}
              ดังนั้น การขายสิทธิ์จัดงานจึงมักรวบรวมทั้งชื่อทางการค้า คู่มือการทำงาน งานออกแบบ และการให้คำปรึกษาเอาไว้ในสัญญาฉบับเดียว
              ซึ่งควรปรึกษาผู้เชี่ยวชาญด้านกฎหมายก่อนเปิดตัวอย่างเป็นทางการ
            </>,
            <>
              Note that{" "}
              <strong>copyright law protects only work that has taken a concrete form, not the idea itself</strong>. For
              this reason, a sale of event rights usually puts the trade name, the working manual, the designs and the
              consulting into a single contract. Talk to a legal expert before the official launch.
            </>,
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เมื่ออีเวนต์กลายเป็นแพลตฟอร์มของตนเอง ช่องทางรายได้จะขยายตัวได้หลากหลายมิติ ได้แก่:",
            "Once the event is your own platform, income can come from many sides:",
          )}
        </p>
        <ul>{lines(income(t))}</ul>
        <h2 id="part-5">{titles[4]}</h2>
        <ol>{lines(steps(t))}</ol>
        <p>
          {t(
            <>
              สำหรับการ <strong>“ร่วมทุน” (Joint Venture)</strong> ถือเป็นเครื่องมือช่วยแบ่งเบาความเสี่ยงได้ดี ดังเช่นในปี 2569 ที่{" "}
              <em>อินเด็กซ์ ครีเอทีฟ วิลเลจ</em> จับมือกับ <em>กรังด์ปรีซ์</em> ประกาศร่วมทุนในชื่อ <strong>IGP Global</strong>{" "}
              เพื่อพัฒนาแพลตฟอร์มงานด้านยานยนต์และไลฟ์สไตล์ในภูมิภาคอาเซียน โดยนำความชำนาญของแต่ละฝ่ายมารวมเข้าด้วยกัน
            </>,
            <>
              A <strong>“joint venture”</strong> is a good way to share the risk. In 2026,{" "}
              <em>Index Creative Village</em> and <em>Grand Prix</em> announced a joint venture called{" "}
              <strong>IGP Global</strong> to develop motoring and lifestyle event platforms in the ASEAN region,
              bringing together what each side does best.
            </>,
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "การขยับตัวขึ้นมาเป็นเจ้าของงานอีเวนต์ไม่ได้มีไว้เพื่อทดแทนงานรับจ้าง แต่เข้ามาช่วยเสริมให้ธุรกิจมีรายได้ที่สามารถต่อยอดและเติบโตได้ในระยะยาว โดยงานรับจ้างยังคงทำหน้าที่สร้างกระแสเงินสดและสั่งสมประสบการณ์ ส่วนงานของตนเองจะทำหน้าที่สร้างมูลค่าทรัพย์สินที่แท้จริงให้แก่องค์กร",
            "Owning an event is not meant to replace client work. It adds income that can be built on and can grow over the long term. Client work still brings in cash flow and experience, while your own event builds real asset value for the organisation.",
          )}
        </p>
        <p>
          {t(
            "ผู้จัดงานและแบรนด์ที่สนใจควรเริ่มต้นจากเรื่องใกล้ตัว จัดให้เล็ก จัดซ้ำอย่างสม่ำเสมอ และดูแลเรื่องสิทธิทางกฎหมายให้เรียบร้อยตั้งแต่ครั้งแรก เพราะเทศกาลใหญ่ที่ผู้คนต่างรอคอยในอีก 5 ปีข้างหน้า มักเริ่มต้นจากงานเล็กๆ ที่มีคนตั้งใจจัดอย่างต่อเนื่องในทุกๆ ปี",
            "Organisers and brands who are interested should start with something close to them, keep it small, repeat it regularly and settle the legal rights from the very first time. The big festival everyone waits for 5 years from now often begins as a small event that someone keeps holding, with care, every year.",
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
