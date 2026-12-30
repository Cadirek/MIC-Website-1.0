import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, stages, type Item, type Source, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ชวนให้ตรงคน ดีกว่าชวนให้มาก", "Invite the right people, not the most people"),
  t("ทุกช่องที่ถามเพิ่ม ทำให้คนกดออกจากหน้าลงทะเบียน", "Every extra question makes people leave the registration page"),
  t("ตัวอย่างสมมติ: การคาดการณ์จำนวนคนที่จะมางานจริง", "A made-up example: forecasting how many people will really come"),
  t("4 จังหวะการดูแลติดตามจนถึงประตูงาน", "4 moments to follow up, right to the event door"),
  t("วัดผลให้รู้จริงว่า AI ช่วยเพิ่มคนมางานได้หรือไม่", "Measure whether AI really brings more people"),
  t("บทสรุป", "Conclusion"),
];

const groups = (t: Say): Stage[] => {
  const why = t("เหตุผลที่จะมา:", "Why they come:");
  const stress = t("ข้อความที่ควรเน้น:", "What to stress:");
  return [
    [
      t("ลูกค้าปัจจุบัน:", "Current customers:"),
      [
        [
          why,
          t(
            "ต้องการอัปเดตสินค้าหรือบริการใหม่ และต้องการพบปะทีมงานที่คุ้นเคย",
            "to hear about new products or services and to meet the team they know",
          ),
        ],
        [
          stress,
          t(
            "ช่วงเวลาพิเศษสำหรับลูกค้าเดิม และรายชื่อบุคคลสำคัญที่พวกเขาจะได้พูดคุยด้วย",
            "a special session for existing customers and the key people they will be able to talk to",
          ),
        ],
      ],
    ],
    [
      t("ผู้สนใจใหม่:", "New prospects:"),
      [
        [
          why,
          t(
            "ต้องการเปรียบเทียบข้อมูลและทดลองใช้งานก่อนตัดสินใจซื้อ",
            "to compare information and try the product before deciding to buy",
          ),
        ],
        [
          stress,
          t(
            "สิ่งที่จะได้ทดลองจริงในงาน และคำถามสำคัญที่จะได้รับคำตอบกลับไป",
            "what they can really try at the event and the important questions that will be answered",
          ),
        ],
      ],
    ],
    [
      t("สื่อมวลชนและผู้สร้างเนื้อหา (Content Creator):", "Media and content creators:"),
      [
        [
          why,
          t("ต้องการเรื่องราวที่น่าสนใจและภาพถ่ายที่สวยงามไปนำเสนอ", "to find an interesting story and good pictures to share"),
        ],
        [
          stress,
          t(
            "จุดถ่ายภาพไฮไลต์ และช่วงเวลาที่สะดวกในการสัมภาษณ์ผู้บริหาร",
            "the best photo spots and convenient times to interview executives",
          ),
        ],
      ],
    ],
    [
      t("พันธมิตรธุรกิจ:", "Business partners:"),
      [
        [why, t("ต้องการพบปะและสร้างเครือข่ายกับผู้ที่มีอำนาจตัดสินใจ", "to meet and build a network with decision-makers")],
        [
          stress,
          t(
            "รายชื่อหัวข้อการบรรยาย และช่องทางในการนัดหมายพูดคุยล่วงหน้า",
            "the list of talks and how to book a meeting in advance",
          ),
        ],
      ],
    ],
  ];
};

/* The turnout example. The last row adds up the three above it. */
const turnout = (t: Say) => {
  const people = (n: number) => t(`${n} คน`, `${n}`);
  return [
    { group: t("แขกที่เชิญโดยตรง", "Guests invited directly"), signed: people(100), rate: "70%", came: people(70) },
    { group: t("ลูกค้าปัจจุบัน", "Current customers"), signed: people(200), rate: "80%", came: people(160) },
    { group: t("สมัครผ่านโฆษณา", "Signed up through ads"), signed: people(200), rate: "45%", came: people(90) },
    { group: t("รวมทั้งหมด", "Total"), signed: people(500), rate: "64%", came: people(320), total: true },
  ];
};

