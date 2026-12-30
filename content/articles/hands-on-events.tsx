import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ยุคของงานที่มีไว้เพื่อถ่ายรูปกำลังผ่านไป", "The age of events made for photos is passing"),
  t("เปลี่ยนจาก “การนั่งดู” เป็น “การลงมือทำ” (Passive to Active)", "From “sitting and watching” to “taking part”"),
  t("การพบปะต้องถูกออกแบบ ไม่ใช่ปล่อยให้เกิดเอง", "Networking must be designed, not left to chance"),
  t("การเรียนรู้สามารถเกิดขึ้นนอกห้องบรรยายได้", "Learning can happen outside the lecture room"),
  t("5 ขั้นตอนการออกแบบกิจกรรมให้ได้ลงมือทำจริง", "5 steps to design an activity people really take part in"),
  t("บทสรุป", "Conclusion"),
];

const swaps = (t: Say) => [
  {
    old: t("เวทีเปิดตัวสินค้า", "A product launch stage"),
    now: t("สถานีให้ทดลองใช้ใน 3 สถานการณ์จริง", "Stations to try the product in 3 real situations"),
    gain: t("รู้ชัดเจนว่าสินค้าเหมาะกับตัวเองหรือไม่", "They know whether the product suits them"),
  },
  {
    old: t("การบรรยาย 60 นาที", "A 60-minute talk"),
    now: t("บรรยาย 20 นาที ทำโจทย์จริง 40 นาที", "A 20-minute talk and 40 minutes on a real task"),
    gain: t("ได้คำตอบของงานตัวเองกลับไปใช้งาน", "They leave with an answer for their own work"),
  },
  {
    old: t("ฉากถ่ายรูปขนาดใหญ่", "A large photo backdrop"),
    now: t("ฉากที่ทุกคนช่วยกันต่อหรือเติมสีสัน", "A backdrop everyone helps to build or colour"),
    gain: t("มีเรื่องราวร่วมกันมากกว่ารูปถ่ายใบเดียว", "They share a story, not just one photo"),
  },
  {
    old: t("แจกของที่ระลึกสำเร็จรูป", "Ready-made souvenirs"),
    now: t("เปิดให้ประดิษฐ์หรือสลักชื่อด้วยตัวเอง", "Guests make their own or engrave their name"),
    gain: t("ได้ของที่มีความหมายและเก็บรักษาไว้นาน", "They get something meaningful and keep it for years"),
  },
  {
    old: t("พักดื่มกาแฟอิสระ", "An open coffee break"),
    now: t("โต๊ะพูดคุยตามหัวข้อ โดยมีคนนำวงสนทนา", "Tables by topic, each with someone to lead the talk"),
    gain: t("ได้รู้จักคนที่สนใจในเรื่องเดียวกัน", "They meet people with the same interests"),
  },
];

const steps = (t: Say): Item[] => [
  [
    t("กำหนดเป้าหมายผลลัพธ์:", "Set the result you want:"),
    t(
      "เขียนให้ชัดว่าเมื่อผู้ร่วมงานเดินออกจากกิจกรรมนี้ พวกเขาควรทำอะไรเป็น รู้สึกอย่างไร หรือได้รู้จักใครเพิ่มเติม",
      "write down clearly what guests should be able to do, how they should feel or whom they should have met when they leave the activity.",
    ),
  ],
  [
    t("ตัดสิ่งที่ไม่จำเป็นออก:", "Cut what you do not need:"),
    t(
      "กล้าที่จะตัดกิจกรรมที่ไม่ช่วยส่งเสริมเป้าหมายดังกล่าวทิ้งไป แม้ว่าจะเป็นกิจกรรมที่ดูสวยงามก็ตาม",
      "be brave enough to drop any activity that does not support that goal, even one that looks beautiful.",
    ),
  ],
  [
    t("ทดสอบกับผู้ใช้จริง:", "Test with real users:"),
    t(
      "นำกิจกรรมไปทดลองกับคนที่ยังไม่เคยเห็นงานจำนวน 5–10 คน เพื่อจับเวลาและจดบันทึกจุดที่ผู้เล่นเกิดความสับสน",
      "try the activity with 5–10 people who have not seen it before, time it, and note where they get confused.",
    ),
  ],
  [
    t("คำนวณรอบการให้บริการ:", "Work out how many people you can serve:"),
    t(
      "เช่น หากแต่ละสถานีใช้เวลา 6 นาที และรับได้ครั้งละ 8 คน จะสามารถรองรับผู้ร่วมงานได้ชั่วโมงละ 80 คน",
      "for example, a station that takes 6 minutes and holds 8 people at a time can serve 80 guests an hour.",
    ),
  ],
  [
    t("เตรียมทางเลือกที่ครอบคลุม:", "Prepare options for everyone:"),
    t(
      "ออกแบบทางเลือกไว้สำหรับผู้ร่วมงานที่ไม่สะดวกยืนนาน ไม่ต้องการออกกล้อง หรือชอบสังเกตการณ์อย่างเงียบๆ",
      "design choices for guests who cannot stand for long, do not want to be on camera or prefer to watch quietly.",
    ),
  ],
];

