import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ระบบ AI รู้ได้อย่างไรว่าใครควรพบกับใคร?", "How does AI know who should meet whom?"),
  t("สถิติจริง: ระบบจับคู่ด้วย AI ได้ผลมากแค่ไหน?", "The figures: how well does AI matching work?"),
  t("วิธีตั้งคำถามเพื่อให้ได้โปรไฟล์ที่จับคู่ได้แม่นยำ", "Asking the right questions to get profiles that match well"),
  t("3 รูปแบบงานที่ไม่ควรปล่อยให้ AI ตัดสินใจจับคู่เอง", "3 kinds of event where AI should not decide the matches alone"),
  t(
    "ข้อควรระวังด้าน PDPA: อย่านำรายชื่อไปวางในแชต AI ทั่วไป",
    "A PDPA warning: do not paste guest lists into a general AI chat",
  ),
  t("บทสรุป", "Conclusion"),
];

const levels = (t: Say): Item[] => [
  [
    t("การจับคู่จากป้ายกำกับ (Tag Matching):", "Tag matching:"),
    t(
      "หากผู้ซื้อเลือกความสนใจเป็น “บรรจุภัณฑ์” และผู้ขายเลือกหมวดหมู่เป็น “บรรจุภัณฑ์” ระบบก็จะจับคู่ให้ทันที วิธีนี้เข้าใจง่ายแต่มีข้อจำกัดคือมักพลาดโอกาสหากทั้งสองฝ่ายใช้คำศัพท์ต่างกัน",
      "if a buyer picks “packaging” as an interest and a seller picks “packaging” as a category, the system matches them at once. This is easy to understand, but it often misses chances when the two sides use different words.",
    ),
  ],
  [
    t("การจับคู่จากความหมาย (Semantic Matching):", "Semantic matching:"),
    t(
      "ระบบสามารถเข้าใจบริบทและความหมายของคำ จึงรู้ได้ว่าตำแหน่ง “หัวหน้าฝ่ายจัดซื้อ” กับ “ผู้จัดการจัดหา” มีความใกล้เคียงกันและควรนำมาเจอกัน",
      "the system understands context and the meaning of words, so it knows that a “head of purchasing” and a “procurement manager” are close and should be brought together.",
    ),
  ],
  [
    t("การปรับคำแนะนำตามพฤติกรรม (Adaptive Matching):", "Adaptive matching:"),
    t(
      "ระบบสามารถเรียนรู้และปรับคำแนะนำใหม่ได้แบบเรียลไทม์ระหว่างวันงาน โดยดูจากประวัติการกดตอบรับหรือปฏิเสธนัดหมายที่ผ่านมา",
      "the system learns and changes its suggestions in real time during the event, based on which meetings people have accepted or declined.",
    ),
  ],
];

const measures = (t: Say): Item[] => [
  [
    t("อัตราตอบรับคำขอนัดหมาย (40–60%):", "Meeting requests accepted (40–60%):"),
    t(
      "ใช้ดูว่าคำแนะนำของระบบตรงกับความสนใจของผู้ร่วมงานจริงหรือไม่",
      "shows whether the suggestions fit what guests are really interested in.",
    ),
  ],
  [
    t("อัตราการมาตามนัด (80% ขึ้นไป):", "Meetings kept (80% or more):"),
    t(
      "ใช้ดูว่าการจัดตารางเวลาและผังที่นั่งใช้งานได้สะดวกจริงหรือไม่",
      "shows whether the schedule and seating plan are easy to use in practice.",
    ),
  ],
  [
    t("นัดหมายที่ผู้ร่วมงานบอกว่ามีประโยชน์ (65% ขึ้นไป):", "Meetings guests call useful (65% or more):"),
    t("ใช้ประเมินคุณภาพและความคุ้มค่าของการจับคู่", "measures the quality and value of the matches."),
  ],
  [
    t("ระยะเวลาจนกระทั่งได้นัดหมายแรก (ไม่เกิน 24 ชั่วโมง):", "Time to the first meeting booked (24 hours at most):"),
    t("ใช้ดูว่าระบบเริ่มต้นใช้งานได้ง่ายและรวดเร็วหรือไม่", "shows whether the system is quick and easy to start using."),
  ],
];

