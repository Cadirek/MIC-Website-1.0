import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, stages, type Item, type Source, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("บทเรียนจาก 3 งานอีเวนต์ที่นำ AI ไปใช้งานจริง", "Lessons from 3 events that really used AI"),
  t("5 ขั้นตอนการสร้างผู้ช่วยตอบคำถามจากสิ่งที่คนถามจริง", "5 steps to build an assistant from the questions people really ask"),
  t("เรื่องต้องห้ามที่ไม่ควรให้ AI ตอบเอง", "Topics AI should never answer by itself"),
  t("การแปลภาษาและคำบรรยายสด: ใช้ AI ได้เมื่อไร?", "Translation and live captions: when can you use AI?"),
  t("บทสรุป", "Conclusion"),
];

const cases = (t: Say): Item[] => [
  [
    t("งานแสดงสินค้าของ BizBash (สหรัฐอเมริกา):", "The BizBash trade show (United States):"),
    t(
      "ในงานหนึ่งวันเมื่อปี 2560 ผู้จัดได้ใช้แชตบอตชื่อ Betty โดยมีผู้ร่วมงานใช้งานถึง 300 คนจากทั้งหมด 518 คนที่ให้เบอร์โทรศัพท์ไว้ และมีการส่งข้อความรวมกว่า 1,300 ข้อความ ทีมงานประเมินว่าสายโทรศัพท์ที่โทรเข้ามาสอบถามลดลงราว 20% และเมื่อเกิดเหตุสัญญาณเตือนไฟไหม้ดังขึ้นโดยผิดพลาด ทีมงานสามารถส่งข้อความชี้แจงให้ผู้ร่วมงานทราบได้ภายใน 60 วินาที (หมายเหตุ: ตัวเลขชุดนี้รายงานโดยผู้พัฒนาระบบ)",
      "at a one-day event in 2017 the organiser used a chatbot called Betty. Of the 518 guests who had given a phone number, 300 used it, and they sent more than 1,300 messages. The team estimated that phone enquiries fell by about 20%. When the fire alarm went off by mistake, the team was able to send guests an explanation within 60 seconds. (Note: these figures were reported by the company that built the system.)",
    ),
  ],
  [
    t("AWS Summit ดูไบ (ปี 2568):", "AWS Summit Dubai (2025):"),
    t(
      "ผู้จัดงานให้ผู้เข้าร่วมสแกนคิวอาร์โค้ดตามจุดต่างๆ แล้วสนทนากับผู้ช่วย AI ผ่าน WhatsApp โดยไม่จำเป็นต้องดาวน์โหลดแอปพลิเคชันใหม่ ระบบสามารถแนะนำหัวข้อบรรยาย บอกทาง และจัดหมวดหมู่คำถามเพื่อให้ผู้จัดมองเห็นได้ว่าผู้ร่วมงานกำลังติดขัดในเรื่องใด โดยไม่มีการเก็บข้อมูลที่ระบุตัวตนในส่วนของการวิเคราะห์ข้อมูล",
      "guests scanned QR codes around the venue and chatted with an AI assistant on WhatsApp, with no new app to download. The system could suggest talks, give directions and sort the questions into categories, so the organiser could see where guests were having trouble. The analysis part kept no data that could identify a person.",
    ),
  ],
  [
    t("XConf ของ Thoughtworks (กรุงมาดริด):", "Thoughtworks’ XConf (Madrid):"),
    t(
      "ทีมงานพัฒนาแชตบอตสำหรับงานสัมมนาเสร็จสิ้นภายในเวลาเพียง 3 สัปดาห์ ด้วยการจำกัดขอบเขตให้เล็ก รวบรวมคำถามที่พบบ่อยจากงานครั้งก่อน ขอให้ผู้ใช้ตั้งชื่อเล่น และไม่เก็บบทสนทนาไว้บนเซิร์ฟเวอร์ อย่างไรก็ตาม สิ่งที่ทีมงานยอมรับว่ายังขาดไปคือการทดสอบระบบกับผู้ใช้งานจริงและการติดตามค่าใช้จ่ายในการใช้งาน",
      "the team built a conference chatbot in only 3 weeks. They kept the scope small, collected common questions from earlier events, asked users to choose a nickname and stored no conversations on the server. The team admitted that two things were missing: testing with real users and tracking what the system cost to run.",
    ),
  ],
];

