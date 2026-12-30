import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("วิเคราะห์สาเหตุก่อนลงมือ: ลูกค้าติดต่อมาเพราะอะไร?", "Find the cause first: why do customers contact you?"),
  t("การลดต้นทุนในจุดที่ไม่กระทบต่อประสบการณ์ของลูกค้า", "Cut costs where customers will not feel it"),
  t("การวัดผลอย่างสมดุล: ดูตัวเลขต้นทุนคู่กับตัวเลขคุณภาพเสมอ", "Measure in balance: always read cost and quality together"),
  t("ลำดับการลงทุนเทคโนโลยีให้คุ้มค่าที่สุด", "The best order for investing in technology"),
  t("กลยุทธ์การรักษามาตรฐานเมื่อร่วมงานกับทีม Outsource", "Keeping standards when you work with an outsourced team"),
  t("บทสรุป", "Conclusion"),
];

const causes = (t: Say): Item[] => [
  [
    t("กำจัดต้นเหตุของปัญหา (Eliminate Root Cause):", "Remove the root cause:"),
    t(
      "เช่น หากลูกค้าโทรมาสอบถามยอดเงินในใบแจ้งหนี้บ่อยครั้งเพราะแบบฟอร์มอ่านยาก ให้แก้ไขที่การออกแบบแบบฟอร์มให้เข้าใจง่ายขึ้น",
      "for example, if customers often call about the amount on their invoice because the form is hard to read, redesign the form so that it is easier to understand",
    ),
  ],
  [
    t("แจ้งข้อมูลก่อนลูกค้าถาม (Proactive Communication):", "Tell customers before they ask:"),
    t("เช่น การส่งข้อความแจ้งสถานะการจัดส่งสินค้าให้ลูกค้าทราบโดยอัตโนมัติ", "for example, send delivery updates automatically"),
  ],
  [
    t("เปิดให้ลูกค้าดำเนินการได้เอง (Self-Service):", "Offer self-service:"),
    t(
      "เช่น การเพิ่มฟังก์ชันให้ลูกค้าสามารถเลื่อนนัดหมายได้ด้วยตัวเองผ่านเว็บไซต์หรือแอปพลิเคชัน",
      "for example, let customers move their own appointments on your website or app",
    ),
  ],
  [
    t("ให้ทีมงานดูแลโดยตรง (Human Support):", "Have people handle it:"),
    t(
      "สำหรับเรื่องที่มีความซับซ้อนและต้องอาศัยการตัดสินใจหรือวิจารณญาณจากพนักงาน",
      "for complex issues that need a decision or good judgement from staff",
    ),
  ],
];

const savings = (t: Say): Item[] => [
  [
    t("การจัดตารางเวลาทำงานให้สอดคล้องกับความจริง:", "Match schedules to real demand:"),
    t(
      "จัดจำนวนพนักงานตามช่วงเวลาที่มีปริมาณสายติดต่อเข้ามาจริง แทนการใช้จำนวนคนเท่ากันตลอดทั้งวัน",
      "staff each period according to the calls that really come in, instead of using the same number of people all day",
    ),
  ],
  [
    t("การใช้ AI ช่วยงานหลังวางสาย (After-Call Work):", "Use AI for after-call work:"),
    t(
      "นำ AI มาช่วยร่างสรุปใจความสำคัญหลังจบการสนทนา เพื่อให้พนักงานเพียงแค่ตรวจสอบและบันทึก แทนการต้องพิมพ์ข้อมูลใหม่ทั้งหมด",
      "let AI draft a summary when the conversation ends, so staff only need to check and save it rather than type everything again",
    ),
  ],
  [
    t("การรวมศูนย์ข้อมูลไว้ที่เดียว:", "Keep information in one place:"),
    t(
      "รวบรวมคำตอบและคู่มือการทำงานไว้ในฐานความรู้ (Knowledge Base) ชุดเดียว เพื่อให้พนักงานทุกคนตอบคำถามได้ตรงกันและค้นหาข้อมูลได้รวดเร็วขึ้น",
      "put answers and work guides in a single knowledge base, so everyone gives the same answer and finds information faster",
    ),
  ],
  [
    t("การใช้ทีม Outsource รองรับช่วงงานล้น:", "Use an outsourced team for busy periods:"),
    t(
      "ให้ผู้ให้บริการ Outsourcing เข้ามาช่วยดูแลในช่วงที่ปริมาณงานพุ่งสูง เช่น ช่วงเทศกาลหรือช่วงเปิดตัวสินค้าใหม่ แทนการจ้างพนักงานประจำไว้ตามจำนวนสูงสุดของปี",
      "bring in an outsourcing provider when volume rises sharply, such as holidays or product launches, instead of employing permanent staff for the busiest day of the year",
    ),
  ],
];

