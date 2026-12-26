import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("เลือกจากประเภทของงาน", "Match the MC to the event"),
  t("ขอดูอะไรก่อนตัดสินใจ", "What to ask for before you decide"),
  t("ข้อมูลที่ต้องส่งให้พิธีกร", "What to send the MC"),
  t("ซ้อมด้วยกันก่อนวันงาน", "Rehearse together before the day"),
];

export default function ChooseMc({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const fits = t("พิธีกรที่เหมาะ", "MC who fits");
  const focus = t("ต้องเน้น", "Focus on");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("งาน", "Event")}</th>
              <th scope="col">{fits}</th>
              <th scope="col">{focus}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("สัมมนาและงานองค์กร", "Seminars and corporate events")}</th>
              <td data-l={fits}>{t("พูดชัด สุภาพ และสรุปประเด็นได้", "Clear, polite and able to sum up")}</td>
              <td data-l={focus}>{t("ชื่อ ตำแหน่ง และเวลา", "Names, titles and timing")}</td>
            </tr>
            <tr>
              <th scope="row">{t("งานเปิดตัวสินค้า", "Product launches")}</th>
              <td data-l={fits}>{t("เล่าเรื่องสินค้าให้เข้าใจง่าย", "Explains the product simply")}</td>
              <td data-l={focus}>{t("ข้อความหลักของแบรนด์", "The brand’s main message")}</td>
            </tr>
            <tr>
              <th scope="row">{t("บูธและ Roadshow", "Booths and roadshows")}</th>
              <td data-l={fits}>{t("พลังเยอะ และชวนคนที่เดินผ่านเก่ง", "Lively and good at inviting passers-by")}</td>
              <td data-l={focus}>{t("เกม โปรโมชัน และการเรียกคน", "Games, promotions and drawing a crowd")}</td>
            </tr>
            <tr>
              <th scope="row">{t("งานเลี้ยงบริษัท", "Company parties")}</th>
              <td data-l={fits}>{t("เป็นกันเอง และรู้ว่ามุกไหนควรเลี่ยง", "Friendly, and knows which jokes to avoid")}</td>
              <td data-l={focus}>{t("บรรยากาศและการมีส่วนร่วม", "Mood and participation")}</td>
            </tr>
          </tbody>
        </table>
        <h2 id="part-2">{titles[1]}</h2>
        <ul>
          <li>{t("วิดีโองานจริงแบบไม่ตัดต่อ อย่างน้อย 3 นาที", "At least 3 minutes of unedited video from a real event")}</li>
          <li>{t("งานประเภทเดียวกับของคุณที่เคยทำ", "Events like yours that the MC has hosted")}</li>
          <li>{t("ภาษาที่ใช้ได้ ถ้ามีแขกต่างชาติ", "Languages, if you have foreign guests")}</li>
          <li>
            {t("ราคารวมวันซ้อม ค่าเดินทาง และค่าล่วงเวลาหรือยัง", "Whether the fee covers rehearsal, travel and overtime")}
          </li>
          <li>{t("ถ้าป่วยหรือมาไม่ได้ ใครจะมาแทน", "Who will step in if the MC is ill or cannot come")}</li>
        </ul>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "ส่งให้อย่างน้อยหนึ่งสัปดาห์ก่อนงาน เพื่อให้มีเวลาถามกลับและปรับสคริปต์ให้เป็นภาษาพูด",
            "Send these at least a week ahead, so that there is time for questions and for turning the script into natural speech:",
          )}
        </p>
        <ul>
          <li>{t("ลำดับงานพร้อมเวลาของแต่ละช่วง", "The running order, with a time for each part")}</li>
          <li>{t("ชื่อและตำแหน่งของแขก พร้อมคำอ่าน", "Guest names and titles, with how to pronounce them")}</li>
          <li>{t("ข้อความที่ต้องพูด และเรื่องที่ห้ามพูด", "What must be said, and what must not")}</li>
          <li>{t("ชุดและสีที่เข้ากับงาน", "Dress and colours that suit the event")}</li>
        </ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ให้พิธีกรซ้อมบนเวทีจริงพร้อมไมค์ จอ และทีมคุมคิว ลองช่วงที่พลาดง่ายก่อน เช่น การเชิญแขกขึ้นเวที การเปิดวิดีโอ และการมอบรางวัล แล้วตกลงสัญญาณมือไว้ใช้เมื่อต้องเร่งหรือยืดเวลา",
            "Have the MC rehearse on the real stage with the microphone, screen and show caller. Try the risky parts first, such as inviting guests on stage, playing videos and giving awards. Agree on hand signals for speeding up or filling time.",
          )}
        </p>
      </div>
    </Thai>
  );
}