const questions = (t: Say): Item[] => [
  [
    t("สิ่งที่กำลังมองหา และสิ่งที่กำลังนำเสนอ:", "What they are looking for, and what they offer:"),
    t("ควรแยกออกจากกันเป็น 2 คำถามให้ชัดเจน", "ask these as 2 clearly separate questions."),
  ],
  [
    t("ช่วงงบประมาณหรือปริมาณที่สนใจ:", "The budget or quantity they have in mind:"),
    t("ควรออกแบบให้ผู้ร่วมงานเลือกเป็นช่วงตัวเลข", "let guests choose from ranges."),
  ],
  [
    t("กรอบเวลาที่ต้องการใช้งาน:", "When they need it:"),
    t(
      "เช่น ต้องการใช้ภายใน 3 เดือน 6 เดือน หรือเพียงต้องการสำรวจตลาด",
      "for example within 3 months, within 6 months, or just exploring the market.",
    ),
  ],
  [
    t("ประเภทบริษัทที่ไม่ต้องการพบ:", "The kinds of company they do not want to meet:"),
    t("เช่น คู่แข่งทางธุรกิจโดยตรง", "for example direct competitors."),
  ],
];

const byHand = (t: Say): Item[] => [
  [
    t("งานที่ขายแพ็กเกจพร้อมรับประกันจำนวนนัด:", "Events sold as packages with a guaranteed number of meetings:"),
    t(
      "งานที่มีข้อตกลงการันตีจำนวนนัดหมายให้กับผู้สนับสนุน (Sponsors)",
      "where an agreement guarantees sponsors a set number of meetings.",
    ),
  ],
  [
    t("งานสมาคมหรือองค์กร:", "Association or organisation events:"),
    t("งานที่มีลำดับอาวุโสและความสัมพันธ์เฉพาะตัวระหว่างสมาชิก", "where members have their own seniority and relationships."),
  ],
  [
    t("งานขนาดเล็ก (ผู้ร่วมงานไม่ถึง 150 คน):", "Small events (fewer than 150 guests):"),
    t(
      "เพราะทีมงานผู้จัดมักรู้จักผู้ร่วมงานแต่ละคนได้ลึกซึ้งกว่าระบบ",
      "because the organiser’s team usually knows each guest better than the system does.",
    ),
  ],
];

const references: Source[] = [
  [
    "Converve, AI Matchmaking at Events: How It Works",
    "https://converve.com/event-networking-blog/ai-matchmaking-at-events-how-it-works",
  ],
  ["Grip, Event Networking", "https://www.grip.events/event-networking"],
];

