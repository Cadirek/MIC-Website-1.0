import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("ข้อมูลตั้งต้นที่ส่งครั้งเดียว", "Starting data you send once"),
  t("ข้อมูลที่ส่งทุกเดือน", "Data you send every month"),
  t("วันครบกำหนดที่ห้ามพลาด", "Dates you cannot miss"),
  t("ใครเห็นข้อมูลเงินเดือนได้บ้าง", "Who may see salary data"),
];

export default function PayrollHandover({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const due = t("ครบกำหนด", "Due");
  const who = t("ส่งที่", "Sent to");
  const revenue = t("กรมสรรพากร", "Revenue Department");
  const sso = t("สำนักงานประกันสังคม", "Social Security Office");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <ul>
          <li>{t("รายชื่อพนักงาน วันเริ่มงาน และตำแหน่ง", "Staff names, start dates and positions")}</li>
          <li>
            {t("ค่าจ้าง เบี้ยเลี้ยง และรายการหักประจำของแต่ละคน", "Each person’s pay, allowances and regular deductions")}
          </li>
          <li>{t("เลขบัญชีธนาคาร และข้อมูลลดหย่อนภาษี", "Bank account numbers and tax allowance details")}</li>
          <li>{t("ยอดรายได้และภาษีสะสมตั้งแต่ต้นปี ถ้าเริ่มกลางปี", "Income and tax to date, if you start mid-year")}</li>
          <li>{t("ระเบียบเรื่องล่วงเวลา การลา และการมาสาย", "Rules on overtime, leave and lateness")}</li>
        </ul>
        <p>
          {t(
            "เดือนแรกควรคำนวณคู่กันทั้งระบบเดิมและระบบใหม่ แล้วเทียบยอดสุทธิทีละคนก่อนจ่ายจริง",
            "For the first month, run the old and new systems side by side and compare each person’s net pay before you pay.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "ตกลงวันปิดรอบให้ตายตัว เช่น ส่งข้อมูลภายในวันที่ 22 ตรวจร่างวันที่ 25 และจ่ายวันสิ้นเดือน ข้อมูลที่ต้องส่งมีแค่สิ่งที่เปลี่ยนจากเดือนก่อน",
            "Fix the cut-off dates, for example data by the 22nd, a draft to check on the 25th and payment at the end of the month. You only need to send what has changed since last month:",
          )}
        </p>
        <ul>
          <li>{t("พนักงานเข้าใหม่และลาออก พร้อมวันที่", "New starters and leavers, with dates")}</li>
          <li>{t("ล่วงเวลา วันลา และวันขาดงาน", "Overtime, leave and absence")}</li>
          <li>{t("ค่าคอมมิชชัน โบนัส และรายการพิเศษ", "Commission, bonuses and one-off items")}</li>
          <li>{t("การปรับค่าจ้าง พร้อมชื่อผู้อนุมัติ", "Pay changes, with the name of the approver")}</li>
        </ul>
        <h2 id="part-3">{titles[2]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("เรื่อง", "Item")}</th>
              <th scope="col">{due}</th>
              <th scope="col">{who}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("ภาษีหัก ณ ที่จ่าย (ภ.ง.ด.1)", "Withholding tax (P.N.D. 1)")}</th>
              <td data-l={due}>
                {t("วันที่ 7 ของเดือนถัดไป หรือวันที่ 15 ถ้ายื่นออนไลน์", "The 7th of the next month, or the 15th online")}
              </td>
              <td data-l={who}>{revenue}</td>
            </tr>
            <tr>
              <th scope="row">{t("เงินสมทบประกันสังคม", "Social security contributions")}</th>
              <td data-l={due}>{t("วันที่ 15 ของเดือนถัดไป", "The 15th of the next month")}</td>
              <td data-l={who}>{sso}</td>
            </tr>
            <tr>
              <th scope="row">{t("แจ้งพนักงานเข้าใหม่", "Registering new staff")}</th>
              <td data-l={due}>{t("ภายใน 30 วันนับจากวันเริ่มงาน", "Within 30 days of the start date")}</td>
              <td data-l={who}>{sso}</td>
            </tr>
            <tr>
              <th scope="row">{t("แจ้งพนักงานลาออก", "Reporting leavers")}</th>
              <td data-l={due}>{t("วันที่ 15 ของเดือนถัดไป", "The 15th of the next month")}</td>
              <td data-l={who}>{sso}</td>
            </tr>
          </tbody>
        </table>
        <p className="small">
          {t(
            "ถ้าวันครบกำหนดยื่นภาษีตรงกับวันหยุดราชการ กรมสรรพากรจะเลื่อนเป็นวันทำการถัดไป",
            "If a tax due date falls on a public holiday, the Revenue Department moves it to the next working day.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "กำหนดชื่อคนส่งและคนรับข้อมูลฝั่งละไม่เกิน 2 คน ส่งไฟล์ที่ตั้งรหัสผ่านหรือผ่านระบบที่ล็อกอิน และไม่ส่งในกลุ่มแชต ระบุในสัญญาด้วยว่าจะเก็บข้อมูลไว้นานเท่าไร และลบอย่างไรเมื่อเลิกใช้บริการ",
            "Name no more than 2 people on each side who send and receive the data. Use password-protected files or a system with a login, never a group chat. State in the contract how long data is kept and how it is deleted when the service ends.",
          )}
        </p>
        <p className="src">
          {t("ที่มา:", "Sources (in Thai):")}{" "}
          <a href="https://www.rd.go.th/26/9874.html" target="_blank" rel="noopener">
            {t("กรมสรรพากร กำหนดยื่นแบบ", "Revenue Department filing dates")}
          </a>
          {", "}
          <a href="https://www.rd.go.th/26/9883.html" target="_blank" rel="noopener">
            {t("กำหนดยื่นทางอินเทอร์เน็ต", "online filing dates")}
          </a>
          {", "}
          <a href="https://mgronline.com/qol/detail/9580000112967" target="_blank" rel="noopener">
            {t("MGR Online เรื่องการนำส่งเงินสมทบ", "MGR Online on contributions")}
          </a>
          {t(" และ ", " and ")}
          <a href="https://www.thansettakij.com/social-biz/617173" target="_blank" rel="noopener">
            {t("ฐานเศรษฐกิจ เรื่องการแจ้งเข้าและออก", "Thansettakij on reporting starters and leavers")}
          </a>
          <br />
          {t(
            "บทความนี้ให้ข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมายหรือภาษี",
            "This article is general information, not legal or tax advice.",
          )}
        </p>
      </div>
    </Thai>
  );
}
