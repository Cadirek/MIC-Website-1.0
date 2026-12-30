import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, stages, type Item, type Source, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("สถิติจริง: ผู้จัดงานทั่วโลกใช้ AI กันแค่ไหน?", "The figures: how much do event planners use AI?"),
  t("การแบ่งงานระหว่าง AI กับทีมงานในแต่ละช่วง", "Sharing the work between AI and your team at each stage"),
  t("อุปสรรคที่แท้จริงไม่ได้อยู่ที่เครื่องมือเพียงอย่างเดียว", "The real barrier is not only the tools"),
  t("กลยุทธ์การเริ่มต้น: เริ่มจากงาน 1 งานใน 4 ขั้นตอน", "How to begin: one task in 4 steps"),
  t("บทสรุป", "Conclusion"),
];

const eventStages = (t: Say): Stage[] => {
  const ai = t("สิ่งที่ AI ช่วยได้:", "What AI can do:");
  const people = t("สิ่งที่คนต้องดูแล:", "What people must handle:");
  return [
    [
      t("ช่วงวางแผน (Planning):", "Planning:"),
      [
        [
          ai,
          t(
            "สรุปใจความสำคัญจากบรีฟลูกค้า ร่างแผนการทำงานเบื้องต้น และจัดทำรายการตรวจสอบ (Checklist)",
            "summarise the client’s brief, draft a first work plan and prepare checklists",
          ),
        ],
        [
          people,
          t(
            "การยืนยันเป้าหมาย งบประมาณ และขอบเขตการทำงานร่วมกับลูกค้า",
            "confirming the goals, budget and scope of work with the client",
          ),
        ],
      ],
    ],
    [
      t("ช่วงออกแบบ (Design):", "Design:"),
      [
        [
          ai,
          t(
            "สร้างภาพแนวคิด (Mood & Tone) กำหนดอารมณ์ของงาน และช่วยคิดชื่องานหรือธีม",
            "create concept images (mood and tone), set the feel of the event and suggest names or themes",
          ),
        ],
        [
          people,
          t(
            "การเขียนแบบผลิตจริง การคำนวณความแข็งแรงของโครงสร้าง และการวางระบบทางหนีไฟ",
            "production drawings, structural strength calculations and fire exits",
          ),
        ],
      ],
    ],
    [
      t("ช่วงเชิญแขกและลงทะเบียน (Invitation & Registration):", "Invitations and registration:"),
      [
        [
          ai,
          t(
            "ร่างข้อความอีเมลเชิญ แยกกลุ่มผู้รับ และช่วยคาดการณ์จำนวนผู้เข้าร่วมงาน",
            "draft invitation emails, group the recipients and help forecast attendance",
          ),
        ],
        [
          people,
          t(
            "การตรวจสอบความถูกต้องของข้อเท็จจริง และการจัดการเรื่องการขอความยินยอมข้อมูลส่วนบุคคล (PDPA)",
            "checking the facts and managing consent for personal data (PDPA)",
          ),
        ],
      ],
    ],
    [
      t("ช่วงวันงานจริง (Event Day):", "Event day:"),
      [
        [
          ai,
          t(
            "ช่วยตอบคำถามซ้ำๆ จากผู้ร่วมงาน นับจำนวนคนเข้างาน และสรุปภาพรวมสถานการณ์",
            "answer guests’ repeated questions, count arrivals and summarise the overall situation",
          ),
        ],
        [
          people,
          t(
            "การตัดสินใจแก้ไขปัญหาเมื่อเกิดเหตุฉุกเฉิน และการดูแลรับรองแขกคนสำคัญ (VIP)",
            "making decisions in an emergency and looking after VIP guests",
          ),
        ],
      ],
    ],
    [
      t("ช่วงหลังจบงาน (Post-Event):", "After the event:"),
      [
        [
          ai,
          t(
            "จัดกลุ่มความคิดเห็นจากแบบประเมิน และร่างโครงสร้างรายงานสรุปผล",
            "group the comments from feedback forms and draft the outline of the report",
          ),
        ],
        [
          people,
          t(
            "การวิเคราะห์อธิบายสาเหตุของปัญหาที่เกิดขึ้น และการนำเสนอแผนปรับปรุงสำหรับงานครั้งต่อไป",
            "explaining what caused any problems and presenting improvements for the next event",
          ),
        ],
      ],
    ],
  ];
};