const moments = (t: Say): Item[] => [
  [
    t("หลังลงทะเบียนทันที:", "Right after registration:"),
    t(
      "ส่งข้อความยืนยันสิทธิ์ พร้อมปุ่มกดเพิ่มลงในปฏิทิน (Add to Calendar) และรายละเอียดวิธีการเดินทาง",
      "send a confirmation with an Add to Calendar button and directions to the venue.",
    ),
  ],
  [
    t("7 วันก่อนวันงาน:", "7 days before the event:"),
    t(
      "ส่งข้อมูลที่ตรงกับความสนใจของแต่ละกลุ่ม เช่น หัวข้อบรรยายหรือช่วงกิจกรรมพิเศษที่ไม่ควรพลาด",
      "send each group what interests them, such as the talks or special activities they should not miss.",
    ),
  ],
  [
    t("2 วันก่อนวันงาน:", "2 days before the event:"),
    t(
      "ส่งข้อความเพื่อให้ยืนยันว่าจะเดินทางมาร่วมงานจริงหรือขอสละสิทธิ์ เพื่อให้ทีมงานสามารถเรียกผู้สมัครในรายชื่อสำรอง (Waiting List) เข้ามาแทนที่ได้ทัน",
      "ask people to confirm that they are coming or give up their place, so the team has time to call people on the waiting list.",
    ),
  ],
  [
    t("เช้าวันงาน:", "The morning of the event:"),
    t(
      "ส่งแผนที่ จุดจอดรถ และคิวอาร์โค้ดสำหรับสแกนเข้างานรวมไว้ในข้อความเดียวเพื่อความสะดวกสูงสุด",
      "send the map, the parking details and the entry QR code together in one message, to make it as easy as possible.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    t(
      "Marketeer, EventTech.ai ผู้เปลี่ยนงานอีเวนต์ให้ขับเคลื่อนด้วย Data",
      "Marketeer, EventTech.ai, the company turning events into data-driven work (in Thai)",
    ),
    "https://marketeeronline.co/archives/445171",
    t("(2568)", "(2025)"),
  ],
  [
    "Swoogo, Where AI Actually Helps in Event Marketing and Where It Hurts",
    "https://swoogo.events/blog/ai-event-marketing/",
  ],
];

