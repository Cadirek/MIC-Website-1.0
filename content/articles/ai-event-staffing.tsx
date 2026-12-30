import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, stages, type Item, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("เริ่มต้นจาก “ปริมาณงาน” ไม่ใช่ “จำนวนหัว”", "Start from the “workload”, not the “headcount”"),
  t("ข้อมูลสำคัญที่ควรเก็บบันทึกจากทุกงาน", "Data to record at every event"),
  t("ให้ AI ช่วยจับคู่คนให้ตรงกับงาน (Smart Matching)", "Let AI match people to jobs"),
  t("แผนสำรอง 3 ชั้นเพื่อรับมือเมื่อมีคนขาดกะทันหัน", "A 3-layer back-up plan for sudden absences"),
  t("กฎหมายแรงงานและความเป็นธรรมต้องอยู่ในตารางกะ", "Labour law and fairness belong in the shift plan"),
  t("บทสรุป", "Conclusion"),
];

const records = (t: Say) => [
  t(
    "จำนวนผู้ลงทะเบียน จำนวนผู้เข้าร่วมงานจริง และช่วงเวลาที่แขกเดินทางมาถึง",
    "How many people registered, how many came, and when they arrived",
  ),
  t(
    "เวลาเฉลี่ยในการให้บริการต่อรายในแต่ละจุด และความยาวของคิวในช่วงเวลาที่หนาแน่นที่สุด",
    "The average service time per person at each point, and the length of the queue at the busiest time",
  ),
  t(
    "จำนวนทีมงานในแต่ละจุด สถิติคนขาด คนมาสาย และการเรียกใช้คนสำรอง",
    "The number of staff at each point, absences, late arrivals and how often standby staff were called",
  ),
  t(
    "เหตุการณ์ไม่คาดคิดที่ทำให้แผนงานต้องเปลี่ยนแปลง เช่น ฝนตก รถติด หรือกำหนดการเลื่อน",
    "Unexpected events that changed the plan, such as rain, traffic or a delayed schedule",
  ),
];

const servicePoints = (t: Say): Stage[] => {
  const skills = t("ทักษะที่ต้องมี", "Skills needed:");
  const prepare = t("สิ่งที่ควรเตรียม", "What to prepare:");
  return [
    [
      t("จุดลงทะเบียน:", "Registration:"),
      [
        [skills, t("คือใช้ระบบคล่องและใจเย็น", "quick with the system and calm")],
        [prepare, t("คือขั้นตอนการรับมือเมื่อค้นหาชื่อแขกไม่พบ", "what to do when a guest’s name cannot be found")],
      ],
    ],
    [
      t("จุดต้อนรับและนำทาง:", "Welcome and directions:"),
      [
        [skills, t("คือสื่อสารได้ดีและรู้ผังงาน", "communicates well and knows the floor plan")],
        [
          prepare,
          t("คือแผนผังงานและพิกัดจุดสำคัญ เช่น ห้องน้ำ", "a floor plan and the location of key places such as the toilets"),
        ],
      ],
    ],
    [
      t("จุดแนะนำสินค้า:", "Product advice:"),
      [
        [skills, t("คือเข้าใจตัวสินค้าและตอบคำถามได้", "understands the product and can answer questions")],
        [
          prepare,
          t(
            "คือรายการคำถามที่พบบ่อย (FAQ) และข้อห้ามที่ไม่ควรพูด",
            "a list of frequently asked questions (FAQ) and of things not to say",
          ),
        ],
      ],
    ],
    [
      t("จุดดูแลคิวและทางเดิน:", "Queues and walkways:"),
      [
        [skills, t("คือสังเกตเร็วและสื่อสารกระชับ", "notices things quickly and speaks briefly and clearly")],
        [prepare, t("คือช่องสัญญาณวิทยุสื่อสารและจุดที่ต้องแจ้งเหตุฉุกเฉิน", "the radio channel and where to report an emergency")],
      ],
    ],
  ];
};

