import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, stages, type Item, type Source, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ตัวอย่างความสำเร็จจากหน้างานจริง", "What worked at real events"),
  t("เริ่มต้นจาก “โจทย์ธุรกิจ” ไม่ใช่จาก “เทคโนโลยี”", "Start from the “business goal”, not the “technology”"),
  t("คำนวณคิวและทดสอบระบบก่อนจองพื้นที่", "Work out the queue and test the system before you book the space"),
  t(
    "ใบหน้าของผู้ร่วมงานไม่ใช่ทรัพย์สินของแบรนด์ (PDPA & Biometrics)",
    "Guests’ faces do not belong to the brand (PDPA and biometrics)",
  ),
  t("บทสรุป", "Conclusion"),
];

const brands = (t: Say): Item[] => [
  [
    "Coke AI Studio (Coca-Cola):",
    t(
      "เปิดโอกาสให้ผู้ร่วมเทศกาลดนตรีตอบคำถามสั้นๆ จากนั้น AI จะช่วยสร้างชื่อวง เพลง และภาพประกอบให้โดยเฉพาะ ก่อนที่ผู้ร่วมงานจะเข้าไปแสดงหน้าฉากสีเขียว (Green Screen) และได้รับวิดีโอความยาว 35 วินาทีกลับบ้านไปแชร์ต่อ ทีมผู้สร้างระบุว่าบทเรียนที่สำคัญที่สุดคือ “การป้องกัน” โดยต้องเลือกใช้วัตถุดิบที่มีลิขสิทธิ์ถูกต้อง และให้ทั้งระบบ AI รวมถึงมนุษย์คอยตรวจสอบผลงานไม่ให้มีความคล้ายคลึงกับศิลปินที่มีตัวตนอยู่จริง",
      "music festival guests answered a few short questions, and AI created a band name, a song and artwork just for them. They then performed in front of a green screen and took home a 35-second video to share. The team behind it said the most important lesson was “protection”: use properly licensed source material, and have both AI and people check that no result looks or sounds like a real artist.",
    ),
  ],
  [
    t("Experience Kissimmee (หน่วยงานท่องเที่ยวจากสหรัฐฯ):", "Experience Kissimmee (a US tourism body):"),
    t(
      "ได้จัดตั้งบูธภาพ AI ในโซนแฟนอเมริกันฟุตบอลที่กรุงลอนดอน เพื่อแปลงโฉมแฟนกีฬาให้กลายเป็นนักกีฬาอเมริกันฟุตบอลสุดเท่ ซึ่งสามารถสร้างภาพได้มากกว่า 400 ภาพ และเก็บรายชื่อติดต่อใหม่ได้กว่า 210 ราย โดยแบบฟอร์มลงทะเบียนสอบถามเพียงชื่อ อีเมล และช่องเลือกรับข่าวสารเท่านั้น (หมายเหตุ: ตัวเลขชุดนี้รายงานโดยเอเจนซี่ผู้จัดทำ)",
      "it set up an AI photo booth in an American football fan zone in London that turned fans into stylish American football players. The booth made more than 400 images and collected over 210 new contacts. The form asked only for a name, an email address and a tick box to receive news. (Note: these figures were reported by the agency that ran it.)",
    ),
  ],
];

