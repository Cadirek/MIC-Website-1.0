import { say, type Lang, type Say } from "@/lib/lang";
import { Check, Checklist } from "@/components/article-tools";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("12–10 สัปดาห์ก่อนงาน: ตั้งเป้าและล็อกวัน", "12–10 weeks before: set the goal and fix the date"),
  t("9–7 สัปดาห์ก่อนงาน: วางคอนเซ็ปต์และเอกสาร", "9–7 weeks before: concept and paperwork"),
  t("6–4 สัปดาห์ก่อนงาน: ผลิตและเชิญคน", "6–4 weeks before: production and invitations"),
  t("3–1 สัปดาห์ก่อนงาน: ทดสอบทุกอย่าง", "3–1 weeks before: test everything"),
  t("วันงานและ 1 สัปดาห์หลังงาน", "Event day and the week after"),
];

export default function LaunchChecklist({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <Checklist total={20}>
        <h2 id="part-1">
          {t("12–10 สัปดาห์ก่อนงาน: ตั้งเป้าและล็อกวัน", "12–10 weeks before: set the goal and fix the date")}
        </h2>
        <ul className="ckl">
          <Check>
            {t(
              "เลือกเป้าหมายหลักข้อเดียว เช่น ยอดจอง จำนวนสื่อ หรือยอดขายสัปดาห์แรก",
              "Choose one main goal, such as pre-orders, media attendance or first-week sales",
            )}
          </Check>
          <Check>{t("ตั้งงบรวม และกันงบสำรองไว้ราว 10%", "Set the total budget and keep about 10% in reserve")}</Check>
          <Check>
            {t(
              "เลือกวันงาน โดยเลี่ยงวันหยุดยาวและงานใหญ่ในวงการเดียวกัน",
              "Choose the date, avoiding long holidays and major events in your industry",
            )}
          </Check>
          <Check>{t("ไปดูสถานที่จริงแล้วจอง", "Visit the venue, then book it")}</Check>
        </ul>
        <h2 id="part-2">
          {t(
            <>
              9–7 สัปดาห์ก่อนงาน: <span className="nw">วางคอนเซ็ปต์และเอกสาร</span>
            </>,
            <>9–7 weeks before: concept and paperwork</>,
          )}
        </h2>
        <ul className="ckl">
          <Check>{t("สรุปคอนเซ็ปต์และผังงาน", "Finalise the concept and floor plan")}</Check>
          <Check>
            {t(
              "เช็กใบอนุญาตที่ต้องใช้ เช่น ชิงโชค เครื่องขยายเสียง และการใช้พื้นที่",
              "Check which permits you need, such as for lucky draws, loudspeakers and use of the venue",
            )}
          </Check>
          <Check>{t("จองพิธีกร วิทยากร และการแสดง", "Book the MC, speakers and performers")}</Check>
          <Check>{t("ทำรายชื่อแขก สื่อ และ KOL", "List the guests, media and KOLs")}</Check>
        </ul>
        <h2 id="part-3">{t("6–4 สัปดาห์ก่อนงาน: ผลิตและเชิญคน", "6–4 weeks before: production and invitations")}</h2>
        <ul className="ckl">
          <Check>{t("อนุมัติแบบเวที บูธ และสื่อในงาน", "Approve the stage, booth and on-site media designs")}</Check>
          <Check>{t("เปิดลงทะเบียนและส่งบัตรเชิญ", "Open registration and send invitations")}</Check>
          <Check>{t("เขียนสคริปต์และคิวงานฉบับแรก", "Write the first script and running order")}</Check>
          <Check>{t("จัดทีมหน้างานและอบรมเรื่องสินค้า", "Assign the on-site team and train them on the product")}</Check>
        </ul>
        <h2 id="part-4">{t("3–1 สัปดาห์ก่อนงาน: ทดสอบทุกอย่าง", "3–1 weeks before: test everything")}</h2>
        <ul className="ckl">
          <Check>{t("ยืนยันผู้ร่วมงานอีกรอบ", "Confirm attendees again")}</Check>
          <Check>
            {t(
              "ทดสอบสินค้าตัวอย่าง ระบบลงทะเบียน และอินเทอร์เน็ต",
              "Test the product samples, registration system and internet",
            )}
          </Check>
          <Check>
            {t(
              "ทำแผนสำรอง เช่น ฝนตก ไฟดับ หรือวิทยากรมาไม่ได้",
              "Make a back-up plan for rain, a power cut or a speaker who cannot come",
            )}
          </Check>
          <Check>{t("ซ้อมใหญ่กับทีมหน้างานและพิธีกร", "Hold a full rehearsal with the on-site team and MC")}</Check>
        </ul>
        <h2 id="part-5">{t("วันงานและ 1 สัปดาห์หลังงาน", "Event day and the week after")}</h2>
        <ul className="ckl">
          <Check>{t("นัดทีมสรุปหน้าที่ก่อนเปิดประตู", "Brief the team on their duties before the doors open")}</Check>
          <Check>{t("เก็บรายชื่อลูกค้าที่สนใจ พร้อมขอความยินยอม", "Collect leads, with their consent")}</Check>
          <Check>{t("ส่งภาพและข่าวให้สื่อภายใน 24 ชั่วโมง", "Send photos and news to the media within 24 hours")}</Check>
          <Check>
            {t("สรุปผลเทียบกับเป้าหมาย และจดสิ่งที่จะปรับ", "Compare the results with the goal and note what to improve")}
          </Check>
        </ul>
        <div className="box">
          <h2>{t("ถ้ามีเวลาน้อยกว่า 3 เดือน", "If you have less than 3 months")}</h2>
          <p>
            {t(
              "ตัดงานที่ใช้เวลานานออกก่อน เช่น เลือกสถานที่ที่มีเวทีและระบบเสียงอยู่แล้ว ใช้บูธสำเร็จรูปแทนการสร้างใหม่ และเลี่ยงกิจกรรมที่ต้องขอใบอนุญาต",
              "Cut the slowest tasks first. For example, choose a venue that already has a stage and sound system, use a ready-made booth instead of building one, and avoid activities that need a permit.",
            )}
          </p>
        </div>
      </Checklist>
    </Thai>
  );
}
