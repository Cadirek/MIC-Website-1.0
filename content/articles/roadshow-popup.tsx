import { say, type Lang, type Say } from "@/lib/lang";
import { CostCalculator } from "@/components/article-tools";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("ต่างกันตรงไหน", "How they differ"),
  t("เทียบความคุ้มด้วยตัวเลขเดียว", "Compare value with one number"),
  t("เลือก Roadshow ถ้า", "Choose a roadshow if"),
  t("เลือก Pop-up ถ้า", "Choose a pop-up if"),
  t("ใช้ทั้งสองแบบเมื่อไร", "When to use both"),
];

export default function RoadshowPopup({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{t("ต่างกันตรงไหน", "How they differ")}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("เรื่อง", "Aspect")}</th>
              <th scope="col">Roadshow</th>
              <th scope="col">Pop-up</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{t("เหมาะกับ", "Best for")}</th>
              <td data-l="Roadshow">{t("ให้คนหลายพื้นที่ได้ลองสินค้า", "Letting people in many areas try the product")}</td>
              <td data-l="Pop-up">
                {t("สร้างภาพจำ และให้คนใช้เวลากับแบรนด์", "Building a lasting image and giving people time with the brand")}
              </td>
            </tr>
            <tr>
              <th scope="row">{t("ระยะเวลา", "Duration")}</th>
              <td data-l="Roadshow">{t("จุดละ 1–3 วัน หลายจุด", "1–3 days per stop, many stops")}</td>
              <td data-l="Pop-up">{t("จุดเดียว 2–8 สัปดาห์", "One location, 2–8 weeks")}</td>
            </tr>
            <tr>
              <th scope="row">{t("ต้นทุนหลัก", "Main costs")}</th>
              <td data-l="Roadshow">
                {t("ขนส่ง ติดตั้งซ้ำ และที่พักทีมงาน", "Transport, repeated set-up and crew accommodation")}
              </td>
              <td data-l="Pop-up">{t("ค่าเช่าพื้นที่และงานตกแต่ง", "Space rental and decoration")}</td>
            </tr>
            <tr>
              <th scope="row">{t("ทีมงาน", "Team")}</th>
              <td data-l="Roadshow">{t("ทีมเดียวเดินทางทุกจุด", "One team travels to every stop")}</td>
              <td data-l="Pop-up">{t("ทีมประจำผลัดเปลี่ยนกัน", "A resident team working in shifts")}</td>
            </tr>
            <tr>
              <th scope="row">{t("ความเสี่ยง", "Risks")}</th>
              <td data-l="Roadshow">{t("ฝน การเดินทาง และใบอนุญาตแต่ละพื้นที่", "Rain, travel and permits in each area")}</td>
              <td data-l="Pop-up">
                {t("ทำเลไม่ตรงกลุ่ม และย้ายได้ยาก", "A location that misses the target group and is hard to change")}
              </td>
            </tr>
            <tr>
              <th scope="row">{t("ตัวชี้วัด", "Key measure")}</th>
              <td data-l="Roadshow">{t("จำนวนคนที่ได้ลองต่อจุด", "People who try the product per stop")}</td>
              <td data-l="Pop-up">
                {t("ยอดขายต่อวัน และเวลาที่ลูกค้าอยู่ในร้าน", "Sales per day and time customers spend in the store")}
              </td>
            </tr>
          </tbody>
        </table>
        <h2 id="part-2">{t("เทียบความคุ้มด้วยตัวเลขเดียว", "Compare value with one number")}</h2>
        <p>
          {t(
            "เอางบทั้งหมดหารด้วยจำนวนคนที่คาดว่าจะได้ลองสินค้า แบบที่ต้นทุนต่อคนต่ำกว่าคือแบบที่พาสินค้าไปถึงคนได้คุ้มกว่า ลองใส่ตัวเลขของคุณ",
            "Divide the total budget by the number of people you expect to try the product. The option with the lower cost per person reaches people more efficiently. Try your own numbers.",
          )}
        </p>
        <CostCalculator />
        <p className="small">
          {t("ตัวเลขเริ่มต้นเป็นตัวอย่าง ไม่ใช่ราคากลาง", "The starting numbers are examples, not market prices")}
        </p>
        <p>
          {t(
            "ถ้าสินค้าราคาสูงหรือลูกค้าต้องใช้เวลาตัดสินใจ ให้เปลี่ยนจากจำนวนคนที่ลองเป็นจำนวนคนที่ซื้อหรือลงทะเบียน เพราะ Pop-up อาจแพงกว่าต่อคน แต่มีเวลาคุยกับลูกค้านานกว่า",
            "If the product is expensive or customers need time to decide, count the people who buy or register instead of those who try it. A pop-up may cost more per person but gives you longer to talk with customers.",
          )}
        </p>
        <h2 id="part-3">{t("เลือก Roadshow ถ้า", "Choose a roadshow if")}</h2>
        <ul>
          <li>{t("สินค้าต้องลองหรือชิมก่อนซื้อ", "People need to try or taste the product before buying")}</li>
          <li>{t("ลูกค้ากระจายอยู่หลายจังหวัด", "Your customers are spread over many provinces")}</li>
          <li>
            {t("อยากรู้ว่าพื้นที่ไหนขายดี ก่อนกระจายสินค้าจริง", "You want to know which areas sell well before full distribution")}
          </li>
        </ul>
        <h2 id="part-4">{t("เลือก Pop-up ถ้า", "Choose a pop-up if")}</h2>
        <ul>
          <li>{t("สินค้ามีหลายรุ่นและต้องมีคนแนะนำ", "The product has many models and needs someone to explain it")}</li>
          <li>{t("กลุ่มลูกค้ารวมกันอยู่ในย่านเดียว", "Your customers are concentrated in one area")}</li>
          <li>{t("อยากได้ภาพและคอนเทนต์ต่อเนื่องหลายสัปดาห์", "You want photos and content over several weeks")}</li>
        </ul>
        <h2 id="part-5">{t("ใช้ทั้งสองแบบเมื่อไร", "When to use both")}</h2>
        <p>
          {t(
            "เริ่มด้วย Pop-up ในเมืองใหญ่เพื่อสร้างกระแส แล้วต่อด้วย Roadshow ในจังหวัดที่มีร้านขายสินค้าของคุณ ระหว่างนั้นให้ทีม PC หรือ BA ประจำร้านช่วยปิดการขาย",
            "Start with a pop-up in a big city to create interest, then run a roadshow in the provinces where stores carry your product. Meanwhile, in-store PC or BA staff help close sales.",
          )}
        </p>
      </div>
    </Thai>
  );
}
