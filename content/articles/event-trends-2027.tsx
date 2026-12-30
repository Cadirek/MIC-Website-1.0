import type { ReactNode } from "react";
import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { sources, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ภาพรวมตลาด: มั่นใจ แต่ไม่ประมาท", "The market: confident, but careful"),
  t("6 แนวโน้มงานอีเวนต์ปี 2570 และสิ่งที่ควรลงมือทำ", "6 event trends for 2027 and what to do about them"),
  t("ตลาดประเทศไทยกำลังเดินไปในทิศทางเดียวกัน", "Thailand is moving in the same direction"),
  t("ทบทวนปฏิทินงานปีหน้าด้วย 5 คำถามสำคัญ", "Review next year’s calendar with 5 key questions"),
  t("บทสรุป", "Conclusion"),
];

const trends = (t: Say) => [
  {
    trend: t("1. จัดน้อยแต่เลือกมาก", "1. Fewer events, chosen with care"),
    sign: t("จำนวนงานต่อบริษัทลดลงจาก 29 เหลือ 16 งาน", "Events per company fell from 29 to 16"),
    act: t("ตัดงานที่ไม่มีเป้าหมายทางธุรกิจที่ชัดเจนออก", "Cut events that have no clear business goal"),
  },
  {
    trend: t("2. ประสบการณ์เฉพาะคน", "2. Personal experiences"),
    sign: t("35% ของผู้จัดงานระบุว่าผู้ร่วมงานคาดหวังเพิ่มขึ้น", "35% of planners say guests now expect more of this"),
    act: t("สอบถามความสนใจตั้งแต่ขั้นตอนการลงทะเบียน", "Ask about interests from the registration step"),
  },
  {
    trend: t("3. ลงมือทำแทนนั่งฟัง", "3. Doing instead of listening"),
    sign: t(
      "ผู้ร่วมงานอยากเรียนรู้นอกห้องบรรยายถึง 54% ของเวลา",
      "Attendees want 54% of their learning time outside the lecture room",
    ),
    act: t("ลดเวลาการบรรยายลง และเพิ่มสถานีปฏิบัติจริง", "Shorten the talks and add hands-on stations"),
  },
  {
    trend: t("4. ต้องพิสูจน์ผลได้จริง", "4. Results must be proven"),
    sign: t("83% ถูกตรวจสอบความคุ้มค่า (ROI) เข้มข้นขึ้น", "83% face closer checks on return on investment (ROI)"),
    act: t("กำหนดตัวชี้วัด (KPI) ให้ชัดก่อนอนุมัติงบประมาณ", "Set clear KPIs before approving the budget"),
  },
  {
    trend: t("5. เสี่ยงและผันผวนสูง", "5. High risk and uncertainty"),
    sign: t("39% เคยต้องเปลี่ยนเมืองหรือจุดหมายปลายทาง", "39% have had to change the city or destination"),
    act: t("จัดเตรียมแผนสำรองสำหรับทุกโครงการหลักเสมอ", "Always have a backup plan for every main project"),
  },
  {
    trend: t("6. AI เป็นเครื่องมือปกติ", "6. AI as an everyday tool"),
    sign: t("UFI เน้นย้ำเรื่องการนำไปใช้งานให้เกิดผลจริง", "UFI stresses putting it to use with real results"),
    act: t("นำ AI มาใช้กับงานซ้ำ โดยมีมนุษย์คอยตรวจสอบ", "Use AI for repeated tasks, with people checking its work"),
  },
];