const goals = (t: Say): Stage[] => {
  const format = t("รูปแบบที่เหมาะ:", "What suits it:");
  const figure = t("ตัวเลขที่ควรดู:", "What to measure:");
  return [
    [
      t("เป้าหมาย: ให้คนรู้จักแบรนด์ (Brand Awareness)", "Goal: brand awareness"),
      [
        [format, t("ภาพหรือวิดีโอเฉพาะตัวที่ดึงดูดให้อยากแชร์", "a personal image or video that people want to share")],
        [figure, t("จำนวนผลงานที่สร้างขึ้นและยอดการแชร์จริง", "how many pieces were made and how many were really shared")],
      ],
    ],
    [
      t("เป้าหมาย: ให้เข้าใจสินค้า (Product Education)", "Goal: product education"),
      [
        [
          format,
          t("ผู้ช่วยแนะนำสินค้าแบบถาม-ตอบ (Interactive AI)", "a question-and-answer product assistant (interactive AI)"),
        ],
        [figure, t("จำนวนคนที่เข้ามาทดลองและคำถามที่ผู้คนสนใจ", "how many people tried it and which questions they asked")],
      ],
    ],
    [
      t("เป้าหมาย: หาผู้สนใจซื้อ (Lead Generation)", "Goal: finding buyers (lead generation)"),
      [
        [format, t("แบบทดสอบที่ให้คำแนะนำเฉพาะบุคคล", "a quiz that gives personal advice")],
        [
          figure,
          t("จำนวนรายชื่อที่ยินยอมให้ติดต่อและนัดหมายต่อเนื่อง", "how many people agreed to be contacted and booked a follow-up"),
        ],
      ],
    ],
    [
      t("เป้าหมาย: ขอบคุณลูกค้าเดิม (Customer Loyalty)", "Goal: thanking existing customers (customer loyalty)"),
      [
        [format, t("ของที่ระลึกที่ออกแบบเฉพาะตัวสำหรับลูกค้าแต่ละคน", "a souvenir designed individually for each customer")],
        [figure, t("คะแนนความพึงพอใจและอัตราการกลับมาใช้บริการ", "satisfaction scores and how many customers come back")],
      ],
    ],
  ];
};

const readiness = (t: Say): Item[] => [
  [
    t("ทดสอบหน้างานจริง:", "Test at the real venue:"),
    t(
      "ทดสอบการทำงานของระบบด้วยสัญญาณอินเทอร์เน็ตของสถานที่จัดงานจริง ไม่ใช่ทดสอบแค่ด้วยอินเทอร์เน็ตของสำนักงาน",
      "try the system on the venue’s own internet connection, not just the one in your office.",
    ),
  ],
  [
    t("มีแผนสำรอง:", "Have a backup plan:"),
    t(
      "จัดเตรียมผลงานสำเร็จรูปหรือกิจกรรมสำรองไว้ทันทีหากระบบทำงานช้าหรือขัดข้อง",
      "prepare ready-made pieces or another activity to use at once if the system slows down or fails.",
    ),
  ],
  [
    t("คัดกรองเนื้อหา:", "Screen the content:"),
    t(
      "จำกัดคำต้องห้ามที่ผู้ร่วมงานสามารถพิมพ์ได้ และให้เจ้าหน้าที่ตรวจสอบภาพก่อนนำไปขึ้นแสดงบนจอใหญ่",
      "block forbidden words that guests might type, and have staff check images before they go up on the big screen.",
    ),
  ],
  [
    t("ทดสอบความครอบคลุม:", "Test that it works for everyone:"),
    t(
      "ทดสอบระบบกับผู้คนหลากหลายวัย หลากหลายสีผิว ผู้ที่สวมแว่นตา และผู้ที่คลุมศีรษะ เพื่อให้ผลงานที่ออกมาเคารพและดูดีสำหรับทุกคน",
      "test with people of different ages and skin tones, people who wear glasses and people who cover their heads, so the results are respectful and look good for everyone.",
    ),
  ],
];

