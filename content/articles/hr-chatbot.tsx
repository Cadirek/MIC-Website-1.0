import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("3 ระดับความสามารถของ HR Chatbot", "3 levels of HR chatbot"),
  t("ขอบเขตสำคัญ: เรื่องใดบ้างที่ควรให้ “คน” เป็นผู้ตอบ", "An important limit: what people should answer"),
  t("5 ขั้นตอนการเตรียมข้อมูลก่อนเริ่มติดตั้งระบบ", "5 steps to prepare your information first"),
  t("การสร้างความเชื่อใจเรื่องความเป็นส่วนตัวของข้อมูล (PDPA & Trust)", "Building trust about data privacy (PDPA)"),
  t("แนวทางการออกแบบให้พนักงานหน้างานใช้งานได้จริง", "Designing it for front-line staff"),
  t("ตัวชี้วัด (KPI) เพื่อประเมินว่าแชตบอตช่วยงานได้จริงหรือไม่", "Measures (KPIs) that show whether it really helps"),
  t("บทสรุป", "Conclusion"),
];

const levels = (t: Say): Item[] => [
  [
    t("ระดับที่ 1: ตอบคำถามทั่วไป (FAQ & Policy):", "Level 1: general questions (FAQ and policy):"),
    t(
      "สามารถอธิบายระเบียบบริษัท สวัสดิการ และวันหยุดต่างๆ ได้ — สิ่งที่ต้องเตรียม: ระเบียบข้อบังคับและคู่มือพนักงานฉบับล่าสุด",
      "explains company rules, benefits and holidays. What to prepare: the latest rules and staff handbook.",
    ),
  ],
  [
    t("ระดับที่ 2: ตอบคำถามเฉพาะบุคคล (Personalized Info):", "Level 2: personal questions:"),
    t(
      "สามารถแจ้งจำนวนวันลาคงเหลือหรือติดตามสถานะคำขอของแต่ละคนได้ — สิ่งที่ต้องเตรียม: ระบบยืนยันตัวตนและการเชื่อมต่อกับฐานข้อมูล HR",
      "tells each person how much leave they have left or the status of a request. What to prepare: identity checks and a connection to the HR database.",
    ),
  ],
  [
    t("ระดับที่ 3: ดำเนินการแทนพนักงาน (Self-Service Actions):", "Level 3: acting for staff (self-service):"),
    t(
      "สามารถช่วยยื่นใบลาหรือส่งคำขอออกหนังสือรับรองได้โดยตรง — สิ่งที่ต้องเตรียม: ขั้นตอนการอนุมัติ (Workflow) และระบบบันทึกประวัติการทำรายการ",
      "submits a leave request or asks for a certificate directly. What to prepare: approval steps (workflow) and a record of every action.",
    ),
  ],
];

const forPeople = (t: Say) => [
  t("การร้องเรียน การถูกคุกคาม หรือปัญหาความขัดแย้งภายในทีม", "Complaints, harassment or conflict within a team"),
  t("ปัญหาด้านสุขภาพกายและสุขภาพใจของพนักงาน", "Staff members’ physical and mental health"),
  t("การลงโทษทางวินัย การเลิกจ้าง และข้อพิพาทเรื่องค่าจ้าง", "Disciplinary action, dismissal and disputes about pay"),
  t(
    "การตีความข้อกฎหมายแรงงาน หรือกรณียกเว้นที่ระเบียบบริษัทไม่ได้ระบุไว้",
    "How to read labour law, or exceptions the company rules do not cover",
  ),
];

const preparation = (t: Say): Item[] => [
  [
    t("รวบรวมคำถามจริง:", "Collect real questions:"),
    t(
      "ดึงคำถามจากประวัติแชตและอีเมลย้อนหลัง 3 เดือน โดยลบชื่อและข้อมูลระบุตัวตนของพนักงานออก",
      "take them from the last 3 months of chats and email, and remove names and anything that identifies staff.",
    ),
  ],
  [
    t("คัดเลือกคำถามหลัก:", "Choose the main ones:"),
    t(
      "นำมาจัดกลุ่มแล้วคัดเลือก 30 คำถามแรกที่พบบ่อยที่สุด มาเป็นฐานข้อมูลตั้งต้น",
      "group them, then use the 30 most common as your starting set.",
    ),
  ],
  [
    t("ร่างคำตอบให้กระชับและชัดเจน:", "Write short, clear answers:"),
    t(
      "เขียนคำตอบที่เข้าใจง่าย พร้อมระบุแหล่งอ้างอิงของระเบียบและวันที่ปรับปรุงข้อมูลล่าสุด",
      "make them easy to understand, and give the rule they come from and the date they were last updated.",
    ),
  ],
  [
    t("จัดการข้อมูลที่ขัดแย้ง:", "Sort out conflicts:"),
    t(
      "ตรวจสอบหาคำตอบที่ไม่ตรงกัน เช่น ข้อมูลในคู่มือเก่าขัดแย้งกับประกาศฉบับใหม่ แล้วเก็บรักษาไว้เพียงฉบับที่ถูกต้องที่สุดเท่านั้น",
      "look for answers that do not match, such as an old handbook and a newer announcement, and keep only the correct one.",
    ),
  ],
  [
    t("กำหนดผู้ดูแลข้อมูล:", "Name an owner:"),
    t(
      "ระบุเจ้าของข้อมูลในแต่ละหมวดหมู่ให้ชัดเจน และกำหนดรอบการทบทวนข้อมูลอย่างน้อยทุก 6 เดือน",
      "say clearly who owns each group of information, and review it at least every 6 months.",
    ),
  ],
];

