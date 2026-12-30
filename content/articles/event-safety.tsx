import type { ReactNode } from "react";
import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { sources, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ทำกันทุกงาน แต่กลับไม่ได้เขียนเป็นนโยบาย", "Done at every event, but never written as policy"),
  t("บทเรียนจากประเทศไทยในช่วงปลายปี 2568", "A lesson from Thailand in late 2025"),
  t("ประเมินความเสี่ยงทั้งหมดให้จบในตารางเดียว", "Assess every risk in one table"),
  t("ใครคือคนที่มีสิทธิ์พูดคำว่า “หยุด”", "Who has the right to say “stop”?"),
  t("4 ข้อสัญญาที่ช่วยปกป้ององค์กรเมื่อแผนต้องเปลี่ยน", "4 contract terms that protect you when the plan has to change"),
  t("บทสรุป", "Conclusion"),
];

const risks = (t: Say) => [
  {
    risk: t("คนแน่นเกินความจุ", "Overcrowding"),
    sign: t("ยอดผู้เข้างานแตะ 80% ของความจุ", "Attendance reaches 80% of capacity"),
    ready: t("หยุดรับคนเข้าชั่วคราว และเปิดทางออกเพิ่ม", "Stop entry for a while and open more exits"),
  },
  {
    risk: t("สภาพอากาศแปรปรวน", "Unsettled weather"),
    sign: t("ประกาศเตือนภัย หรือลมแรงผิดปกติ", "An official warning, or unusually strong wind"),
    ready: t(
      "เกณฑ์สั่งหยุดเวที จุดหลบฝน และแผนย้ายเข้าในร่ม",
      "Rules for stopping the stage, rain shelters and a plan to move indoors",
    ),
  },
  {
    risk: t("โครงสร้างและระบบไฟ", "Structures and electrics"),
    sign: t("ตรวจเช็กแล้วไม่ครบตามแบบผลิต", "Checks show something missing from the production drawings"),
    ready: t(
      "วิศวกรผู้รับรองแบบ ถังดับเพลิง และคนเฝ้าจุด",
      "An engineer to certify the design, fire extinguishers and someone on watch",
    ),
  },
  {
    risk: t("การเจ็บป่วยฉุกเฉิน", "Medical emergencies"),
    sign: t("มีคนหน้ามืดเพิ่มในช่วงอากาศร้อน", "More people feel faint in hot weather"),
    ready: t(
      "จุดปฐมพยาบาล น้ำดื่ม และเส้นทางรถฉุกเฉิน",
      "A first-aid point, drinking water and a route for emergency vehicles",
    ),
  },
  {
    risk: t("ผู้รับช่วงไม่มาตามนัด", "A subcontractor does not turn up"),
    sign: t("ติดต่อไม่ได้ก่อนเวลานัด 12 ชั่วโมง", "They cannot be reached 12 hours before the agreed time"),
    ready: t("รายชื่อสำรองและอัตราค่าจ้างที่ตกลงไว้ล่วงหน้า", "A backup list with rates agreed in advance"),
  },
  {
    risk: t("เหตุการณ์อ่อนไหว", "Sensitive events"),
    sign: t("มีข่าวใหญ่หรือประกาศจากทางการ", "Major news or an official announcement"),
    ready: t("บทพิธีกรสำรอง และชุดภาพกราฟิกโทนสุภาพ", "A backup script for the MC and a set of respectful graphics"),
  },
];