const backup = (t: Say): Item[] => [
  [
    t("เตรียมรายชื่อสำรอง (Standby Pool):", "Prepare a standby pool:"),
    t(
      "จัดทำรายชื่อทีมงานสำรองที่ตอบรับความพร้อมไว้ล่วงหน้า โดยแยกหมวดหมู่ตามทักษะและระยะทางในการเดินทาง",
      "list standby staff who have already said they are available, grouped by skill and by how far they have to travel.",
    ),
  ],
  [
    t("เตรียมข้อความเรียกตัว:", "Prepare the call-up message:"),
    t(
      "ร่างข้อความสำหรับส่งเรียกกำลังคนเตรียมไว้ล่วงหน้า โดยระบุเวลา สถานที่ อัตราค่าจ้าง และการแต่งกายให้ครบถ้วน",
      "write it in advance with the time, place, pay rate and dress code all included.",
    ),
  ],
  [
    t("วางแผนยุบรวมจุด:", "Plan which points can be combined:"),
    t(
      "กำหนดไว้ล่วงหน้าว่ามีจุดบริการใดบ้างที่สามารถยุบรวมกันได้ชั่วคราวโดยไม่ส่งผลกระทบต่อความปลอดภัยของผู้ร่วมงาน",
      "decide beforehand which service points can be joined for a while without affecting guests’ safety.",
    ),
  ],
];

