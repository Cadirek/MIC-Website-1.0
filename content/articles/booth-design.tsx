import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("ป้ายหลักต้องอ่านจบขณะเดินผ่าน", "Make the main sign readable while walking past"),
  t("เปิดทางให้คนเดินเข้า", "Leave a clear way in"),
  t("วางของที่ลองได้ไว้ด้านหน้า", "Put things to try at the front"),
  t("แบ่งหน้าที่ทีมในบูธ", "Give each person in the booth a job"),
];

export default function BoothDesign({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "คนเดินงานเห็นบูธของคุณเพียงไม่กี่วินาที ป้ายหลักจึงควรบอกเรื่องเดียว คือลูกค้าจะได้อะไร ส่วนชื่อรุ่นและรายละเอียดเก็บไว้บนโต๊ะหรือแผ่นพับ",
            "Visitors see your booth for only a few seconds, so the main sign should say one thing: what the customer gets. Keep model names and details for the table or a leaflet.",
          )}
        </p>
        <ul>
          <li>{t("ใช้ข้อความหลักไม่เกินหนึ่งบรรทัด", "Keep the main message to one line")}</li>
          <li>{t("ติดให้สูงกว่าหัวคน เพื่อให้เห็นตอนคนเยอะ", "Hang it above head height so that it shows in a crowd")}</li>
          <li>{t("ลองยืนดูจากทางเดินฝั่งตรงข้ามก่อนสั่งผลิต", "Check a print-out from across the aisle before production")}</li>
        </ul>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "โต๊ะยาวที่ขวางหน้าบูธทำให้คนหยุดอยู่แค่ทางเดิน ย้ายโต๊ะไปชิดด้านข้างหรือด้านหลัง แล้วเว้นทางเข้าให้กว้างพอที่สองคนเดินสวนกันได้",
            "A long table across the front keeps people in the aisle. Move it to the side or the back, and leave an entrance wide enough for two people to pass.",
          )}
        </p>
        <p>
          {t(
            "ถ้าบูธเล็กมากจนเดินเข้าไม่ได้ ให้ใช้เคาน์เตอร์เล็กที่มุมเดียว และให้พนักงานยืนด้านข้างแทนการยืนหลังโต๊ะ",
            "If the booth is too small to enter, use one small counter in a corner and have staff stand beside it instead of behind it.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "ของที่จับ ชิม หรือกดเล่นได้ช่วยให้คนหยุดโดยไม่ต้องเรียก วางไว้ใกล้ทางเดินที่สุด แล้วไล่ความละเอียดเข้าไปด้านใน",
            "Things to touch, taste or press make people stop without being called. Place them closest to the aisle and put more detail further inside.",
          )}
        </p>
        <ul>
          <li>
            {t(
              <>
                <strong>ด้านหน้า:</strong> สินค้าทดลองหรือตัวอย่าง
              </>,
              <>
                <strong>Front:</strong> a product to try, or samples
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>ตรงกลาง:</strong> จุดสาธิตและพนักงานแนะนำ
              </>,
              <>
                <strong>Middle:</strong> the demonstration point and staff
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>ด้านใน:</strong> ที่นั่งคุย จุดลงทะเบียน และที่เก็บของ
              </>,
              <>
                <strong>Inside:</strong> seats for talks, registration and storage
              </>,
            )}
          </li>
        </ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ถ้าทุกคนยืนรอตอบคำถามเหมือนกัน จะไม่มีใครเก็บรายชื่อลูกค้า ให้คนหนึ่งชวนคนเข้าบูธ คนหนึ่งสาธิต และอีกคนเก็บข้อมูลกับนัดติดตาม แล้วสลับกันทุกชั่วโมง",
            "If everyone waits to answer questions, nobody collects contacts. Have one person invite visitors in, one demonstrate, and one take details and arrange follow-ups. Rotate every hour.",
          )}
        </p>
        <div className="box">
          <h2>{t("เช็กก่อนเปิดบูธ", "Check before opening")}</h2>
          <ul>
            <li>{t("ไฟส่องสินค้าและป้ายหลักติดครบทุกดวง", "Lights on the products and main sign all work")}</li>
            <li>{t("ปลั๊กและสายไฟไม่ขวางทางเดิน", "Sockets and cables are clear of the walkway")}</li>
            <li>{t("กล่องและกระเป๋าทีมงานเก็บพ้นสายตา", "Boxes and staff bags are out of sight")}</li>
            <li>{t("อุปกรณ์เก็บรายชื่อใช้ได้ แม้ไม่มีอินเทอร์เน็ต", "Contacts can be recorded even without internet")}</li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