const questions = (t: Say): ReactNode[] => [
  t(
    <>
      <strong>งานนี้ช่วยตอบโจทย์เป้าหมายธุรกิจข้อใด?</strong> <em>(หากไม่สามารถตอบได้ภายในหนึ่งประโยค ให้พิจารณาพักโครงการไว้ก่อน)</em>
    </>,
    <>
      <strong>Which business goal does this event serve?</strong>{" "}
      <em>(If you cannot answer in one sentence, consider putting the project on hold.)</em>
    </>,
  ),
  <strong key="2">
    {t(
      "หากไม่จัดงานนี้ในปีหน้า องค์กรจะสูญเสียอะไร และใครจะถามหา?",
      "If you do not hold it next year, what will you lose, and who will ask for it?",
    )}
  </strong>,
  <strong key="3">
    {t(
      "การนำไปรวมกับงานอื่น หรือการแตกออกเป็นงานเล็กหลายครั้ง จะให้ผลลัพธ์ที่ดีกว่าหรือไม่?",
      "Would it work better joined with another event, or split into several small ones?",
    )}
  </strong>,
  <strong key="4">
    {t(
      "มีข้อมูลจากปีก่อนเพียงพอที่จะนำมาใช้ตั้งเป้าหมายที่วัดผลได้หรือยัง?",
      "Do you have enough data from last year to set a goal you can measure?",
    )}
  </strong>,
  <strong key="5">
    {t(
      "มีทีมงานและงบประมาณเตรียมพร้อมสำหรับการติดตามผลหลังจบงานแล้วหรือไม่?",
      "Are a team and a budget ready for the follow-up after the event?",
    )}
  </strong>,
];

const references = (t: Say): Source[] => [
  [
    "Luxury Travel Advisor, Amex GBT 2027 Global Meetings and Events Forecast",
    "https://www.luxurytraveladvisor.com/your-business/amex-gbt-personalization-beats-instagram-bait-2027-meetings-forecast",
  ],
  ["Converve, MICE Tourism Trends 2027", "https://converve.com/event-networking-blog/mice-tourism-trends-2027"],
  [
    "PQ Media, Global Experiential Marketing Grew 8% to $139 Billion in 2025",
    "https://prweb.com/releases/global-experiential-marketing-grew-8-to-139-billion-in-2025--will-surge-10-in-2026-fueled-by-winter-olympics-world-cup--political-spend-in-13-top-markets-worldwide-302793218.html",
  ],
  [
    "Cvent, Events Are a Revenue Engine (2026 Event-Led Growth Report)",
    "https://www.cvent.com/en/blog/events/events-are-revenue-engine",
  ],
  ["Cvent, How to Measure Trust in Events", "https://www.cvent.com/en/blog/events/how-to-measure-trust"],
  [
    "Exhibitor, Freeman: Attendees Want More Learning Outside the Session Room",
    "https://www.exhibitoronline.com/news/article.asp?ID=25291",
  ],
  [
    t(
      "ผู้จัดการออนไลน์, ทีเส็บกับทิศทางงานแสดงสินค้าไทยปี 2570",
      "MGR Online, TCEB and the direction of Thai trade shows in 2027 (in Thai)",
    ),
    "https://mgronline.com/business/detail/9690000121410",
  ],
];