const terms = (t: Say): ReactNode[] => [
  t(
    "แยกเงื่อนไขระหว่างการเลื่อนวันงาน การลดขนาด การเปลี่ยนรูปแบบ และการยกเลิก พร้อมระบุภาระค่าใช้จ่ายในแต่ละช่วงเวลา",
    "Set separate terms for postponing, reducing the size, changing the format and cancelling, and say who pays what at each stage",
  ),
  t(
    <>
      กำหนดนิยามของ <strong>“เหตุสุดวิสัย”</strong> ให้ชัดเจน โดยครอบคลุมถึงประกาศจากทางราชการและสภาพอากาศที่รุนแรง
    </>,
    <>
      Define <strong>“force majeure”</strong> clearly, including official announcements and severe weather
    </>,
  ),
  t(
    "ระบุให้ชัดเจนว่าฝ่ายใดเป็นผู้จัดทำประกันภัย คุ้มครองใครบ้าง และมีวงเงินความคุ้มครองเท่าไร",
    "State clearly which side arranges the insurance, whom it covers and for how much",
  ),
  t(
    "กำหนดให้ผู้รับช่วงงาน (Subcontractors) ทุกรายต้องปฏิบัติตามแผนความปลอดภัยฉบับเดียวกัน",
    "Require every subcontractor to follow the same safety plan",
  ),
];

const references = (t: Say): Source[] => [
  [
    "Luxury Travel Advisor, Amex GBT 2027 Global Meetings and Events Forecast",
    "https://www.luxurytraveladvisor.com/your-business/amex-gbt-personalization-beats-instagram-bait-2027-meetings-forecast",
  ],
  [
    t(
      "ฐานเศรษฐกิจ, อุตสาหกรรมอีเวนต์และการปรับรูปแบบงาน",
      "Thansettakij, The event industry and changes to event formats (in Thai)",
    ),
    "https://www.thansettakij.com/business/tourism/642855",
    t("(2568)", "(2025)"),
  ],
];

