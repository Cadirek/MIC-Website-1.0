import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ทำไมงานขนาดเล็กจึงถูกพูดถึงมากขึ้นในยุคนี้?", "Why are people talking more about small events now?"),
  t("การเลือกขนาดและรูปแบบงานให้ตรงกับเป้าหมาย", "Choosing the size and format that fit your goal"),
  t("การคำนวณความคุ้มค่า: ดูต้นทุนต่อ “คนที่ได้คุยจริง”", "Working out value: the cost per “person you really talked to”"),
  t("5 ขั้นตอนการวางแผนงานเล็กให้ไม่ดูเล็ก", "5 steps to plan a small event that does not feel small"),
  t("การจัดโรดโชว์ให้คุ้มค่าด้วยชุดมาตรฐาน (Standardized Kit)", "Making a roadshow worth the money with a standardised kit"),
  t("บทสรุป", "Conclusion"),
];

const formats = (t: Say) => [
  {
    format: t("โต๊ะกลม (10–20 คน)", "Round table (10–20 people)"),
    good: t("ต้องการคุยกับผู้ตัดสินใจและปิดดีลสำคัญ", "You want to talk to decision-makers and close important deals"),
    bad: t("ต้องการให้คนจำนวนมากรู้จักแบรนด์", "You want a large number of people to know the brand"),
  },
  {
    format: t("เวิร์กชอป (20–40 คน)", "Workshop (20–40 people)"),
    good: t("ต้องการสอนวิธีใช้สินค้าและสร้างผู้ใช้ตัวจริง", "You want to teach people to use the product and win real users"),
    bad: t("ไม่มีผู้สอนหรืออุปกรณ์รองรับเพียงพอ", "You do not have enough trainers or equipment"),
  },
  {
    format: t("พบปะ (40–80 คน)", "Meet-up (40–80 people)"),
    good: t("ต้องการรวมกลุ่มคนที่สนใจเรื่องเดียวกัน", "You want to bring together people with the same interest"),
    bad: t("ผู้ร่วมงานมาจากกลุ่มที่แตกต่างกันมาก", "The guests come from very different groups"),
  },
  {
    format: t("โรดโชว์หลายเมือง", "Roadshow in several cities"),
    good: t("มีตัวแทนจำหน่ายหรือสาขากระจายทั่วประเทศ", "You have dealers or branches across the country"),
    bad: t("เนื้อหาของงานต้องใช้ฉากเวทีขนาดใหญ่", "The content needs a large stage set"),
  },
  {
    format: t("งานใหญ่ (500+ คน)", "Large event (500+ people)"),
    good: t(
      "ต้องการเปิดตัว สร้างข่าว และรวมคู่ค้าทั้งวงการ",
      "You want a launch, news coverage and partners from the whole industry",
    ),
    bad: t("ต้องการบทสนทนาเชิงลึกกับแขกทุกคน", "You want an in-depth conversation with every guest"),
  },
];

const steps = (t: Say): Item[] => [
  [
    t("เลือกคนกลุ่มเดียวและเป้าหมายเดียว:", "Choose one group and one goal:"),
    t(
      <>
        ตามแนวทางของ <em>Zoho</em> คืออย่าพยายามเอาใจทุกคนภายในงานเดียว
      </>,
      <>
        the advice from <em>Zoho</em> is not to try to please everyone at a single event.
      </>,
    ),
  ],
  [
    t("ใช้คนที่ผู้รับรู้จักเป็นผู้เชิญ:", "Let someone they know send the invitation:"),
    t(
      "ส่งคำเชิญโดยระบุเหตุผลที่ชัดเจนว่าเหตุใดแบรนด์จึงเลือกเชิญบุคคลนี้มาร่วมงาน",
      "say clearly in the invitation why the brand has chosen to invite this person.",
    ),
  ],
  [
    t("เลือกสถานที่ที่เอื้อต่อการสนทนา:", "Choose a place that helps conversation:"),
    t(
      "เน้นสถานที่ที่เสียงไม่ดังจนเกินไป และจัดที่นั่งให้ทุกคนสามารถหันหน้าเข้าหากันได้",
      "look for somewhere that is not too loud, and arrange the seats so that everyone can face each other.",
    ),
  ],
  [
    t("จัดคนนำวงสนทนา:", "Have someone lead the conversation:"),
    t(
      "เตรียมผู้ดำเนินรายการ 1 คนต่อผู้ร่วมงาน 8–10 คน พร้อมเตรียมคำถามปลายเปิดไว้ 3 ข้อ",
      "plan 1 host for every 8–10 guests, with 3 open questions ready.",
    ),
  ],
  [
    t("ติดตามผลอย่างรวดเร็ว:", "Follow up quickly:"),
    t(
      "ส่งสรุปใจความสำคัญและขั้นตอนถัดไปให้ผู้ร่วมงานทราบภายใน 2 วันทำการ",
      "send guests a summary of the key points and the next steps within 2 working days.",
    ),
  ],
];

