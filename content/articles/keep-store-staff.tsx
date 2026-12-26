import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("รู้ก่อนว่าคนออกมากแค่ไหน", "Know how many people leave"),
  t("ดูว่าออกตอนไหน", "Look at when they leave"),
  t("ดูแลให้ดีใน 30 วันแรก", "Look after the first 30 days"),
  t("เรื่องพื้นฐานที่ทำให้คนอยู่ต่อ", "Basics that make people stay"),
];

export default function KeepStoreStaff({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const cause = t("สิ่งที่ควรเช็ก", "What to check");
  const fix = t("เริ่มแก้จาก", "Start with");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          <strong>
            {t(
              "คนที่ลาออกในเดือนนั้น ÷ จำนวนพนักงานเฉลี่ย × 100 = อัตราลาออก",
              "Leavers in the month ÷ average headcount × 100 = turnover rate",
            )}
          </strong>
        </p>
        <p>
          {t(
            "เช่น ทีม 20 คน ลาออก 3 คน เท่ากับ 15% ต่อเดือน แยกดูตามสาขาและหัวหน้าทีมด้วย ถ้าคนออกกระจุกอยู่ที่เดียว ปัญหามักอยู่ที่สาขานั้น ไม่ได้อยู่ที่ค่าจ้างของทั้งทีม",
            "If 3 people leave a team of 20, that is 15% a month. Split the figure by store and by supervisor too. When leavers cluster in one place, the cause is usually there and not in the pay of the whole team.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ช่วงที่ออก", "When they leave")}</th>
              <th scope="col">{cause}</th>
              <th scope="col">{fix}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("สัปดาห์แรก", "First week")}</th>
              <td data-l={cause}>{t("งานจริงตรงกับที่บอกตอนสัมภาษณ์ไหม", "Is the job what the interview described?")}</td>
              <td data-l={fix}>
                {t("บอกเวลายืน กะ และเป้าขายตั้งแต่ประกาศงาน", "State standing time, shifts and targets in the job ad")}
              </td>
            </tr>
            <tr>
              <th scope="row">{t("เดือนที่ 1–3", "Months 1–3")}</th>
              <td data-l={cause}>{t("มีคนสอนงานและตอบคำถามไหม", "Is there someone to teach and answer questions?")}</td>
              <td data-l={fix}>{t("จับคู่กับพี่เลี้ยง และโทรหาทุกสัปดาห์", "Pair them with a mentor and call every week")}</td>
            </tr>
            <tr>
              <th scope="row">{t("หลังเดือนที่ 6", "After month 6")}</th>
              <td data-l={cause}>{t("เห็นทางเติบโตหรือรายได้ที่เพิ่มขึ้นไหม", "Can they see growth or higher income?")}</td>
              <td data-l={fix}>
                {t("กำหนดขั้นเป็นหัวหน้าทีม และเงื่อนไขที่วัดได้", "Set out the steps to supervisor, with clear conditions")}
              </td>
            </tr>
          </tbody>
        </table>
        <h2 id="part-3">{titles[2]}</h2>
        <ul>
          <li>
            {t(
              <>
                <strong>วันแรก:</strong> มีคนรอรับที่ร้าน พาไปรู้จักผู้จัดการสาขา ห้องพัก และทางเข้าพนักงาน
              </>,
              <>
                <strong>Day 1:</strong> someone meets them at the store and shows them the manager, rest area and staff
                entrance
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>วันที่ 7:</strong> โทรถามว่าเจออะไรยาก และแก้ให้ได้หนึ่งเรื่องทันที
              </>,
              <>
                <strong>Day 7:</strong> call to ask what is hard, and fix one thing straight away
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>วันที่ 30:</strong> คุยผลงานกันตัวต่อตัว พร้อมบอกว่าทำอะไรได้ดี
              </>,
              <>
                <strong>Day 30:</strong> review the work face to face, and say what they do well
              </>,
            )}
          </li>
        </ul>
        <h2 id="part-4">{titles[3]}</h2>
        <ul>
          <li>
            {t("จ่ายเงินตรงวัน และสลิปอ่านแล้วเข้าใจว่าคิดมาอย่างไร", "Pay on time, with a payslip that is easy to follow")}
          </li>
          <li>{t("แจ้งตารางกะล่วงหน้าอย่างน้อย 7 วัน", "Share the shift plan at least 7 days ahead")}</li>
          <li>
            {t("ลาป่วยแล้วมีคนแทน โดยพนักงานไม่ต้องหาเอง", "Provide a stand-in for sick leave, so staff need not find one")}
          </li>
          <li>{t("มีเบอร์คนที่โทรหาได้จริงเมื่อเจอปัญหาหน้างาน", "Give a number that someone answers when problems come up")}</li>
        </ul>
        <p>
          {t(
            "เมื่อมีคนลาออก ให้ถามคำถามเดียวว่าอะไรที่ถ้าเปลี่ยนแล้วจะอยู่ต่อ จดคำตอบไว้ทุกครั้ง ผ่านไปสามเดือนคุณจะเห็นเรื่องที่ซ้ำกัน และรู้ว่าควรแก้อะไรก่อน",
            "When someone leaves, ask one question: what change would have made you stay? Write down every answer. After three months you will see what repeats and know what to fix first.",
          )}
        </p>
      </div>
    </Thai>
  );
}