const promises = (t: Say) => [
  t(
    "ชี้แจงให้ทราบว่าระบบเก็บบันทึกบทสนทนาอะไรไว้บ้าง จัดเก็บไว้นานเท่าไร และใครมีสิทธิ์เปิดดูได้",
    "Explain which conversations are recorded, how long they are kept and who may open them",
  ),
  t(
    "ยืนยันว่ารายงานสรุปที่ผู้บริหารมองเห็นจะเป็นข้อมูลในภาพรวม โดยไม่ระบุชื่อผู้สอบถาม",
    "Confirm that management reports show only the overall picture, without the names of those who asked",
  ),
  t(
    "การันตีว่าจะไม่นำประวัติคำถามในแชตบอตมาใช้ประกอบการประเมินผลการปฏิบัติงาน",
    "Guarantee that chatbot questions will not be used in performance reviews",
  ),
  t(
    "แจ้งเตือนพนักงานไม่ให้พิมพ์ข้อมูลสุขภาพ เลขบัตรประจำตัวประชาชน หรือรหัสผ่านลงในช่องแชต",
    "Remind staff not to type health information, ID card numbers or passwords into the chat",
  ),
];

const design = (t: Say): Item[] => [
  [
    t("อยู่ในช่องทางที่คุ้นเคย:", "Use a familiar channel:"),
    t(
      "ติดตั้งแชตบอตไว้ในแอปพลิเคชันแชตที่พนักงานใช้งานอยู่แล้วในชีวิตประจำวัน แทนการบังคับให้ดาวน์โหลดแอปพลิเคชันใหม่เพิ่ม",
      "put the chatbot in a chat app that staff already use every day, and do not make them download another one.",
    ),
  ],
  [
    t("รองรับภาษาพูดจริง:", "Understand how people really write:"),
    t(
      "ตั้งค่าระบบให้เข้าใจคำถามสั้นๆ คำสะกดผิด และคำศัพท์เฉพาะที่พนักงานมักใช้เรียกกันหน้างาน",
      "set it up for short questions, spelling mistakes and the words staff use on site.",
    ),
  ],
  [
    t("รองรับหลากหลายภาษา:", "Support several languages:"),
    t(
      "หากองค์กรมีพนักงานต่างชาติ ควรจัดทำคำตอบในภาษานั้นๆ โดยมีผู้เชี่ยวชาญทางภาษาเป็นผู้ตรวจสอบความถูกต้อง",
      "if you employ people from other countries, prepare answers in their languages and have a language expert check them.",
    ),
  ],
  [
    t("สื่อสารจุดเริ่มต้นให้มองเห็นง่าย:", "Make the starting point easy to see:"),
    t(
      "ติดป้าย QR Code ไว้บริเวณจุดลงเวลาเข้างานหรือห้องพักพนักงาน พร้อมระบุตัวอย่างคำถาม 3 ข้อเพื่อให้พนักงานทดลองใช้งานได้ทันที",
      "put up a QR code where staff clock in or in the staff room, with 3 sample questions they can try at once.",
    ),
  ],
];

