import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("เลือกคนรับก่อนเลือกจุดแจก", "Choose who, then where"),
  t("คำนวณจำนวนของให้พอดี", "Work out how many samples you need"),
  t("ผูกตัวอย่างกับการซื้อ", "Link the sample to a purchase"),
  t("อ่านผลแล้วเลือกจุดต่อไป", "Read the result and pick the next spot"),
];

export default function ProductSampling({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "จุดที่คนเยอะที่สุดอาจมีคนที่ไม่ซื้อสินค้าของคุณเยอะที่สุดด้วย เริ่มจากเขียนว่าใครคือคนที่น่าจะซื้อ แล้วดูว่าคนกลุ่มนี้อยู่ที่ไหน เวลาไหน",
            "The busiest place may also have the most people who will never buy from you. Write down who is likely to buy, then find out where they are and at what time.",
          )}
        </p>
        <ul>
          <li>
            {t(
              <>
                <strong>เครื่องดื่มสดชื่น:</strong> มหาวิทยาลัยหรือสวนสาธารณะช่วงบ่าย
              </>,
              <>
                <strong>Refreshing drinks:</strong> universities or parks in the afternoon
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>ของใช้ในบ้าน:</strong> ซูเปอร์มาร์เก็ตช่วงเย็นและวันหยุด
              </>,
              <>
                <strong>Household goods:</strong> supermarkets in the evening and at weekends
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>ของสำหรับคนทำงาน:</strong> อาคารสำนักงานช่วงพักกลางวัน
              </>,
              <>
                <strong>Products for office workers:</strong> office buildings at lunchtime
              </>,
            )}
          </li>
        </ul>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          <strong>
            {t(
              "ชิ้นที่แจกได้ต่อคนต่อชั่วโมง × จำนวนพนักงาน × จำนวนชั่วโมง = จำนวนที่ต้องเตรียม",
              "Samples per person per hour × staff × hours = samples to prepare",
            )}
          </strong>
        </p>
        <p>
          {t(
            "เช่น พนักงาน 1 คนแจกพร้อมอธิบายได้ชั่วโมงละ 40 ชิ้น ใช้ 3 คน 5 ชั่วโมง ต้องเตรียม 600 ชิ้น ถ้าแจกเร็วกว่านี้มาก แปลว่าทีมอาจยื่นของให้โดยไม่ได้แนะนำสินค้า",
            "For example, if one person can hand out 40 samples an hour with an explanation, 3 people over 5 hours need 600. If samples go much faster, the team may be handing them out without introducing the product.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "ตัวอย่างฟรีบอกได้แค่ว่ามีคนรับ ให้แนบคูปองที่มีรหัสต่างกันในแต่ละจุด พร้อมบอกว่าซื้อได้ที่ร้านไหน แล้วคุณจะรู้ว่าจุดไหนทำให้คนซื้อจริง",
            "A free sample only shows that someone took it. Attach a coupon with a different code for each spot and say which store sells the product. You will then see which spot leads to real purchases.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "อัตราใช้คูปอง = คูปองที่ใช้ ÷ ตัวอย่างที่แจก × 100 เช่น แจก 600 ชิ้น มีคนใช้คูปอง 48 ใบ เท่ากับ 8% ถ้าอีกจุดได้ 3% ให้ย้ายทีมไปจุดแรก หรือลองเปลี่ยนเวลาของจุดที่สองก่อน",
            "Coupon rate = coupons used ÷ samples given × 100. If you give 600 samples and 48 coupons are used, that is 8%. If another spot gets 3%, move the team to the first one, or try a different time at the second.",
          )}
        </p>
        <p className="small">
          {t("ตัวเลขเป็นตัวอย่าง ไม่ใช่ค่าเฉลี่ยของตลาด", "These numbers are examples, not market averages")}
        </p>
        <div className="box">
          <h2>{t("เตรียมก่อนออกแจก", "Before you go out")}</h2>
          <ul>
            <li>{t("หนังสืออนุญาตจากเจ้าของพื้นที่", "Written permission from the owner of the site")}</li>
            <li>
              {t(
                "ข้อมูลส่วนผสมและสารก่อภูมิแพ้ ถ้าเป็นของกินหรือของใช้กับผิว",
                "Ingredients and allergens, for food or skin products",
              )}
            </li>
            <li>{t("วิธีเก็บสินค้าให้ได้อุณหภูมิที่ถูกต้อง", "How to keep products at the right temperature")}</li>
            <li>{t("ถุงขยะและคนดูแลความสะอาดรอบจุดแจก", "Rubbish bags, and someone to keep the area clean")}</li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
