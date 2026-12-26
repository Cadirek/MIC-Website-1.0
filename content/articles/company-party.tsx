import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("ตกลง 3 เรื่องนี้ก่อนเลือกธีม", "Settle 3 things before the theme"),
  t("รายการที่ต้องอยู่ในงบ", "What belongs in the budget"),
  t("ตัวอย่างลำดับงาน 4 ชั่วโมง", "A sample 4-hour running order"),
  t("เรื่องที่มักลืม", "Things that are often forgotten"),
];

export default function CompanyParty({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const what = t("ช่วงงาน", "Part");
  const prepare = t("ต้องเตรียม", "Prepare");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <ul>
          <li>
            {t(
              <>
                <strong>วันงาน:</strong> เลี่ยงวันปิดรอบบัญชีและวันที่สาขาขายดี ถ้าจัดปลายปีให้จองสถานที่ก่อนเรื่องอื่น
              </>,
              <>
                <strong>Date:</strong> avoid accounting deadlines and busy days for your stores. At the end of the year,
                book the venue before anything else.
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>จำนวนคน:</strong> ถามด้วยแบบฟอร์มสั้นๆ พร้อมอาหารที่แพ้หรือไม่ทาน
              </>,
              <>
                <strong>Headcount:</strong> use a short form that also asks about allergies and food people do not eat
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>งบต่อคน:</strong> ใช้ตัวเลขนี้คุยกับทุกร้านและทุกสถานที่ จะเทียบราคาได้ง่าย
              </>,
              <>
                <strong>Budget per person:</strong> use it with every venue and supplier, so that prices are easy to
                compare
              </>,
            )}
          </li>
        </ul>
        <h2 id="part-2">{titles[1]}</h2>
        <ul>
          <li>{t("สถานที่ อาหาร เครื่องดื่ม และค่าบริการ", "Venue, food, drinks and service charge")}</li>
          <li>{t("เวที แสง เสียง และจอ", "Stage, lighting, sound and screens")}</li>
          <li>{t("พิธีกร วงดนตรี หรือดีเจ", "MC, band or DJ")}</li>
          <li>{t("ของรางวัล ของที่ระลึก และป้ายถ่ายภาพ", "Prizes, gifts and a photo backdrop")}</li>
          <li>{t("รถรับส่ง หรือค่าเดินทางกลับบ้าน", "Transport, or the cost of getting home")}</li>
          <li>{t("เงินสำรองสำหรับคนที่มาเพิ่มและเวลาที่เกิน", "A reserve for extra guests and extra time")}</li>
        </ul>
        <h2 id="part-3">{titles[2]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("เวลา", "Time")}</th>
              <th scope="col">{what}</th>
              <th scope="col">{prepare}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">18:00–18:45</th>
              <td data-l={what}>{t("ลงทะเบียนและถ่ายภาพ", "Registration and photos")}</td>
              <td data-l={prepare}>
                {t("รายชื่อ เครื่องดื่มต้อนรับ และเพลงเบาๆ", "Name list, welcome drinks and soft music")}
              </td>
            </tr>
            <tr>
              <th scope="row">18:45–19:15</th>
              <td data-l={what}>{t("เปิดงานและคำขอบคุณ", "Opening and thanks")}</td>
              <td data-l={prepare}>{t("สคริปต์ และวิดีโอสรุปปี", "Script and a video of the year")}</td>
            </tr>
            <tr>
              <th scope="row">19:15–20:15</th>
              <td data-l={what}>{t("อาหารและดนตรี", "Dinner and music")}</td>
              <td data-l={prepare}>{t("อาหารสำหรับคนที่แพ้หรือไม่ทานเนื้อ", "Meals for allergies and vegetarians")}</td>
            </tr>
            <tr>
              <th scope="row">20:15–21:15</th>
              <td data-l={what}>{t("มอบรางวัลและเกม", "Awards and games")}</td>
              <td data-l={prepare}>{t("ลำดับรางวัล และคำอ่านชื่อผู้รับ", "Order of awards and how to say each name")}</td>
            </tr>
            <tr>
              <th scope="row">21:15–22:00</th>
              <td data-l={what}>{t("ช่วงสนุกและปิดงาน", "Party time and close")}</td>
              <td data-l={prepare}>{t("เพลงปิดงาน และรถกลับ", "Closing song and transport home")}</td>
            </tr>
          </tbody>
        </table>
        <h2 id="part-4">{titles[3]}</h2>
        <ul>
          <li>
            {t("เวลาที่สถานที่ให้ใช้เสียงได้ และค่าใช้จ่ายถ้าเลิกช้า", "The venue’s sound limit, and the cost of finishing late")}
          </li>
          <li>{t("เวลาเข้าติดตั้งและเก็บของของทีมงาน", "Set-up and take-down times for the crew")}</li>
          <li>{t("ที่จอดรถ และป้ายบอกทาง", "Parking and direction signs")}</li>
          <li>
            {t("คนที่ทำกะกลางคืนหรืออยู่ต่างจังหวัด จะร่วมงานอย่างไร", "How night-shift and provincial staff can take part")}
          </li>
          <li>{t("ใครเป็นคนตัดสินใจแทนผู้บริหารในคืนนั้น", "Who makes decisions for management on the night")}</li>
        </ul>
      </div>
    </Thai>
  );
}
