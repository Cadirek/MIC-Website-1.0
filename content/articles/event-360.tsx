import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("360 องศา ไม่ได้แปลว่าต้องทำทุกอย่าง", "360 degrees does not mean doing everything"),
  t("ทำไมงานวันเดียวจึงต้องทำหน้าที่มากกว่าเดิม?", "Why does a one-day event have to do more than before?"),
  t("แผนที่อีเวนต์ 360 องศาในตารางเดียว", "A 360-degree event map in one table"),
  t("5 ขั้นตอนการวางแผนอีเวนต์ 360 องศาให้ใช้งานได้จริง", "5 steps to a 360-degree event plan that really works"),
  t("4 จุดเสี่ยงที่มักทำให้แผน 360 องศาหลุด", "4 risks that often break a 360-degree plan"),
  t("บทสรุป", "Conclusion"),
];

const map = (t: Say) => [
  {
    area: t("เนื้อหา (Content)", "Content"),
    before: t("เล่าปัญหาที่ลูกค้าสนใจ", "Talk about a problem customers care about"),
    during: t("เก็บภาพบรรยากาศและคำพูดจริง", "Capture the atmosphere and what people really say"),
    after: t("ตัดเป็นชิ้นสั้นใช้ต่อได้อีก 8 สัปดาห์", "Cut into short pieces to use for 8 more weeks"),
  },
  {
    area: t("ออนไลน์ (Online)", "Online"),
    before: t("เปิดลงทะเบียนและถามความสนใจ", "Open registration and ask about interests"),
    during: t("ถ่ายทอดสดช่วงสำคัญ", "Broadcast the key moments live"),
    after: t("ส่งเนื้อหาติดตามตามความสนใจ", "Send follow-up content based on interests"),
  },
  {
    area: t("หน้าร้าน (Retail)", "Retail"),
    before: t("ติดป้ายชวนและแจกสิทธิ์", "Put up invitations and give out offers"),
    during: t("ให้ลูกค้ารับสิทธิ์จากงานได้ทันที", "Let customers use offers from the event at once"),
    after: t("จัดมุมสินค้าเดียวกับในงาน", "Set up a corner with the same products as the event"),
  },
  {
    area: t("ทีมขาย (Sales)", "Sales"),
    before: t("ส่งคำเชิญลูกค้าหลัก", "Invite key customers"),
    during: t("พบปะลูกค้าตามนัดหมาย", "Meet customers as arranged"),
    after: t("ติดต่อกลับภายใน 2 วันทำการ", "Get back to them within 2 working days"),
  },
  {
    area: t("พนักงาน (Staff)", "Staff"),
    before: t("ซ้อมสื่อสารข้อความหลัก", "Practise the main message"),
    during: t("ทำหน้าที่เป็นเจ้าบ้านต้อนรับ", "Welcome guests as hosts"),
    after: t("ส่งเสียงสะท้อนและความเห็นจากหน้างาน", "Pass on feedback and comments from the event floor"),
  },
  {
    area: t("ข้อมูล (Data)", "Data"),
    before: t("ตั้งตัวชี้วัดและคำยินยอม (PDPA)", "Set the measures and the consent wording (PDPA)"),
    during: t("นับผลลัพธ์แยกตามแต่ละจุด", "Count results at each point separately"),
    after: t("รวบรวมผลทั้งหมดเป็นรายงานเดียว", "Bring all results into one report"),
  },
];