const pairs = (t: Say): Item[] => [
  [
    t(
      "เวลาเฉลี่ยต่อสาย (AHT) คู่กับ อัตราเรื่องที่จบในครั้งแรก (FCR):",
      "Average handling time (AHT) with first contact resolution (FCR):",
    ),
    t(
      "เพราะระยะเวลาสนทนาที่สั้นลง อาจเกิดจากการแก้ปัญหาได้เร็วขึ้น หรืออาจเกิดจากการที่พนักงานรีบวางสายเพื่อทำเวลาก็ได้",
      "shorter calls may mean that problems are solved faster, or that staff are hurrying to hang up to save time.",
    ),
  ],
  [
    t(
      "จำนวนเรื่องที่ระบบอัตโนมัติตอบ คู่กับ อัตราการติดต่อซ้ำใน 7 วัน:",
      "Issues answered automatically with repeat contacts within 7 days:",
    ),
    t(
      "เพราะการที่ระบบส่งคำตอบออกไปแล้ว ไม่ได้หมายความว่าลูกค้าได้รับคำตอบที่แก้ปัญหาได้จริง",
      "a reply sent by the system does not mean the customer’s problem was really solved.",
    ),
  ],
  [
    t(
      "สัดส่วนเวลาที่พนักงานรับสาย (Occupancy Rate) คู่กับ อัตราการลาออกของพนักงาน (Turnover Rate):",
      "Occupancy rate with staff turnover rate:",
    ),
    t(
      "เพราะการอัดงานให้แน่นตลอดทั้งวันจะทำให้พนักงานเกิดภาวะหมดไฟและลาออกในที่สุด",
      "packing work into every minute of the day leads to burnout, and in the end people leave.",
    ),
  ],
  [
    t(
      "ต้นทุนต่อเรื่อง (Cost per Contact) คู่กับ คะแนนความพึงพอใจของลูกค้า (CSAT):",
      "Cost per contact with customer satisfaction (CSAT):",
    ),
    t(
      "เพราะหากค่าใช้จ่ายถูกลงแต่ต้องแลกกับการที่ลูกค้าหายไป ย่อมไม่ถือว่าเป็นการประหยัดที่คุ้มค่า",
      "lower spending that costs you customers is not a saving worth having.",
    ),
  ],
];

const technology = (t: Say): Item[] => [
  [
    t("ฐานความรู้กลาง (Knowledge Base):", "A central knowledge base:"),
    t(
      "ควรลงทุนเป็นอันดับแรก เพราะทั้งพนักงานและระบบ AI ต่างก็จำเป็นต้องใช้ข้อมูลชุดนี้เป็นหลัก",
      "invest here first, because both your staff and your AI depend on this information.",
    ),
  ],
  [
    t("ระบบรวมช่องทางการติดต่อ (Omnichannel):", "An omnichannel system:"),
    t(
      "ระบบที่รวมโทรศัพท์ อีเมล และแชตไว้ในหน้าจอเดียว เพื่อให้พนักงานมองเห็นประวัติการติดต่อของลูกค้าได้อย่างครบถ้วน",
      "phone, email and chat on one screen, so staff can see each customer’s full contact history.",
    ),
  ],
  [
    t("เครื่องมือถอดเสียงและสรุปบทสนทนา (Speech-to-Text & Summarization):", "Speech-to-text and summaries:"),
    t(
      "เพื่อลดภาระงานหลังวางสายและช่วยวิเคราะห์หาสาเหตุที่แท้จริงที่ลูกค้าติดต่อเข้ามา",
      "these reduce after-call work and help you find the real reasons customers contact you.",
    ),
  ],
  [
    t("แชตบอตหรือระบบตอบรับด้วยเสียงอัตโนมัติ (Chatbot / IVR):", "A chatbot or automated voice system (IVR):"),
    t(
      "โดยเริ่มต้นพัฒนาจากคำถามที่พบบ่อย (FAQ) 10 เรื่องแรกก่อนขยายผล",
      "start with your 10 most common questions (FAQ) before you expand.",
    ),
  ],
];

