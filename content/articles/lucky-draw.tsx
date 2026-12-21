import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("กิจกรรมแบบไหนต้องขอ", "Which activities need a permit"),
  t("ยื่นที่ไหน และใครเป็นผู้ขอ", "Where to apply, and who applies"),
  t("เผื่อเวลาเท่าไร", "How much time to allow"),
  t("ต้องประกาศอะไรให้ครบ", "What you must announce"),
  t("3 ข้อที่พลาดกันบ่อย", "3 common mistakes"),
];

export default function LuckyDraw({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{t("กิจกรรมแบบไหนต้องขอ", "Which activities need a permit")}</h2>
        <p>
          {t(
            "มาตรา 8 ของ พ.ร.บ.การพนัน พ.ศ. 2478 ครอบคลุมการแถมพกหรือให้รางวัลด้วยการเสี่ยงโชคในการค้าขาย ไม่ว่าใช้วิธีใด ตัวอย่างที่เจอบ่อยในงานอีเวนต์คือ",
            "Section 8 of the Gambling Act B.E. 2478 (1935) covers giving gifts or prizes by chance in the course of trade, whatever the method. Common examples at events are:",
          )}
        </p>
        <ul>
          <li>{t("จับฉลากจากใบเสร็จหรือบัตรผู้ร่วมงาน", "Drawing from receipts or attendee cards")}</li>
          <li>{t("หมุนวงล้อ หรือสุ่มหมายเลขผู้โชคดี", "Spinning a wheel or picking lucky numbers at random")}</li>
          <li>{t("สุ่มผู้ชนะจากคนที่กดไลก์หรือคอมเมนต์", "Picking random winners from people who like or comment")}</li>
        </ul>
        <p>
          {t(
            "ถ้าแจกทุกคนเท่ากัน หรือให้กรรมการตัดสินจากฝีมือตามเกณฑ์ที่ประกาศไว้ โดยทั่วไปไม่ใช่การเสี่ยงโชค แต่ถ้าไม่แน่ใจให้ถามเจ้าหน้าที่ก่อน",
            "If everyone gets the same gift, or judges choose winners by skill under published criteria, it is generally not a game of chance. If you are not sure, ask the authorities first.",
          )}
        </p>
        <h2 id="part-2">{t("ยื่นที่ไหน และใครเป็นผู้ขอ", "Where to apply, and who applies")}</h2>
        <ul>
          <li>
            {t(
              <>
                <strong>กรุงเทพฯ:</strong> กรมการปกครอง
              </>,
              <>
                <strong>Bangkok:</strong> Department of Provincial Administration
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>จังหวัดอื่น:</strong> ที่ว่าการอำเภอที่จัดกิจกรรม
              </>,
              <>
                <strong>Other provinces:</strong> the district office where the activity takes place
              </>,
            )}
          </li>
        </ul>
        <p>
          {t(
            "แนวปฏิบัติของกระทรวงมหาดไทยปี 2548 ให้ผู้ขอเป็นผู้ผลิตหรือผู้แทนจำหน่ายแต่ผู้เดียวของสินค้านั้น ยกเว้นบางธุรกิจ เช่น ห้างสรรพสินค้า ธนาคาร และธุรกิจบริการ แบรนด์จึงควรเป็นผู้ยื่นเอง ส่วนบริษัทจัดงานช่วยเตรียมเอกสารได้",
            "Under the Ministry of Interior’s 2005 guidelines, the applicant must be the manufacturer or sole distributor of the product, except for some businesses such as department stores, banks and service businesses. The brand should therefore apply itself, while the event company can help prepare the documents.",
          )}
        </p>
        <h2 id="part-3">{t("เผื่อเวลาเท่าไร", "How much time to allow")}</h2>
        <p>
          {t(
            "การพิจารณาใช้เวลาอย่างน้อย 15 วันทำการ เราแนะนำให้เริ่มเตรียมเอกสาร 6 สัปดาห์ก่อนเริ่มกิจกรรม เพื่อเผื่อเวลาแก้เงื่อนไขและพิมพ์สื่อ",
            "The review takes at least 15 working days. We suggest preparing the documents 6 weeks before the activity starts, so there is time to change conditions and print materials.",
          )}
        </p>
        <h2 id="part-4">{t("ต้องประกาศอะไรให้ครบ", "What you must announce")}</h2>
        <ul>
          <li>{t("วิธีร่วมกิจกรรมและเงื่อนไข", "How to take part, and the conditions")}</li>
          <li>{t("วันเริ่มและวันสิ้นสุด", "Start and end dates")}</li>
          <li>{t("รายการรางวัลและมูลค่า", "The prizes and their value")}</li>
          <li>{t("วันจับรางวัล และช่องทางประกาศรายชื่อผู้โชคดี", "The draw date, and where winners will be announced")}</li>
        </ul>
        <h2 id="part-5">{t("3 ข้อที่พลาดกันบ่อย", "3 common mistakes")}</h2>
        <ul>
          <li>
            {t(
              <>
                <strong>เปลี่ยนรางวัลเป็นเงินสด</strong> ทำไม่ได้ ต้องให้ของรางวัลตามที่ได้รับอนุญาต
              </>,
              <>
                <strong>Swapping the prize for cash</strong> is not allowed. You must give the prizes stated in the
                permit.
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>ลืมภาษีหัก ณ ที่จ่าย</strong> รางวัลมูลค่าเกิน 1,000 บาทต้องหักภาษี 5% ควรแจ้งผู้ร่วมกิจกรรมไว้ล่วงหน้า
              </>,
              <>
                <strong>Forgetting withholding tax.</strong> Prizes worth more than 1,000 baht are subject to 5%
                withholding tax. Tell participants in advance.
              </>,
            )}
          </li>
          <li>
            {t(
              <>
                <strong>สุ่มด้วยโปรแกรมโดยไม่ถามก่อน</strong> แนวปฏิบัติที่ผ่านมาให้จับสลากอย่างเปิดเผยต่อหน้าพยาน
                ถ้าจะใช้ระบบคอมพิวเตอร์ให้ถามเจ้าหน้าที่ก่อน
              </>,
              <>
                <strong>Drawing by software without asking first.</strong> In practice, draws have been made openly in
                front of witnesses. If you want to use a computer system, ask the authorities first.
              </>,
            )}
          </li>
        </ul>
        <p>
          {t(
            "หลังจับรางวัลแล้ว ต้องส่งรายงานผลผู้โชคดีให้หน่วยงานที่ออกใบอนุญาต ส่วนการจัดโดยไม่มีใบอนุญาตมีโทษทั้งจำคุกและปรับ",
            "After the draw, you must report the winners to the office that issued the permit. Running a draw without a permit can lead to both imprisonment and a fine.",
          )}
        </p>
        <div className="box">
          <h2>{t("เตรียม 4 อย่างนี้ก่อนส่ง Brief", "Prepare these 4 things before sending a brief")}</h2>
          <ul>
            <li>{t("กติกาฉบับร่าง", "Draft rules")}</li>
            <li>{t("รายการและมูลค่าของรางวัล", "List of prizes and their value")}</li>
            <li>{t("ช่วงเวลากิจกรรมและวันจับรางวัล", "Activity period and draw date")}</li>
            <li>{t("เอกสารบริษัทของเจ้าของสินค้า", "Company documents of the product owner")}</li>
          </ul>
        </div>
        <p className="src">
          {t(
            <>
              ที่มา:{" "}
              <a
                href="https://www.tilleke.com/insights/legal-requirements-lucky-draws/3/"
                target="_blank"
                rel="noopener"
              >
                Tilleke &amp; Gibbins, Legal Requirements for Lucky Draws
              </a>{" "}
              และ{" "}
              <a href="https://libdoc.dpu.ac.th/thesis/152833.pdf" target="_blank" rel="noopener">
                วิทยานิพนธ์นิติศาสตร์ ม.ธุรกิจบัณฑิตย์ พ.ศ. 2557
              </a>
              <br />
              หลักเกณฑ์อาจเปลี่ยน ตรวจกับกรมการปกครองหรืออำเภอก่อนจัดกิจกรรมทุกครั้ง บทความนี้ไม่ใช่คำแนะนำทางกฎหมาย
            </>,
            <>
              Sources:{" "}
              <a
                href="https://www.tilleke.com/insights/legal-requirements-lucky-draws/3/"
                target="_blank"
                rel="noopener"
              >
                Tilleke &amp; Gibbins, Legal Requirements for Lucky Draws
              </a>{" "}
              and{" "}
              <a href="https://libdoc.dpu.ac.th/thesis/152833.pdf" target="_blank" rel="noopener">
                a law thesis from Dhurakij Pundit University, 2014 (in Thai)
              </a>
              <br />
              Rules may change. Always check with the Department of Provincial Administration or the district office
              before running an activity. This article is not legal advice.
            </>,
          )}
        </p>
      </div>
    </Thai>
  );
}