const references: Source[] = [
  [
    "Luxury Travel Advisor, Amex GBT 2027 Global Meetings and Events Forecast",
    "https://www.luxurytraveladvisor.com/your-business/amex-gbt-personalization-beats-instagram-bait-2027-meetings-forecast",
  ],
  [
    "Exhibitor, Freeman Trends Report: What’s Keeping People Away",
    "https://www.exhibitoronline.com/news/article.asp?ID=25182",
  ],
  [
    "Exhibitor, Freeman: Attendees Want More Learning Outside the Session Room",
    "https://www.exhibitoronline.com/news/article.asp?ID=25291",
  ],
  [
    "Bizzabo, 2026 Event Marketing Statistics, Trends, and Benchmarks",
    "https://bizzabo.com/blog/event-marketing-statistics",
  ],
];

export default function HandsOnEvents({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const now = t("ปรับเปลี่ยนเป็น (เน้นลงมือทำ)", "Change it to (taking part)");
  const gain = t("สิ่งที่ผู้ร่วมงานได้รับ", "What guests gain");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              ในช่วงหลายปีที่ผ่านมา โจทย์ยอดนิยมของงานอีเวนต์มักหนีไม่พ้นคำว่า <em>“ขอมุมถ่ายรูปสวยๆ”</em>{" "}
              แม้ฉากขนาดใหญ่จะช่วยให้ผู้ร่วมงานกดถ่ายและโพสต์ลงโซเชียลมีเดียได้จริง แต่เมื่อทุกงานต่างมีฉากที่ดูคล้ายคลึงกัน
              ผู้ร่วมงานก็มักทำเพียงแค่แวะถ่ายรูปแล้วเดินจากไป โดยไม่สามารถจดจำได้ด้วยซ้ำว่างานนั้นเป็นของแบรนด์ใด
            </>,
            <>
              For years, the favourite event brief has been <em>“Give us a beautiful photo spot.”</em> A large backdrop
              does get guests to take a picture and post it. But when every event has a similar one, people often just
              stop for a photo and walk away, without even remembering which brand it was for.
            </>,
          )}
        </p>
        <p>
          {t(
            "ผลสำรวจล่าสุดในอุตสาหกรรมอีเวนต์ชี้ให้เห็นว่าผู้ร่วมงานยุคใหม่ต้องการมากกว่าแค่ภาพสวยๆ ในบทความนี้ เราจะพาไปทำความเข้าใจว่าแท้จริงแล้วคนเดินทางมาร่วมงานเพราะอะไร พร้อมนำเสนอแนวทางการออกแบบกิจกรรมที่เปิดโอกาสให้ผู้ร่วมงานได้คิด ได้ลอง และได้พูดคุยแลกเปลี่ยนกันอย่างแท้จริง",
            "Recent surveys in the event industry show that today’s guests want more than pretty pictures. This article looks at why people really come to an event, and how to design activities that let them think, try things and truly talk with each other.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              รายงานคาดการณ์ปี 2570 ของ <em>Amex GBT</em> ซึ่งสำรวจความคิดเห็นจากผู้จัดงานจำนวน 500 คนใน 11 ประเทศ
              ระบุไว้อย่างชัดเจนว่า <strong>ยุคของงานอีเวนต์ที่เน้นการลงอินสตาแกรมได้จบลงแล้ว</strong> โดยสิ่งที่ผู้ร่วมงานคาดหวังเพิ่มมากขึ้นคือ
              การดูแลแบบเฉพาะบุคคล (35%) การพบปะที่จัดสรรให้ตรงกลุ่มเป้าหมาย (31%) และช่วงเวลาที่ได้ลงมือทำจริง (31%)
            </>,
            <>
              The 2027 forecast from <em>Amex GBT</em>, which surveyed 500 event planners in 11 countries, says clearly
              that <strong>the age of events made for Instagram is over</strong>. What guests expect more of is personal
              attention (35%), networking arranged for the right people (31%) and moments when they really take part
              (31%).
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              สอดคล้องกับข้อมูลของ <em>Freeman</em> ที่สอบถามกลุ่มเป้าหมายเกือบ 20,000 คนซึ่งยังไม่เคยเดินทางไปร่วมงาน โดยพบว่า{" "}
              <strong>60% จะให้ความสนใจมากขึ้นหากงานนั้นมอบความรู้ที่หาได้เฉพาะเมื่อไปร่วมงานด้วยตนเองเท่านั้น</strong>{" "}
              และการได้ลงมือทำจริงถือเป็นจุดแตกต่างที่สำคัญที่สุด ส่วนปาร์ตี้หลังงานและความบันเทิงกลับมีผลต่อการตัดสินใจน้อยที่สุดกลุ่มหนึ่ง{" "}
              <em>
                (หมายเหตุ: ตัวเลขทั้งสองชุดเน้นที่งานประชุมและงานธุรกิจ งานเทศกาลหรือคอนเสิร์ตอาจให้ผลลัพธ์ต่างออกไป
                แต่คำถามสำคัญที่ใช้ได้กับทุกงานคือ “ผู้ร่วมงานจะได้อะไรที่หาจากหน้าจอไม่ได้”)
              </em>
            </>,
            <>
              This matches data from <em>Freeman</em>, which asked nearly 20,000 people in the target audience who had
              not been to the event. It found that{" "}
              <strong>
                60% would be more interested if the event offered knowledge they could get only by being there in person
              </strong>
              , and that really taking part makes the biggest difference. After-parties and entertainment were among the
              things that mattered least.{" "}
              <em>
                (Note: both sets of figures focus on meetings and business events. Festivals or concerts may give
                different results, but one key question fits every event: “What will guests get that they cannot find on
                a screen?”)
              </em>
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้ผู้ร่วมงานจดจำแบรนด์และได้รับคุณค่ากลับไป องค์กรสามารถปรับเปลี่ยนรูปแบบกิจกรรมเดิมๆ ให้มีความหมายมากขึ้นได้ดังนี้:",
            "To help guests remember the brand and take something of value home, you can give familiar activities more meaning:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("แบบเดิม (เน้นดู)", "Before (watching)")}</th>
              <th scope="col">{now}</th>
              <th scope="col">{gain}</th>
            </tr>
          </thead>
          <tbody>
            {swaps(t).map((row) => (
              <tr key={row.old}>
                <th scope="row">{row.old}</th>
                <td data-l={now}>{row.now}</td>
                <td data-l={gain}>{row.gain}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            <>
              ข้อมูลจาก <em>Bizzabo</em> ผู้พัฒนาระบบจัดงานอีเวนต์พบว่า มีผู้จัดงานเพียง <strong>15%</strong>{" "}
              เท่านั้นที่ให้คะแนนช่วงเวลาพบปะสังสรรค์ (Networking) ในงานของตนเองว่า <em>“ได้ผลมาก”</em>{" "}
              โดยส่วนใหญ่ระบุว่าได้ผลเพียงเล็กน้อยเท่านั้น นั่นแสดงให้เห็นว่าการจัดเตรียมแค่ช่วงพักเบรกที่มีอาหารว่างยังไม่เพียงพอ แต่องค์กรต้องสร้าง{" "}
              <strong>“เหตุผลให้คนเริ่มต้นพูดคุยกัน”</strong> เช่น การทำป้ายชื่อที่ระบุเรื่องที่อยากคุย การจัดโต๊ะแยกตามหัวข้อ
              หรือการมีเจ้าภาพคอยแนะนำให้ผู้คนรู้จักกัน
            </>,
            <>
              Data from <em>Bizzabo</em>, an event software developer, shows that only <strong>15%</strong> of
              organisers rate the networking at their own events as <em>“very effective”</em>. Most say it works only a
              little. A break with snacks is clearly not enough. You have to create{" "}
              <strong>“a reason for people to start talking”</strong>, such as name badges that say what someone would
              like to discuss, tables arranged by topic, or a host who introduces people to each other.
            </>,
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            <>
              อีกรายงานหนึ่งของ <em>Freeman</em> ที่สำรวจผู้ร่วมงานและผู้แสดงสินค้ากว่า 3,300 คน พบว่าผู้ร่วมงานต้องการใช้เวลาเรียนรู้ถึง{" "}
              <strong>54%</strong> นอกห้องบรรยาย และตัวเลขนี้เพิ่มสูงขึ้นเป็น <strong>64%</strong> ในงานแสดงสินค้า ดังนั้น พื้นที่โถงทางเดิน
              บูธกิจกรรม และจุดสาธิตจึงควรได้รับการออกแบบให้มีเนื้อหาความรู้และมีเจ้าหน้าที่คอยอธิบาย ไม่ใช่ปล่อยให้เป็นเพียงทางเดินผ่านเท่านั้น
            </>,
            <>
              Another <em>Freeman</em> report, which surveyed more than 3,300 attendees and exhibitors, found that
              attendees want <strong>54%</strong> of their learning time to be outside the lecture room, rising to{" "}
              <strong>64%</strong> at trade shows. Corridors, activity booths and demonstration points should therefore
              be designed to teach something, with staff there to explain, not left as places people just walk through.
            </>,
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <ol>{lines(steps(t))}</ol>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "การจัดงานที่สวยงามยังคงมีประโยชน์เสมอ แต่ความสวยงามนั้นควรทำหน้าที่ช่วยให้ผู้ร่วมงานเข้าใจและอยากเข้ามามีส่วนร่วม ไม่ใช่เป็นเป้าหมายสุดท้ายของการจัดงาน เพราะงานที่ผู้คนจดจำได้นานที่สุดคืองานที่พวกเขาได้ทำบางสิ่งบางอย่างจนสำเร็จ หรือได้พูดคุยกับบุคคลที่มีความหมายต่อตนเอง",
            "A beautiful event is always useful, but the beauty should help guests understand and want to take part. It should not be the final goal. The events people remember longest are those where they finished something themselves, or talked with someone who mattered to them.",
          )}
        </p>
        <p>
          {t(
            "สำหรับการจัดงานครั้งต่อไป องค์กรสามารถเริ่มต้นได้จากการเลือกกิจกรรมเพียงช่วงเดียวมาเปลี่ยนจากการดูเป็นการลงมือทำ คำนวณรอบการรองรับให้เพียงพอ และลองสอบถามผู้ร่วมงานหลังจากจบงานไปแล้ว 2 สัปดาห์ว่าพวกเขายังจดจำอะไรได้บ้าง เพราะคำตอบเหล่านั้นสามารถสะท้อนคุณภาพที่แท้จริงของงานได้ดียิ่งกว่ายอดจำนวนภาพถ่ายบนโซเชียลมีเดีย",
            "For your next event, start by changing just one session from watching to doing. Work out enough rounds for everyone, and ask guests 2 weeks later what they still remember. Their answers show the real quality of the event better than the number of photos on social media.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references)}</ul>
        </div>
      </div>
    </Thai>
  );
}
