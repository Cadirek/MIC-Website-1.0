import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("สอนสินค้าให้จบใน 3 คำถาม", "Teach the product in 3 questions"),
  t("เตรียมคำตอบของคำถามที่เจอบ่อย", "Prepare answers to common questions"),
  t("ซ้อมขายกับคนจริง", "Practise selling to a real person"),
  t("ตัวอย่างตารางอบรม 1 วัน", "A sample one-day schedule"),
];

export default function TrainSalesTeam({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const topic = t("หัวข้อ", "Topic");
  const result = t("จบแล้วต้องทำได้", "Staff can then");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "พนักงานใหม่จำสเปกทั้งหมดในวันเดียวไม่ได้ เริ่มจากให้ตอบ 3 คำถามนี้ด้วยคำพูดของตัวเอง",
            "New staff cannot remember every specification in a day. Start by having them answer these 3 questions in their own words:",
          )}
        </p>
        <ul>
          <li>{t("สินค้านี้เหมาะกับใคร", "Who is this product for?")}</li>
          <li>{t("ต่างจากยี่ห้อข้างๆ บนชั้นอย่างไร", "How does it differ from the brand next to it?")}</li>
          <li>{t("ใช้อย่างไร และต้องระวังอะไร", "How is it used, and what needs care?")}</li>
        </ul>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "รวบรวม 10 คำถามที่ลูกค้าถามบ่อยจากทีมเดิมหรือจากร้าน แล้วเขียนคำตอบสั้นๆ ให้ทุกคนใช้ชุดเดียวกัน คำถามที่ไม่มีคำตอบให้บอกลูกค้าตรงๆ และรู้ว่าต้องโทรหาใคร",
            "Collect 10 common questions from the current team or the store, and write short answers for everyone to share. If there is no answer, staff should say so honestly and know whom to call.",
          )}
        </p>
        <p>
          {t(
            "กำหนดด้วยว่าเรื่องไหนพูดได้และพูดไม่ได้ โดยเฉพาะสินค้าสุขภาพและความงาม ให้พูดคุณสมบัติเท่าที่ฉลากและเอกสารของแบรนด์ระบุ",
            "Also set out what staff may and may not say. For health and beauty products in particular, keep to what the label and the brand’s documents state.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "ให้ผลัดกันเป็นลูกค้าและพนักงานขาย รอบละ 3 นาที แล้วบอกสิ่งที่ทำได้ดีหนึ่งข้อกับสิ่งที่ควรแก้หนึ่งข้อ ซ้อมให้ครบ 3 สถานการณ์",
            "Take turns as customer and salesperson, 3 minutes a round. After each one, name one thing that went well and one to improve. Cover 3 situations:",
          )}
        </p>
        <ul>
          <li>{t("ลูกค้าที่เดินดูเฉยๆ และยังไม่ได้ถามอะไร", "A customer who is only looking")}</li>
          <li>{t("ลูกค้าที่บอกว่าราคาแพงกว่าอีกยี่ห้อ", "A customer who says another brand is cheaper")}</li>
          <li>{t("ลูกค้าที่ไม่พอใจสินค้าที่ซื้อไปแล้ว", "A customer who is unhappy with an earlier purchase")}</li>
        </ul>
        <h2 id="part-4">{titles[3]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ช่วงเวลา", "Time")}</th>
              <th scope="col">{topic}</th>
              <th scope="col">{result}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">09:00–10:30</th>
              <td data-l={topic}>{t("แบรนด์และสินค้า", "Brand and products")}</td>
              <td data-l={result}>{t("ตอบ 3 คำถามหลักได้", "Answer the 3 main questions")}</td>
            </tr>
            <tr>
              <th scope="row">10:45–12:00</th>
              <td data-l={topic}>{t("คำถามที่พบบ่อย", "Common questions")}</td>
              <td data-l={result}>{t("ตอบได้โดยไม่เปิดเอกสาร", "Answer without the document")}</td>
            </tr>
            <tr>
              <th scope="row">13:00–15:00</th>
              <td data-l={topic}>{t("ซ้อมขาย", "Sales practice")}</td>
              <td data-l={result}>{t("ผ่านครบ 3 สถานการณ์", "Handle all 3 situations")}</td>
            </tr>
            <tr>
              <th scope="row">15:15–16:30</th>
              <td data-l={topic}>{t("กฎของร้าน รายงาน และการลา", "Store rules, reports and leave")}</td>
              <td data-l={result}>{t("ส่งรายงานยอดขายได้เอง", "Send a sales report alone")}</td>
            </tr>
          </tbody>
        </table>
        <p>
          {t(
            "วันแรกในร้านให้ทำงานคู่กับคนที่มีประสบการณ์ แล้วโทรถามอีกครั้งเมื่อครบหนึ่งสัปดาห์ว่าเจอคำถามไหนที่ยังตอบไม่ได้",
            "On the first day in store, pair new staff with someone experienced. Call them after a week to ask which questions they still cannot answer.",
          )}
        </p>
      </div>
    </Thai>
  );
}
