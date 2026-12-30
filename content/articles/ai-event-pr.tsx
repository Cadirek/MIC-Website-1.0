import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { plainLines, sources, stages, type Source, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("สถิติจริง: งานเนื้อหาคือจุดเริ่มต้นของผู้จัดงานส่วนใหญ่", "The figures: content is where most planners start"),
  t(
    "กลยุทธ์การแบ่งงาน: ให้ AI ทำส่วนที่ซ้ำ ให้คนทำส่วนที่เป็นตัวตน",
    "Sharing the work: AI does the repetition, people do the identity",
  ),
  t("ภาพโปรโมตต้องตรงกับสิ่งที่ผู้ร่วมงานจะได้เจอจริง", "Promotional images must match what guests will really see"),
  t("เพลงและเสียง: จุดเสี่ยงด้านลิขสิทธิ์ที่มักพลาดบ่อย", "Music and voices: a copyright risk that is often missed"),
  t("รายการตรวจสอบ 6 ข้อก่อนกดเผยแพร่", "6 checks before you publish"),
  t("บทสรุป", "Conclusion"),
];

const pieces = (t: Say): Stage[] => {
  const ai = t("สิ่งที่ AI ช่วยได้:", "What AI can do:");
  const people = t("สิ่งที่คนต้องทำ:", "What people must do:");
  return [
    [
      t("สารหลักและชื่องาน (Key Message & Event Title):", "Key message and event title:"),
      [
        [ai, t("เสนอทางเลือกและแนวคิดหลายๆ รูปแบบ", "suggest many different options and ideas")],
        [
          people,
          t(
            "คัดเลือกและขัดเกลาถ้อยคำให้ตรงกับตัวตนและภาพลักษณ์ของแบรนด์",
            "choose and polish the wording so that it fits the brand’s identity and image",
          ),
        ],
      ],
    ],
    [
      t("โพสต์โซเชียลและอีเมล (Social Posts & Emails):", "Social posts and emails:"),
      [
        [
          ai,
          t(
            "ช่วยปรับความยาวของข้อความและน้ำเสียงให้เหมาะกับแต่ละช่องทาง",
            "adjust the length and tone of the text for each channel",
          ),
        ],
        [
          people,
          t(
            "ตรวจสอบความถูกต้องของวันที่ สถานที่ ราคา และลิงก์ลงทะเบียน",
            "check that the date, venue, price and registration link are correct",
          ),
        ],
      ],
    ],
    [
      t("ประวัติวิทยากร (Speaker Bio):", "Speaker bios:"),
      [
        [
          ai,
          t("ช่วยย่อและจัดรูปแบบข้อมูลให้มีความยาวเท่ากันทุกคน", "shorten and format the details so every bio is the same length"),
        ],
        [
          people,
          t(
            "ส่งให้วิทยากรตรวจสอบและยืนยันตำแหน่งรวมถึงผลงานจริงก่อนเผยแพร่",
            "send each bio to the speaker to check and confirm their position and real work before it is published",
          ),
        ],
      ],
    ],
    [
      t("ภาพและวิดีโอ (Visuals & Videos):", "Images and videos:"),
      [
        [
          ai,
          t(
            "ช่วยสร้างภาพฉบับร่าง และช่วยตัดขนาดไฟล์ให้เหมาะกับแพลตฟอร์มต่างๆ",
            "make draft images and crop files to suit each platform",
          ),
        ],
        [
          people,
          t(
            "ตรวจสอบลิขสิทธิ์ ใบหน้าบุคคลจริง และเปรียบเทียบความใกล้เคียงกับของจริง",
            "check the copyright and any real people’s faces, and compare the image with the real thing",
          ),
        ],
      ],
    ],
    [
      t("ข่าวหลังจบงาน (Post-Event PR):", "News after the event:"),
      [
        [ai, t("ช่วยถอดเสียงจากงานสัมมนาและสรุปประเด็นสำคัญ", "transcribe the seminar and summarise the main points")],
        [
          people,
          t(
            "คัดเลือกคำพูด (Quotes) ที่เหมาะสม และขออนุญาตจากผู้พูดก่อนนำไปเผยแพร่",
            "choose suitable quotes and ask the speakers’ permission before publishing them",
          ),
        ],
      ],
    ],
  ];
};