const steps = (t: Say): Item[] => [
  [
    t("รวบรวมคำถามจริง:", "Collect real questions:"),
    t(
      "นำคำถามจากแชต โทรศัพท์ และเจ้าหน้าที่หน้างานในการจัดงานครั้งก่อนมารวบรวมไว้",
      "gather the questions that came in by chat, by phone and to on-site staff at your last event.",
    ),
  ],
  [
    t("จัดทำชุดคำตอบเดียว:", "Write one set of answers:"),
    t(
      "เขียนคำตอบที่ถูกต้องไว้เป็นชุดมาตรฐาน พร้อมระบุชื่อผู้ดูแลและเวลาที่แก้ไขล่าสุด",
      "put the correct answers into one standard set, with the name of the person in charge and the time of the last change.",
    ),
  ],
  [
    t("จำกัดขอบเขตการตอบ:", "Limit what it can answer:"),
    t(
      "ตั้งค่าให้ผู้ช่วย AI ตอบคำถามจากฐานข้อมูลชุดนี้เท่านั้น หากไม่มีข้อมูลให้แจ้งว่าไม่ทราบและส่งต่อให้เจ้าหน้าที่ทันที",
      "set the AI assistant to answer only from this set. If the information is not there, it should say that it does not know and pass the question to staff at once.",
    ),
  ],
  [
    t("ทดสอบด้วยภาษาพูดจริง:", "Test it with everyday language:"),
    t(
      "ทดสอบระบบด้วยคำพูดที่คนใช้จริง คำย่อ คำสะกดผิด รวมถึงภาษาอื่นที่แขกในงานอาจใช้งาน",
      "try the words people really use, abbreviations, misspellings and the other languages your guests may use.",
    ),
  ],
  [
    t("มีคนอัปเดตข้อมูลหน้างาน:", "Have someone update it on site:"),
    t(
      "กำหนดผู้รับผิดชอบในการแก้ไขข้อมูลระหว่างวันงาน เพราะกำหนดการสามารถเปลี่ยนแปลงได้ตลอดเวลา",
      "name the person who corrects the information during the event, because the schedule can change at any time.",
    ),
  ],
];

const never = (t: Say) => [
  t(
    "เหตุฉุกเฉิน อาการเจ็บป่วย และกรณีเด็กพลัดหลง ซึ่งต้องส่งต่อถึงเจ้าหน้าที่ทันที",
    "Emergencies, illness and lost children, which must go to staff at once",
  ),
  t(
    "เรื่องการขอคืนเงิน ข้อร้องเรียน และการขอยกเว้นกติกาของงาน",
    "Refunds, complaints and requests for exceptions to the event rules",
  ),
  t(
    "การสอบถามข้อมูลส่วนบุคคลของแขกคนอื่น หรือที่อยู่ของวิทยากรและแขกคนสำคัญ",
    "Questions about other guests’ personal data, or where speakers and VIPs are",
  ),
];

const uses = (t: Say): Stage[] => {
  const choice = t("แนวทาง:", "What to use:");
  const reason = t("เหตุผล:", "Why:");
  return [
    [
      t("ปาฐกถาและการบรรยายทั่วไป:", "Keynotes and general talks:"),
      [
        [choice, t("ใช้คำบรรยายสดจาก AI", "live captions from AI")],
        [reason, t("ผู้ฟังต้องการเพียงเข้าใจใจความสำคัญโดยรวม", "the audience only needs to understand the main points")],
      ],
    ],
    [
      t("เนื้อหาเฉพาะทางหรือมีคำศัพท์เทคนิคมาก:", "Specialist content or many technical terms:"),
      [
        [choice, t("ใช้ AI ควบคู่กับคนตรวจ หรือใช้ล่าม", "AI with a person checking, or an interpreter")],
        [reason, t("หากศัพท์เฉพาะแปลผิดอาจทำให้ความหมายคลาดเคลื่อน", "a wrongly translated term can change the meaning")],
      ],
    ],
    [
      t("การเจรจาธุรกิจ สัญญา หรือการแถลงข่าว:", "Business negotiations, contracts or press conferences:"),
      [
        [choice, t("ใช้ล่ามมนุษย์", "a human interpreter")],
        [reason, t("ทุกคำพูดมีผลผูกพันหรืออาจถูกนำไปใช้อ้างอิงต่อ", "every word may be binding or quoted later")],
      ],
    ],
    [
      t("ผู้ร่วมงานหูหนวกที่ใช้ภาษามือ:", "Deaf guests who use sign language:"),
      [
        [choice, t("ใช้ล่ามภาษามือ", "a sign language interpreter")],
        [
          reason,
          t(
            "คำบรรยายข้อความยังไม่สามารถทดแทนการสื่อสารด้วยภาษามือได้",
            "text captions cannot yet replace communication in sign language",
          ),
        ],
      ],
    ],
  ];
};