const roadshow = (t: Say): Item[] => [
  [
    t("โครงสร้างทีมงาน:", "Team structure:"),
    t(
      "จัดทีมแกนกลางจำนวน 2–3 คนเดินทางไปทุกเมือง และใช้ทีมงานท้องถิ่นในพื้นที่เข้ามาช่วยเสริมหน้างาน",
      "send a core team of 2–3 people to every city, with local staff to help on site.",
    ),
  ],
  [
    t("การปรับปรุงต่อเนื่อง:", "Continuous improvement:"),
    t(
      "ทบทวนปัญหาหลังจบงานในทุกๆ เมือง แล้วแก้ไขชุดมาตรฐานให้ดีขึ้นก่อนเดินทางไปยังเมืองถัดไป",
      "review the problems after each city, and improve the kit before moving on to the next.",
    ),
  ],
  [
    t("การเปรียบเทียบผลลัพธ์:", "Comparing results:"),
    t(
      "วัดผลแต่ละเมืองด้วยตัวชี้วัด (KPI) ชุดเดียวกันเพื่อเปรียบเทียบประสิทธิภาพได้อย่างแม่นยำ",
      "use the same set of measures (KPIs) in every city, so you can compare them accurately.",
    ),
  ],
];

const references: Source[] = [
  [
    "Cvent, Events Are a Revenue Engine (2026 Event-Led Growth Report)",
    "https://www.cvent.com/en/blog/events/events-are-revenue-engine",
  ],
  ["Smart Meetings, B2B Events Are Getting Smaller and Smarter for Gen Z", "https://www.smartmeetings.com/?p=179166"],
  ["Zoho Backstage, The complete guide to planning micro events", "https://www.zoho.com/backstage/micro-events.html"],
];