const rules = (t: Say): Item[] => [
  [
    t("ขอบเขตข้อมูลต้องห้าม:", "Data that is off limits:"),
    t(
      "ระบุให้ชัดเจนว่าข้อมูลใดห้ามนำไปป้อนในเครื่องมือ AI สาธารณะ เช่น รายชื่อแขก เบอร์โทรศัพท์ และราคาที่ลูกค้ายังไม่เปิดเผย",
      "state clearly what must not be entered into public AI tools, such as guest lists, phone numbers and prices the client has not made public.",
    ),
  ],
  [
    t("การตรวจสอบก่อนส่งออก:", "Checks before anything goes out:"),
    t(
      "กำหนดว่างานประเภทใดที่จำเป็นต้องมีคนตรวจสอบความถูกต้องก่อนส่งให้ลูกค้า และใครคือผู้รับผิดชอบในการตรวจ",
      "decide which kinds of work a person must check before they go to the client, and who is responsible for checking.",
    ),
  ],
  [
    t("ความโปร่งใสกับลูกค้า:", "Openness with clients:"),
    t(
      "ระบุเงื่อนไขว่าภาพหรือข้อความที่สร้างขึ้นด้วย AI จะต้องแจ้งให้ลูกค้าทราบเมื่อใด",
      "set out when you must tell the client that an image or text was made with AI.",
    ),
  ],
  [
    t("การรับมือข้อผิดพลาด:", "Handling mistakes:"),
    t(
      "กำหนดขั้นตอนว่าเมื่อพบว่า AI ให้ข้อมูลผิดพลาด จะต้องแจ้งให้ใครทราบและมีแนวทางแก้ไขอย่างไร",
      "decide who must be told when AI gives wrong information, and how it will be corrected.",
    ),
  ],
];