const steps = (t: Say): Item[] => [
  [
    t("กำหนดข้อความหลัก 1 ประโยค:", "Set 1 main message in a single sentence:"),
    t(
      "สรุปให้ชัดว่าหากผู้ร่วมงานจำได้เพียงเรื่องเดียว องค์กรอยากให้เขาจดจำอะไร",
      "be clear about what you want guests to remember if they remember only one thing.",
    ),
  ],
  [
    t("เลือกลูกค้า 1 กลุ่มเป้าหมาย:", "Choose 1 target customer group:"),
    t(
      "เขียนเส้นทางประสบการณ์ (Customer Journey) ของเขาตั้งแต่เริ่มรู้ข่าวจนถึง 30 วันหลังจบงาน",
      "write out their customer journey, from first hearing about the event to 30 days after it ends.",
    ),
  ],
  [
    t("เลือกเฉพาะช่องทางที่ลูกค้าใช้จริง:", "Choose only the channels your customers really use:"),
    t(
      "การทำ 3 ช่องทางให้ได้ดีและต่อเนื่อง มีคุณค่ามากกว่าการเปิด 10 ช่องทางแต่ไม่มีคนคอยดูแล",
      "running 3 channels well and consistently is worth more than opening 10 that nobody looks after.",
    ),
  ],
  [
    t("กำหนดเจ้าภาพและวันส่งมอบ:", "Name an owner and a handover date:"),
    t(
      "ระบุผู้รับผิดชอบในแต่ละจุดให้ชัดเจน พร้อมกำหนดวันที่ต้องส่งต่องานไปยังทีมถัดไป",
      "say clearly who is responsible at each point, and when the work must pass to the next team.",
    ),
  ],
  [
    t("กันงบประมาณสำหรับหลังงาน:", "Set aside a budget for after the event:"),
    t(
      "จัดสรรเงินทุนไว้อย่างน้อย 1 ส่วนสำหรับกิจกรรมและการติดตามผลหลังจบงาน ก่อนจะเริ่มต้นแบ่งงบประมาณให้กับค่าเวทีและค่าสื่อ",
      "keep at least 1 share of the money for activities and follow-up after the event, before you divide the budget between the stage and media.",
    ),
  ],
];

const risks = (t: Say) => [
  t(
    "ทีมงานภายใน เอเจนซี และพนักงานหน้าร้าน ใช้งานไฟล์ภาพหรือข้อความคนละชุด",
    "The in-house team, the agency and store staff each use a different set of images or messages",
  ),
  t(
    "มีผู้ลงทะเบียนเข้างานแล้ว แต่ไม่มีใครส่งต่อข้อมูลให้ทีมขาย หรือส่งช้าจนลูกค้าลืมไปแล้ว",
    "People registered, but nobody passed the data to the sales team, or it arrived so late that customers had forgotten",
  ),
  t(
    "นำข้อมูลส่วนบุคคลของผู้ร่วมงานไปทำการตลาดต่อ โดยไม่ได้ขอความยินยอมอย่างชัดเจนตามกฎหมาย PDPA",
    "Guests’ personal data is used for more marketing without the clear consent the PDPA requires",
  ),
  t(
    "แต่ละแผนกวัดผลแยกกัน จนไม่มีใครสามารถสรุปภาพรวมได้ว่างานทั้งหมดสร้างผลลัพธ์อะไรให้ธุรกิจบ้าง",
    "Each department measures separately, so nobody can say what the whole event did for the business",
  ),
];

const references = (t: Say): Source[] => [
  [
    "Derse, 10 Statistics from EventTrack 2026",
    "https://derse.com/blog/10-statistics-every-experiential-marketer-should-know",
  ],
  [
    t(
      "The Nation (ข่าวประชาสัมพันธ์), The Mall Group x Monchhichi",
      "The Nation (press release), The Mall Group x Monchhichi",
    ),
    "https://www.nationthailand.com/pr-news/pr-news/40060258",
  ],
];

