import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("นับย้อนจากวันแรกที่ต้องใช้คน", "Count back from the first day you need them"),
  t("คิดจำนวนคนจากยอดปีก่อน", "Work out numbers from last year"),
  t("เผื่อคนที่มาไม่ได้", "Allow for people who cannot come"),
  t("ตกลงเรื่องสัญญาให้ชัดก่อนเริ่ม", "Settle the contract before the start"),
];

export default function SeasonalStaff({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const task = t("ต้องทำอะไร", "What to do");
  const done = t("จบช่วงนี้ต้องได้", "What you should have");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ช่วงปลายปี หลายบริษัทหาคนพร้อมกัน คนที่มีประสบการณ์จะถูกจองก่อน ใช้ตารางนี้เป็นจุดเริ่ม แล้วขยายเวลาถ้าต้องการคนจำนวนมาก",
            "At the end of the year many companies look for staff at once, and experienced people are booked first. Use this table as a starting point, and allow longer if you need a large team.",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ก่อนเริ่มงาน", "Before the start")}</th>
              <th scope="col">{task}</th>
              <th scope="col">{done}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("8–6 สัปดาห์", "8–6 weeks")}</th>
              <td data-l={task}>{t("สรุปตำแหน่ง สาขา และช่วงเวลา", "Fix positions, sites and dates")}</td>
              <td data-l={done}>{t("จำนวนคนและงบที่อนุมัติแล้ว", "Approved headcount and budget")}</td>
            </tr>
            <tr>
              <th scope="row">{t("6–3 สัปดาห์", "6–3 weeks")}</th>
              <td data-l={task}>{t("เปิดรับ คัดเลือก และสัมภาษณ์", "Advertise, screen and interview")}</td>
              <td data-l={done}>{t("รายชื่อตัวจริงและตัวสำรอง", "Names of staff and stand-ins")}</td>
            </tr>
            <tr>
              <th scope="row">{t("2 สัปดาห์", "2 weeks")}</th>
              <td data-l={task}>{t("เซ็นสัญญา อบรม และแจกชุด", "Sign contracts, train and give out uniforms")}</td>
              <td data-l={done}>{t("ทีมที่พร้อมลงหน้างาน", "A team ready for the site")}</td>
            </tr>
            <tr>
              <th scope="row">{t("1 สัปดาห์", "1 week")}</th>
              <td data-l={task}>{t("ยืนยันกะและวิธีเดินทางทีละคน", "Confirm shifts and travel with each person")}</td>
              <td data-l={done}>{t("ตารางกะที่ทุกคนตอบรับ", "A shift plan everyone has accepted")}</td>
            </tr>
          </tbody>
        </table>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ดูยอดขายหรือจำนวนลูกค้าของช่วงเดียวกันปีก่อน แยกเป็นรายวันและรายชั่วโมง คุณจะเห็นว่าต้องเพิ่มคนเฉพาะบางวันหรือบางช่วง ไม่ต้องจ้างเต็มเวลาทุกตำแหน่ง",
            "Look at last year’s sales or customer numbers for the same period, by day and by hour. You will see that extra people are needed only on some days or at some times, not full time in every position.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "สมมติว่าต้องใช้คน 20 คน และคาดว่าจะมีคนมาไม่ได้ราว 10% ให้เอา 20 ÷ 0.9 ได้ประมาณ 22.2 จึงควรเตรียมไว้ 23 คน ใช้ตัวเลขจากงานก่อนของคุณเองแทน 10% จะแม่นกว่า",
            "Suppose you need 20 people and expect about 10% to be unavailable. 20 ÷ 0.9 is about 22.2, so prepare 23. Your own figure from earlier work will be more accurate than 10%.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <ul>
          <li>{t("วันเริ่มงานและวันสิ้นสุดงาน", "Start and end dates")}</li>
          <li>{t("ค่าจ้าง ค่าล่วงเวลา และวันที่จ่ายเงิน", "Pay, overtime and the payment date")}</li>
          <li>{t("ถ้าต้องต่อเวลา จะแจ้งล่วงหน้ากี่วัน", "How much notice you give for an extension")}</li>
          <li>{t("ใครดูแลเรื่องประกันสังคมและอุบัติเหตุจากงาน", "Who handles social security and work accidents")}</li>
        </ul>
        <p>
          {t(
            "จดชื่อคนที่ทำงานดีไว้ตั้งแต่ตอนจบงาน ปีหน้าติดต่อกลุ่มนี้ก่อน จะลดเวลาสรรหาและอบรมได้มาก",
            "Note who did well when the work ends. Contact this group first next year and you will save much of the recruiting and training time.",
          )}
        </p>
      </div>
    </Thai>
  );
}