export default function AiBusinessMatching({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในงานแสดงสินค้าหรือเจรจาธุรกิจ ผู้ออกบูธและผู้ซื้อต่างเดินทางมาร่วมงานด้วยเป้าหมายเดียวกัน คือต้องการพบกับ “คนที่ใช่” ภายในระยะเวลาที่จำกัด แต่เมื่อมีผู้เข้าร่วมงานหลายร้อยหรือหลายพันคน การเดินสุ่มหาเองหรือการไล่อ่านรายชื่อทั้งหมดแทบจะเป็นไปไม่ได้เลย ระบบจับคู่ธุรกิจด้วยปัญญาประดิษฐ์ (AI Business Matching) จึงเข้ามามีบทบาทสำคัญในการช่วยวิเคราะห์และแนะนำว่าใครควรพบกับใคร",
            "At a trade show or business meeting event, exhibitors and buyers come with the same goal: to meet the “right people” in a limited time. With hundreds or thousands of guests, walking around at random or reading through the whole list is almost impossible. AI business matching now plays an important part in working out and suggesting who should meet whom.",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปทำความเข้าใจหลักการทำงานของระบบจับคู่ด้วยภาษาที่เข้าใจง่ายโดยไม่ใช้ศัพท์เทคนิค พร้อมดูข้อมูลสถิติผลลัพธ์ ตัวชี้วัดคุณภาพ และข้อควรระวังว่างานรูปแบบใดที่ผู้จัดยังคงต้องลงมือจับคู่เองมากกว่า",
            "This article explains how matching systems work in plain language, without technical terms. It also looks at results, quality measures and the kinds of event where the organiser should still do the matching by hand.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "เทคโนโลยีการจับคู่ธุรกิจสามารถแบ่งออกได้เป็น 3 ระดับความฉลาด ดังนี้:",
            "Business matching technology comes in 3 levels of intelligence:",
          )}
        </p>
        <ol>{lines(levels(t))}</ol>
        <p>
          {t(
            "Converve ผู้พัฒนาระบบจัดนัดหมายชั้นนำได้เน้นย้ำว่า ไม่ว่าจะเป็นระบบระดับใด ผลลัพธ์ก็จะดีได้เท่ากับคุณภาพของข้อมูลในโปรไฟล์เท่านั้น หากผู้ร่วมงานกรอกเพียงชื่อและบริษัท ระบบก็จะไม่มีข้อมูลเพียงพอในการจับคู่ นอกจากนี้ ผู้ที่ส่งข้อมูลโปรไฟล์ช้ากว่า 48 ชั่วโมงก่อนวันงานมักจะได้รับคำแนะนำที่ด้อยกว่าผู้ที่ส่งล่วงหน้า",
            "Converve, a leading developer of meeting systems, stresses that at any level the results are only as good as the information in the profiles. If guests fill in just a name and company, the system does not have enough to match them. People who send their profile less than 48 hours before the event also tend to get poorer suggestions than those who send it earlier.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "Grip ผู้ให้บริการระบบจับคู่ธุรกิจรายงานว่า งานของ Clarion Events มีจำนวนการนัดพบเพิ่มขึ้นถึง 44% เมื่อเทียบกับปีก่อนหน้า (หมายเหตุ: ตัวเลขนี้มาจากฝั่งผู้ขายระบบและเกิดขึ้นในงานที่มีการตั้งค่าเป็นอย่างดี จึงไม่ควรนำไปใช้เป็นคำสัญญาตายตัวกับผู้ออกบูธ)",
            "Grip, a business matching provider, reports that meetings at a Clarion Events show rose by 44% compared with the year before. (Note: this figure comes from the company selling the system and from an event that was set up well, so do not use it as a firm promise to exhibitors.)",
          )}
        </p>
        <p>
          {t(
            "ดังนั้น ตัวเลขที่ผู้จัดงานควรนำมาตั้งเป็นเป้าหมายจริงจึงไม่ใช่แค่จำนวนนัดหมาย แต่เป็น “คุณภาพของนัดหมาย” ตามตัวชี้วัด (KPI) ที่ Converve แนะนำดังนี้:",
            "The real target should therefore be not just the number of meetings but the “quality of the meetings”. Converve recommends these measures (KPIs):",
          )}
        </p>
        <ul>{lines(measures(t))}</ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เพื่อให้ได้ข้อมูลที่นำไปประมวลผลได้จริง แบบฟอร์มลงทะเบียนควรสอบถาม 4 ประเด็นสำคัญต่อไปนี้:",
            "To get information the system can really use, the registration form should ask about these 4 points:",
          )}
        </p>
        <ul>{lines(questions(t))}</ul>
        <p>
          {t(
            "ทั้งนี้ คำถามทั้งหมดควรออกแบบให้ตอบจบได้ภายในเวลาไม่เกิน 2 นาที พร้อมทั้งระบุเหตุผลให้ชัดเจนว่าถามไปเพื่อนำไปจับคู่นัดหมาย เพราะผู้ร่วมงานจะเต็มใจตอบมากกว่าการเห็นช่องกรอกข้อมูลที่ไม่รู้ว่าจะถูกนำไปใช้ทำอะไร",
            "Guests should be able to answer everything in no more than 2 minutes. State clearly that you are asking in order to match meetings, because people answer more willingly than when they see boxes with no idea how the information will be used.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "Converve แนะนำให้ผู้จัดงานเป็นผู้ควบคุมการจับคู่ด้วยตนเองในงาน 3 รูปแบบต่อไปนี้ เนื่องจาก AI มองเห็นเพียงความคล้ายคลึงของโปรไฟล์ แต่มองไม่เห็นเงื่อนไขทางสัญญาและความสัมพันธ์ในวงการ:",
            "Converve advises organisers to control the matching themselves at these 3 kinds of event, because AI sees only how similar the profiles are, not the contract terms or the relationships within an industry:",
          )}
        </p>
        <ul>{lines(byHand(t))}</ul>
        <p>
          {t(
            "ทางออกที่เหมาะสมที่สุดสำหรับงานส่วนใหญ่ คือ ให้ AI ทำหน้าที่เสนอรายชื่อที่เหมาะสม แล้วให้ทีมงานเป็นผู้ตรวจสอบและยืนยันคู่สำคัญก่อนส่งคำเชิญออกไปจริง",
            "For most events the best answer is to let AI suggest suitable names, then have the team check and confirm the important matches before any invitation goes out.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "วิธีลัดที่ทีมงานมักเผลอทำกันบ่อยคือการส่งออก (Export) รายชื่อผู้ร่วมงานเป็นไฟล์ แล้วนำไปวางในแชต AI ฟรีทั่วไปเพื่อสอบถามว่าใครควรพบกับใคร วิธีการนี้ทำให้ชื่อ ตำแหน่ง และข้อมูลติดต่อของผู้ร่วมงานหลุดออกไปอยู่กับบุคคลที่สามโดยอาจไม่มีข้อตกลงการประมวลผลข้อมูล และอาจเข้าข่ายเป็นการส่งข้อมูลออกไปยังต่างประเทศ ซึ่งกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA) มีเงื่อนไขควบคุมอย่างเข้มงวดทั้งสองเรื่อง หากจำเป็นต้องใช้งานจริง ควรแปลงชื่อเป็นรหัสและตัดข้อมูลที่ระบุตัวตนออกทั้งหมดก่อน",
            "A common shortcut is to export the guest list as a file and paste it into a free, general AI chat to ask who should meet whom. This puts guests’ names, positions and contact details in the hands of a third party, possibly with no data processing agreement, and may count as sending data abroad. The Personal Data Protection Act (PDPA) sets strict conditions on both. If you really have to do it, replace the names with codes and remove everything that could identify a person first.",
          )}
        </p>
        <p>
          {t(
            "นอกจากนี้ ในประกาศความเป็นส่วนตัวของงาน (Privacy Notice) ควรระบุไว้อย่างชัดเจนว่ามีการใช้ระบบอัตโนมัติเข้ามาช่วยแนะนำคู่นัดหมาย และเปิดโอกาสให้ผู้ร่วมงานสามารถเลือกไม่ใช้งานระบบนี้ได้",
            "The event’s privacy notice should also say clearly that an automated system helps to suggest meetings, and guests should be able to opt out of it.",
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI ช่วยลดเวลาในการค้นหาและเพิ่มโอกาสให้คนที่มีความต้องการตรงกันได้มาพบกันมากขึ้น เมื่อข้อมูลในโปรไฟล์มีความสมบูรณ์และผู้จัดงานตั้งเงื่อนไขไว้อย่างชัดเจน อย่างไรก็ตาม คำสัญญาที่ให้ไว้กับผู้สนับสนุนและความสัมพันธ์ทางธุรกิจในวงการยังคงต้องอาศัยความละเอียดรอบคอบจากทีมงานมนุษย์",
            "AI cuts the time spent searching and gives people with matching needs a better chance to meet, as long as the profiles are complete and the organiser sets clear conditions. Promises made to sponsors and business relationships within an industry, however, still need the careful attention of people.",
          )}
        </p>
        <p>
          {t(
            "เพราะความสำเร็จที่แท้จริงของการทำ Business Matching ไม่ได้วัดกันที่จำนวนนัดหมายที่เกิดขึ้นในระบบ แต่วัดกันที่ “จำนวนคู่ธุรกิจที่อยากกลับไปพูดคุยต่อกันหลังจบงาน”",
            "The real success of business matching is not measured by how many meetings the system books, but by “how many pairs want to carry on talking after the event”.",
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
