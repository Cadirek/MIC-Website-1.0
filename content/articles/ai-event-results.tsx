import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, stages, type Item, type Source, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ตกลงตัวชี้วัด (KPI) ให้ชัดเจนก่อนถึงวันงาน", "Agree clear measures (KPIs) before the event day"),
  t(
    "ขั้นตอนการใช้ AI อ่านและวิเคราะห์ความเห็นแบบเปิด (Open-Ended Feedback)",
    "How to use AI to read and analyse open-ended feedback",
  ),
  t("การคิดความคุ้มค่า (ROI) ที่สามารถตรวจสอบย้อนหลังได้", "Working out a return on investment (ROI) that can be checked"),
  t("การเปลี่ยนข้อมูลหลังงานเป็นการติดตามผลเชิงรุก", "Turning event data into active follow-up"),
  t("โครงสร้างรายงาน 1 หน้าสำหรับผู้บริหาร (Executive Summary)", "A 1-page report for executives (executive summary)"),
  t("บทสรุป", "Conclusion"),
];

const goals = (t: Say): Stage[] => {
  const figure = t("ตัวเลขที่ควรดู:", "What to measure:");
  const source = t("แหล่งข้อมูล:", "Where it comes from:");
  return [
    [
      t("เป้าหมาย: สร้างการรับรู้ (Brand Awareness)", "Goal: brand awareness"),
      [
        [
          figure,
          t(
            "จำนวนผู้เข้าร่วมงานจริง การพูดถึงบนโซเชียลมีเดีย และการจดจำแบรนด์ได้",
            "how many people really came, mentions on social media and brand recall",
          ),
        ],
        [
          source,
          t(
            "ระบบลงทะเบียนเข้างาน เครื่องมือติดตามโซเชียลมีเดีย และแบบสอบถาม",
            "the check-in system, a social media monitoring tool and a questionnaire",
          ),
        ],
      ],
    ],
    [
      t("เป้าหมาย: หาลูกค้าใหม่ (Lead Generation)", "Goal: new customers (lead generation)"),
      [
        [
          figure,
          t(
            "จำนวนรายชื่อที่ตรงกลุ่มเป้าหมาย จำนวนนัดหมาย และยอดขายที่ปิดได้",
            "contacts in the target group, meetings booked and sales closed",
          ),
        ],
        [
          source,
          t(
            "แบบฟอร์มลงทะเบียนและระบบจัดการลูกค้าสัมพันธ์ (CRM) ของฝ่ายขาย",
            "the registration form and the sales team’s customer relationship management (CRM) system",
          ),
        ],
      ],
    ],
    [
      t("เป้าหมาย: ให้ความรู้ (Education)", "Goal: education"),
      [
        [
          figure,
          t(
            "จำนวนผู้เข้าร่วมที่อยู่ฟังจนจบ และการพัฒนาคะแนนความเข้าใจ",
            "how many people stayed to the end and how much their understanding scores improved",
          ),
        ],
        [
          source,
          t(
            "ระบบสแกนเข้าห้องสัมมนา และแบบทดสอบสั้นๆ หลังจบช่วงบรรยาย",
            "the seminar room scanner and a short quiz after each talk",
          ),
        ],
      ],
    ],
    [
      t("เป้าหมาย: ดูแลความสัมพันธ์ (Relationship Building)", "Goal: relationship building"),
      [
        [figure, t("จำนวนแขกคนสำคัญ (VIP) ที่มาร่วมงาน และการกลับมาซื้อซ้ำ", "how many VIP guests came and repeat purchases")],
        [source, t("รายชื่อแขกและการติดตามผลจากทีมดูแลลูกค้า", "the guest list and follow-up by the customer care team")],
      ],
    ],
  ];
};

const reading = (t: Say): Item[] => [
  [
    t("ทำความสะอาดข้อมูล:", "Clean the data:"),
    t(
      "ลบคำตอบที่ว่างเปล่า คำตอบซ้ำซ้อน และข้อความที่ไม่ตรงคำถามออก โดยยังคงเก็บรักษาไฟล์ข้อมูลดิบต้นฉบับไว้เสมอ",
      "remove blank answers, duplicates and comments that do not answer the question, and always keep the original raw file.",
    ),
  ],
  [
    t("จัดกลุ่มหัวข้อด้วย AI:", "Group the topics with AI:"),
    t(
      "สั่งให้ AI ช่วยจัดกลุ่มความคิดเห็นออกเป็นหัวข้อหลักๆ พร้อมดึงตัวอย่างข้อความจริงของแต่ละหัวข้อขึ้นมาแสดง",
      "have AI sort the comments into main topics and show real examples from each one.",
    ),
  ],
  [
    t("ตรวจสอบด้วยมนุษย์:", "Have a person check:"),
    t(
      "ให้คนเปิดอ่านข้อความจริงเพื่อแยกหัวข้อที่อาจถูกจัดปนกันไว้ รวมถึงสังเกตประเด็นปัญหาเล็กๆ ที่อาจถูกกลืนหายไปในภาพรวม",
      "someone should read the real comments to separate topics that were mixed together and spot small problems that may get lost in the overall picture.",
    ),
  ],
  [
    t("รายงานผลอย่างครบถ้วน:", "Report the full result:"),
    t(
      "รายงานจำนวนความเห็นควบคู่กับค่าร้อยละเสมอ เช่น “9 จาก 62 ความเห็น”",
      "always give the number of comments next to the percentage, for example “9 of 62 comments”.",
    ),
  ],
];