export default function Event360({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const before = t("ก่อนงาน (Pre-Event)", "Before the event");
  const during = t("วันงาน (During Event)", "On the day");
  const after = t("หลังงาน (Post-Event)", "After the event");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "หลายแบรนด์ยอมทุ่มงบประมาณให้กับการจัดงานอีเวนต์วันเดียวเป็นหลักล้าน แต่เพียงหนึ่งสัปดาห์ถัดมากลับแทบไม่มีใครพูดถึง นั่นเป็นเพราะโฆษณาออนไลน์เล่าเรื่องหนึ่ง หน้าร้านขายอีกเรื่องหนึ่ง และทีมขายไม่เคยรู้เลยว่าใครมาร่วมงานบ้าง ส่งผลให้งบประมาณส่วนใหญ่จบลงพร้อมกับการรื้อถอนเวที",
            "Many brands spend millions of baht on a one-day event, yet a week later hardly anyone is talking about it. The online ads told one story, the stores sold another, and the sales team never knew who came. Most of the budget ended when the stage came down.",
          )}
        </p>
        <p>
          {t(
            <>
              <strong>อีเวนต์แบบ 360 องศา</strong> เข้ามาแก้ปัญหานี้ด้วยการวางให้งานอีเวนต์เป็นศูนย์กลางของแคมเปญ แล้วออกแบบให้ทุกจุดสัมผัส
              (Touchpoints) ที่ลูกค้าพบเจอแบรนด์ทำงานเชื่อมโยงต่อกันเป็นเนื้อเดียว ในบทความนี้ เราจะพาไปทำความเข้าใจความหมายที่แท้จริง
              ส่วนประกอบสำคัญ และขั้นตอนการวางแผนที่สามารถนำไปปรับใช้ได้กับงานอีเวนต์ทุกขนาด
            </>,
            <>
              <strong>A 360-degree event</strong> solves this by putting the event at the centre of the campaign, then
              designing every touchpoint where customers meet the brand to work as one. This article explains what the
              term really means, its key parts, and planning steps you can use for an event of any size.
            </>,
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              ในอุตสาหกรรมอีเวนต์ คำว่า “360 องศา” ไม่มีนิยามกลางที่ตายตัว บางบริษัทอาจหมายถึงการรับจัดงานครบวงจรตั้งแต่เริ่มคิดจนถึงรื้อถอน
              บางบริษัทหมายถึงการซื้อสื่อให้ครบทุกช่องทาง แต่ในบทความนี้หมายถึง <strong>“การมองลูกค้า 1 คนให้รอบด้าน”</strong>{" "}
              ตั้งแต่เขารู้จักงานนี้จากไหน พบประสบการณ์อะไรในงาน และเกิดอะไรขึ้นหลังจากเขากลับบ้านไปแล้ว
            </>,
            <>
              The event industry has no fixed definition of “360 degrees”. Some companies mean a full service, from the
              first idea to taking everything down. Others mean buying media in every channel. In this article it means{" "}
              <strong>“seeing 1 customer from every side”</strong>: where they heard about the event, what they
              experienced there, and what happened after they went home.
            </>,
          )}
        </p>
        <p>
          {t(
            "ดังนั้น งานขนาดเล็กก็สามารถเป็นอีเวนต์ 360 องศาได้ หากเรื่องราวที่สื่อสารตรงกันในทุกจุดและมีคนรับช่วงดูแลต่อ ในทางกลับกัน งานขนาดใหญ่ที่ลงทุนซื้อสื่อครบทุกช่องทางแต่ข้อความกลับไม่ตรงกัน ก็ยังไม่ถือว่าเป็น 360 องศา",
            "So a small event can be a 360-degree event if the story is the same at every point and someone takes over the follow-up. A large event that buys media in every channel but sends mixed messages is still not 360 degrees.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            <>
              ผลสำรวจ <em>EventTrack 2026</em> ในสหรัฐอเมริกาซึ่ง <em>Derse</em> สรุปไว้ พบว่า{" "}
              <strong>64% ของนักการตลาดกลุ่มสินค้าผู้บริโภค</strong> ให้การเป็นข่าวและการประชาสัมพันธ์ (PR)
              เป็นเป้าหมายอันดับหนึ่งของการจัดงาน และ <strong>52% ใช้งบประมาณมากที่สุดไปกับการผลิตเนื้อหา (Content) จากงาน</strong>{" "}
              สิ่งนี้สะท้อนว่างานอีเวนต์เพียงหนึ่งวันจำเป็นต้องสร้างเรื่องราวที่สามารถนำไปต่อยอดใช้งานต่อได้อีกหลายเดือน
            </>,
            <>
              The US survey <em>EventTrack 2026</em>, summarised by <em>Derse</em>, found that{" "}
              <strong>64% of consumer marketers</strong> rank media coverage and public relations (PR) as the number one
              goal of their events, and <strong>52% spend the most on producing content from the event</strong>. A
              one-day event now has to create stories that can be used for months.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ตัวอย่างที่ชัดเจนในประเทศไทยคือ <strong>แคมเปญปีใหม่ 2569 ของเดอะมอลล์ กรุ๊ป ร่วมกับมอนชิชิ (Monchhichi)</strong>{" "}
              ซึ่งเชื่อมโยงประสบการณ์ครบทุกมิติ ทั้งรถกิจกรรมที่ออกไปหาผู้คนในเมือง ของที่ระลึกเฉพาะประเทศไทย หุ่นยักษ์สูง 12 เมตรในศูนย์การค้า
              สติกเกอร์ LINE ไปจนถึงฟิลเตอร์ AR โดยบริษัทรายงานว่ามีจำนวนคนเข้าห้างเพิ่มขึ้นถึง <strong>10 เท่า</strong>{" "}
              เมื่อเทียบกับป๊อปอัปเทศกาลในปีก่อนๆ{" "}
              <em>(หมายเหตุ: ตัวเลขนี้รายงานโดยบริษัทเอง แต่ช่วยให้เห็นภาพชัดเจนว่าทุกจุดสัมผัสสามารถผูกเข้ากับตัวละครเดียวกันได้อย่างไร)</em>
            </>,
            <>
              A clear example in Thailand is <strong>The Mall Group’s New Year 2026 campaign with Monchhichi</strong>,
              which joined up every side of the experience: an activity bus that went out to meet people in the city,
              souvenirs made only for Thailand, a giant 12-metre figure in a shopping centre, LINE stickers and AR
              filters. The company reported <strong>10 times</strong> as many visitors as during its festive pop-ups in
              earlier years.{" "}
              <em>
                (Note: the company reported this figure itself, but it shows clearly how every touchpoint can be tied to
                the same character.)
              </em>
            </>,
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เพื่อให้ทุกฝ่ายมองเห็นภาพรวมการทำงานที่เชื่อมโยงกันตั้งแต่ก่อนเริ่มจนหลังจบงาน สามารถวางแผนลงในตารางได้ดังนี้:",
            "To let everyone see how the work connects, from before the event to after it ends, put the plan in a table like this:",
          )}
        </p>
        <table className="tb plan">
          <thead>
            <tr>
              <th scope="col">{t("ด้าน", "Area")}</th>
              <th scope="col">{before}</th>
              <th scope="col">{during}</th>
              <th scope="col">{after}</th>
            </tr>
          </thead>
          <tbody>
            {map(t).map((row) => (
              <tr key={row.area}>
                <th scope="row">{row.area}</th>
                <td data-l={before}>{row.before}</td>
                <td data-l={during}>{row.during}</td>
                <td data-l={after}>{row.after}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-5">{titles[4]}</h2>
        <ol>{lines(steps(t))}</ol>
        <h2 id="part-6">{titles[5]}</h2>
        <ul>{plainLines(risks(t))}</ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            <>
              อีเวนต์ 360 องศาไม่ได้วัดกันที่จำนวนช่องทางการสื่อสารที่เปิดใช้ แต่วัดกันที่ว่า{" "}
              <strong>“ลูกค้าพบเจอเรื่องราวเดียวกันตั้งแต่ก่อนงานจนหลังงาน และมีทีมงานรับช่วงดูแลต่อในทุกจุดหรือไม่”</strong>
            </>,
            <>
              A 360-degree event is not measured by how many channels you open, but by{" "}
              <strong>
                “whether customers meet the same story from before the event to after it, with a team taking over at
                every point”
              </strong>
              .
            </>,
          )}
        </p>
        <p>
          {t(
            "องค์กรสามารถเริ่มต้นได้ง่ายๆ จากข้อความหลักเพียงหนึ่งเดียว ลูกค้ากลุ่มเดียว และตารางแผนงานหนึ่งหน้า แล้วจึงค่อยๆ เพิ่มช่องทางเมื่อทีมงานสามารถดูแลได้ครบถ้วน วิธีนี้จะช่วยให้งานอีเวนต์มีอายุยืนยาวกว่าแค่วันจัดงาน โดยไม่จำเป็นต้องเพิ่มงบประมาณมากมายแต่อย่างใด",
            "Start simply, with one main message, one customer group and a one-page plan, then add channels as the team becomes able to look after them all. The event will live on well beyond the day itself, without a much bigger budget.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            {sources(references(t))}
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