const teamwork = (t: Say): Item[] => [
  [
    t("การประเมินคุณภาพร่วมกัน:", "Review quality together:"),
    t(
      "สุ่มฟังบันทึกเสียงการสนทนาชุดเดียวกันทั้งฝ่ายองค์กรและฝ่าย Outsource เป็นประจำทุกเดือน แล้วนำคะแนนมาเปรียบเทียบกันเพื่อให้เข้าใจคำว่า “บริการที่ดี” ตรงกัน",
      "every month, your side and the outsourced team listen to the same random sample of recorded calls, then compare scores, so that “good service” means the same thing to both",
    ),
  ],
  [
    t("การฝึกอบรมล่วงหน้า:", "Train in advance:"),
    t(
      "จัดอบรมข้อมูลสินค้าหรือโปรโมชันใหม่ให้ทีมงานรับทราบก่อนวันเปิดขายจริง ไม่ใช่รอให้ลูกค้าโทรเข้ามาสอบถามก่อนแล้วค่อยอัปเดตข้อมูล",
      "teach the team about new products and promotions before they go on sale, not after customers start calling about them",
    ),
  ],
  [
    t("การกำหนดผู้ประสานงานหลัก:", "Name a main contact:"),
    t(
      "ระบุผู้มีอำนาจตอบข้อสงสัยฝั่งองค์กรพร้อมกำหนดระยะเวลาตอบกลับ (SLA) ที่ชัดเจน เพื่อไม่ให้เคสของลูกค้าค้างคา",
      "say who in your company has the authority to answer questions, and set a clear response time (SLA), so customers’ cases are not left waiting",
    ),
  ],
  [
    t("การรับฟังข้อมูลจากหน้างาน:", "Listen to the front line:"),
    t(
      "เปิดช่องทางให้ทีมงานส่งข้อเสนอแนะและปัญหาที่พบกลับมายังองค์กร เพราะพวกเขาคือคนด่านแรกที่ได้ยินเสียงสะท้อนของลูกค้าก่อนใคร",
      "give the team a way to send you suggestions and problems, because they hear what customers say before anyone else does",
    ),
  ],
];