const measures = (t: Say): Item[] => [
  [
    t("อัตราการจบเรื่อง (Containment Rate):", "Containment rate:"),
    t(
      "สัดส่วนของคำถามที่จบลงได้โดยไม่ต้องส่งต่อให้เจ้าหน้าที่ พร้อมจำนวนพนักงานที่กดยืนยันว่าคำตอบมีประโยชน์",
      "the share of questions settled without passing them to a person, and how many staff confirmed the answer was useful",
    ),
  ],
  [
    t("คำถามที่ตอบไม่ได้ 10 อันดับแรก:", "Top 10 unanswered questions:"),
    t("รายการคำถามที่ระบบไม่สามารถหาคำตอบได้ในแต่ละเดือน", "the questions the system could not answer each month"),
  ],
  [
    t("ปริมาณงานที่ลดลงจริง:", "Work actually saved:"),
    t(
      "จำนวนคำถามซ้ำที่ยังคงติดต่อเข้ามาทางโทรศัพท์และอีเมลของฝ่ายบุคคล",
      "how many repeated questions still reach HR by phone and email",
    ),
  ],
  [
    t("อัตราความแม่นยำ:", "Accuracy:"),
    t(
      "จำนวนคำตอบที่ผิดพลาดจากการสุ่มตรวจสอบจำนวน 50 บทสนทนาต่อเดือน",
      "the number of wrong answers in a random check of 50 conversations a month",
    ),
  ],
];