const firstSteps = (t: Say): Item[] => [
  [
    t("เลือกงานนำร่อง:", "Choose a pilot task:"),
    t(
      "เลือกงานที่ต้องทำซ้ำๆ และกินเวลาของทีมมากที่สุดเพียง 1 อย่าง เช่น การสรุปรายงานการประชุมกับลูกค้า หรือการจัดกลุ่มแบบประเมินผล",
      "pick just 1 repeated task that takes most of your team’s time, such as summarising client meetings or grouping feedback forms.",
    ),
  ],
  [
    t("เก็บข้อมูลเปรียบเทียบ (Baseline):", "Record a baseline:"),
    t(
      "จดบันทึกเวลาที่ใช้จริงและจำนวนครั้งที่ต้องแก้ไขงานก่อนนำ AI มาใช้ เพื่อเก็บไว้เป็นตัวเลขเปรียบเทียบ",
      "before you use AI, note the time the task really takes and how many times it has to be corrected, so you have figures to compare with.",
    ),
  ],
  [
    t("ทดลองในวงจำกัด:", "Try it on a small scale:"),
    t(
      "นำ AI ไปทดลองใช้กับงานขนาดเล็กหรืองานภายในองค์กรก่อน โดยให้มนุษย์ตรวจสอบผลลัพธ์ทุกชิ้นอย่างละเอียด",
      "test AI on a small or internal event first, with a person checking every result carefully.",
    ),
  ],
  [
    t("ทบทวนและขยายผล:", "Review, then expand:"),
    t(
      "หลังจบงาน ให้จัดการประชุมสั้นๆ เพื่อประเมินว่าขั้นตอนใดทำได้เร็วขึ้น และขั้นตอนใดกลับเพิ่มภาระงาน แล้วจึงค่อยตัดสินใจขยายผลไปยังงานอื่น",
      "after the event, hold a short meeting to see which steps became faster and which added work, and only then decide whether to use AI for other tasks.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    "PCMA Convene, 32nd Meetings Market Survey Results",
    "https://www.pcma.org/32nd-convene-meetings-market-survey-results/",
    t("(สำรวจเดือนกันยายน 2568)", "(survey in September 2025)"),
  ],
  [
    "Forrester, AI In Events: A Promise Waiting To Be Realized",
    "https://www.forrester.com/blogs/ai-in-events-a-promise-waiting-to-be-realized",
    t("(ข้อมูลไตรมาส 1 ปี 2568)", "(data from Q1 2025)"),
  ],
  [
    "PCMA, Study Identifies Missed Opportunities to Use AI in Event Planning",
    "https://www.pcma.org/study-missed-opportunities-use-ai-event-planning/",
  ],
];

export default function AiEvents({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในอุตสาหกรรมอีเวนต์ งานหนึ่งงานเต็มไปด้วยรายละเอียดนับร้อยรายการ ตั้งแต่การรับบรีฟจากลูกค้า การคัดเลือกสถานที่ การออกแบบเวที การประสานงานทีมงาน การเชิญแขก ไปจนถึงการจัดทำรายงานสรุปผลหลังจบงาน ซึ่งทุกขั้นตอนต้องแล้วเสร็จก่อนถึงวันงานจริงที่ไม่สามารถเลื่อนได้ เทคโนโลยีปัญญาประดิษฐ์ (AI) จึงเข้ามามีบทบาทอย่างมากและน่าสนใจสำหรับคนจัดงาน เพราะช่วยร่างเอกสาร เปรียบเทียบข้อมูล และสรุปความคิดเห็นจำนวนมากได้ภายในระยะเวลาอันสั้น",
            "In the events industry, a single event is full of details, often hundreds of them: taking the client’s brief, choosing a venue, designing the stage, coordinating the team, inviting guests and writing the report afterwards. Every step has to be finished before an event day that cannot be moved. That is why artificial intelligence (AI) now plays a large part and interests event planners: it can draft documents, compare information and summarise large numbers of comments in a short time.",
          )}
        </p>
        <p>
          {t(
            "อย่างไรก็ตาม งานอีเวนต์เป็นงานที่แก้ไขข้อผิดพลาดหน้างานได้ยาก หากข้อมูลคลาดเคลื่อนแม้เพียงจุดเดียว แขกอาจเดินทางไปผิดสถานที่หรืออุปกรณ์สำคัญอาจมาส่งไม่ทันเวลา ในบทความนี้ เราจะพาไปแยกแยะให้เห็นอย่างชัดเจนว่า งานส่วนใดที่สามารถให้ AI ช่วยได้ทันที งานส่วนใดที่ต้องอาศัยการตัดสินใจจากมนุษย์ และผู้จัดงานควรเริ่มต้นปรับใช้อย่างไรให้ปลอดภัยและคุ้มค่า",
            "Mistakes at an event, however, are hard to fix on the day. If just one detail is wrong, guests may go to the wrong place or important equipment may arrive too late. This article shows clearly which work AI can help with straight away, which work needs a person’s decision, and how planners can start using AI safely and get good value from it.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "จากการสำรวจของ Convene ในกลุ่มผู้จัดงานจำนวน 80 คนเมื่อเดือนกันยายน 2568 พบว่า 65% มีการใช้งานเครื่องมือ AI ซึ่งเพิ่มขึ้นจาก 62% ในปีก่อนหน้า โดยงานที่ถูกนำไปใช้มากที่สุดคือ การค้นหาข้อมูล (75%) การเขียนข้อความการตลาด (73%) และการร่างกำหนดการ (65%) ส่วนการใช้งานเพื่อคัดเลือกสถานที่และวิทยากรยังคงอยู่ที่เพียง 15%",
            "Convene surveyed 80 event planners in September 2025. It found that 65% use AI tools, up from 62% the year before. The most common uses are research (75%), writing marketing copy (73%) and drafting agendas (65%). Only 15% use it to choose venues and speakers.",
          )}
        </p>
        <p>
          {t(
            "ข้อมูลจาก Forrester ในกลุ่มงานอีเวนต์แบบ B2B ก็ชี้ไปในทิศทางเดียวกัน โดยพบว่า 39% ใช้ AI เพื่อสร้างหน้าเว็บไซต์ของงานและเขียนอีเมล แต่มีเพียง 7–15% เท่านั้นที่นำ AI ไปใช้กับประสบการณ์ของผู้ร่วมงานโดยตรง เนื่องจากผู้จัดงานยังไม่มั่นใจหากต้องปล่อยให้ AI สื่อสารกับแขกด้วยตนเอง แม้ตัวเลขทั้งสองชุดนี้จะมาจากต่างประเทศและมีกลุ่มตัวอย่างไม่ใหญ่นัก แต่ก็สะท้อนภาพที่ตรงกันว่า ผู้จัดงานส่วนใหญ่เลือกเริ่มต้นจากงานเอกสารหลังบ้านก่อน แล้วจึงค่อยๆ ขยับไปสู่ส่วนงานที่แขกมองเห็น",
            "Forrester’s data on B2B events points the same way: 39% use AI to build event web pages and write emails, but only 7–15% use it directly in the attendee experience, because planners are not yet confident about letting AI speak to guests on its own. Both sets of figures come from outside Thailand and the samples are not large, but they agree: most planners start with paperwork behind the scenes and move gradually towards the parts guests can see.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "หลักคิดที่ใช้ได้จริงในการจัดสรรงานคือการพิจารณาว่า “งานนั้นตรวจสอบผลลัพธ์ได้ง่ายหรือไม่ และหากผิดพลาดจะสร้างความเสียหายแค่ไหน” งานที่ตรวจสอบง่ายและแก้ไขได้ทันท่วงทีสามารถให้ AI ช่วยได้มาก ส่วนงานที่หากผิดพลาดแล้วจะกระทบต่อความปลอดภัย สัญญา หรือชื่อเสียง จำเป็นต้องให้มนุษย์เป็นผู้ตัดสินใจเสมอ โดยสามารถแบ่งบทบาทตามช่วงงานได้ดังนี้:",
            "A practical way to divide the work is to ask: “Is the result easy to check, and how much damage would a mistake cause?” AI can help a great deal with work that is easy to check and quick to correct. Where a mistake would affect safety, contracts or reputation, a person must always decide. The roles at each stage look like this:",
          )}
        </p>
        <ol>{stages(eventStages(t))}</ol>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ผลสำรวจจาก Soundings ในกลุ่มบุคลากรอุตสาหกรรมงานประชุมและอีเวนต์ราว 200 คน พบว่ามากกว่า 3 ใน 4 ต้องการการฝึกอบรม ตัวอย่างการใช้งานจริง และแนวทางปฏิบัติที่ชัดเจน ขณะที่ 41% มองว่ายังไม่จำเป็นต้องใช้ AI ในการวางแผน สิ่งนี้สะท้อนว่าปัญหาที่แท้จริงมักเกิดจากการ “ไม่รู้ว่าจะนำไปใช้กับขั้นตอนใด” มากกว่าการขาดแคลนเครื่องมือ",
            "Soundings surveyed about 200 people who work in meetings and events. More than 3 in 4 want training, real examples and clear guidelines, while 41% do not think AI is needed for planning yet. This suggests the real problem is usually “not knowing which step to use it for” rather than a lack of tools.",
          )}
        </p>
        <p>
          {t(
            "นอกจากนี้ อีกหนึ่งเรื่องสำคัญคือ กติกาการใช้งานภายในองค์กร โดยในแบบสำรวจของ Convene พบว่ามี 44% ที่มีนโยบายหรือแนวทางการใช้ AI แล้ว และอีก 35% กำลังอยู่ระหว่างการจัดทำ สำหรับทีมงานที่ยังไม่มีนโยบายดังกล่าว ควรตกลงร่วมกันอย่างน้อย 4 ข้อ ได้แก่:",
            "House rules matter too. In the Convene survey, 44% already have a policy or guidelines on using AI and another 35% are preparing them. A team without a policy should agree on at least these 4 points:",
          )}
        </p>
        <ul>{lines(rules(t))}</ul>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "เพื่อให้ทีมงานสามารถปรับตัวได้อย่างราบรื่นโดยไม่กระทบกับงานหลัก สามารถเริ่มต้นได้ตามลำดับต่อไปนี้:",
            "To help your team adapt smoothly without disturbing its main work, start in this order:",
          )}
        </p>
        <ol>{lines(firstSteps(t))}</ol>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI มีความเหมาะสมกับงานอีเวนต์ในส่วนที่ต้องทำซ้ำ มีข้อมูลต้นทางชัดเจน และมีมนุษย์สามารถตรวจสอบความถูกต้องได้ทันท่วงที ในขณะที่เรื่องความปลอดภัย งบประมาณ ความสัมพันธ์กับลูกค้า และการตัดสินใจแก้ไขปัญหาเฉพาะหน้ายังคงเป็นหน้าที่สำคัญของทีมงานที่มีประสบการณ์",
            "AI suits the parts of event work that are repeated, start from clear information and can be checked by a person in time. Safety, budgets, client relationships and solving problems on the spot remain the job of an experienced team.",
          )}
        </p>
        <p>
          {t(
            "ผู้จัดงานไม่จำเป็นต้องเร่งเปลี่ยนแปลงทุกอย่างในเวลาเดียวกัน เพียงแค่เริ่มต้นจากงานหนึ่งงาน วัดผลลัพธ์ให้เห็นเป็นตัวเลขที่ชัดเจน และวางกติกาการใช้งานภายในทีมให้รัดกุม ก็จะช่วยให้องค์กรได้รับทั้งความรวดเร็วและความน่าเชื่อถือจากลูกค้าไปพร้อมๆ กัน",
            "There is no need to rush and change everything at once. Start with one task, measure the result in clear figures and set firm rules for your team, and your company will gain both speed and your clients’ trust.",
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