const references = (t: Say): Source[] => [
  [
    "BizBash, How AI Chatbots Can Improve Event Management and Guest Experience",
    "https://www.bizbash.com/production-strategy/event-management/media-gallery/13482283/how-ai-chatbots-can-improve-event-management-and-guest-experience",
  ],
  [
    "AWS, Enhance event experiences with a generative AI-powered WhatsApp assistant",
    "https://aws.amazon.com/blogs/messaging-and-targeting/enhance-event-experiences-with-a-generative-ai-powered-whatsapp-assistant-using-aws-end-user-messaging/",
  ],
  [
    "Thoughtworks, We built a chatbot for a conference in three weeks",
    "https://www.thoughtworks.com/en-us/insights/blog/generative-ai/chatbot-conference-three-weeks",
    t("(2568)", "(2025)"),
  ],
  [
    "Sorenson, AI Translation vs. Human Interpreters: When to Use Each",
    "https://sorenson.com/blog/enterprise/ai-translation-vs-human-interpreters/",
  ],
];

export default function AiEventAssistant({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในงานอีเวนต์หนึ่งงาน คำถามพื้นฐานอย่าง “ห้องน้ำอยู่ไหน” “เวทีย่อยเริ่มกี่โมง” หรือ “ที่จอดรถเต็มหรือยัง” มักถูกถามซ้ำๆ นับร้อยครั้ง ส่งผลให้เจ้าหน้าที่ซึ่งควรจะได้ใช้เวลาดูแลแขกคนสำคัญหรือแก้ไขปัญหาเฉพาะหน้า กลับต้องมายืนตอบคำถามเดิมตลอดทั้งวัน ปัญหาเหล่านี้สามารถบรรเทาลงได้อย่างมากด้วยผู้ช่วยปัญญาประดิษฐ์ (AI) ที่คอยตอบคำถามผ่านโทรศัพท์มือถือของผู้ร่วมงาน",
            "At any event, simple questions such as “Where are the toilets?”, “What time does the small stage start?” or “Is the car park full?” are asked hundreds of times. Staff who should be looking after important guests or solving urgent problems end up giving the same answers all day. An artificial intelligence (AI) assistant that answers questions on guests’ own phones can ease this a great deal.",
          )}
        </p>
        <p>
          {t(
            "นอกจากงานตอบคำถามแล้ว อีกหนึ่งบทบาทที่ AI พัฒนาขึ้นอย่างรวดเร็วคือ “การแปลภาษาและขึ้นคำบรรยายสด” ระหว่างการบรรยาย ในบทความนี้ เราจะพาไปศึกษาบทเรียนจากการใช้งานจริงในต่างประเทศ เพื่อให้ผู้จัดงานเห็นภาพชัดเจนว่าควรนำ AI มาใช้เมื่อไร และสถานการณ์ใดที่ยังคงจำเป็นต้องพึ่งพามนุษย์",
            "Another role in which AI is improving quickly is “translation and live captions” during talks. This article looks at lessons from real use abroad, so planners can see clearly when to use AI and when they still need people.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "การศึกษาจากกรณีศึกษาจริงช่วยให้องค์กรเห็นทั้งประโยชน์และข้อควรระวังก่อนนำไปปรับใช้:",
            "Real cases show both the benefits and the points to watch before you use AI yourself:",
          )}
        </p>
        <ul>{lines(cases(t))}</ul>
        <h2 id="part-3">{titles[2]}</h2>
        <ol>{lines(steps(t))}</ol>
        <p>
          {t(
            "นอกจากนี้ ช่องทางที่เลือกใช้ควรเป็นแอปพลิเคชันที่แขกมีติดเครื่องอยู่แล้ว (เช่น LINE สำหรับงานในประเทศไทย) และจำเป็นต้องแจ้งให้ทราบตั้งแต่ข้อความแรกว่ากำลังสนทนากับระบบอัตโนมัติ พร้อมมีปุ่มติดต่อเจ้าหน้าที่ที่มองเห็นได้ชัดเจน",
            "Choose an app that guests already have on their phones (such as LINE for events in Thailand). The very first message must say that they are talking to an automated system, and there should be an easy-to-see button for contacting staff.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <ul>{plainLines(never(t))}</ul>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "Sorenson ซึ่งให้บริการทั้งล่ามมนุษย์และระบบแปลภาษาด้วย AI ได้ให้คำแนะนำไว้อย่างชัดเจนว่า ควรใช้ AI เมื่อเป้าหมายคือให้ผู้ฟังตามเนื้อหาโดยรวมได้ทัน และควรใช้ล่ามมนุษย์เมื่อทุกคำพูดมีผลกระทบ โดยสามารถปรับเป็นแนวทางสำหรับงานอีเวนต์ได้ดังนี้:",
            "Sorenson, which provides both human interpreters and AI translation, gives clear advice: use AI when the aim is for the audience to follow the overall content, and use human interpreters when every word matters. For events, that becomes:",
          )}
        </p>
        <ol>{stages(uses(t))}</ol>
        <p>
          {t(
            "ทั้งนี้ ก่อนถึงวันงาน ทีมงานควรป้อนรายชื่อบุคคล ชื่อสินค้า และคำศัพท์เฉพาะลงในระบบล่วงหน้า ทำการทดสอบกับเสียงของวิทยากรจริงผ่านไมโครโฟนที่จะใช้งาน และเตรียมแผนสำรองกรณีอินเทอร์เน็ตขัดข้อง เนื่องจากคำบรรยายที่ผิดพลาดบนหน้าจอใหญ่จะถูกมองเห็นพร้อมกันทั้งห้อง จึงควรมีเจ้าหน้าที่คอยควบคุมเพื่อปิดหรือแก้ไขได้ทันที",
            "Before the event day, enter people’s names, product names and special terms into the system, test it with the real speakers’ voices through the microphones you will use, and prepare a backup plan in case the internet fails. A wrong caption on a big screen is seen by the whole room at once, so have someone ready to turn it off or correct it immediately.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "ผู้ช่วย AI ที่ดีในงานอีเวนต์ไม่ได้วัดกันที่ความฉลาดล้ำ แต่ประเมินจากความสามารถในการตอบคำถามพื้นฐานได้อย่างถูกต้อง รวดเร็ว และรู้ว่าเมื่อไรที่ควรส่งต่อเรื่องให้เจ้าหน้าที่มนุษย์ดูแล งานที่ประสบความสำเร็จมักเริ่มต้นจากขอบเขตที่เล็กและฐานข้อมูลที่ถูกต้องเพียงชุดเดียว",
            "A good AI assistant at an event is not measured by how clever it is. It is judged by whether it answers basic questions correctly and quickly, and knows when to pass a matter to a person. Successful projects usually start with a small scope and one correct set of information.",
          )}
        </p>
        <p>
          {t(
            "ส่วนเรื่องการแปลภาษาและคำบรรยายสด ควรเลือกใช้โดยพิจารณาจากผลเสียหากเกิดการแปลผิดพลาด หากผิดแล้วเพียงแค่ฟังดูไม่ราบรื่นก็สามารถใช้ AI ช่วยได้ แต่หากผิดแล้วส่งผลกระทบต่อสัญญา ชื่อเสียง หรือสิทธิของผู้ร่วมงาน ควรเลือกใช้บุคลากรผู้เชี่ยวชาญที่เป็นมนุษย์เสมอ",
            "For translation and live captions, decide by asking what harm a mistake would do. If a mistake only makes the text sound awkward, AI can help. If it could affect a contract, a reputation or a guest’s rights, always choose a human specialist.",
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