export default function MicroEvent({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const good = t("เหมาะเมื่อ", "Good when");
  const bad = t("ไม่เหมาะเมื่อ", "Not right when");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              ในขณะที่การจัดงานอีเวนต์ขนาดใหญ่ช่วยสร้างภาพจำที่ยิ่งใหญ่ได้จริง แต่ผู้บริหารหลายคนในยุคนี้เริ่มตั้งคำถามที่ลึกซึ้งขึ้นว่า{" "}
              <em>“ในจำนวนผู้คน 1,000 คนที่มาร่วมงาน มีกี่คนที่ได้พูดคุยกับแบรนด์ของเราจริงๆ”</em>{" "}
              คำถามนี้เองที่ทำให้งานขนาดเล็กซึ่งเน้นเชิญกลุ่มเป้าหมายเพียงไม่กี่สิบคนอย่าง <strong>Micro Event</strong>{" "}
              กลับมาได้รับความสนใจอย่างมาก
            </>,
            <>
              A large event really can leave a big impression. But many executives now ask a deeper question:{" "}
              <em>“Of the 1,000 people who came, how many really talked with our brand?”</em> This question has brought
              strong new interest in the <strong>micro event</strong>, a small event for just a few dozen people from
              the target group.
            </>,
          )}
        </p>
        <p>
          {t(
            "Micro Event ไม่ใช่งานใหญ่ที่ถูกนำมาย่อส่วนลง แต่เป็นงานที่ถูกออกแบบมาเป็นพิเศษเพื่อให้คนกลุ่มเดียวได้พูดคุยในเรื่องเดียวกันอย่างลึกซึ้ง ในบทความนี้ เราจะพาไปทำความเข้าใจว่างานรูปแบบนี้เหมาะกับสถานการณ์ใด มีวิธีการวางแผนอย่างไรให้คุ้มค่า และเมื่อใดที่แบรนด์ยังคงควรเลือกจัดงานขนาดใหญ่ต่อไป",
            "A micro event is not a large event made smaller. It is designed specially so that one group can talk about one subject in depth. This article explains when this kind of event fits, how to plan it so that it is worth the money, and when a brand should still choose a large event.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              รายงาน <em>Event-Led Growth ปี 2026</em> ของ <em>Cvent</em> (ผู้ให้บริการระบบจัดงานอีเวนต์) ระบุว่า
              จำนวนการจัดงานเฉลี่ยต่อบริษัทได้ลดลงจาก <strong>29 งานในปี 2567 เหลือเพียง 16 งานในปี 2568</strong> แต่ในขณะเดียวกัน{" "}
              <strong>68% ของนักการตลาด</strong> ยังคงยกให้อีเวนต์เป็นช่องทางที่ได้ผลที่สุด สิ่งนี้สะท้อนให้เห็นว่าองค์กรต่างๆ
              เลือกจัดงานให้น้อยลงแต่คัดกรองความคุ้มค่ามากขึ้น
            </>,
            <>
              The <em>2026 Event-Led Growth</em> report from <em>Cvent</em>, an event software provider, says the
              average number of events per company fell from <strong>29 in 2024 to only 16 in 2025</strong>. At the same
              time, <strong>68% of marketers</strong> still call events their most effective channel. Organisations are
              choosing fewer events but judging their value more carefully.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              นอกจากนี้ <em>Smart Meetings</em> ยังมองว่าพฤติกรรมของคนทำงานรุ่นใหม่เป็นอีกหนึ่งแรงผลักสำคัญ
              เพราะพวกเขาต้องการมีส่วนร่วมมากกว่าการมานั่งฟังบรรยายเฉยๆ ดังนั้น งานที่มีผู้เข้าร่วมไม่เกิน 50 คน ใช้เวลาไม่นาน
              และจัดในสถานที่ที่ใกล้ที่ทำงานหรือที่อยู่อาศัยจึงตอบโจทย์ได้ดีกว่า ส่วน <strong>“โรดโชว์” (Roadshow)</strong>{" "}
              คือการนำเรื่องราวเดียวกันไปเล่าในหลายๆ เมือง โดยปรับเนื้อหาให้เข้ากับบริบทของแต่ละพื้นที่
            </>,
            <>
              <em>Smart Meetings</em> also sees the habits of younger workers as a major force. They want to take part,
              not just sit and listen. Events with no more than 50 people that are short and close to work or home suit
              them better. A <strong>“roadshow”</strong> takes the same story to several cities, with the content
              adapted to each place.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้การใช้งบประมาณเกิดประโยชน์สูงสุด แบรนด์ควรเลือกขนาดของงานให้สอดคล้องกับวัตถุประสงค์หลัก ดังนี้:",
            "To get the most from your budget, choose a size that matches the main purpose:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("รูปแบบงาน", "Format")}</th>
              <th scope="col">{good}</th>
              <th scope="col">{bad}</th>
            </tr>
          </thead>
          <tbody>
            {formats(t).map((row) => (
              <tr key={row.format}>
                <th scope="row">{row.format}</th>
                <td data-l={good}>{row.good}</td>
                <td data-l={bad}>{row.bad}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            <>
              <strong>ตัวอย่างสมมติ:</strong> งานขนาดใหญ่ใช้งบประมาณ 1,500,000 บาท มีคนมาร่วมงาน 600 คน
              แต่ทีมขายสามารถเข้าไปพูดคุยเชิงลึกได้จริงเพียง 90 คน เท่ากับมีต้นทุนตกคนละราว <strong>16,700 บาท</strong> ในทางกลับกัน
              หากแบรนด์เลือกจัดงานเล็ก 6 ครั้ง ครั้งละ 25 คน ด้วยงบประมาณครั้งละ 150,000 บาท (รวม 900,000 บาท)
              และทีมงานสามารถพูดคุยได้ครบทั้ง 150 คน ต้นทุนจะลดลงเหลือเพียงคนละ <strong>6,000 บาท</strong>
            </>,
            <>
              <strong>A made-up example:</strong> a large event costs 1,500,000 baht and 600 people come, but the sales
              team can have an in-depth talk with only 90 of them. That is about <strong>16,700 baht</strong> per
              person. If the brand instead holds 6 small events of 25 people at 150,000 baht each (900,000 baht in all),
              and the team talks to all 150, the cost falls to only <strong>6,000 baht</strong> per person.
            </>,
          )}
        </p>
        <p>
          {t(
            "อย่างไรก็ตาม ตัวเลขนี้ไม่ได้แปลว่างานเล็กจะดีกว่างานใหญ่เสมอไป เพราะงานใหญ่สามารถสร้างกระแสข่าวและภาพจำที่งานเล็กให้ไม่ได้ และการจัดงานถึง 6 ครั้งก็ใช้กำลังแรงงานของทีมงานมากกว่าเช่นกัน ดังนั้น องค์กรควรนำวิธีคิดนี้ไปคำนวณกับตัวเลขจริงของตนเองก่อนตัดสินใจ",
            "This does not mean that small events are always better. A large event can create news and an impression that a small one cannot, and 6 events also take more work from the team. Use this method with your own real figures before you decide.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <ol>{lines(steps(t))}</ol>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อให้การเดินทางไปจัดงานในหลายจังหวัดควบคุมคุณภาพและงบประมาณได้ง่าย โรดโชว์ที่ดีควรมีชุดอุปกรณ์ บทพูด รายการตรวจสอบ (Checklist) และแบบฟอร์มเก็บข้อมูลเป็นมาตรฐานชุดเดียวกัน จากนั้นจึงเว้นพื้นที่ให้แต่ละเมืองเติมสีสันเฉพาะตัวเข้าไป เช่น ตัวอย่างลูกค้าในจังหวัดนั้นๆ อาหารท้องถิ่น หรือภาษาที่คนในพื้นที่คุ้นเคย",
            "To make quality and budget easy to control across several provinces, a good roadshow uses one standard set of equipment, scripts, checklists and data forms. Then leave room for each city to add its own colour, such as examples of customers in that province, local food or the language people there are used to.",
          )}
        </p>
        <ul>{lines(roadshow(t))}</ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "งานขนาดเล็ก (Micro Event) จะให้ผลลัพธ์ที่ดีที่สุดเมื่อเป้าหมายของแบรนด์คือการสร้างความสัมพันธ์ การสอนใช้งานจริง หรือการเจรจาตัดสินใจของคนเพียงไม่กี่คน ส่วนงานขนาดใหญ่ยังคงมีความจำเป็นเมื่อต้องการสร้างกระแสข่าวและรวมคนในอุตสาหกรรมเข้าไว้ด้วยกัน ดังนั้น แผนการตลาดทั้งปีที่ดีมักประกอบไปด้วยงานทั้งสองรูปแบบควบคู่กันไป",
            "Micro events work best when the brand’s goal is to build relationships, teach people to use something, or reach a decision among just a few people. Large events are still needed to create news and bring an industry together. A good marketing plan for the year usually includes both.",
          )}
        </p>
        <p>
          {t(
            "สำหรับแบรนด์ที่ยังไม่เคยทดลองจัดงานลักษณะนี้ สามารถเริ่มต้นได้ง่ายๆ จากการทำเวิร์กชอป 1 ครั้งกับลูกค้าที่รู้จักดีจำนวน 20 คน เก็บตัวเลขต้นทุนต่อคนที่ได้คุยจริงไว้เปรียบเทียบ แล้วจึงค่อยพัฒนาต่อยอดเป็นชุดมาตรฐานสำหรับนำไปจัดโรดโชว์ในเมืองอื่นต่อไป",
            "If your brand has never tried this, start simply with 1 workshop for 20 customers you know well. Record the cost per person you really talked to, so you can compare. Then develop it into a standard kit for a roadshow in other cities.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references)}</ul>
        </div>
      </div>
    </Thai>
  );
}
