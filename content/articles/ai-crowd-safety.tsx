import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, stages, type Item, type Source, type Stage } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ตัวอย่างการใช้งานจริงที่ช่วยให้เห็นภาพรวมเร็วขึ้น", "Real examples: seeing the whole picture sooner"),
  t("กรณีศึกษาที่เตือนให้ “ทดสอบก่อนเชื่อ”", "A case that says “test it before you trust it”"),
  t("กล้องไม่ช่วยอะไร หากไม่มีแผนตอบสนอง (Response Plan)", "Cameras do not help without a response plan"),
  t("การลดความเสี่ยงตั้งแต่ขั้นตอนการวางผังงาน", "Reducing risk from the layout stage"),
  t("นับคนได้โดยไม่ต้องรู้ว่าเป็นใคร (PDPA & Privacy)", "Counting people without knowing who they are (PDPA and privacy)"),
  t("บทสรุป", "Conclusion"),
];

const cities = (t: Say): Item[] => [
  [
    t("กรุงเทพมหานคร (ประเทศไทย):", "Bangkok, Thailand:"),
    t(
      "ในช่วงเทศกาลสงกรานต์ 2569 กทม. ได้ใช้ศูนย์บัญชาการติดตามสถานการณ์ตลอด 24 ชั่วโมง โดยนำระบบนับคนที่ใช้ AI มาช่วยตัดการนับซ้ำและวิเคราะห์ความหนาแน่นจากภาพกล้องวงจรปิดในพื้นที่จัดงานสำคัญ เช่น ถนนข้าวสารจำนวน 194 กล้อง และถนนสีลมจำนวน 158 กล้อง ซึ่งผู้ว่าฯ กทม. ได้เน้นย้ำว่าเทคโนโลยีเข้ามาช่วยเสริมการทำงานของเจ้าหน้าที่ ไม่ได้เข้ามาแทนที่คน",
      "during Songkran 2026 the city used a command centre to follow the situation 24 hours a day. An AI people-counting system removed double counts and analysed crowd density from CCTV in the main event areas, such as Khao San Road (194 cameras) and Silom Road (158 cameras). The Governor of Bangkok stressed that the technology supports officers and does not replace people.",
    ),
  ],
  [
    t("แมนเชสเตอร์ (ประเทศอังกฤษ):", "Manchester, England:"),
    t(
      "เมื่อวันที่ 9 มีนาคม 2568 ทีมวิจัยของ LSE ร่วมกับตำรวจเมืองแมนเชสเตอร์ได้ทดลองวิเคราะห์ภาพจากโดรนระหว่างการแข่งขันฟุตบอลที่สนามโอลด์แทรฟฟอร์ด โดยระบบจะแสดงคนเป็นเพียงจุดบนแผนที่แทนการแสดงภาพบุคคล ทำให้ศูนย์บัญชาการมองเห็นจุดที่คนเริ่มแออัด จุดคอขวด และรถที่จอดกีดขวางทางได้ทันที ทีมงานสรุปว่าช่วยเพิ่มความเร็วในการตัดสินใจ พร้อมย้ำว่าผู้บังคับโดรนยังคงต้องผ่านการฝึกอบรมมาอย่างดี",
      "on 9 March 2025 an LSE research team and Greater Manchester Police tested the analysis of drone footage during a football match at Old Trafford. The system showed people only as dots on a map, not as images of individuals, so the command centre could see at once where crowds were building, where bottlenecks were forming and where parked vehicles were in the way. The team concluded that it sped up decisions, and stressed that drone pilots still need to be well trained.",
    ),
  ],
];