const checks = (t: Say) => [
  t(
    "ชื่องาน วันที่ เวลา สถานที่ และราคา ตรงกับเอกสารที่ได้รับการอนุมัติฉบับล่าสุดหรือไม่",
    "Do the event name, date, time, venue and price match the latest approved document?",
  ),
  t(
    "ชื่อ ตำแหน่ง และรูปภาพของวิทยากร ได้รับการยืนยันจากเจ้าตัวเรียบร้อยแล้วหรือไม่",
    "Have the speakers themselves confirmed their name, position and photo?",
  ),
  t(
    "รายละเอียดของแจก ส่วนลด และเงื่อนไขต่างๆ สามารถทำได้จริงตามที่เขียนไว้หรือไม่",
    "Can the giveaways, discounts and conditions really be delivered as written?",
  ),
  t(
    "ภาพประกอบ เพลงประกอบ และแบบอักษร (Fonts) มีสิทธิ์การใช้งานเชิงพาณิชย์ถูกต้องหรือไม่",
    "Do you have the right to use the images, music and fonts commercially?",
  ),
  t(
    "ภาพที่สร้างขึ้นด้วย AI มีคำกำกับชัดเจนในจุดที่อาจทำให้ผู้ชมเกิดความเข้าใจผิดหรือไม่",
    "Are AI-generated images clearly labelled wherever they could mislead the viewer?",
  ),
  t(
    "มีการระบุชื่อผู้อนุมัติเนื้อหา และเตรียมช่องทางแก้ไขไว้พร้อมหากข้อมูลมีการเปลี่ยนแปลงหรือไม่",
    "Is the person who approved the content named, and is there a way to correct it if something changes?",
  ),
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
    "Swoogo, Where AI Actually Helps in Event Marketing and Where It Hurts",
    "https://swoogo.events/blog/ai-event-marketing/",
  ],
  [
    t(
      "BBC Scotland เผยแพร่ผ่าน RNZ, How did the viral Willy Wonka experience go so wrong?",
      "BBC Scotland, published by RNZ, How did the viral Willy Wonka experience go so wrong?",
    ),
    "https://www.rnz.co.nz/news/world/510686/how-did-the-viral-willy-wonka-experience-go-so-wrong",
    t("(2567)", "(2024)"),
  ],
  [
    t(
      "โพสต์ทูเดย์, เตือน ใช้ AI แปลงเพลง เปลี่ยนเสียง-รีมิกซ์ใหม่ อาจละเมิดลิขสิทธิ์",
      "Post Today, Warning: using AI to change voices or remix songs may infringe copyright (in Thai)",
    ),
    "https://www.posttoday.com/general-news/746865",
  ],
  [
    "Goodwin, EU AI Act Transparency Obligations Are Now in Force",
    "https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force",
    t("(2569)", "(2026)"),
  ],
];