export default function CallCenterCost({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่องค์กรต่างต้องบริหารจัดการงบประมาณอย่างรอบคอบ เมื่อถึงเวลาต้องลดค่าใช้จ่ายของศูนย์บริการลูกค้า (Call Center) วิธีที่มักถูกนำมาใช้เป็นอันดับแรกคือการลดจำนวนพนักงาน หรือการเร่งให้พนักงานจบสายสนทนาให้เร็วขึ้น แม้แนวทางนี้อาจช่วยลดค่าใช้จ่ายลงได้ในเดือนแรก แต่ผลที่ตามมามักเป็นลูกค้าที่ต้องโทรซ้ำมากขึ้น พนักงานเกิดความเหนื่อยล้าและลาออก ซึ่งท้ายที่สุดต้นทุนแฝงเหล่านี้ก็จะย้อนกลับมาสร้างภาระให้กับองค์กรอีกครั้ง",
            "Companies today have to manage their budgets carefully. When it is time to cut the cost of a call center, the first steps are often to reduce staff or to push them to finish calls faster. This may lower spending in the first month, but customers then have to call back more often, and staff become exhausted and leave. In the end, these hidden costs come back to the company.",
          )}
        </p>
        <p>
          {t(
            "แนวทางที่ยั่งยืนและมีประสิทธิภาพกว่า คือการลดปริมาณงานที่ไม่ควรเกิดขึ้นตั้งแต่ต้น แล้วนำเทคโนโลยีและทีมงาน Outsource เข้ามาใช้งานให้ถูกจุด ในบทความนี้ เราจะพาไปดูลำดับขั้นตอนการปรับปรุงและลดต้นทุน Call Center โดยเรียงจากสิ่งที่ใช้เงินลงทุนน้อยไปหามาก เพื่อให้องค์กรประหยัดงบประมาณได้จริงโดยไม่สูญเสียคุณภาพการบริการ",
            "A more lasting and effective way is to remove the work that should never have come up, then use technology and an outsourced team in the right places. This article goes through the steps in order, from the smallest investment to the largest, so you can really save money without losing service quality.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ขั้นตอนแรกที่องค์กรควรทำคือการเก็บข้อมูลการติดต่อของลูกค้าเป็นระยะเวลา 1 เดือน แล้วนำมาจัดกลุ่มตามสาเหตุที่แท้จริง จากนั้นนำแต่ละกลุ่มมาพิจารณาว่าควรจัดการด้วยแนวทางใดใน 4 รูปแบบนี้",
            "Start by recording customer contacts for 1 month and grouping them by their real cause. Then decide which of these 4 approaches suits each group:",
          )}
        </p>
        <ul>{lines(causes(t))}</ul>
        <p>
          {t(
            "แนวทาง 3 ข้อแรกสามารถช่วยลดปริมาณงานลงได้พร้อมๆ กับทำให้ลูกค้าได้รับบริการที่สะดวกและดียิ่งขึ้น จึงเป็นสิ่งที่องค์กรควรลงมือทำก่อนพิจารณาเรื่องการลดกำลังคน",
            "The first 3 approaches reduce the workload and give customers easier, better service at the same time. Do these before you think about reducing staff.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เมื่อจัดการกับปริมาณงานส่วนเกินได้แล้ว องค์กรสามารถเพิ่มประสิทธิภาพและประหยัดงบประมาณเพิ่มเติมได้จาก 4 แนวทางต่อไปนี้",
            "Once the extra work is under control, you can improve efficiency and save more in these 4 ways:",
          )}
        </p>
        <ul>{lines(savings(t))}</ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "การประเมินความสำเร็จของการลดต้นทุนไม่สามารถดูเพียงตัวเลขค่าใช้จ่ายด้านเดียวได้ องค์กรควรจับคู่ตัวชี้วัด (KPI) ด้านต้นทุนและด้านคุณภาพเข้าด้วยกันเพื่อป้องกันผลกระทบข้างเคียง ดังนี้",
            "You cannot judge a cost reduction by spending alone. Pair each cost measure (KPI) with a quality measure to prevent side effects:",
          )}
        </p>
        <ol>{lines(pairs(t))}</ol>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "เพื่อให้การลงทุนด้านเทคโนโลยีใน Call Center เกิดประโยชน์สูงสุดและลดความเสี่ยง องค์กรควรพิจารณาจัดลำดับความสำคัญดังนี้",
            "To get the most from call center technology and lower the risk, consider investing in this order:",
          )}
        </p>
        <ol>{lines(technology(t))}</ol>
        <p>
          {t(
            "สำหรับเทคโนโลยีการยืนยันตัวตนด้วยเสียง (Voice Biometrics) องค์กรควรพิจารณาอย่างรอบคอบ เนื่องจากข้อมูลลักษณะเฉพาะที่ใช้ระบุตัวบุคคลจัดเป็น “ข้อมูลชีวภาพ” ตามมาตรา 26 ของพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) ซึ่งโดยหลักแล้วต้องได้รับความยินยอมโดยชัดแจ้งจากเจ้าของข้อมูล และควรจัดเตรียมทางเลือกในการยืนยันตัวตนรูปแบบอื่นไว้ให้ลูกค้าเสมอ",
            "Think carefully about voice biometrics, which confirm identity by voice. Personal characteristics used to identify someone count as “biometric data” under Section 26 of Thailand’s Personal Data Protection Act B.E. 2562 (PDPA). As a rule, you need the person’s explicit consent, and you should always offer customers another way to confirm who they are.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "หากองค์กรเลือกใช้ทีมงานภายนอกเข้ามาช่วยดูแลบริการลูกค้า การรักษามาตรฐานให้เป็นหนึ่งเดียวกันถือเป็นสิ่งสำคัญที่สามารถทำได้ผ่าน 4 วิธีปฏิบัติ ดังนี้",
            "If an outside team helps to look after your customers, it is important to keep one shared standard. These 4 practices make that possible:",
          )}
        </p>
        <ul>{lines(teamwork(t))}</ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "การลดต้นทุน Call Center ให้ได้ผลอย่างแท้จริงและยั่งยืน ควรเริ่มต้นจากการลดเหตุที่ทำให้ลูกค้าต้องติดต่อเข้ามา ตามด้วยการจัดสรรกำลังคนให้ตรงกับช่วงเวลาที่มีงานจริง แล้วจึงค่อยลงทุนกับเทคโนโลยีตามลำดับความสำคัญ แนวทางนี้จะช่วยให้องค์กรประหยัดงบประมาณได้โดยที่ลูกค้าไม่รู้สึกว่าคุณภาพการบริการแย่ลง",
            "To cut call center costs in a way that really works and lasts, start by reducing the reasons customers need to contact you. Next, match staff to the hours when there is real work. Only then invest in technology, in order of importance. This saves money without customers feeling that the service has got worse.",
          )}
        </p>
        <p>
          {t(
            "ทุกครั้งที่มีการรายงานผลการประหยัดต้นทุน องค์กรควรแสดงตัวเลขด้านคุณภาพควบคู่กันไปเสมอ เพราะหากต้นทุนลดลงแต่อัตราการติดต่อซ้ำกลับเพิ่มสูงขึ้น นั่นย่อมแสดงให้เห็นว่าค่าใช้จ่ายไม่ได้หายไปไหน เพียงแค่ถูกย้ายไปซ่อนอยู่ในจุดอื่นของธุรกิจเท่านั้น",
            "Whenever you report savings, always show the quality figures beside them. If costs fall but repeat contacts rise, the spending has not gone away. It has only moved to another part of the business, where it is harder to see.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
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