const levels = (t: Say): Stage[] => {
  const see = t("สิ่งที่เห็น:", "What you see:");
  const act = t("สิ่งที่ต้องทำ:", "What to do:");
  return [
    [
      t("ระดับปกติ:", "Normal:"),
      [
        [see, t("คนเดินได้สะดวก คิวไหลลื่น", "people walk easily and queues keep moving")],
        [act, t("รายงานสถานการณ์ตามรอบเวลาปกติ และเฝ้าดูแนวโน้ม", "report at the usual intervals and watch the trend")],
      ],
    ],
    [
      t("ระดับเฝ้าระวัง:", "Watch closely:"),
      [
        [see, t("คนเริ่มเดินชะลอตัว คิวยาวผิดปกติ", "people begin to slow down and queues are unusually long")],
        [
          act,
          t(
            "เปิดช่องทางเพิ่มเติม ส่งทีมงานลงพื้นที่หน้างาน และแจ้งผู้ประกาศบนเวทีให้ช่วยสื่อสาร",
            "open more lanes, send staff to the area and ask the stage announcer to help pass on the message",
          ),
        ],
      ],
    ],
    [
      t("ระดับต้องหยุดเติมคน:", "Stop letting people in:"),
      [
        [
          see,
          t("คนแทบไม่ขยับตัวหรือเริ่มมีการไหลสวนทางกัน", "people can hardly move, or flows start to push against each other"),
        ],
        [
          act,
          t(
            "สั่งปิดทางเข้าโซนนั้นทันที เปลี่ยนเส้นทางการเดิน และลดกิจกรรมดึงดูดใจชั่วคราว",
            "close the entrance to that zone at once, redirect people and pause the activities that draw a crowd",
          ),
        ],
      ],
    ],
    [
      t("ระดับฉุกเฉิน:", "Emergency:"),
      [
        [see, t("มีคนล้มหรือมีการร้องขอความช่วยเหลือ", "someone has fallen or is calling for help")],
        [
          act,
          t(
            "หยุดการแสดงทันที เปิดทางออกฉุกเฉินทุกช่องทาง และเรียกทีมแพทย์เข้าพื้นที่",
            "stop the show at once, open every emergency exit and call the medical team in",
          ),
        ],
      ],
    ],
  ];
};

const layout = (t: Say) => [
  t(
    "แยกทางเข้ากับทางออกออกจากกันอย่างชัดเจน และไม่วางจุดแจกของไว้ใกล้กับทางเดินแคบ",
    "Keep entrances and exits clearly apart, and do not put giveaway points near narrow walkways.",
  ),
  t(
    "เหลื่อมเวลาของกิจกรรมเด่นในแต่ละเวที เพื่อป้องกันไม่ให้ผู้ร่วมงานเคลื่อนย้ายพร้อมกันในเวลาเดียว",
    "Stagger the main activities on each stage so that guests do not all move at the same time.",
  ),
  t(
    "คำนวณความจุจำนวนคนแยกตามแต่ละโซน ไม่ใช่ดูเพียงตัวเลขความจุของงานทั้งหมด",
    "Work out the capacity of each zone, not just of the whole event.",
  ),
  t(
    "จัดเตรียมป้ายบอกทางและเสียงประกาศที่คนต่างภาษาสามารถเข้าใจได้ง่าย",
    "Prepare signs and announcements that speakers of other languages can easily understand.",
  ),
  t(
    "กำหนดให้มีเจ้าหน้าที่ยืนประจำตามจุดเสี่ยงเสมอ แม้ว่าจะมีการติดตั้งกล้อง AI ไว้แล้วก็ตาม",
    "Always station staff at the risky points, even where AI cameras are installed.",
  ),
];

const references = (t: Say): Source[] => [
  [
    t(
      "โพสต์ทูเดย์, กทม. ยกระดับสงกรานต์ 69 ใช้ AI เฝ้าระวังผ่าน BMA Command Center",
      "Post Today, Bangkok raises Songkran 2026 safety with AI monitoring at the BMA Command Center (in Thai)",
    ),
    "https://www.posttoday.com/smart-city/740749",
    t("(2569)", "(2026)"),
  ],
  [
    "LSE, Using AI to improve public safety at public events",
    "https://www.lse.ac.uk/research/research-for-the-world/ai-and-tech/using-ai-to-improve-event-safety",
  ],
  [
    "LCP Assemblée nationale, Vidéosurveillance algorithmique lors des JO",
    "https://lcp.fr/actualites/videosurveillance-algorithmique-lors-des-jo-une-experimentation-pas-a-la-hauteur-selon",
    t("(2568)", "(2025, in French)"),
  ],
];

