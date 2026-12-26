import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("ตัวเลข 4 ตัวที่ควรเริ่มเก็บ", "4 numbers to start with"),
  t("จดยอดเดิมไว้ก่อนส่งทีมลงร้าน", "Record your starting point first"),
  t("อย่าเทียบสาขาด้วยยอดขายอย่างเดียว", "Do not compare stores by sales alone"),
  t("อ่านตัวเลขแล้วแก้ทีละเรื่อง", "Read the numbers, then fix one thing at a time"),
];

export default function MeasureSalesTeam({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const how = t("คิดอย่างไร", "How to work it out");
  const tells = t("บอกอะไร", "What it tells you");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ตัวเลข", "Number")}</th>
              <th scope="col">{how}</th>
              <th scope="col">{tells}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("ยอดขายต่อคนต่อวัน", "Sales per person per day")}</th>
              <td data-l={how}>{t("ยอดขาย ÷ จำนวนวันทำงานรวมของทีม", "Sales ÷ total days worked by the team")}</td>
              <td data-l={tells}>{t("ค่าจ้างคุ้มกับยอดขายไหม", "Whether sales justify the staff cost")}</td>
            </tr>
            <tr>
              <th scope="row">{t("อัตราปิดการขาย", "Closing rate")}</th>
              <td data-l={how}>{t("คนที่ซื้อ ÷ คนที่ได้คุย × 100", "Buyers ÷ people spoken to × 100")}</td>
              <td data-l={tells}>{t("ทีมแนะนำสินค้าได้ดีแค่ไหน", "How well the team presents the product")}</td>
            </tr>
            <tr>
              <th scope="row">{t("ยอดต่อบิล", "Sales per bill")}</th>
              <td data-l={how}>{t("ยอดขาย ÷ จำนวนบิล", "Sales ÷ number of bills")}</td>
              <td data-l={tells}>
                {t("ทีมแนะนำสินค้าเพิ่มหรือรุ่นที่สูงขึ้นหรือไม่", "Whether the team suggests add-ons or better models")}
              </td>
            </tr>
            <tr>
              <th scope="row">{t("อัตราคนครบกะ", "Shifts filled")}</th>
              <td data-l={how}>{t("กะที่มีคนมาทำงาน ÷ กะทั้งหมด × 100", "Shifts worked ÷ shifts planned × 100")}</td>
              <td data-l={tells}>{t("ผู้ให้บริการหาคนแทนได้ทันไหม", "Whether the provider finds stand-ins in time")}</td>
            </tr>
          </tbody>
        </table>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "เก็บยอดขายของสาขานั้นอย่างน้อย 4 สัปดาห์ก่อนเริ่มงาน แล้วจดว่าช่วงนั้นมีโปรโมชันหรือวันหยุดยาวหรือไม่ ถ้าไม่มีตัวเลขเดิม จะบอกไม่ได้ว่ายอดที่เพิ่มมาจากทีมหรือมาจากฤดูกาล",
            "Collect at least 4 weeks of sales for the store before the team starts, and note any promotions or long holidays. Without that starting point, you cannot tell whether extra sales came from the team or from the season.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "สมมติว่าสาขา A มีคนซื้อ 60 คน จากคนที่ได้คุย 300 คน ส่วนสาขา B มีคนซื้อ 40 คน จากคนที่ได้คุย 100 คน สาขา A ขายได้มากกว่า แต่ปิดการขายได้ 20% ขณะที่สาขา B ปิดได้ 40%",
            "Suppose store A has 60 buyers out of 300 people spoken to, and store B has 40 buyers out of 100. Store A sells more, but closes 20% of its conversations while store B closes 40%.",
          )}
        </p>
        <p>
          {t(
            "ทีมสาขา B จึงขายเก่งกว่า ส่วนสาขา A ได้เปรียบที่คนเดินผ่านเยอะ สิ่งที่ควรทำคือให้ทีมสาขา A เรียนวิธีแนะนำสินค้าจากสาขา B",
            "The team at store B sells better, while store A benefits from more visitors. The useful step is to have team A learn how team B presents the product.",
          )}
        </p>
        <p className="small">
          {t("ตัวเลขเป็นตัวอย่าง ไม่ใช่ค่าเฉลี่ยของตลาด", "These numbers are examples, not market averages")}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ดูรายงานสัปดาห์ละครั้ง แล้วเลือกแก้เรื่องเดียวก่อน",
            "Look at the report once a week and choose one thing to fix first:",
          )}
        </p>
        <ul>
          <li>
            {t(
              <>
                <strong>คุยน้อย ปิดได้ดี:</strong> ย้ายจุดยืน หรือเปลี่ยนเวลาทำงานให้ตรงกับช่วงที่คนเยอะ
              </>,
              <>
                <strong>Few conversations, good closing rate:</strong> move the spot, or change the hours to match busy
                times
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>คุยเยอะ ปิดได้น้อย:</strong> ฝึกวิธีแนะนำสินค้า และเช็กราคากับโปรโมชันของคู่แข่ง
              </>,
              <>
                <strong>Many conversations, low closing rate:</strong> practise the presentation, and check competitors’
                prices and promotions
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>ยอดต่อบิลต่ำ:</strong> จัดชุดสินค้าที่ใช้คู่กัน และให้ทีมแนะนำเป็นชุด
              </>,
              <>
                <strong>Low sales per bill:</strong> group products that are used together and have the team suggest the
                set
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>คนไม่ครบกะ:</strong> คุยกับผู้ให้บริการเรื่องคนสำรอง ก่อนไปแก้เรื่องยอดขาย
              </>,
              <>
                <strong>Unfilled shifts:</strong> talk to the provider about stand-ins before you work on sales
              </>,
            )}
          </li>
        </ul>
      </div>
    </Thai>
  );
}