const rulings = (t: Say): Item[] => [
  [
    t("กรณีต่างประเทศ:", "Abroad:"),
    t(
      "หน่วยงานคุ้มครองข้อมูลส่วนบุคคลของประเทศสเปนได้สั่งปรับผู้จัดงาน Mobile World Congress เป็นเงินสูงถึง 200,000 ยูโร เนื่องจากประเมินผลกระทบของระบบสแกนใบหน้าเข้างานในปี 2021 ได้ไม่เพียงพอ แม้การสแกนดังกล่าวจะมีช่องทางเลือกอื่นให้ผู้ร่วมงานก็ตาม",
      "Spain’s data protection authority fined the organiser of Mobile World Congress 200,000 euros for not properly assessing the impact of its face-scan entry system in 2021, even though guests had another way to get in.",
    ),
  ],
  [
    t("กรณีในประเทศไทย:", "In Thailand:"),
    t(
      "เมื่อเดือนพฤศจิกายน 2568 สำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) ได้มีคำสั่งระงับการสแกนม่านตาแลกเหรียญดิจิทัลและสั่งให้ลบข้อมูลจำนวน 1.2 ล้านราย โดยพิจารณาว่าการมอบสิ่งตอบแทนเพื่อแลกกับความยินยอมทำให้ความยินยอมนั้นไม่เป็นอิสระ ดังนั้น แบรนด์ที่จัดกิจกรรมแจกของรางวัลแลกกับข้อมูลจึงต้องออกแบบขั้นตอนให้รอบคอบที่สุด",
      "in November 2025 the Personal Data Protection Committee office (PDPC) ordered a stop to iris scans given in exchange for digital coins, and the deletion of the data of 1.2 million people. It found that offering something in return for consent means the consent is not freely given. Brands that give prizes in exchange for data must therefore design the process with great care.",
    ),
  ],
];