export default function AiAttendance({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const signedUp = t("ยอดลงทะเบียน", "Registered");
  const pastRate = t("อัตราที่เคยมาจริง", "Past show-up rate");
  const expected = t("คาดการณ์ว่ามาจริง", "Expected to come");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              ในงานอีเวนต์ ยอดลงทะเบียนที่สูงไม่ได้แปลว่าจะมีผู้เข้าร่วมงานจริงในจำนวนที่เท่ากัน โดยเฉพาะงานที่เปิดให้เข้าร่วมฟรี
              ทำให้ผู้จัดงานต้องตกอยู่ในภาวะกลืนไม่เข้าคายไม่ออกเมื่อต้องสั่งอาหาร จัดเตรียมที่นั่ง และบริหารทีมงานจากตัวเลขที่ยังไม่แน่นอน ดังที่คุณเตทัศน์
              สุทธินุ่น ผู้บริหาร EventTech.ai ได้ให้สัมภาษณ์กับ Marketeer ไว้ว่า ความกังวลที่แท้จริงของคนจัดงานคือ{" "}
              <strong>“กลัวคนไม่มา”</strong> ไม่ใช่เรื่องของแสง สี หรือเสียง
            </>,
            <>
              At an event, a high number of registrations does not mean the same number of people will come, especially
              when entry is free. That puts planners in a difficult position when they have to order food, set out seats
              and manage staff from uncertain figures. As Tetat Suttinun, an executive at EventTech.ai, told Marketeer,
              what really worries event people is <strong>“the fear that nobody will come”</strong>, not the lights,
              colour or sound.
            </>,
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปทำความเข้าใจแนวทางการนำข้อมูลและเทคโนโลยีปัญญาประดิษฐ์ (AI) เข้ามาช่วยบริหารจัดการผู้เข้าร่วมงานใน 3 ช่วงสำคัญ ได้แก่ การชวนให้ตรงคน การทำให้ขั้นตอนลงทะเบียนง่ายที่สุด และการดูแลติดตามจนกระทั่งแขกเดินทางมาถึงหน้างาน",
            "This article explains how data and artificial intelligence (AI) can help you manage attendance at 3 important stages: inviting the right people, making registration as easy as possible, and following up until guests arrive at the venue.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "การส่งข้อความประชาสัมพันธ์แบบเดียวกันทั้งหมดถึงรายชื่อทุกคนอาจทำได้ง่ายและรวดเร็ว แต่ผู้รับที่รู้สึกว่าเนื้อหาไม่เกี่ยวข้องมักจะเลิกเปิดอ่านข้อความของเราในที่สุด วิธีที่ได้ผลกว่าคือการแบ่งกลุ่มเป้าหมายตามเหตุผลที่พวกเขาจะเดินทางมาร่วมงาน แล้วจึงใช้ AI เข้ามาช่วยร่างข้อความที่ตอบโจทย์ของแต่ละกลุ่ม ดังนี้:",
            "Sending the same message to everyone on the list is quick and easy, but people who feel it has nothing to do with them will stop opening your messages in the end. It works better to group people by their reason for coming, then use AI to draft a message that answers each group’s needs:",
          )}
        </p>
        <ol>{stages(groups(t))}</ol>
        <p>
          {t(
            "กลุ่มเป้าหมายเหล่านี้ทีมงานสามารถกำหนดขึ้นเองได้จากฐานข้อมูลที่มีอยู่ และ AI จะยิ่งทำงานได้อย่างมีประสิทธิภาพมากขึ้นเมื่อมีประวัติการเข้าร่วมงานในอดีตเข้ามาประกอบ เช่น ประวัติการลงทะเบียนแล้วไม่มา หรือประวัติการอยู่ร่วมงานจนจบ",
            "Your team can set these groups from the data you already have. AI works even better when it also has past attendance records, such as who registered but did not come and who stayed until the end.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            <>
              ผู้ให้บริการระบบอีเวนต์ในไทยอย่าง <em>EventTech.ai</em>{" "}
              ระบุว่าได้ออกแบบขั้นตอนให้ผู้ร่วมงานสามารถลงทะเบียนเสร็จสิ้นได้ภายในไม่กี่คลิกและเชื่อมต่อผ่าน LINE ได้ทันที
              หลักการนี้สามารถนำไปปรับใช้ได้กับทุกระบบ นั่นคือ <strong>ถามเฉพาะข้อมูลที่จำเป็นต้องใช้ในงานจริงเท่านั้น</strong>{" "}
              หากองค์กรต้องการเก็บข้อมูลเชิงลึกเพิ่มเติมเพื่อใช้ในงานขาย ค่อยสอบถามเพิ่มเติมหลังจากที่ผู้ร่วมงานได้เห็นประโยชน์จากการร่วมงานแล้ว
            </>,
            <>
              <em>EventTech.ai</em>, an event platform provider in Thailand, says it designed its process so that guests
              can register in a few clicks and connect through LINE straight away. The same principle works with any
              system: <strong>ask only for the information you really need for the event</strong>. If you want more
              detailed information for sales, ask for it later, once guests have seen the benefit of taking part.
            </>,
          )}
        </p>
        <p>
          {t(
            "นอกจากนี้ แบบฟอร์มลงทะเบียนจำเป็นต้องแยกการขอความยินยอมตามกฎหมาย PDPA ให้ชัดเจน การใช้ข้อมูลเพื่ออำนวยความสะดวกในการเข้างานถือเป็นเรื่องหนึ่ง ส่วนการส่งข่าวสารการตลาดหรือการส่งต่อข้อมูลให้แก่ผู้สนับสนุนงานถือเป็นอีกเรื่องหนึ่ง ผู้เข้าร่วมงานต้องสามารถลงทะเบียนได้แม้จะไม่ยินยอมรับข่าวสารการตลาด และควรมีช่องทางที่สามารถกดยกเลิกการรับข่าวสารได้ง่าย",
            "The registration form must also ask for each consent under the PDPA separately. Using data to help guests into the event is one thing; sending marketing news or passing data to sponsors is another. People must be able to register even if they do not agree to receive marketing news, and there should be an easy way to unsubscribe.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "แทนที่จะนำยอดลงทะเบียนรวมมาคูณด้วยเปอร์เซ็นต์ตัวเลขเดียว องค์กรควรแยกคำนวณตามกลุ่มเป้าหมายและอ้างอิงจากอัตราการเข้าร่วมงาน (Show-up Rate) ที่เคยเกิดขึ้นในงานก่อนหน้าของตนเอง ดังตัวอย่างต่อไปนี้:",
            "Instead of multiplying the total number of registrations by a single percentage, work out each group separately, using the show-up rate from your own past events, as in this example:",
          )}
        </p>
        <table className="tb count">
          <thead>
            <tr>
              <th scope="col">{t("กลุ่มผู้ร่วมงาน", "Group")}</th>
              <th scope="col">{signedUp}</th>
              <th scope="col">{pastRate}</th>
              <th scope="col">{expected}</th>
            </tr>
          </thead>
          <tbody>
            {turnout(t).map(({ group, signed, rate, came, total }) => (
              <tr key={group}>
                <th scope="row">{group}</th>
                <td data-l={signedUp}>{total ? <strong>{signed}</strong> : signed}</td>
                <td data-l={pastRate}>{total ? <strong>{rate}</strong> : rate}</td>
                <td data-l={expected}>{total ? <strong>{came}</strong> : came}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {t(
            "เมื่อองค์กรมีฐานข้อมูลสะสมจากหลายงาน ระบบที่ใช้ AI จะสามารถช่วยปรับแต่งอัตราการคาดการณ์นี้ให้แม่นยำขึ้นได้ตามสัญญาณพฤติกรรมอื่น เช่น ลงทะเบียนล่วงหน้านานแค่ไหน เปิดอ่านอีเมลแจ้งเตือนหรือไม่ และเดินทางมาจากพื้นที่ใด ทั้งนี้ควรวางแผนเตรียมงานเป็นช่วงตัวเลข (เช่น 290–350 คน) แทนการใช้ตัวเลขตายตัวเพียงตัวเดียว และไม่ควรเปิดรับลงทะเบียนเกินความจุที่ปลอดภัยของสถานที่เพียงเพราะเชื่อว่าจะมีคนไม่มาตามนัด",
            "Once you have data from several events, an AI system can make these rates more accurate using other signals, such as how early people registered, whether they opened the reminder emails and where they are travelling from. Plan for a range (such as 290–350 people) rather than one fixed number, and never accept more registrations than the venue can safely hold just because you believe some people will not turn up.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <ol>{lines(moments(t))}</ol>
        <p>
          {t(
            "แม้เทคโนโลยี AI จะช่วยเลือกช่วงเวลาที่เหมาะสมในการส่งและช่วยร่างข้อความให้ได้ แต่ทีมงานควรกำหนดเพดานจำนวนครั้งในการส่งไว้เสมอ เพราะการแจ้งเตือนที่ถี่จนเกินไปอาจทำให้ผู้รับรำคาญและกดปิดการแจ้งเตือนไปก่อนที่จะถึงวันงานจริง",
            "AI can help choose a good time to send and draft the messages, but always set a limit on how many you send. Reminders that come too often may annoy people, who then turn them off before the event day arrives.",
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            <>
              ผู้จำหน่ายระบบมักกล่าวอ้างว่าจำนวนผู้เข้าร่วมงานเพิ่มขึ้นหลังจากใช้เทคโนโลยี แต่ในความเป็นจริง
              ผู้ร่วมงานอาจตัดสินใจมาเพราะหัวข้อสัมมนาหรือวันที่จัดงานเอื้ออำนวยมากกว่าเดิม วิธีทดสอบที่ยุติธรรมและแม่นยำที่สุดคือการทำ{" "}
              <strong>A/B Testing</strong> โดยสุ่มแบ่งรายชื่อออกเป็น 2 กลุ่ม กลุ่มหนึ่งได้รับข้อความเชิญชวนแบบเดิม และอีกกลุ่มได้รับข้อความที่ AI
              ช่วยปรับแต่งให้ จากนั้นนำ <strong>“อัตราการมางานจริง”</strong> มาเปรียบเทียบกัน ไม่ใช่ดูเพียงแค่อัตราการเปิดอ่านข้อความ
            </>,
            <>
              System vendors often claim that attendance went up after their technology was used. In reality, guests may
              have come because the seminar topic or the date suited them better than before. The fairest and most
              accurate test is <strong>A/B testing</strong>: split the list into 2 groups at random, send one the usual
              invitation and the other a message that AI has helped to tailor, then compare their{" "}
              <strong>“real show-up rate”</strong>, not just how many opened the message.
            </>,
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "การดึงดูดให้ผู้ที่ลงทะเบียนเดินทางมาถึงงานจริง ไม่ได้เริ่มต้นจากการส่งข้อความแจ้งเตือนให้บ่อยขึ้น แต่เริ่มต้นจากการเข้าใจอย่างแท้จริงว่าใครคือคนที่ควรมา และพวกเขาต้องการอะไรจากงานนี้ ข้อมูลและเทคโนโลยี AI จะเข้ามาช่วยให้ทีมงานสื่อสารกับแต่ละกลุ่มเป้าหมายได้ตรงจุดยิ่งขึ้น และช่วยคาดการณ์จำนวนผู้ร่วมงานได้แม่นยำขึ้นเมื่อมีฐานข้อมูลประวัติจากงานของตนเอง",
            "Getting the people who registered to really come does not start with sending more reminders. It starts with truly understanding who should come and what they want from the event. Data and AI help the team speak to each group more precisely, and forecast attendance more accurately once you have records from your own events.",
          )}
        </p>
        <p>
          {t(
            <>
              สำหรับตัวเลขสำคัญที่ผู้จัดงานควรติดตามเก็บไว้เป็นประจำ คือ <strong>“อัตราการมางานจริงของแต่ละกลุ่ม”</strong>{" "}
              เพราะเป็นตัวเลขที่มีคุณค่าและสามารถนำไปใช้วางแผนเรื่องปริมาณอาหาร การจัดที่นั่ง และการจัดสรรทีมงานได้ทันทีในการจัดงานครั้งต่อไป
            </>,
            <>
              The figure every planner should keep a regular record of is{" "}
              <strong>“the real show-up rate of each group”</strong>. It is valuable, and you can use it straight away
              to plan food, seating and staff for your next event.
            </>,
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
