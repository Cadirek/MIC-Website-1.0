import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("แบ่งจุดบริการก่อนนับคน", "List the service points before counting people"),
  t("คำนวณจากชั่วโมงที่คนแน่นที่สุด", "Plan for the busiest hour"),
  t("จัดกะให้ทีมไหวจนจบงาน", "Set shifts the crew can keep up"),
  t("ซ้อมก่อน แล้วตกลงวิธีสื่อสาร", "Rehearse, and agree how to communicate"),
];

export default function FestivalCrew({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "แต่ละจุดใช้ทักษะไม่เหมือนกัน เขียนให้ครบก่อนว่ามีจุดไหนบ้าง แล้วค่อยเลือกคนให้ตรงงาน",
            "Each service point needs different skills. List all of them first, then match people to the work.",
          )}
        </p>
        <ul>
          <li>
            {t(
              <>
                <strong>ลงทะเบียนและตรวจบัตร:</strong> ทำงานเร็ว ใจเย็น และใช้เครื่องสแกนได้
              </>,
              <>
                <strong>Registration and ticket check:</strong> fast, calm and able to use a scanner
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>จุดเติมเงินและจุดขาย:</strong> ละเอียด เคยรับเงิน และทวนยอดทุกครั้ง
              </>,
              <>
                <strong>Top-up and sales points:</strong> careful, used to handling money and always repeats the amount
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>จุดให้ข้อมูล:</strong> รู้ผังงาน และพูดภาษาที่ผู้ร่วมงานใช้
              </>,
              <>
                <strong>Information point:</strong> knows the site map and speaks the visitors’ languages
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>ทีมสนับสนุน:</strong> เติมของ ดูแลคิว และแทนคนที่ไปพัก
              </>,
              <>
                <strong>Support team:</strong> restocks, looks after queues and covers breaks
              </>,
            )}
          </li>
        </ul>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ถ้าคิดจากจำนวนคนทั้งวัน คิวจะยาวในช่วงที่คนมาพร้อมกัน ให้คิดจากชั่วโมงที่แน่นที่สุดด้วยสูตรนี้",
            "If you plan from the total for the day, queues grow when everyone arrives at once. Use the busiest hour instead:",
          )}
        </p>
        <p>
          <strong>
            {t(
              "จำนวนคนในชั่วโมงนั้น × นาทีที่ใช้ต่อคน ÷ 60 = จำนวนพนักงานที่ต้องมี",
              "People in that hour × minutes per person ÷ 60 = staff needed",
            )}
          </strong>
        </p>
        <p>
          {t(
            "เช่น มีคนเข้า 600 คน ใช้เวลาตรวจบัตรคนละ 1 นาที ต้องมีพนักงาน 10 คน จากนั้นบวกคนแทนช่วงพักและคนสำรอง เพราะสูตรนี้คิดแบบที่ทุกคนทำงานต่อเนื่องไม่หยุด",
            "For example, 600 people arriving with 1 minute per ticket check need 10 staff. Then add people to cover breaks and stand-ins, because the formula assumes everyone works without stopping.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <ul>
          <li>
            {t(
              "ให้กะเหลื่อมกัน เพื่อส่งงานต่อโดยไม่ต้องปิดจุดบริการ",
              "Overlap the shifts so that handovers do not close a service point",
            )}
          </li>
          <li>{t("สลับคนระหว่างจุดกลางแดดกับจุดในร่ม", "Rotate people between points in the sun and in the shade")}</li>
          <li>
            {t("เตรียมน้ำดื่ม ที่พัก และอาหารให้ตรงเวลากะ", "Have water, a rest area and meals ready at the right times")}
          </li>
          <li>{t("งานที่เลิกดึก ต้องมีรถกลับหรือที่พักให้ทีม", "For late finishes, arrange transport home or accommodation")}</li>
        </ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ให้ทีมเดินดูพื้นที่จริงและลองใช้เครื่องก่อนเปิดงาน แล้วกำหนดหัวหน้าจุดละหนึ่งคน พนักงานแจ้งหัวหน้าจุด หัวหน้าจุดแจ้งคนคุมงาน เรื่องจะไม่ตกหล่นและไม่ต้องคุยพร้อมกันทั้งทีม",
            "Have the crew walk the site and try the equipment before opening. Then name one leader for each point. Staff report to the point leader, and leaders report to the event manager, so that nothing is missed and the channel stays clear.",
          )}
        </p>
        <div className="box">
          <h2>{t("ยืนยันให้ครบก่อนวันงาน", "Confirm before the event")}</h2>
          <ul>
            <li>{t("รายชื่อทีม กะ จุดประจำ และเบอร์ติดต่อ", "Crew names, shifts, positions and phone numbers")}</li>
            <li>{t("ชุด บัตรทีมงาน และจุดนัดพบ", "Uniforms, crew passes and the meeting point")}</li>
            <li>{t("วิธีนับและส่งเงินเมื่อปิดกะ", "How cash is counted and handed over at the end of a shift")}</li>
            <li>{t("แผนเมื่อฝนตก ไฟดับ หรือมีคนเจ็บ", "What to do in rain, a power cut or an injury")}</li>
            <li>
              {t("จำนวนคนสำรอง และเวลาที่มาถึงหน้างานได้", "How many stand-ins there are, and how soon they can arrive")}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