export default function EventSafety({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const sign = t("สัญญาณเตือน", "Warning sign");
  const ready = t("สิ่งที่ต้องเตรียมไว้", "What to have ready");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในหลายโครงการ แผนความปลอดภัยมักถูกจัดให้เป็นเพียงเอกสารแผ่นสุดท้ายในแฟ้มงาน ที่เขียนขึ้นให้ครบตามเงื่อนไขที่สถานที่จัดงานร้องขอ แล้วก็ไม่มีใครเปิดดูอีกเลย จนกระทั่งถึงวันที่ฝนตกหนักกะทันหัน ผู้ร่วมงานเดินทางมามากเกินคาด หรือเกิดเหตุการณ์ที่บีบให้ต้องปรับเปลี่ยนรูปแบบงานภายในเวลาเพียงไม่กี่วัน",
            "In many projects, the safety plan is just the last page in the file. It is written to meet the venue’s conditions, and nobody opens it again, until the day of a sudden downpour, a far larger crowd than expected, or something that forces the event to change within a few days.",
          )}
        </p>
        <p>
          {t(
            "ในช่วงหลายปีที่ผ่านมา เหตุการณ์ไม่คาดคิดเกิดขึ้นบ่อยครั้งขึ้น ส่งผลให้ผู้จัดงานทั่วโลกเริ่มยกเรื่องความปลอดภัยขึ้นมาไว้เป็นส่วนต้นของแผนงาน ในบทความนี้ เราจะพาไปทำความเข้าใจแนวทางการประเมินความเสี่ยง การวางแผนสำรอง และเงื่อนไขในสัญญาที่ควรมี ซึ่งสามารถนำไปปรับใช้ได้จริงกับงานอีเวนต์ขนาดกลางทั่วไป",
            "Unexpected events have become more frequent in recent years, and organisers around the world have begun to move safety to the front of the plan. This article explains how to assess risks, make backup plans and choose the contract terms you should have, in ways that work for an ordinary mid-size event.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              ผลสำรวจของ <em>Amex GBT</em> สำหรับปี 2570 พบว่า <strong>79% ของผู้จัดงาน</strong>{" "}
              มีการบริหารจัดการความเสี่ยงในงานส่วนใหญ่หรือทุกงาน แต่มีเพียง <strong>25% เท่านั้น</strong>{" "}
              ที่เขียนเรื่องความปลอดภัยไว้เป็นนโยบายการจัดงานอย่างเป็นลายลักษณ์อักษร ส่งผลให้เมื่อเกิดเหตุฉุกเฉินขึ้นจริง
              ทีมงานยังคงต้องเสียเวลาถามกันหน้างานว่าใครคือผู้มีอำนาจตัดสินใจ
            </>,
            <>
              <em>Amex GBT</em>’s survey for 2027 found that <strong>79% of planners</strong> manage risk at most or all
              of their events, but <strong>only 25%</strong> have written safety into their events policy. When a real
              emergency happens, the team still loses time on site asking who has the power to decide.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              นอกจากนี้ ข้อมูลยังชี้ให้เห็นว่าเมื่อเผชิญกับสถานการณ์ที่ผันผวน ผู้จัดงานส่วนใหญ่เลือกที่จะ <strong>“ปรับเปลี่ยน”</strong> มากกว่า{" "}
              <strong>“ยกเลิก”</strong> โดย 39% เลือกเปลี่ยนเมืองหรือจุดหมายปลายทาง 37% เพิ่มการประชุมรูปแบบออนไลน์ และมีเพียง 22%
              เท่านั้นที่ลดจำนวนการจัดงานลง ดังนั้น แผนสำรองที่สามารถปรับรูปแบบได้จึงมีความสำคัญมากกว่าแผนการยกเลิกงาน
            </>,
            <>
              The data also shows that when things become uncertain, most planners choose to <strong>“adapt”</strong>{" "}
              rather than <strong>“cancel”</strong>: 39% change the city or destination, 37% add online meetings, and
              only 22% hold fewer events. A backup plan that can change the format therefore matters more than a plan to
              cancel.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            <>
              ในช่วงการไว้อาลัยสมเด็จพระพันปีหลวงเมื่อปลายปี 2568 หนังสือพิมพ์ <em>ฐานเศรษฐกิจ</em>{" "}
              รายงานว่าผู้จัดงานอีเวนต์ส่วนใหญ่ไม่ได้ยกเลิกการจัดงาน แต่เลือกใช้วิธีลดความรื่นเริง ปรับลำดับพิธีการ
              และขอความร่วมมือให้ผู้ร่วมงานแต่งกายสุภาพ โดยบริษัท ซีเอ็มโอ จำกัด (มหาชน) ระบุว่าจากงานในมือราว 40 งาน มีเพียงประมาณ 10%
              เท่านั้นที่พิจารณาเลื่อนออกไป สิ่งนี้สะท้อนให้เห็นชัดเจนว่า{" "}
              <strong>ผู้จัดงานที่เตรียมรูปแบบสำรองไว้พร้อม จะสามารถตัดสินใจได้อย่างรวดเร็วและเหมาะสมกับกาลเทศะมากกว่า</strong>
            </>,
            <>
              During the mourning for Her Majesty Queen Sirikit The Queen Mother in late 2025, the newspaper{" "}
              <em>Thansettakij</em> reported that most organisers did not cancel. Instead they made events less festive,
              changed the order of ceremonies and asked guests to dress respectfully. CMO Public Company Limited said
              that of about 40 events in hand, only around 10% were considering a later date. This shows clearly that{" "}
              <strong>
                organisers with another format ready can decide faster, and more fittingly for the occasion
              </strong>
              .
            </>,
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เพื่อให้ทีมงานมองเห็นจุดเสี่ยงสำคัญและเตรียมพร้อมรับมือได้ล่วงหน้า สามารถจัดทำตารางประเมินความเสี่ยงหลักได้ดังนี้:",
            "To help the team see the main risks and prepare for them in advance, make a table of the key risks like this:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ความเสี่ยง", "Risk")}</th>
              <th scope="col">{sign}</th>
              <th scope="col">{ready}</th>
            </tr>
          </thead>
          <tbody>
            {risks(t).map((row) => (
              <tr key={row.risk}>
                <th scope="row">{row.risk}</th>
                <td data-l={sign}>{row.sign}</td>
                <td data-l={ready}>{row.ready}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          {t(
            <>
              <strong>เกณฑ์การให้คะแนน:</strong> ให้คะแนน <strong>“โอกาสที่จะเกิด”</strong> และ <strong>“ความเสียหาย”</strong>{" "}
              อย่างละ 1–5 คะแนน แล้วนำมาคูณกัน หากข้อใดได้ <strong>12 คะแนนขึ้นไป</strong>{" "}
              จำเป็นต้องมีผู้รับผิดชอบหลักและมีแผนสำรองเป็นลายลักษณ์อักษร ส่วนความเสี่ยงใดที่กระทบต่อชีวิตผู้คน
              ต้องมีแผนรับมือเสมอไม่ว่าจะได้คะแนนเท่าไรก็ตาม
            </>,
            <>
              <strong>How to score:</strong> give 1–5 points each for <strong>“how likely it is”</strong> and{" "}
              <strong>“how much damage it would do”</strong>, then multiply the two. Anything that scores{" "}
              <strong>12 points or more</strong> needs a main person in charge and a written backup plan. Any risk to
              people’s lives must always have a response plan, whatever its score.
            </>,
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            <>
              ในการบริหารหน้างาน องค์กรต้องระบุชื่อ <strong>“ผู้มีอำนาจสั่งหยุดงาน”</strong> จำนวน 1 คน และผู้แทนสำรองอีก 1 คน
              พร้อมกำหนดเกณฑ์ที่ชัดเจน เช่น สามารถสั่งหยุดกิจกรรมได้ทันทีเมื่อผู้ดูแลโครงสร้างแจ้งเตือน โดยไม่จำเป็นต้องรอการอนุมัติจากลูกค้า ทั้งนี้
              ทีมงานทุกคนรวมถึงพนักงานชั่วคราวต้องรับทราบจุดนัดพบ ทางออกฉุกเฉิน และช่องสัญญาณวิทยุสื่อสารก่อนเปิดประตูรับแขกเสมอ
            </>,
            <>
              On site, you must name 1 <strong>“person with the power to stop the event”</strong> and 1 deputy, with
              clear rules. For example, they can stop an activity at once when the person in charge of structures gives
              a warning, without waiting for the client’s approval. Everyone on the team, including temporary staff,
              must always know the meeting point, the emergency exits and the radio channel before the doors open.
            </>,
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อป้องกันข้อพิพาททางธุรกิจเมื่อเกิดเหตุสุดวิสัย เอกสารสัญญาควรระบุเงื่อนไขต่อไปนี้ให้ชัดเจน:",
            "To avoid business disputes when something beyond your control happens, the contract should state these terms clearly:",
          )}
        </p>
        <ul>
          {terms(t).map((term, i) => (
            <li key={i}>{term}</li>
          ))}
        </ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "การวางแผนความปลอดภัยที่ดีไม่ได้ทำให้งานอีเวนต์น่าเบื่อ แต่ช่วยให้ทีมงานกล้าตัดสินใจได้อย่างมั่นใจ เพราะทุกคนรู้ล่วงหน้าว่าเกณฑ์การพิจารณาอยู่ที่ใดและใครคือผู้รับผิดชอบ ซึ่งงานที่สามารถปรับตัวได้เร็วจะช่วยรักษาไว้ได้ทั้งชีวิตของคนและความเชื่อถือของแบรนด์",
            "Good safety planning does not make an event dull. It lets the team decide with confidence, because everyone knows in advance where the limits are and who is responsible. An event that can adapt quickly protects both people’s lives and trust in the brand.",
          )}
        </p>
        <p>
          {t(
            "สำหรับการจัดงานครั้งต่อไป องค์กรควรเริ่มต้นด้วยการย้ายตารางประเมินความเสี่ยงมาไว้ที่หน้าแรกของแผนงาน ซ้อมรับมือเหตุการณ์สมมติร่วมกับทีมเป็นเวลา 15 นาที และเขียนชื่อผู้มีอำนาจสั่งหยุดงานติดไว้ในจุดที่ทีมงานทุกคนมองเห็นได้ชัดเจน",
            "For your next event, start by moving the risk table to the first page of the plan. Spend 15 minutes with the team practising a made-up incident, and put the name of the person who can stop the event where the whole team can see it clearly.",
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