export default function EventTrends2027({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const sign = t("สัญญาณที่พบ", "The sign");
  const act = t("สิ่งที่แบรนด์ควรลงมือทำ", "What brands should do");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              ช่วงปลายปีคือเวลาที่ฝ่ายการตลาดต้องตอบคำถามสำคัญว่าในปีหน้าควรจัดงานอีเวนต์อะไรบ้าง วิธีการเดิมๆ
              ที่มักทำกันคือการนำตารางงานของปีก่อนมาปรับเพิ่มหรือลดงบประมาณลง 10% แต่สำหรับปี <strong>2570 (2027)</strong>{" "}
              มีสัญญาณหลายอย่างที่ชี้ให้เห็นว่าวิธีการดังกล่าวอาจไม่เพียงพออีกต่อไป
            </>,
            <>
              The end of the year is when marketing teams must answer a key question: which events should we hold next
              year? The usual way is to take last year’s schedule and move the budget up or down by 10%. For{" "}
              <strong>2027</strong>, however, many signs suggest that this may no longer be enough.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ในบทความนี้ เราได้รวบรวมผลสำรวจและรายงานสำคัญที่เผยแพร่ในปี 2569 ทั้งจากต่างประเทศและประเทศไทย มาสรุปเป็น{" "}
              <strong>6 แนวโน้มหลัก</strong> พร้อมแนวทางที่แบรนด์และผู้จัดงานควรนำไปลงมือปรับใช้จริงในแต่ละเรื่อง
            </>,
            <>
              This article brings together key surveys and reports published in 2026, from Thailand and abroad, as{" "}
              <strong>6 main trends</strong>, with practical steps for brands and organisers on each one.
            </>,
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              <em>Amex GBT</em> ได้สำรวจผู้จัดงานจำนวน 500 คนใน 11 ประเทศ พบว่า <strong>93% มองภาพรวมปี 2570 ในแง่ดี</strong>{" "}
              อย่างไรก็ตาม กลุ่มที่มองว่า <em>“ดีมาก”</em> กลับลดลงจาก <strong>62% เหลือ 45%</strong>{" "}
              ขณะที่ฝั่งผู้จัดงานแสดงสินค้าระมัดระวังตัวมากยิ่งขึ้น โดยผลสำรวจของ <em>UFI</em> เมื่อเดือนกรกฎาคม 2569 ซึ่ง <em>Converve</em>{" "}
              นำมาอ้างถึง พบว่ามีเพียง <strong>27% เท่านั้น</strong> ที่คาดว่ารายได้จะเติบโตเกิน 5%
            </>,
            <>
              <em>Amex GBT</em> surveyed 500 planners in 11 countries and found that{" "}
              <strong>93% are optimistic about 2027</strong>. However, the share who are <em>“very optimistic”</em> fell
              from <strong>62% to 45%</strong>. Exhibition organisers are even more careful: in a July 2026 survey by{" "}
              <em>UFI</em>, cited by <em>Converve</em>, <strong>only 27%</strong> expected revenue to grow by more than
              5%.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ในภาพระยะยาว ตลาดยังคงเติบโตต่อเนื่อง โดย <em>PQ Media</em> ประเมินว่าการตลาดเชิงประสบการณ์ทั่วโลกมีมูลค่าสูงถึง{" "}
              <strong>138,940 ล้านดอลลาร์สหรัฐ</strong> ในปี 2568 และคาดว่าจะเติบโต <strong>10.3%</strong> ในปี 2569
              ส่วนหนึ่งได้รับอานิสงส์จากการแข่งขันฟุตบอลโลกและโอลิมปิกฤดูหนาว ดังนั้น ในปี 2570 ซึ่งไม่มีสองมหกรรมกีฬานี้
              องค์กรจึงไม่ควรนำอัตราการเติบโตเดียวกันมาใช้คาดการณ์
            </>,
            <>
              Over the longer term, the market is still growing. <em>PQ Media</em> puts global experiential marketing at{" "}
              <strong>US$138.94 billion</strong> in 2025 and expects it to grow <strong>10.3%</strong> in 2026, helped
              in part by the FIFA World Cup and the Winter Olympics. Since 2027 has neither of these two events, you
              should not use the same growth rate in your forecast.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้วางแผนกลยุทธ์ได้อย่างแม่นยำ สามารถสรุปแนวโน้ม สัญญาณที่พบ และแนวทางปฏิบัติได้ดังนี้:",
            "To help you plan with precision, here are the trends, the signs behind them and what to do:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("แนวโน้ม", "Trend")}</th>
              <th scope="col">{sign}</th>
              <th scope="col">{act}</th>
            </tr>
          </thead>
          <tbody>
            {trends(t).map((row) => (
              <tr key={row.trend}>
                <th scope="row">{row.trend}</th>
                <td data-l={sign}>{row.sign}</td>
                <td data-l={act}>{row.act}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          <em>
            {t(
              "(หมายเหตุ: ตัวเลขในตารางมาจากคนละแหล่งข้อมูลและคนละกลุ่มตัวอย่าง จึงควรใช้เพื่อมองภาพทิศทางรวม ไม่ควรนำมาเปรียบเทียบกันโดยตรง และบางแหล่งเป็นผู้จำหน่ายระบบจัดงาน)",
              "(Note: the figures in the table come from different sources and different groups of people. Use them to see the overall direction, not to compare one with another. Some of the sources sell event software.)",
            )}
          </em>
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            <>
              สำนักงานส่งเสริมการจัดประชุมและนิทรรศการ (ทีเส็บ / TCEB)
              ได้ปรับเปลี่ยนวิธีวัดความสำเร็จจากการนับเพียงจำนวนงานและจำนวนผู้เข้าร่วม ไปสู่การวัด{" "}
              <strong>“มูลค่าทางเศรษฐกิจที่เกิดขึ้นจริง”</strong> พร้อมทั้งคาดการณ์ว่างานแสดงสินค้าในประเทศไทยจะเพิ่มจำนวนขึ้นจาก{" "}
              <strong>74 งานในปีงบประมาณ 2569 เป็น 91 งานในปี 2570</strong> สิ่งนี้ทำให้ผู้จัดงานมีโอกาสทางธุรกิจมากขึ้น
              แต่ในขณะเดียวกันก็จะถูกตั้งคำถามเรื่องผลลัพธ์ทางเศรษฐกิจที่จับต้องได้มากขึ้นเช่นเดียวกัน
            </>,
            <>
              The Thailand Convention and Exhibition Bureau (TCEB) has changed how it measures success, from only
              counting events and participants to measuring the <strong>“real economic value created”</strong>. It also
              expects the number of trade shows in Thailand to rise from{" "}
              <strong>74 in fiscal year 2026 to 91 in 2027</strong>. This gives organisers more business opportunities,
              but they will also face more questions about economic results that can be seen.
            </>,
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "ก่อนที่จะอนุมัติแผนงานอีเวนต์ประจำปี องค์กรควรนำทุกโครงการมาตอบคำถามทั้ง 5 ข้อนี้ให้ชัดเจน:",
            "Before you approve the yearly event plan, answer these 5 questions clearly for every project:",
          )}
        </p>
        <ol>
          {questions(t).map((question, i) => (
            <li key={i}>{question}</li>
          ))}
        </ol>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            <>
              ปี 2570 ไม่ใช่ปีที่องค์กรควรหยุดจัดงานอีเวนต์ แต่เป็นปีที่ควร <strong>“เลือกจัดอย่างชาญฉลาด”</strong>{" "}
              เพราะงานที่ระบุได้ชัดเจนว่าจัดให้ใคร ต้องการให้ผู้ร่วมงานลงมือทำอะไร และมีวิธีวัดผลอย่างไร
              จะสามารถขอและรักษางบประมาณได้ง่ายกว่างานที่จัดขึ้นเพียงเพราะ <em>“เคยจัดต่อเนื่องกันมาทุกปี”</em>
            </>,
            <>
              2027 is not a year to stop holding events, but a year to <strong>“choose them wisely”</strong>. An event
              that says clearly whom it is for, what guests should do and how it will be measured can win and keep its
              budget more easily than one held only because <em>“we do it every year”</em>.
            </>,
          )}
        </p>
        <p>
          {t(
            "องค์กรสามารถเริ่มต้นได้ง่ายๆ จากการนำปฏิทินงานทั้งปีมากางลงบนกระดาษหนึ่งหน้า ตอบคำถามทั้ง 5 ข้อข้างต้นให้ครบถ้วน แล้วโยกย้ายงบประมาณจากงานที่ตอบคำถามไม่ได้ ไปเสริมพลังให้กับงานที่ตอบโจทย์ได้ดี เพียงเท่านี้แผนการตลาดในปีหน้าก็จะเฉียบคมและคุ้มค่าขึ้นอย่างเห็นได้ชัด",
            "It is easy to start. Lay out the whole year’s calendar on one page and answer all 5 questions above. Then move money from the events that cannot answer them to the ones that answer them well. That alone will make next year’s marketing plan clearly sharper and better value.",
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