const report = (t: Say) => [
  t(
    "งานนี้ตั้งเป้าหมายไว้อย่างไร และผลลัพธ์ที่เกิดขึ้นเมื่อเทียบกับเป้าหมายเป็นอย่างไร",
    "What the goals were, and how the results compare with them",
  ),
  t("3 เรื่องที่ได้ผลดีเยี่ยม พร้อมหลักฐานข้อมูลอ้างอิง", "3 things that worked very well, with the data to prove it"),
  t(
    "3 เรื่องที่จำเป็นต้องแก้ไข พร้อมระบุสาเหตุและผู้รับผิดชอบหลัก",
    "3 things that must be fixed, with the cause and the main person responsible",
  ),
  t(
    "สิ่งที่ข้อมูลในครั้งนี้ยังตอบไม่ได้ และแนวทางการจัดเก็บข้อมูลในงานครั้งถัดไป",
    "What the data cannot answer this time, and how to collect it at the next event",
  ),
  t(
    "ข้อเสนอแนะอย่างชัดเจนว่าโครงการนี้ควร ทำต่อ ปรับปรุง หรือหยุดดำเนินการ",
    "A clear recommendation: continue the project, improve it or stop",
  ),
];

const references = (t: Say): Source[] => [
  [
    "SurveyMonkey, AI Open-Ended Response Analysis: Theme Review Guide",
    "https://www.surveymonkey.com/learn/research-and-analysis/ai-open-ended-response-analysis/",
    t("(2569)", "(2026)"),
  ],
  [
    "Swoogo, Where AI Actually Helps in Event Marketing and Where It Hurts",
    "https://swoogo.events/blog/ai-event-marketing/",
  ],
  [
    "PCMA, Study Identifies Missed Opportunities to Use AI in Event Planning",
    "https://www.pcma.org/study-missed-opportunities-use-ai-event-planning/",
  ],
];

