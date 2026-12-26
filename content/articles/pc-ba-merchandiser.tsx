import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("หน้าที่ต่างกันตรงไหน", "How the roles differ"),
  t("เลือก PC ถ้า", "Choose PC staff if"),
  t("เลือก BA ถ้า", "Choose BA staff if"),
  t("เลือก Merchandiser ถ้า", "Choose merchandisers if"),
  t("ใช้หลายตำแหน่งร่วมกันเมื่อไร", "When to combine roles"),
];

export default function PcBaMerchandiser({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const duty = t("หน้าที่หลัก", "Main duty");
  const measure = t("วัดผลด้วย", "Measured by");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ตำแหน่ง", "Role")}</th>
              <th scope="col">{duty}</th>
              <th scope="col">{measure}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">PC (Product Consultant)</th>
              <td data-l={duty}>
                {t("แนะนำสินค้า สาธิต และปิดการขาย", "Recommend and demonstrate products, and close sales")}
              </td>
              <td data-l={measure}>{t("ยอดขายต่อวันของแต่ละสาขา", "Sales per day at each store")}</td>
            </tr>
            <tr>
              <th scope="row">BA (Beauty Advisor)</th>
              <td data-l={duty}>
                {t(
                  "ให้คำปรึกษาเรื่องผิวและความงาม และให้ลองสินค้า",
                  "Give skin and beauty advice, and let customers try products",
                )}
              </td>
              <td data-l={measure}>{t("ยอดต่อบิล และลูกค้าที่กลับมาซื้อ", "Sales per bill and returning customers")}</td>
            </tr>
            <tr>
              <th scope="row">Merchandiser</th>
              <td data-l={duty}>
                {t(
                  "เติมและจัดเรียงสินค้า ดูป้ายราคาและสต๊อกบนชั้น",
                  "Refill and arrange shelves, and check price tags and stock",
                )}
              </td>
              <td data-l={measure}>
                {t("สินค้าไม่ขาดชั้น และจัดตรงตามแบบ", "No empty shelves, and displays that match the plan")}
              </td>
            </tr>
          </tbody>
        </table>
        <p className="small">
          {t(
            "บางบริษัทเรียก Merchandiser ว่า MC ซึ่งย่อเหมือนพิธีกร ใบขอราคาจึงควรเขียนหน้าที่ ไม่ใช่เขียนแค่ชื่อตำแหน่ง",
            "Some companies in Thailand shorten merchandiser to MC, the same as a master of ceremonies. Describe the duties in your request, not only the job title.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <ul>
          <li>{t("ลูกค้ามักถามหรือเทียบหลายยี่ห้อก่อนซื้อ", "Customers ask questions or compare brands before they buy")}</li>
          <li>{t("สินค้าต้องสาธิตให้เห็นว่าใช้อย่างไร", "The product has to be demonstrated")}</li>
          <li>{t("มีคู่แข่งวางขายอยู่บนชั้นเดียวกัน", "Competing products sit on the same shelf")}</li>
        </ul>
        <h2 id="part-3">{titles[2]}</h2>
        <ul>
          <li>{t("ขายเครื่องสำอาง สกินแคร์ หรือสินค้าดูแลตัวเอง", "You sell cosmetics, skincare or personal care products")}</li>
          <li>{t("ลูกค้าอยากรู้ว่าสินค้าไหนเหมาะกับตัวเอง", "Customers want to know which product suits them")}</li>
          <li>{t("อยากให้ลูกค้าคนเดิมกลับมาซื้อซ้ำ", "You want the same customers to come back")}</li>
        </ul>
        <h2 id="part-4">{titles[3]}</h2>
        <ul>
          <li>{t("สินค้าขายได้เองโดยไม่ต้องมีคนอธิบาย", "The product sells without anyone explaining it")}</li>
          <li>{t("ของหมดชั้นบ่อย ทั้งที่ในคลังยังมี", "Shelves are often empty while the stockroom still has goods")}</li>
          <li>{t("มีหลายสาขา และแต่ละสาขาไม่ต้องมีคนอยู่ทั้งวัน", "You have many stores that do not need someone all day")}</li>
        </ul>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "สาขาที่ขายดีใช้ PC หรือ BA ประจำ ส่วนสาขาเล็กใช้ Merchandiser คนเดียวเดินสายดูหลายแห่ง ช่วงโปรโมชันค่อยเพิ่ม PC เฉพาะวันที่คนเยอะ วิธีนี้ทำให้จ่ายค่าคนตามโอกาสขายจริงของแต่ละสาขา",
            "Place PC or BA staff in your best-selling stores, and have one merchandiser visit several smaller ones. During promotions, add PC staff only on busy days. This way you pay for people according to each store’s real sales potential.",
          )}
        </p>
        <div className="box">
          <h2>{t("ข้อมูลที่ควรเตรียมก่อนขอคน", "What to prepare before you request staff")}</h2>
          <ul>
            <li>{t("รายชื่อสาขา และยอดขายเฉลี่ยของแต่ละสาขา", "Store list, with average sales for each store")}</li>
            <li>{t("วันและเวลาที่ลูกค้าเยอะที่สุด", "The busiest days and times")}</li>
            <li>{t("เรื่องที่พนักงานต้องรู้เกี่ยวกับสินค้า", "What staff must know about the product")}</li>
            <li>{t("กฎของห้างหรือร้านที่จะส่งคนเข้าไป", "The rules of the store or mall where staff will work")}</li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