export default function AiEventPr({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในงานอีเวนต์หนึ่งงาน ทีมการตลาดและประชาสัมพันธ์จำเป็นต้องผลิตเนื้อหาจำนวนมากกว่าที่หลายคนคาดคิด ตั้งแต่หน้าเว็บไซต์ลงทะเบียน โพสต์โปรโมตก่อนวันงาน ประวัติวิทยากร อีเมลแจ้งเตือน ป้ายบอกทางหน้างาน ไปจนถึงข่าวประชาสัมพันธ์หลังจบงาน ซึ่งเนื้อหาส่วนใหญ่มักสื่อสารเรื่องเดียวกันแต่ต้องปรับรูปแบบให้เหมาะสมกับแต่ละช่องทาง เทคโนโลยีปัญญาประดิษฐ์ (AI) จึงเข้ามาช่วยประหยัดเวลาและลดภาระงานของทีมได้อย่างมาก",
            "For a single event, the marketing and PR team has to produce more content than many people expect: the registration page, posts before the day, speaker bios, reminder emails, signs at the venue and the press release afterwards. Most of it says the same thing but has to be reshaped for each channel. Artificial intelligence (AI) can therefore save the team a great deal of time and work.",
          )}
        </p>
        <p>
          {t(
            "อย่างไรก็ตาม ความเสี่ยงที่มักตามมาคือ “เนื้อหาที่ผลิตได้เร็วขึ้น ก็อาจเกิดความผิดพลาดได้เร็วขึ้นด้วยเช่นกัน” ในบทความนี้ เราจะพาไปทำความเข้าใจว่าควรให้ AI เข้ามาช่วยในส่วนใด มีขั้นตอนการตรวจสอบอย่างไรก่อนกดเผยแพร่ และมีประเด็นทางกฎหมายใดบ้างที่ฝ่ายการตลาดจำเป็นต้องรู้",
            "The risk that often follows is that “content made faster can also go wrong faster”. This article explains where AI should help, how to check the work before you publish, and which legal points a marketing team needs to know.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "จากการสำรวจของ Convene พบว่าในกลุ่มผู้จัดงานที่ใช้งาน AI มีถึง 73% ที่นำไปใช้ในการเขียนข้อความการตลาด ขณะที่ข้อมูลจาก Forrester ระบุว่า 39% ขององค์กรที่จัดงานแบบ B2B ใช้ AI เพื่อสร้างหน้าเว็บไซต์และอีเมล และอีก 21% ใช้นำเนื้อหากลับมาใช้ใหม่หลังจบงาน (Content Repurposing) ซึ่งตัวเลขหลังนี้ถือเป็นโอกาสที่น่าสนใจมาก เพราะวิดีโอบันทึกและบทสนทนาดีๆ ที่เกิดขึ้นในงานมักถูกเก็บไว้เฉยๆ โดยไม่ได้นำมาต่อยอด",
            "A Convene survey found that 73% of the planners who use AI use it to write marketing copy. Forrester’s data shows that 39% of organisations running B2B events use AI to build web pages and emails, and 21% use it to repurpose content after the event. That last figure points to a real opportunity, because the recordings and good conversations from an event are often stored away and never used again.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "Swoogo ผู้ให้บริการระบบจัดงานอีเวนต์ได้ให้คำแนะนำไว้อย่างชัดเจนว่า AI จะคุ้มค่าที่สุดเมื่อมีปริมาณงานมากและมีข้อมูลต้นทางอยู่แล้ว เช่น การนำข้อมูลจากแบบฟอร์มมาช่วยเรียบเรียงประวัติวิทยากรจำนวน 50 คน แต่ไม่เหมาะกับการปล่อยให้คิดสารหลัก (Key Message) ของแบรนด์จากศูนย์ โดยสามารถแบ่งหน้าที่การทำงานในแต่ละชิ้นงานได้ดังนี้:",
            "Swoogo, an event platform provider, gives clear advice: AI is most worthwhile when there is a lot of work and the source information already exists, such as turning intake forms into bios for 50 speakers. It is not suited to thinking up a brand’s key message from nothing. The work on each piece can be shared like this:",
          )}
        </p>
        <ol>{stages(pieces(t))}</ol>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "กรณีศึกษาที่ชัดเจนที่สุดคือเหตุการณ์งานสำหรับครอบครัวธีมโรงงานช็อกโกแลตในเมืองกลาสโกว์เมื่อปี 2567 ซึ่งนำภาพที่สร้างด้วย AI มาขึ้นโปรโมตบนเว็บไซต์เป็นดินแดนขนมหวานสุดอลังการ แต่สถานที่จริงกลับเป็นเพียงโกดังที่ตกแต่งไว้เพียงไม่กี่จุด ส่งผลให้งานจบลงด้วยการยกเลิก คำขอคืนเงิน และภาพเปรียบเทียบที่ถูกพูดถึงไปทั่วโลก จนผู้จัดต้องประกาศระงับการจัดงานในระยะนี้",
            "The clearest case is a family event in Glasgow in 2024 with a chocolate factory theme. Its website used AI-generated images of a spectacular land of sweets, but the real venue was only a warehouse with a few decorations. It ended in cancellation, refund requests and comparison pictures talked about around the world, and the organiser announced that it would hold no more events for the foreseeable future.",
          )}
        </p>
        <p>
          {t(
            "ในประเทศไทย พระราชบัญญัติคุ้มครองผู้บริโภค มีข้อห้ามชัดเจนเกี่ยวกับการโฆษณาด้วยข้อความที่เป็นเท็จหรือเกินความจริง ซึ่งคำว่า “ข้อความ” ในทางกฎหมายนั้นหมายรวมถึงภาพด้วย ดังนั้น หากองค์กรจำเป็นต้องใช้ภาพแนวคิดที่สร้างจาก AI เพื่อโปรโมตก่อนวันงาน ควรเขียนระบุกำกับให้ผู้บริโภคเห็นอย่างชัดเจน และรีบเปลี่ยนเป็นภาพถ่ายสถานที่จริงทันทีที่มีพร้อม",
            "In Thailand, the Consumer Protection Act clearly forbids advertising with statements that are false or exaggerated, and in law a “statement” includes images. If you need to use AI concept images to promote an event before the day, label them where consumers can clearly see it, and replace them with photos of the real venue as soon as you have them.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "กรมทรัพย์สินทางปัญญาได้ออกคำเตือนไว้อย่างชัดเจนว่า การนำเพลงที่มีลิขสิทธิ์มาให้ AI ช่วยเปลี่ยนเสียงร้อง นำมารีมิกซ์ หรือสร้างเป็นเพลงใหม่ที่ยังคงสาระสำคัญของเพลงเดิม แล้วนำไปเผยแพร่ อาจเข้าข่ายเป็นการละเมิดลิขสิทธิ์ได้ (โดยจะพิจารณาเป็นรายกรณี) ดังนั้น วิดีโอโปรโมตงานอีเวนต์จึงควรเลือกใช้เพลงที่มีใบอนุญาตใช้งานอย่างชัดเจน และไม่ควรนำ AI มาเลียนแบบเสียงของศิลปินหรือผู้บริหารโดยไม่ได้รับอนุญาตเป็นอันขาด",
            "Thailand’s Department of Intellectual Property has given a clear warning: using AI to change the vocals of a copyrighted song, remix it, or make a new song that keeps the essence of the original, and then publishing it, may infringe copyright (each case is judged on its own). Promotional videos should therefore use music with a clear licence, and you should never use AI to imitate the voice of an artist or executive without permission.",
          )}
        </p>
        <p>
          {t(
            "นอกจากนี้ สำหรับงานอีเวนต์ที่ต้องสื่อสารกับกลุ่มเป้าหมายในสหภาพยุโรป กฎหมายเรื่องความโปร่งใสของ AI (EU AI Act) ที่มีผลบังคับใช้ตั้งแต่วันที่ 2 สิงหาคม 2569 กำหนดให้ผู้ที่ใช้ภาพ เสียง หรือวิดีโอปลอมเสมือนจริงของบุคคล สถานที่ หรือเหตุการณ์ ต้องเปิดเผยให้ผู้รับสารทราบว่าสร้างหรือดัดแปลงด้วย AI แม้งานที่จัดในประเทศไทยสำหรับคนไทยโดยทั่วไปจะไม่อยู่ภายใต้ข้อบังคับนี้ แต่การบอกผู้ชมตรงๆ ก็เป็นแนวทางที่ดีในการรักษาความน่าเชื่อถือในระยะยาว",
            "For events that speak to an audience in the European Union, the AI transparency rules (EU AI Act) in force since 2 August 2026 require anyone who uses realistic fake images, audio or video of people, places or events to tell the audience that they were made or altered with AI. Events held in Thailand for Thai people are generally not covered, but telling your audience plainly is still a good way to keep their trust in the long run.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อป้องกันข้อผิดพลาดด้านข้อมูลและกฎหมาย ทีมประชาสัมพันธ์ควรตรวจสอบให้ครบทั้ง 6 ข้อต่อไปนี้ทุกครั้งก่อนโพสต์:",
            "To avoid factual and legal mistakes, the PR team should go through all 6 of these checks every time before posting:",
          )}
        </p>
        <ol>{plainLines(checks(t))}</ol>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI ช่วยให้ทีมงานขนาดเล็กสามารถผลิตเนื้อหาประชาสัมพันธ์งานอีเวนต์ได้อย่างครบถ้วนในทุกช่องทาง อย่างไรก็ตาม ความน่าเชื่อถือของแบรนด์ยังคงมาจากข้อเท็จจริงที่ถูกต้องและภาพลักษณ์ที่ตรงกับความเป็นจริง ดังนั้น เวลาที่ทีมงานประหยัดได้จากการใช้ AI ช่วยเขียน จึงควรแบ่งส่วนหนึ่งไปใช้ในขั้นตอนการตรวจสอบความถูกต้องเสมอ",
            "AI lets a small team produce complete event publicity for every channel. A brand’s credibility, however, still comes from correct facts and an image that matches reality. Part of the time saved by writing with AI should always go into checking that the content is right.",
          )}
        </p>
        <p>
          {t(
            "ก่อนที่จะตัดสินใจนำภาพหรือข้อความใดๆ ออกไปเผยแพร่ ให้ลองตั้งคำถามกับตัวเองสั้นๆ ว่า “หากผู้ซื้อบัตรถือภาพนี้มาเปรียบเทียบกับหน้างานจริง เราจะยังคงมั่นใจในงานของเราหรือไม่”",
            "Before you publish any image or text, ask yourself one short question: “If a ticket buyer held this picture up against the real event, would we still be confident in our work?”",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            {sources(references(t))}
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองผู้บริโภค พ.ศ. 2522 และที่แก้ไขเพิ่มเติม",
                "Consumer Protection Act B.E. 2522 (1979) and its amendments, Thailand",
              )}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
