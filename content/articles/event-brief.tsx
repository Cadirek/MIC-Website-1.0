import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("เริ่มจากเป้าหมายข้อเดียว", "Start with one goal"),
  t("8 เรื่องที่ต้องมีใน Brief", "8 things every brief needs"),
  t("บอกช่วงงบตั้งแต่แรก", "Give a budget range from the start"),
  t("ให้ทุกรายเสนอราคาในแบบเดียวกัน", "Have everyone quote in the same format"),
];

export default function EventBrief({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              เขียนให้จบในประโยคเดียวว่าหลังงานแล้วอยากให้เกิดอะไร เช่น &quot;ให้ร้านค้า 100 ราย สั่งสินค้ารุ่นใหม่ในงาน&quot;
              เป้าหมายแบบนี้ช่วยให้ออร์แกไนเซอร์เลือกได้ว่าควรใช้งบกับเวที จุดทดลองสินค้า หรือทีมขาย
            </>,
            <>
              Write one sentence about what should happen because of the event, such as “100 dealers order the new model
              at the event”. A goal like this tells the organiser whether to spend on the stage, the product trial area
              or the sales team.
            </>,
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <ul>
          <li>{t("เป้าหมาย และตัวเลขที่ใช้วัดผล", "The goal, and the number that will measure it")}</li>
          <li>{t("ผู้ร่วมงานเป็นใคร และมากี่คน", "Who will attend, and how many")}</li>
          <li>{t("วันงาน เวลา และวันที่เลื่อนได้หรือไม่ได้", "Date and time, and whether the date can move")}</li>
          <li>{t("สถานที่ หรือพื้นที่ที่สนใจ", "The venue, or the area you are interested in")}</li>
          <li>{t("สิ่งที่ต้องมีในงาน และสิ่งที่ตัดได้", "What the event must have, and what can be cut")}</li>
          <li>{t("ช่วงงบ และรวม VAT แล้วหรือยัง", "The budget range, and whether it includes VAT")}</li>
          <li>
            {t("งานที่ทีมคุณทำเอง เช่น เชิญแขกหรือทำกราฟิก", "What your own team will do, such as invitations or graphics")}
          </li>
          <li>{t("ใครเป็นคนอนุมัติ และต้องสรุปภายในวันไหน", "Who approves the plan, and by what date")}</li>
        </ul>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            <>
              ถ้าไม่บอกงบ แต่ละรายจะเดาคนละขนาด คุณจะได้ราคาที่ห่างกันมากและเทียบกันไม่ได้ ให้บอกเป็นช่วงแทนตัวเลขเดียว
              แล้วขอให้แยกเป็นสองส่วน คือส่วนที่จำเป็น และส่วนเสริมที่ตัดออกได้
            </>,
            <>
              Without a budget, each organiser guesses a different size of event, and you get prices that are far apart
              and cannot be compared. Give a range instead of one number, and ask for two parts: what is essential, and
              extras that can be removed.
            </>,
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ส่ง Brief ฉบับเดียวกันให้ทุกราย พร้อมหัวข้อราคาที่อยากให้แยก เช่น",
            "Send the same brief to everyone, with the price headings you want listed separately, such as:",
          )}
        </p>
        <ul>
          <li>{t("สถานที่ และค่าไฟหรือค่าล่วงเวลาของสถานที่", "Venue, including electricity and overtime charges")}</li>
          <li>{t("เวที แสง เสียง และจอ", "Stage, lighting, sound and screens")}</li>
          <li>{t("งานผลิต เช่น บูธ ป้าย และของตกแต่ง", "Production, such as booths, signs and decoration")}</li>
          <li>{t("พิธีกร การแสดง และทีมหน้างาน", "MC, performers and on-site crew")}</li>
          <li>{t("ค่าบริหารงาน", "Management fee")}</li>
        </ul>
        <p>
          {t(
            "ถ้ามีรายหนึ่งถามเพิ่ม ให้ส่งคำตอบเดียวกันถึงทุกราย ข้อเสนอที่ได้จะตั้งต้นจากข้อมูลชุดเดียวกัน",
            "If one organiser asks a question, send the answer to all of them, so that every proposal starts from the same information.",
          )}
        </p>
        <div className="box">
          <h2>{t("ก่อนกดส่ง Brief", "Before you send the brief")}</h2>
          <ul>
            <li>
              {t("คนที่ไม่รู้จักงานนี้ อ่านแล้วเข้าใจใน 5 นาที", "Someone new to the project can understand it in 5 minutes")}
            </li>
            <li>
              {t("มีชื่อและเบอร์ของคนตอบคำถามคนเดียว", "It names one person who answers questions, with a phone number")}
            </li>
            <li>{t("บอกวันส่งข้อเสนอ และวันประกาศผล", "It states the proposal deadline and the decision date")}</li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