export default function AiEventResults({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "หลังจบงานอีเวนต์หนึ่งงาน ทีมงานมักอยู่ในภาวะเหน็ดเหนื่อยและจำเป็นต้องเริ่มดำเนินการงานถัดไปทันที ทำให้รายงานสรุปผลมักจบลงเพียงแค่ตัวเลขจำนวนคนเข้างาน ภาพถ่ายบรรยากาศ และคะแนนความพึงพอใจเฉลี่ย ทั้งที่ความจริงแล้วลูกค้าและผู้บริหารต้องการคำตอบที่ลึกซึ้งกว่านั้น เช่น งานนี้คุ้มค่ากับงบประมาณหรือไม่ ส่วนใดที่ควรทำต่อ และใครบ้างที่ควรได้รับการติดต่อกลับเป็นลำดับแรก",
            "When an event ends, the team is usually exhausted and has to start on the next one straight away. The final report often stops at the number of guests, photos of the atmosphere and an average satisfaction score. Clients and executives really want deeper answers: was the event worth the budget, which parts should continue, and who should be contacted first?",
          )}
        </p>
        <p>
          {t(
            "เทคโนโลยีปัญญาประดิษฐ์ (AI) สามารถเข้ามาช่วยอ่านความคิดเห็นหลายร้อยข้อความ รวบรวมข้อมูลจากหลายระบบ และร่างโครงรายงานสรุปผลได้ภายในเวลาอันสั้น ในบทความนี้ เราจะพาไปทำความเข้าใจแนวทางการใช้งาน AI เพื่อให้ได้ข้อสรุปที่แม่นยำและสามารถตอบคำถามได้อย่างมั่นใจเมื่อถูกถามในห้องประชุมว่า “รู้ข้อมูลเหล่านี้ได้อย่างไร”",
            "Artificial intelligence (AI) can read hundreds of comments, bring together data from several systems and draft an outline of the report in a short time. This article explains how to use AI to reach accurate conclusions, so that you can answer with confidence when someone in the meeting room asks, “How do you know this?”",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "AI ไม่สามารถวิเคราะห์ข้อมูลที่องค์กรไม่ได้จัดเก็บไว้ได้ ดังนั้นขั้นตอนแรกจึงไม่ได้เริ่มต้นที่การใช้เทคโนโลยี AI แต่เริ่มต้นจากการตกลงร่วมกับลูกค้าให้ชัดเจนว่า “งานนี้จะถือว่าประสบความสำเร็จเมื่อใด” แล้วจึงกำหนดวิธีการเก็บข้อมูลลงในแผนงาน ดังนี้:",
            "AI cannot analyse data you never collected. The first step is therefore not to use AI but to agree clearly with the client: “When will we call this event a success?” Then write into the plan how the data will be collected:",
          )}
        </p>
        <ol>{stages(goals(t))}</ol>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "ตัวเลขคะแนนความพึงพอใจบอกเพียงว่าผู้ร่วมงาน “รู้สึกอย่างไร” แต่ข้อความความคิดเห็นแบบเปิดจะบอกเหตุผลว่า “เพราะอะไร” คู่มือจาก SurveyMonkey ได้แนะนำลำดับขั้นตอนการทำงานที่สามารถนำมาปรับใช้กับงานอีเวนต์ได้อย่างมีประสิทธิภาพ ดังนี้:",
            "A satisfaction score only tells you “how guests felt”. Open-ended comments tell you “why”. A guide from SurveyMonkey recommends a series of steps that works well for events:",
          )}
        </p>
        <ol>{lines(reading(t))}</ol>
        <p>
          {t(
            "ตัวอย่างสมมติ: หาก AI จัดกลุ่มหัวข้อ “รอนาน” เอาไว้ 40 ความเห็น แต่เมื่อทีมงานเปิดอ่านข้อความจริงกลับพบว่า 25 ความเห็นพูดถึงคิวลงทะเบียนหน้างาน และอีก 15 ความเห็นพูดถึงคิวตักอาหาร สองเรื่องนี้มีวิธีการแก้ไขและผู้รับผิดชอบที่แตกต่างกันโดยสิ้นเชิง หากไม่เปิดอ่านตรวจสอบด้วยตนเอง รายงานก็จะนำเสนอแนวทางแก้ไขผิดจุดทันที",
            "A made-up example: AI puts 40 comments under the topic “long wait”. When the team reads them, 25 are about the registration queue and 15 are about the food queue. These two problems have completely different solutions and different people in charge. If nobody reads the comments, the report will recommend fixing the wrong thing.",
          )}
        </p>
        <p>
          {t(
            "นอกจากนี้ คู่มือเดียวกันยังเตือนว่า ไม่ควรด่วนสรุปเป็นแนวโน้มจากกลุ่มตัวอย่างขนาดเล็ก โดยควรใช้เกณฑ์ราว 30 คำตอบต่อกลุ่มเป็นจุดเริ่มต้นคร่าวๆ หากมีจำนวนน้อยกว่านั้น ให้เขียนระบุไว้ว่าเป็นเพียง “สัญญาณที่ควรติดตาม” เท่านั้น",
            "The same guide warns against rushing to see a trend in a small sample. Use about 30 answers per group as a rough starting point. If you have fewer, describe the finding only as “a signal to watch”.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "สูตรพื้นฐานในการคำนวณผลตอบแทนจากการลงทุน คือ (มูลค่าที่ได้ − ต้นทุน) ÷ ต้นทุน × 100 ตัวอย่างสมมติเช่น หากงานอีเวนต์ใช้งบประมาณ 1,000,000 บาท และสามารถสร้างกำไรขั้นต้นจากลูกค้าที่ปิดการขายได้จำนวน 1,400,000 บาท จะคิดเป็นผลตอบแทนเท่ากับ 40%",
            "The basic formula for return on investment is (value gained − cost) ÷ cost × 100. As a made-up example, if an event costs 1,000,000 baht and the customers who bought bring in a gross profit of 1,400,000 baht, the return is 40%.",
          )}
        </p>
        <p>
          {t(
            "อย่างไรก็ตาม ตัวเลขนี้จะมีความน่าเชื่อถือก็ต่อเมื่อมีการตกลงเงื่อนไข 2 ข้อให้ชัดเจน ได้แก่ การกำหนดระยะเวลานับยอดขายย้อนหลังกี่เดือน และวิธีการแบ่งเครดิตเมื่อลูกค้ารู้จักแบรนด์จากหลายช่องทาง โดยองค์กรควรเขียนข้อตกลงเหล่านี้ระบุไว้ในรายงานเสมอ และแยกผลลัพธ์ที่ไม่สามารถวัดเป็นตัวเงินได้ (เช่น ความสัมพันธ์ที่ดีกับแขกคนสำคัญ) ออกมาอธิบายต่างหาก",
            "This figure can only be trusted once 2 conditions are clearly agreed: how many months of sales to count, and how to share the credit when a customer found the brand through several channels. Always write these agreements in the report, and explain separately any results that cannot be measured in money, such as good relationships with important guests.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "ข้อมูลที่มีค่าที่สุดหลังจากจบงานคือรายชื่อผู้ที่พร้อมพูดคุยต่อในเชิงธุรกิจ เทคโนโลยี AI สามารถเข้ามาช่วยสรุปบันทึกบทสนทนาจากหน้าบูธ จัดลำดับความพร้อมในการตัดสินใจซื้อ และช่วยร่างข้อความติดตามผล (Follow-up Message) ที่อ้างอิงถึงเรื่องที่เคยพูดคุยกันจริงได้ โดยทีมขายควรตรวจสอบความถูกต้องก่อนส่ง และตกลงกันล่วงหน้าว่าใครจะรับผิดชอบติดต่อรายใดภายในระยะเวลากี่วัน",
            "The most valuable data after an event is the list of people ready to carry on a business conversation. AI can summarise notes from talks at the booth, rank how ready people are to buy, and draft follow-up messages that refer to what was really discussed. The sales team should check each message before it goes out, and agree in advance who will contact whom and within how many days.",
          )}
        </p>
        <p>
          {t(
            "จากการสำรวจของ Soundings พบว่ามีผู้จัดงานถึง 37% ที่เริ่มนำ AI มาช่วยงานวิเคราะห์หลังจบงานแล้ว ดังนั้น องค์กรที่เริ่มต้นจัดเก็บข้อมูลอย่างเป็นระบบตั้งแต่วันนี้จะสามารถเปรียบเทียบผลลัพธ์ข้ามโครงการได้ก่อนคู่แข่ง",
            "A Soundings survey found that 37% of planners have started to use AI for analysis after the event. Organisations that start collecting data systematically today will be able to compare results across projects before their competitors can.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อให้รายงานกระชับและนำไปใช้ตัดสินใจได้ทันที ควรประกอบไปด้วยหัวข้อสำคัญ 5 ส่วน ได้แก่:",
            "To keep the report short and ready to use for decisions, include these 5 parts:",
          )}
        </p>
        <ul>{plainLines(report(t))}</ul>
        <p>
          {t(
            "ทั้งนี้ ควรให้ AI ร่างรายงานจากข้อมูลที่ผ่านการตรวจสอบแล้วเท่านั้น และต้องระบุแหล่งที่มาของตัวเลขทุกตัว หากตัวเลขใดไม่สามารถย้อนกลับไปหาแหล่งที่มาได้ให้ตัดออกทันที และก่อนนำไฟล์ความคิดเห็นไปประมวลผลในเครื่องมือภายนอก อย่าลืมลบชื่อ เบอร์โทรศัพท์ และอีเมลของผู้ตอบแบบสอบถามออกให้หมด เพื่อปฏิบัติตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA)",
            "Let AI draft the report only from data that has been checked, and give the source of every figure. If you cannot trace a figure back to its source, take it out. Before you process the comments file in an outside tool, remove all respondents’ names, phone numbers and email addresses, to comply with the Personal Data Protection Act (PDPA).",
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI ช่วยลดระยะเวลาในการอ่านและเรียบเรียงข้อมูลจำนวนมาก ทำให้ทีมงานมีเวลาเหลือไปโฟกัสกับการคิดวิเคราะห์ว่าควรลงมือทำอะไรต่อ แต่ความน่าเชื่อถือที่แท้จริงของรายงานยังคงมาจากตัวชี้วัดที่ตกลงกันไว้ล่วงหน้า ฐานข้อมูลที่สะอาด และความกล้าของทีมงานที่จะระบุอย่างตรงไปตรงมาว่าเรื่องใดที่ยังไม่รู้คำตอบ",
            "AI cuts the time it takes to read and organise large amounts of information, which leaves the team more time to think about what to do next. A report’s real credibility still comes from measures agreed in advance, clean data and a team brave enough to say plainly what it does not yet know.",
          )}
        </p>
        <p>
          {t(
            "เพราะรายงานสรุปผลงานอีเวนต์ที่ดีไม่ได้จบลงเพียงแค่คำว่า “งานสำเร็จ” แต่ต้องเป็นรายงานที่ช่วยให้การจัดงานครั้งต่อไปสามารถเริ่มต้นได้ดียิ่งกว่าเดิม",
            "A good event report does not end with the words “the event was a success”. It helps the next event get off to an even better start.",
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