export default function AiCrowdSafety({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในงานอีเวนต์ “ความปลอดภัย” คือเรื่องเดียวที่ไม่สามารถแก้ตัวได้หากเกิดข้อผิดพลาด เมื่อมีผู้คนจำนวนมากมารวมตัวกันบริเวณหน้าเวที ทางเข้า-ออก หรือจุดแจกของ ความหนาแน่นของฝูงชนอาจเพิ่มสูงขึ้นอย่างรวดเร็วจนเจ้าหน้าที่บนพื้นไม่สามารถมองเห็นภาพรวมได้ทันท่วงที ด้วยเหตุนี้ กล้องวงจรปิดที่ใช้เทคโนโลยีปัญญาประดิษฐ์ (AI) ในการนับคนและวิเคราะห์ความหนาแน่นจึงเริ่มถูกนำมาใช้งานจริงในงานเทศกาล สนามกีฬา และพื้นที่สาธารณะต่างๆ มากขึ้น",
            "At an event, “safety” is the one thing that gives you no second chance. When large numbers of people gather in front of the stage, at the entrances and exits or at a giveaway point, the crowd can grow dense so fast that staff on the ground cannot see the whole picture in time. That is why CCTV that uses artificial intelligence (AI) to count people and analyse density is now used more and more at festivals, stadiums and public spaces.",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราจะพาไปศึกษาผลลัพธ์จากการใช้งานจริงทั้งในประเทศไทย อังกฤษ และฝรั่งเศส ทั้งในส่วนที่ประสบความสำเร็จและส่วนที่ไม่เป็นไปตามคาด เพื่อช่วยให้ผู้จัดงานสามารถวางระบบดูแลความปลอดภัยที่ใช้งานได้จริงและปลอดภัยสูงสุด",
            "This article looks at real results from Thailand, England and France, both what worked and what did not go as expected, to help planners set up safety systems that work in practice and keep people as safe as possible.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI สามารถช่วยเสริมการมองเห็นภาพรวมของพื้นที่ขนาดใหญ่ได้เป็นอย่างดี ดังตัวอย่างจาก 2 เมืองหลัก:",
            "AI is a good way to add to your view of a large area, as 2 major cities show:",
          )}
        </p>
        <ul>{lines(cities(t))}</ul>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "แม้เทคโนโลยีจะก้าวหน้าไปมาก แต่การทดลองใช้กล้อง AI ในงานโอลิมปิกปารีส 2024 ที่ประเทศฝรั่งเศสก็ให้บทเรียนสำคัญ หลังจบงาน สมาชิกรัฐสภาสองคนที่ประเมินผลมีความเห็นว่าการทดลองยังไม่บรรลุผลตามที่คาดหวัง จากการใช้งาน 8 รูปแบบที่กฎหมายอนุญาต มีถึง 4 รูปแบบที่ไม่สามารถใช้งานได้จริง เช่น ระบบตรวจจับอาวุธที่แจ้งเตือนผิดพลาดแม้มีคนกางร่ม และระบบยังไม่สามารถตรวจจับคนล้มได้ ส่วนที่ใช้งานได้ดีคือการตรวจจับคนเข้าเขตห้ามเข้าและคนเดินสวนทาง ซึ่งทั้งสองคนเห็นว่าควรทำการทดลองเพิ่มเติมก่อนตัดสินใจนำมาใช้ถาวร",
            "The technology has come a long way, but the trial of AI cameras at the Paris 2024 Olympics in France taught an important lesson. Afterwards, the two members of parliament who assessed it said the trial had not lived up to expectations. Of the 8 uses the law allowed, 4 did not work in practice. Weapon detection, for example, raised false alarms even when someone opened an umbrella, and the system could not yet detect people falling. It did work well for spotting people entering restricted areas or walking against the flow. Both thought more testing was needed before deciding on permanent use.",
          )}
        </p>
        <p>
          {t(
            "ข้อสรุปสำคัญสำหรับผู้จัดงานคือ อย่าถามเพียงว่า “ระบบมี AI หรือไม่” แต่ให้ถามว่าระบบเคยนำไปใช้งานกับสภาพพื้นที่ แสง และความหนาแน่นในรูปแบบเดียวกับงานของเราหรือไม่ และมีอัตราการแจ้งเตือนผิดพลาดบ่อยแค่ไหน",
            "The main point for planners: do not just ask “Does the system have AI?” Ask whether it has been used in a space, light and crowd density like your event’s, and how often it gives false alarms.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ตัวเลขหรือกราฟที่แสดงผลบนหน้าจอจะมีคุณค่าก็ต่อเมื่อทีมงานรู้ชัดเจนว่าต้องลงมือทำอะไรต่อ ดังนั้น องค์กรควรกำหนดระดับความหนาแน่นและผู้มีอำนาจสั่งการไว้ล่วงหน้าก่อนวันงาน โดยเกณฑ์ตัวเลขของแต่ละระดับต้องตกลงร่วมกับเจ้าของสถานที่ ฝ่ายรักษาความปลอดภัย และหน่วยงานในพื้นที่ เนื่องจากลักษณะทางกายภาพของแต่ละสถานที่ไม่เหมือนกัน:",
            "Numbers and graphs on a screen are only worth something when the team knows exactly what to do next. Before the event day, set the density levels and who has the authority to give orders. Agree the figures for each level with the venue owner, the security team and the local authorities, because every venue is physically different:",
          )}
        </p>
        <ol>{stages(levels(t))}</ol>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "นอกจากการพึ่งพาระบบกล้องแล้ว ผู้จัดงานควรออกแบบผังงานเพื่อป้องกันปัญหาคอขวดตั้งแต่ต้น:",
            "Do not rely on cameras alone. Design the layout to prevent bottlenecks from the start:",
          )}
        </p>
        <ul>{plainLines(layout(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "การวิเคราะห์ความหนาแน่นของฝูงชนไม่จำเป็นต้องใช้ระบบจดจำใบหน้าแต่อย่างใด ผู้จัดงานเอกชนควรเลือกใช้ระบบที่นับจำนวนคนโดยไม่มีการเก็บข้อมูลใบหน้า พร้อมทั้งติดป้ายแจ้งเตือนให้ผู้ร่วมงานทราบว่ามีกล้องติดตั้งอยู่และใช้เพื่อวัตถุประสงค์ใด จำกัดสิทธิ์บุคคลที่สามารถเข้าถึงภาพ และกำหนดวันลบข้อมูลให้ชัดเจน เพราะหากระบบสามารถระบุตัวบุคคลจากใบหน้าได้ จะไปเกี่ยวข้องกับ “ข้อมูลชีวภาพ” ซึ่งกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA) ให้ความคุ้มครองเข้มงวดกว่าข้อมูลทั่วไป จึงควรปรึกษาผู้เชี่ยวชาญด้านกฎหมายก่อนตัดสินใจใช้งาน",
            "Analysing crowd density does not need face recognition at all. Private organisers should choose a system that counts people without storing facial data, put up signs telling guests that cameras are in use and why, limit who can see the images and set a clear date for deleting them. If a system can identify people by their faces, it involves “biometric data”, which the Personal Data Protection Act (PDPA) protects more strictly than ordinary data, so speak to a legal specialist before you decide to use it.",
          )}
        </p>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "เทคโนโลยี AI สามารถช่วยให้ผู้ควบคุมงานมองเห็นความหนาแน่นของพื้นที่ทั้งหมดได้รวดเร็วยิ่งขึ้น อย่างไรก็ตาม ผลลัพธ์จากการใช้งานจริงในหลายประเทศแสดงให้เห็นว่าความสามารถแต่ละด้านของ AI ให้ผลลัพธ์ที่แม่นยำไม่เท่ากัน การทดสอบระบบในพื้นที่จริงจึงมีความสำคัญยิ่งกว่ารายการคุณสมบัติที่ระบุไว้ในเอกสารขาย",
            "AI can help event controllers see the density of the whole area sooner. Results from several countries, however, show that its abilities are not all equally accurate, so testing the system in the real space matters more than the list of features in a sales document.",
          )}
        </p>
        <p>
          {t(
            "ระบบดูแลความปลอดภัยที่มีประสิทธิภาพสูงสุดยังคงต้องประกอบด้วย 4 องค์ประกอบหลัก ได้แก่ ผังงานที่ดี เจ้าหน้าที่ที่ได้รับการฝึกอบรม แผนตอบสนองที่ชัดเจน และข้อมูลที่มาทันเวลา ซึ่งเทคโนโลยี AI สามารถเข้ามาช่วยเสริมได้อย่างมากในข้อสุดท้าย แต่ไม่สามารถทดแทน 3 ข้อแรกได้",
            "The most effective safety system still needs 4 main parts: a good layout, trained staff, a clear response plan and information that arrives in time. AI can help a great deal with the last one, but it cannot replace the first 3.",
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
