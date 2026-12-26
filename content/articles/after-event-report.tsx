import { say, type Lang, type Say } from "@/lib/lang";
import { Link } from "@/components/link";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("หน้าแรกตอบว่าได้ตามเป้าไหม", "Page one: did you reach the goal?"),
  t("ตัวเลขที่ควรมีในรายงาน", "Numbers the report should have"),
  t("เปลี่ยนงบเป็นต้นทุนต่อผลลัพธ์", "Turn the budget into cost per result"),
  t("จบด้วยสิ่งที่จะทำต่างไป", "End with what you will do differently"),
];

export default function AfterEventReport({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const source = t("เก็บจากไหน", "Where it comes from");
  const answers = t("ตอบคำถามอะไร", "What it answers");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ผู้บริหารมักอ่านแค่หน้าแรก ให้เขียนเป้าหมาย ผลที่ได้ และเหตุผลสั้นๆ ไว้ตรงนั้น เช่น ตั้งเป้าลูกค้าลงทะเบียน 200 คน ได้ 150 คน เพราะฝนตกในช่วงบ่ายของวันแรก",
            "Executives often read only the first page. Put the goal, the result and a short reason there. For example: the goal was 200 registrations, we got 150, because it rained on the first afternoon.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ตัวเลข", "Number")}</th>
              <th scope="col">{source}</th>
              <th scope="col">{answers}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("จำนวนผู้ร่วมงาน", "Attendance")}</th>
              <td data-l={source}>{t("ระบบลงทะเบียนหรือการนับหน้างาน", "Registration system or a count on site")}</td>
              <td data-l={answers}>{t("คนมาตามที่คาดไหม", "Did the expected number come?")}</td>
            </tr>
            <tr>
              <th scope="row">{t("รายชื่อที่ติดต่อต่อได้", "Contacts to follow up")}</th>
              <td data-l={source}>{t("แบบฟอร์มที่ลูกค้ายินยอมให้ติดต่อ", "Forms where customers agreed to be contacted")}</td>
              <td data-l={answers}>{t("ฝ่ายขายได้งานต่อเท่าไร", "How much can sales work with?")}</td>
            </tr>
            <tr>
              <th scope="row">{t("ยอดขายหรือยอดจอง", "Sales or orders")}</th>
              <td data-l={source}>{t("ใบเสร็จและใบจองในงาน", "Receipts and orders at the event")}</td>
              <td data-l={answers}>{t("งานสร้างรายได้ทันทีเท่าไร", "How much income came straight away?")}</td>
            </tr>
            <tr>
              <th scope="row">{t("ความพึงพอใจ", "Satisfaction")}</th>
              <td data-l={source}>{t("แบบสอบถาม 3 ข้อก่อนกลับ", "A 3-question survey on the way out")}</td>
              <td data-l={answers}>{t("ช่วงไหนดี ช่วงไหนควรตัด", "Which parts worked, and which to cut?")}</td>
            </tr>
          </tbody>
        </table>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เอางบทั้งหมดหารด้วยผลลัพธ์หลัก เช่น งบ 300,000 บาท ได้รายชื่อลูกค้า 150 ราย เท่ากับ 2,000 บาทต่อราย แล้วเทียบกับช่องทางอื่นที่คุณใช้หาลูกค้า ตัวเลขเดียวนี้ช่วยให้คนที่ไม่ได้ไปงานเข้าใจความคุ้มค่า",
            "Divide the total budget by the main result. A budget of 300,000 baht that brings 150 contacts is 2,000 baht each. Compare that with your other ways of finding customers. This one number helps people who were not there see the value.",
          )}
        </p>
        <p className="small">{t("ตัวเลขเป็นตัวอย่าง ไม่ใช่ราคากลาง", "These numbers are examples, not market prices")}</p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ประชุมทีมภายใน 3 วันหลังจบงาน ตอนที่ทุกคนยังจำรายละเอียดได้ แล้วเลือกเรื่องที่ควรทำซ้ำ 3 ข้อ และเรื่องที่ต้องแก้ 3 ข้อ พร้อมชื่อคนรับผิดชอบ",
            "Meet the team within 3 days, while everyone still remembers the details. Choose 3 things to repeat and 3 to fix, each with a person in charge.",
          )}
        </p>
        <div className="box">
          <h2>{t("ส่งรายงานภายใน 7 วัน พร้อมสิ่งเหล่านี้", "Send the report within 7 days, with")}</h2>
          <ul>
            <li>{t("ภาพถ่าย 10 ภาพที่เล่าเรื่องงานได้ครบ", "10 photos that tell the story of the event")}</li>
            <li>{t("งบที่ตั้งไว้ เทียบกับที่จ่ายจริง", "Planned budget against actual spending")}</li>
            <li>{t("รายชื่อลูกค้าที่ส่งให้ฝ่ายขายแล้ว", "Contacts already passed to sales")}</li>
          </ul>
        </div>
        <p>
          {t(
            <>
              ยังไม่ได้ตั้งเป้าหมายของงานหน้า อ่านต่อใน{" "}
              <Link href="/insights/event-brief">เขียน Brief งานอีเวนต์ ให้ได้ราคาที่เทียบกันได้</Link>
            </>,
            <>
              No goal for the next event yet? Read{" "}
              <Link href="/insights/event-brief">how to write an event brief that gets comparable quotes</Link>.
            </>,
          )}
        </p>
      </div>
    </Thai>
  );
}