const practice = (t: Say): Item[] => [
  [
    t("แจ้งวัตถุประสงค์ให้ชัดเจน:", "State the purpose clearly:"),
    t(
      "บอกให้ผู้ร่วมงานทราบก่อนถ่ายภาพว่านำภาพไปใช้ทำอะไร เก็บไว้นานเท่าไร และส่งต่อให้ใครบ้าง",
      "before taking a photo, tell guests what it will be used for, how long it will be kept and who will receive it.",
    ),
  ],
  [
    t("แยกความยินยอม:", "Ask for each consent separately:"),
    t(
      "แยกช่องยินยอมรับข่าวสารการตลาดและช่องยินยอมให้แบรนด์นำภาพไปใช้ประชาสัมพันธ์ ออกจากเงื่อนไขการเข้าร่วมกิจกรรม",
      "keep consent to receive marketing news, and consent for the brand to use the image in publicity, apart from the conditions for taking part.",
    ),
  ],
  [
    t("มีทางเลือกอื่น:", "Offer another option:"),
    t(
      "จัดเตรียมกิจกรรมทางเลือกที่ไม่จำเป็นต้องใช้ภาพถ่ายใบหน้าไว้รองรับ",
      "have an activity ready that does not need a photo of the guest’s face.",
    ),
  ],
  [
    t("คุ้มครองผู้เยาว์:", "Protect minors:"),
    t(
      "กรณีผู้ร่วมกิจกรรมเป็นเด็ก ต้องให้ผู้ปกครองเป็นผู้ให้ความยินยอมแทน และดำเนินการลบภาพออกจากระบบตามกำหนดเวลาที่แจ้งไว้เสมอ",
      "when a child takes part, a parent or guardian must give consent for them, and the images must always be deleted from the system by the date you gave.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    "Event Marketer, The Coke AI Studio is Blazing a Trail for Personalized Engagement",
    "https://www.eventmarketer.com/article/coke-ai-studio-personalized-engagement/",
  ],
  [
    "Social Jungle, AI-Powered Fan Engagement at London NFL Event",
    "https://social-jungle.squarespace.com/projects/experience-kissimmee-ai-photo-booth-brand-activation-london-nfl",
    t("(2567)", "(2024)"),
  ],
  [
    "TechCrunch, MWC’s organizer slapped with GDPR fine over biometrics ID checks",
    "https://techcrunch.com/2023/05/08/gsma-mwc-aedp-gdpr-dpia-fine/",
    t("(2566)", "(2023)"),
  ],
  [
    t(
      "Brand Buffet, World สแกนม่านตาแลกคริปโต ผิดหลัก PDPC สั่งลบข้อมูล 1.2 ล้านราย",
      "Brand Buffet, World’s iris scans for crypto break the rules: PDPC orders data of 1.2 million people deleted (in Thai)",
    ),
    "https://www.brandbuffet.in.th/2025/11/world-iris-scanning-violates-pdpc-regulations-leading-to-the-deletion-of-data-1-2-million-users/",
    t("(2568)", "(2025)"),
  ],
];

export default function AiBrandActivation({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่การจัดกิจกรรมทางการตลาดแข่งขันกันอย่างดุเดือด แม้บูธถ่ายภาพ เกมชิงรางวัล และของแจกจะยังคงสามารถดึงดูดผู้คนได้อยู่ แต่หลายงานก็เริ่มมีรูปแบบที่ดูคล้ายคลึงกันจนขาดความโดดเด่น เทคโนโลยี Generative AI จึงเข้ามาเปิดทางเลือกใหม่ที่ช่วยให้ผู้ร่วมงานแต่ละคนได้รับผลงานที่เป็นเอกลักษณ์เฉพาะตัว เช่น ภาพถ่าย เพลง หรือวิดีโอที่ไม่ซ้ำกับใครภายในเวลาไม่กี่นาที จนกลายเป็นสิ่งที่พวกเขาอยากแชร์และส่งต่อบนโลกออนไลน์",
            "Marketing events compete fiercely in the digital age. Photo booths, prize games and giveaways still draw people, but many events now look so alike that none stands out. Generative AI opens up a new option: within minutes, each guest can have something that is theirs alone, such as a photo, a song or a video unlike anyone else’s, and that they want to share online.",
          )}
        </p>
        <p>
          {t(
            "อย่างไรก็ตาม ความแปลกใหม่เพียงอย่างเดียวมักอยู่ได้ไม่นาน ในบทความนี้ เราจะพาไปศึกษาตัวอย่างความสำเร็จจากแบรนด์จริง แนวทางการวางแผนให้กิจกรรมตอบโจทย์ธุรกิจอย่างคุ้มค่า รวมถึงข้อควรระวังในการดูแลข้อมูลภาพใบหน้าของผู้ร่วมงานให้ถูกต้องตามกฎหมาย",
            "Novelty alone, however, rarely lasts. This article looks at real brands that succeeded, how to plan an activity that serves the business and is worth the cost, and how to handle images of guests’ faces within the law.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "การศึกษาจากแคมเปญที่ประสบความสำเร็จช่วยให้องค์กรเห็นองค์ประกอบสำคัญที่ทำให้ผู้ร่วมงานประทับใจ:",
            "Successful campaigns show what it takes to impress guests:",
          )}
        </p>
        <ul>{lines(brands(t))}</ul>
        <p>
          {t(
            "ทั้งสองตัวอย่างนี้มีจุดร่วมสำคัญที่เหมือนกัน คือ ผู้ร่วมงานได้เป็นตัวเอก ขั้นตอนการร่วมสนุกสั้นกระชับ ได้รับผลงานทันที และแบรนด์ถูกสอดแทรกอยู่ในเรื่องราวได้อย่างเป็นธรรมชาติ",
            "The two have important things in common: the guest is the star, taking part is quick, the result is ready at once, and the brand fits naturally into the story.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "ก่อนที่จะตัดสินใจเลือกเครื่องมือ AI ทีมงานควรเขียนสรุปให้ได้ภายในประโยคเดียวก่อนว่า “หลังจบกิจกรรมนี้ เราอยากให้ผู้ร่วมงานจดจำอะไร หรือทำอะไรต่อ” จากนั้นจึงเลือกรูปแบบกิจกรรมและตัวชี้วัดให้ตรงเป้าหมาย ดังนี้:",
            "Before choosing an AI tool, the team should be able to answer in one sentence: “After this activity, what do we want guests to remember or do next?” Then choose the format and the measures that fit the goal:",
          )}
        </p>
        <ol>{stages(goals(t))}</ol>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "กิจกรรมที่ออกแบบมาอย่างดีอาจกลายเป็นประสบการณ์ที่แย่ได้หากเกิดคิวยาวจนผู้ร่วมงานหงุดหงิด ตัวอย่างสมมติ: หากกิจกรรมใช้เวลากลุ่มละ 3 นาที และเปิดให้บริการ 5 ชั่วโมง เท่ากับว่า 1 บูธจะสามารถรองรับได้ไม่เกิน 100 กลุ่ม ดังนั้น หากคาดการณ์ว่าจะมีผู้ร่วมงาน 250 กลุ่ม องค์กรจำเป็นต้องจัดเตรียมจุดให้บริการอย่างน้อย 3 จุด หรือแยกขั้นตอนให้ผู้ร่วมงานกรอกข้อมูลและเลือกแบบผ่านโทรศัพท์มือถือได้ระหว่างรอคิว",
            "A well-designed activity can turn into a bad experience if the queue is long enough to annoy guests. A made-up example: if the activity takes 3 minutes per group and runs for 5 hours, 1 booth can serve no more than 100 groups. If you expect 250 groups, you need at least 3 service points, or you can split the steps so that guests fill in their details and choose a design on their phones while they wait.",
          )}
        </p>
        <p>
          {t(
            "นอกจากนี้ ทีมงานควรเตรียมความพร้อมด้านเทคนิคเพิ่มเติมอีก 4 ข้อ ได้แก่:",
            "The team should also prepare these 4 technical points:",
          )}
        </p>
        <ul>{lines(readiness(t))}</ul>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "ภาพถ่ายที่นำมาแปลงเป็นตัวละครด้วย AI ถือเป็นข้อมูลส่วนบุคคล และหากระบบมีการสร้างโครงสร้างข้อมูลใบหน้าเพื่อใช้ระบุตัวบุคคล จะจัดเป็น “ข้อมูลชีวภาพ” ซึ่งกฎหมาย PDPA ให้ความคุ้มครองอย่างเข้มงวดและโดยหลักแล้วต้องได้รับความยินยอมโดยชัดแจ้ง มี 2 กรณีศึกษาสำคัญที่ผู้จัดงานควรทราบ:",
            "A photo that AI turns into a character is personal data. If the system builds a data model of the face to identify the person, that is “biometric data”, which the PDPA protects strictly and which, as a rule, needs explicit consent. Event organisers should know these 2 important cases:",
          )}
        </p>
        <ul>{lines(rulings(t))}</ul>
        <p>{t("แนวทางปฏิบัติที่ปลอดภัยสำหรับผู้จัดงาน ได้แก่:", "Safe practice for event organisers:")}</p>
        <ul>{lines(practice(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เทคโนโลยี Generative AI ช่วยเปลี่ยนกิจกรรมทางการตลาดของแบรนด์ให้กลายเป็นเรื่องราวเฉพาะตัวของผู้ร่วมงานแต่ละคนได้ดียิ่งขึ้น อย่างไรก็ตาม ผู้ร่วมงานจะจดจำแบรนด์ได้จริงก็ต่อเมื่อประสบการณ์นั้นเชื่อมโยงกับสิ่งที่แบรนด์ต้องการสื่อสาร ไม่ใช่เพราะความล้ำสมัยของเทคโนโลยีเพียงอย่างเดียว",
            "Generative AI makes it easier to turn a brand’s marketing activity into a personal story for each guest. But guests will only truly remember the brand if the experience connects with what the brand wants to say, not just because the technology is new.",
          )}
        </p>
        <p>
          {t(
            "กิจกรรม Brand Activation ที่ดีควรตอบคำถามสำคัญ 3 ข้อให้ได้ชัดเจน นั่นคือ ผู้ร่วมงานได้อะไรกลับไป แบรนด์ได้เรียนรู้อะไร และทุกคนรู้สึกสบายใจกับการใช้ข้อมูลส่วนตัวของตนเองหรือไม่",
            "A good brand activation gives clear answers to 3 important questions: what did guests take away, what did the brand learn, and was everyone comfortable with how their personal data was used?",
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