export default function AiEventStaffing({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ผู้เข้าร่วมงานอีเวนต์ไม่เคยมองเห็นแผนบริหารกำลังคนเบื้องหลัง แต่พวกเขาสามารถรับรู้ได้ทันทีเมื่อเกิดปัญหา เช่น คิวลงทะเบียนยาวเหยียด ไม่มีเจ้าหน้าที่คอยบอกทาง หรือบูธแสดงสินค้าไม่มีพนักงานคอยให้ข้อมูล งานอีเวนต์มีความแตกต่างจากงานประจำตรงที่ความต้องการกำลังคนมักพุ่งสูงขึ้นเพียงไม่กี่ชั่วโมง ทีมงานส่วนใหญ่เป็นพนักงานชั่วคราว และหากเกิดปัญหาคนขาดก็ไม่สามารถเลื่อนวันจัดงานออกไปได้",
            "Event guests never see the staffing plan behind the scenes, but they notice at once when something goes wrong: a long registration queue, nobody to give directions, or a booth with no one to answer questions. Events differ from regular work because the need for people jumps for only a few hours, most of the team is temporary, and the date cannot be moved when staff are missing.",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปทำความเข้าใจแนวทางการนำข้อมูลและเทคโนโลยีปัญญาประดิษฐ์ (AI) เข้ามาช่วยคาดการณ์จำนวนคน จัดตารางกะการทำงาน และเตรียมกำลังคนสำรองอย่างเป็นระบบ โดยยังคงให้ความสำคัญกับการดูแลสิทธิของพนักงานและรักษามาตรฐานคุณภาพงานบริการ",
            "This article explains how data and artificial intelligence (AI) can help you forecast how many people you need, plan shifts and prepare standby staff in an orderly way, while still protecting employees’ rights and the quality of service.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ผู้ให้บริการระบบจัดกะการทำงานสำหรับสนามกีฬาและสถานที่จัดงานอย่าง Humanforce ได้แนะนำให้สร้างตารางงานโดยคำนวณจากจำนวนผู้เข้าร่วมงานที่คาดการณ์ไว้ แล้วจึงแยกสรรคนตามบทบาทและแผนก แทนการนำตารางกะของงานเดิมมาใช้ซ้ำ หลักการเดียวกันนี้สามารถนำไปประยุกต์ใช้กับงานขนาดเล็กได้ เพียงแค่รู้ว่าแขกจะเดินทางมาถึงช่วงเวลาใดและแต่ละจุดต้องใช้เวลาให้บริการนานเท่าไร",
            "Humanforce, which provides shift-planning systems for stadiums and venues, recommends building the schedule from expected attendance and then assigning people by role and department, instead of reusing the shifts from an earlier event. The same idea works for small events. You only need to know when guests will arrive and how long each point takes to serve them.",
          )}
        </p>
        <p>
          {t(
            <>
              <strong>ตัวอย่างสมมติ:</strong> หากจุดลงทะเบียนคาดว่าจะมีแขกเดินทางมาถึง 600 คนภายใน 1 ชั่วโมง และเจ้าหน้าที่ใช้เวลาเฉลี่ย
              45 วินาทีต่อคน เท่ากับว่าเจ้าหน้าที่ 1 คนจะรับรองได้ 80 คนต่อชั่วโมง ดังนั้นจึงจำเป็นต้องใช้อย่างน้อย 8 คน
              และควรมีคนสำรองหรือหัวหน้าจุดอีก 1 คน แต่หากสามารถลดเวลาลงเหลือ 30 วินาทีต่อคนด้วยการสแกนคิวอาร์โค้ด
              จำนวนพนักงานที่ต้องใช้ก็จะลดลงเหลือเพียง 5 คน
            </>,
            <>
              <strong>Made-up example:</strong> a registration point expects 600 guests in 1 hour, and staff take 45
              seconds per person on average. One staff member can therefore serve 80 people an hour, so you need at
              least 8 people, plus 1 standby or point leader. If scanning a QR code cuts the time to 30 seconds per
              person, you need only 5.
            </>,
          )}
        </p>
        <p>
          {t(
            "แม้การคำนวณเบื้องต้นเช่นนี้จะไม่จำเป็นต้องพึ่งพา AI แต่เทคโนโลยี AI จะเข้ามามีบทบาทสำคัญเมื่อองค์กรมีข้อมูลสะสมจากหลายงาน เช่น การช่วยวิเคราะห์รูปแบบการเดินทางมาถึงของแขกตามวัน เวลา และประเภทงาน เพื่อนำเสนอจำนวนกำลังคนที่เหมาะสมในแต่ละช่วงเวลาให้ทีมงานนำไปปรับใช้จริง",
            "A simple calculation like this does not need AI. AI becomes important when your company has data from many events. It can study how guests arrive by day, time and type of event, and suggest the right number of staff for each period for your team to adapt.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "หากองค์กรยังไม่มีฐานข้อมูลที่ชัดเจน แนะนำให้เริ่มต้นจากการจดบันทึกตั้งแต่ 3 งานแรก เพราะแม้จะเป็นการจดด้วยมือก็มีคุณค่ามากกว่าการคาดเดา โดยข้อมูลหลักที่ควรเก็บ ได้แก่:",
            "If you do not have clear data yet, start keeping notes from your first 3 events. Even handwritten notes are worth more than guessing. The main things to record are:",
          )}
        </p>
        <ul>{plainLines(records(t))}</ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เมื่อองค์กรมีฐานข้อมูลทีมงานที่บันทึกทักษะ ภาษา ประสบการณ์ และวันที่สะดวกทำงานแล้ว AI สามารถช่วยคัดกรองและเสนอรายชื่อคนที่ตรงกับความต้องการของแต่ละจุดงาน พร้อมทั้งช่วยแจ้งเตือนทันทีเมื่อพบตารางกะที่ซ้อนทับกัน อย่างไรก็ตาม ผู้จัดการยังคงต้องเป็นผู้ตัดสินใจขั้นสุดท้าย เพราะเรื่องบุคลิกภาพ การทำงานร่วมกันเป็นทีม และความสัมพันธ์กับลูกค้า เป็นปัจจัยที่ไม่ได้ถูกบันทึกไว้ในระบบข้อมูลทั้งหมด",
            "Once you have a staff database with skills, languages, experience and available days, AI can suggest people who match the needs of each point and warn you at once when shifts overlap. A manager must still make the final decision, because personality, teamwork and relationships with the client are not all recorded in the system.",
          )}
        </p>
        <ul>{stages(servicePoints(t))}</ul>
        <p>
          {t(
            "นอกจากนี้ AI ยังช่วยแปลงแผนงานเล่มใหญ่ให้กลายเป็น “การ์ดสรุปงานหน้าเดียว” แยกตามแต่ละบทบาท และสามารถแปลเป็นภาษาที่ทีมงานเข้าใจได้ง่าย โดยหัวหน้างานควรตรวจสอบความถูกต้องทุกใบ โดยเฉพาะรายละเอียดเรื่องเวลา จุดยืน และเบอร์ติดต่อฉุกเฉิน",
            "AI can also turn a thick plan into “one-page job cards” for each role and translate them into languages the team understands easily. The supervisor should check every card, especially times, positions and emergency numbers.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "การที่พนักงานขาดงานหรือแจ้งยกเลิกก่อนเริ่มงานไม่นานถือเป็นความเสี่ยงสำคัญของงานอีเวนต์ แผนการรับมือที่ใช้งานได้จริงจึงควรประกอบไปด้วย 3 ชั้น ได้แก่:",
            "Staff who do not come, or who cancel shortly before work starts, are a serious risk for any event. A back-up plan that really works should have 3 layers:",
          )}
        </p>
        <ol>{lines(backup(t))}</ol>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "ตารางกะที่ดูสมบูรณ์แบบบนหน้ากระดาษอาจขัดต่อข้อกฎหมายหรือทำให้ทีมงานเกิดความเหนื่อยล้าเกินไปได้ โดยทั่วไป พระราชบัญญัติคุ้มครองแรงงานกำหนดให้มีเวลาทำงานปกติไม่เกินวันละ 8 ชั่วโมง ต้องจัดให้มีเวลาพักไม่น้อยกว่า 1 ชั่วโมงหลังจากทำงานติดต่อกันมาแล้วไม่เกิน 5 ชั่วโมง และการทำงานล่วงเวลา (OT) จะต้องได้รับความยินยอมจากลูกจ้างก่อนเสมอ องค์กรจึงควรตั้งเงื่อนไขเหล่านี้ไว้ในระบบจัดกะ รวมถึงครอบคลุมไปถึงวันเข้าติดตั้งและวันรื้อถอนด้วย",
            "A shift plan that looks perfect on paper may break the law or leave the team too tired. In general, Thailand’s Labour Protection Act limits normal working hours to 8 a day, requires a break of at least 1 hour after no more than 5 hours of continuous work, and says overtime (OT) always needs the employee’s consent first. Build these conditions into your shift system, and cover the set-up and take-down days too.",
          )}
        </p>
        <p>
          {t(
            "นอกจากนี้ หากมีการนำ AI มาช่วยในการให้คะแนนหรือคัดเลือกคน องค์กรต้องแจ้งเกณฑ์การพิจารณาให้ทีมงานทราบอย่างโปร่งใส มีมนุษย์คอยทบทวนผลลัพธ์ และไม่นำข้อมูลที่ไม่เกี่ยวข้องกับการทำงานมาตัดสิน ส่วนเอกสารประจำตัวและรูปถ่ายของทีมงานถือเป็นข้อมูลส่วนบุคคลตามกฎหมาย PDPA จึงควรจัดเก็บไว้เท่าที่จำเป็นและกำหนดวันลบข้อมูลให้ชัดเจน",
            "If you use AI to score or select people, tell the team openly what the criteria are, have a person review the results, and do not judge anyone on information unrelated to the work. Staff identity documents and photos are personal data under the PDPA, so keep only what you need and set a clear date for deleting it.",
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "แผนบริหารกำลังคนที่ดีและมีประสิทธิภาพ เริ่มต้นจากการเข้าใจอย่างแท้จริงว่าแขกจะเดินทางมาถึงเมื่อไร และแต่ละจุดบริการต้องใช้เวลาเท่าไร เทคโนโลยี AI สามารถเข้ามาช่วยคาดการณ์ จับคู่คนกับงาน และจัดเตรียมเอกสารหน้างานได้อย่างรวดเร็ว แต่ทั้งหมดนี้จำเป็นต้องขับเคลื่อนด้วยฐานข้อมูลจากงานจริงและหัวหน้างานที่รู้จักทีมงานเป็นอย่างดี",
            "A good, efficient staffing plan starts from truly understanding when guests will arrive and how long each service point needs. AI can forecast, match people to jobs and prepare on-site documents quickly, but all of this depends on data from real events and on supervisors who know their team well.",
          )}
        </p>
        <p>
          {t(
            "ความสำเร็จที่ทำให้งานอีเวนต์ดำเนินไปได้อย่างราบรื่น จะเกิดขึ้นได้ก็ต่อเมื่อ คนที่เหมาะสม ได้อยู่ถูกที่ ถูกเวลา และรู้ชัดเจนว่าต้องทำอะไรต่อไปเมื่อแผนงานเกิดการเปลี่ยนแปลง",
            "An event runs smoothly only when the right people are in the right place at the right time, and know exactly what to do next when the plan changes.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              <a
                href="https://humanforce.com/resources/event-staff-scheduling-software-guide"
                target="_blank"
                rel="noopener"
              >
                Humanforce, Event Staff Scheduling Software Guide for Venues & Stadiums
              </a>
            </li>
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541 และที่แก้ไขเพิ่มเติม",
                "Labour Protection Act B.E. 2541 (1998), Thailand, and its amendments",
              )}
            </li>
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