export default function HrChatbot({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในชีวิตการทำงานประจำวัน คำถามพื้นฐานอย่าง “เหลือวันลากี่วัน” “ขอหนังสือรับรองเงินเดือนที่ไหน” หรือ “เบิกค่าเดินทางอย่างไร” อาจใช้เวลาตอบเพียงไม่นาน แต่เมื่อนำมารวมกันตลอดทั้งเดือนก็กินเวลาการทำงานของฝ่ายทรัพยากรบุคคล (HR) ไปไม่น้อย ยิ่งไปกว่านั้น สำหรับพนักงานหน้างานหรือพนักงานที่เลิกกะดึก ก็มักจะไม่มีใครให้สอบถามได้ทันที",
            "“How many days of leave do I have left?” “Where do I get a salary certificate?” “How do I claim travel costs?” Everyday questions like these take only a moment to answer, but over a month they use up a good deal of HR’s time. And front-line staff, or those who finish a late shift, often have nobody to ask.",
          )}
        </p>
        <p>
          {t(
            "HR Chatbot คือผู้ช่วยอัจฉริยะในช่องทางแชตที่สามารถตอบคำถามเรื่องงานบุคคลและช่วยทำรายการพื้นฐานให้พนักงานได้ตลอด 24 ชั่วโมง ในบทความนี้ เราจะพาไปทำความเข้าใจว่าควรให้แชตบอตตอบเรื่องใดบ้าง วิธีการเตรียมฐานข้อมูลให้พร้อมใช้งาน และแนวทางสร้างความเชื่อใจเพื่อให้พนักงานเปิดใจใช้งานจริง",
            "An HR chatbot is a smart assistant in a chat channel. It answers HR questions and handles basic requests for staff 24 hours a day. This article explains what a chatbot should answer, how to prepare its information, and how to build the trust that makes people use it.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "เพื่อให้การลงทุนและการวางระบบเป็นไปอย่างคุ้มค่า องค์กรควรเข้าใจระดับการทำงานของแชตบอตที่สามารถพัฒนาต่อยอดได้เป็นขั้นเป็นตอน ดังนี้",
            "To get good value from the investment, understand the levels of a chatbot, which you can build up step by step:",
          )}
        </p>
        <ul>{lines(levels(t))}</ul>
        <p>
          {t(
            "องค์กรควรเริ่มต้นจากระดับแรกก่อน เพราะไม่จำเป็นต้องใช้ข้อมูลส่วนบุคคลที่มีความอ่อนไหวและสามารถเห็นผลลัพธ์ได้รวดเร็ว เมื่อคำตอบมีความแม่นยำและพนักงานเริ่มคุ้นเคยแล้ว จึงค่อยขยับขยายไปสู่ระดับถัดไป",
            "Start with the first level. It needs no sensitive personal data and shows results quickly. Once the answers are accurate and staff are used to it, move up to the next level.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "แม้แชตบอตจะช่วยแบ่งเบาภาระงานได้มาก แต่มีประเด็นที่มีความละเอียดอ่อนซึ่งต้องอาศัยความเข้าใจและวิจารณญาณของมนุษย์ ได้แก่",
            "A chatbot can take on a lot of work, but some delicate matters need human understanding and judgement:",
          )}
        </p>
        <ul>{plainLines(forPeople(t))}</ul>
        <p>
          {t(
            "เมื่อระบบตรวจพบคำถามในกลุ่มเหล่านี้ แชตบอตควรหยุดการให้คำแนะนำทันที พร้อมแจ้งชื่อช่องทางติดต่อหรือผู้รับผิดชอบหลัก และระบุระยะเวลาที่จะมีเจ้าหน้าที่ติดต่อกลับอย่างชัดเจน",
            "When the system finds a question like this, it should stop giving advice at once, name the contact channel or the person responsible, and say clearly when someone will reply.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ความฉลาดของแชตบอตขึ้นอยู่กับคุณภาพของข้อมูลที่เตรียมไว้เป็นสำคัญ องค์กรควรดำเนินการตามขั้นตอนต่อไปนี้",
            "How clever a chatbot is depends mostly on the quality of the information you prepare. Follow these steps:",
          )}
        </p>
        <ol>{lines(preparation(t))}</ol>
        <blockquote>
          <strong>{t("ตัวอย่างคำตอบที่ดี:", "An example of a good answer:")}</strong>{" "}
          {t(
            "“การลาพักร้อนต้องยื่นล่วงหน้า 7 วันผ่านระบบลา อ้างอิงระเบียบการลา ข้อ 4 ปรับปรุงเมื่อมกราคม 2569 หากเป็นเหตุเร่งด่วน กรุณาติดต่อหัวหน้างานโดยตรง” — คำตอบลักษณะนี้ให้ครบทั้งวิธีปฏิบัติ ที่มาของข้อมูล และทางออกในกรณีไม่เข้าเงื่อนไข",
            "“Annual leave must be requested 7 days in advance through the leave system. See Leave Rules, item 4, updated January 2026. If it is urgent, please contact your supervisor directly.” An answer like this covers what to do, where the information comes from, and what happens when the case does not fit the rule.",
          )}
        </blockquote>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "พนักงานจะไม่กล้าเปิดใจใช้งานแชตบอต หากยังคงกังวลว่าหัวหน้างานจะมองเห็นสิ่งที่ตนเองพิมพ์สอบถาม องค์กรจึงควรประกาศนโยบายให้ชัดเจนก่อนเปิดใช้งานจริง ดังนี้",
            "Staff will not feel free to use a chatbot while they worry that a supervisor can see what they type. Announce a clear policy before you open it:",
          )}
        </p>
        <ul>{plainLines(promises(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <ul>{lines(design(t))}</ul>
        <p>
          {t(
            "สำหรับพนักงาน Outsource องค์กรจำเป็นต้องระบุขอบเขตให้ชัดเจนว่าเรื่องใดควรสอบถามกับบริษัทต้นสังกัด และเรื่องใดควรสอบถามกับหน่วยงานที่เข้าไปประจำการ เนื่องจากระเบียบข้อบังคับและสายการอนุมัติอาจแตกต่างกัน",
            "For outsourced staff, be clear about which questions go to their employer and which go to the company where they work, because the rules and approval lines may differ.",
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <ul>{lines(measures(t))}</ul>
        <p>
          {t(
            "ทั้งนี้ รายการ “คำถามที่ระบบตอบไม่ได้” ถือเป็นข้อมูลที่มีคุณค่าอย่างมาก เพราะช่วยสะท้อนให้องค์กรเห็นว่าระเบียบข้อบังคับเรื่องใดที่เขียนไว้ไม่ชัดเจน หรือพนักงานกำลังมีความกังวลในเรื่องใดเป็นพิเศษ",
            "The list of unanswered questions is very valuable. It shows which rules are not written clearly, or what staff are especially worried about.",
          )}
        </p>
        <h2 id="part-8">{titles[7]}</h2>
        <p>
          {t(
            "HR Chatbot เป็นเครื่องมือที่ช่วยให้พนักงานได้รับคำตอบในเรื่องทั่วไปได้ทันทีตลอดเวลา และช่วยคืนเวลาอันมีค่าให้ฝ่ายบุคคลได้กลับไปดูแลงานด้านบุคลากรที่ต้องอาศัยความเข้าใจอย่างแท้จริง อย่างไรก็ตาม ความสำเร็จของระบบไม่ได้อยู่ที่ความล้ำสมัยของเทคโนโลยี แต่อยู่ที่ระเบียบข้อมูลที่เป็นปัจจุบัน ขอบเขตการทำงานที่ชัดเจน และความไว้วางใจของพนักงาน",
            "An HR chatbot gives staff immediate answers to general questions at any time, and gives HR back valuable time for the work with people that needs real understanding. Success does not come from the most advanced technology. It comes from up-to-date information, clear limits and the trust of your staff.",
          )}
        </p>
        <p>
          {t(
            "องค์กรสามารถเริ่มต้นได้ง่ายๆ จากการรวบรวม 30 คำถามที่พบบ่อยผ่านช่องทางที่พนักงานใช้งานอยู่ หมั่นตรวจสอบและปรับปรุงคำตอบทุกเดือน แล้วจึงค่อยเชื่อมต่อเข้ากับระบบลางานหรือระบบเงินเดือนเมื่อทุกอย่างพร้อมสมบูรณ์",
            "Starting is simple. Collect 30 common questions in the channel your staff already use, check and improve the answers every month, and connect the leave or payroll system once everything is ready.",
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
