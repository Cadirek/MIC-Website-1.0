import { say, type Lang, type Say } from "@/lib/lang";
import { Link } from "@/components/link";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("ขอให้แยกราคาเป็น 3 ก้อน", "Ask for the price in 3 parts"),
  t("เช็กรายการที่มักตกหล่น", "Check the items that are often missing"),
  t("เทียบด้วยต้นทุนต่อคนต่อเดือน", "Compare the cost per person per month"),
  t("ราคาต่ำกว่ารายอื่นมาก ให้ถามก่อน", "If one price is much lower, ask why"),
];

export default function CompareQuotes({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const includes = t("มีอะไรบ้าง", "What it includes");
  const ask = t("ต้องถามอะไร", "What to ask");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ก้อน", "Part")}</th>
              <th scope="col">{includes}</th>
              <th scope="col">{ask}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("เงินที่พนักงานได้รับ", "Pay to staff")}</th>
              <td data-l={includes}>
                {t("ค่าจ้าง ค่าเดินทาง ค่าอาหาร และค่าคอมมิชชัน", "Wages, travel and meal allowances, and commission")}
              </td>
              <td data-l={ask}>{t("แต่ละตำแหน่งได้รับเดือนละเท่าไร", "How much does each position receive per month?")}</td>
            </tr>
            <tr>
              <th scope="row">{t("ต้นทุนตามกฎหมาย", "Costs required by law")}</th>
              <td data-l={includes}>
                {t(
                  "เงินสมทบประกันสังคม กองทุนเงินทดแทน และวันหยุดที่ได้ค่าจ้าง",
                  "Social security, the workmen’s compensation fund and paid holidays",
                )}
              </td>
              <td data-l={ask}>{t("รวมในราคาแล้ว หรือเรียกเก็บเพิ่ม", "Is it in the price or charged on top?")}</td>
            </tr>
            <tr>
              <th scope="row">{t("ค่าบริการ", "Service fee")}</th>
              <td data-l={includes}>
                {t(
                  "การสรรหา ทำเงินเดือน และหัวหน้าทีมที่ดูแลคน",
                  "Recruitment, payroll and the supervisor who looks after the team",
                )}
              </td>
              <td data-l={ask}>
                {t("คิดเป็นเปอร์เซ็นต์ หรือเป็นจำนวนเงินต่อคน", "Is it a percentage or a fixed amount per person?")}
              </td>
            </tr>
          </tbody>
        </table>
        <h2 id="part-2">{titles[1]}</h2>
        <ul>
          <li>
            {t(
              "วันหยุดตามประเพณีอย่างน้อยปีละ 13 วัน และวันหยุดพักผ่อนอย่างน้อย 6 วันทำงานเมื่อทำงานครบ 1 ปี",
              "At least 13 public holidays a year, and at least 6 working days of annual leave after one full year",
            )}
          </li>
          <li>{t("ค่าล่วงเวลา และค่าทำงานในวันหยุด", "Overtime and holiday work")}</li>
          <li>{t("ค่าคนแทนเมื่อมีคนลาหรือลาออก", "Stand-ins when someone is on leave or resigns")}</li>
          <li>{t("ชุดพนักงาน การอบรม และการตรวจประวัติ", "Uniforms, training and background checks")}</li>
          <li>
            {t(
              "กองทุนสงเคราะห์ลูกจ้าง ซึ่งเริ่มเก็บวันที่ 1 มกราคม 2570 ฝ่ายละ 0.25% ของค่าจ้าง ในกิจการที่เข้าเกณฑ์",
              "The Employee Welfare Fund, which starts on 1 January 2027 at 0.25% of wages from each side, for businesses that fall under it",
            )}
          </li>
          <li>{t("VAT ว่ารวมในยอดแล้วหรือยัง", "VAT, and whether the total includes it")}</li>
        </ul>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "รวมทุกอย่างที่ต้องจ่ายตลอดสัญญา แล้วหารด้วยจำนวนคนและจำนวนเดือน จะได้ตัวเลขเดียวที่เทียบกันได้ทุกราย",
            "Add up everything you will pay over the contract, then divide by the number of people and the number of months. You get one number to compare every provider.",
          )}
        </p>
        <p>
          {t(
            "เช่น ราย A เสนอ 20,000 บาทต่อคนต่อเดือน แต่ค่าคนแทนกับชุดพนักงานคิดเพิ่ม เฉลี่ยอีก 1,500 บาท รวมเป็น 21,500 บาท ส่วนราย B เสนอ 21,000 บาทและรวมทุกอย่างแล้ว ราย B จึงถูกกว่า 500 บาท ทั้งที่ราคาหน้าแรกสูงกว่า",
            "For example, provider A quotes 20,000 baht per person per month but charges extra for stand-ins and uniforms, about 1,500 baht on average, making 21,500 baht. Provider B quotes 21,000 baht with everything included. B is 500 baht cheaper, although its first page shows a higher price.",
          )}
        </p>
        <p className="small">{t("ตัวเลขเป็นตัวอย่าง ไม่ใช่ราคากลาง", "These numbers are examples, not market prices")}</p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ราคาที่ต่ำอาจมาจากการบริหารที่ดี หรือมาจากต้นทุนที่ยังไม่ได้ใส่ ขอให้ผู้ให้บริการแจกแจงทีละรายการ ถ้าส่วนที่หายไปเป็นค่าจ้างหรือประกันสังคม ความเสี่ยงจะกลับมาที่คุณ",
            "A low price may come from good management, or from costs that were left out. Ask the provider to go through it item by item. If the missing part is wages or social security, the risk comes back to you.",
          )}
        </p>
        <p>
          {t(
            <>
              อ่านต่อเรื่องความรับผิดชอบของผู้ว่าจ้างใน{" "}
              <Link href="/insights/outsource-5">5 เรื่องที่ HR ควรรู้ก่อนจ้างพนักงาน Outsource</Link>
            </>,
            <>
              Read more about the hiring company’s responsibilities in{" "}
              <Link href="/insights/outsource-5">5 things HR should know before hiring outsourced staff</Link>.
            </>,
          )}
        </p>
        <p className="src">
          {t("ที่มา:", "Sources (in Thai):")}{" "}
          <a href="https://www.thaipbs.or.th/news/content/330741" target="_blank" rel="noopener">
            {t("Thai PBS เรื่องสิทธิวันหยุดและวันลา", "Thai PBS on holidays and leave")}
          </a>
          {", "}
          <a href="https://www.thairath.co.th/news/politic/2968153" target="_blank" rel="noopener">
            {t("ไทยรัฐ เรื่องวันเริ่มเก็บเงินกองทุนสงเคราะห์ลูกจ้าง", "Thairath on the fund’s new start date")}
          </a>
          {t(" และ ", " and ")}
          <a href="https://www.thaipbs.or.th/news/content/506947" target="_blank" rel="noopener">
            {t("Thai PBS เรื่องอัตราและข้อยกเว้นของกองทุน", "Thai PBS on the fund’s rates and exemptions")}
          </a>
          <br />
          {t("บทความนี้ให้ข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย", "This article is general information, not legal advice.")}
        </p>
      </div>
    </Thai>
  );
}
