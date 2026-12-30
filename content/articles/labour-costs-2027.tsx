import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { plainLines, sources, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("สรุปสิ่งที่เปลี่ยนแปลงและสถานะล่าสุดทางกฎหมาย", "What is changing and the latest legal status"),
  t("กองทุนสงเคราะห์ลูกจ้างเกี่ยวข้องกับใครบ้าง?", "Who does the Employee Welfare Fund apply to?"),
  t("ตัวอย่างการคำนวณต้นทุนส่วนของนายจ้าง (ต่อคนต่อเดือน)", "Sample calculation of the employer’s cost (per person per month)"),
  t("ข่าวดีของนายจ้างที่มีมาตรฐานความปลอดภัยที่ดี", "Good news for employers with good safety standards"),
  t("4 สิ่งที่ควรระบุเพิ่มเติมในสัญญาจัดจ้างปี 2570", "4 things to add to your 2027 outsourcing contract"),
  t("บทสรุป", "Conclusion"),
];

const changes = (t: Say) => [
  {
    item: t("1. กองทุนสงเคราะห์ลูกจ้าง", "1. Employee Welfare Fund"),
    detail: t(
      "นายจ้างและลูกจ้างจ่ายฝ่ายละ 0.25% ของค่าจ้างใน 5 ปีแรก แล้วปรับเป็นฝ่ายละ 0.5%",
      "Employer and employee each pay 0.25% of wages for the first 5 years, then 0.5% each",
    ),
    status: t("เริ่ม 1 มกราคม 2570", "Starts 1 January 2027"),
  },
  {
    item: t("2. ประกันสังคม มาตรา 33", "2. Social security, Section 33"),
    detail: t(
      "เพดานค่าจ้าง 17,500 บาท เงินสมทบสูงสุดฝ่ายละ 875 บาท/เดือน",
      "Wage ceiling of 17,500 baht; maximum contribution of 875 baht a month from each side",
    ),
    status: t("ใช้แล้วตั้งแต่ปี 2569", "In force since 2026"),
  },
  {
    item: t("3. กองทุนเงินทดแทน", "3. Workmen’s Compensation Fund"),
    detail: t(
      "ลดอัตราหลัก 452 จาก 1,091 รหัสกิจการ ส่วนลดตามประวัติสูงสุดเพิ่มเป็น 70%",
      "Main rate cut for 452 of 1,091 business codes; the maximum discount for a good record rises to 70%",
    ),
    status: t("เริ่ม 1 มกราคม 2570", "Starts 1 January 2027"),
  },
  {
    item: t("4. สิทธิลาคลอด 120 วัน", "4. 120 days of maternity leave"),
    detail: t(
      "นายจ้างจ่ายค่าจ้างไม่เกิน 60 วัน และคู่สมรสสามารถลาช่วยเลี้ยงดูได้ 15 วัน",
      "The employer pays wages for up to 60 days, and the spouse can take 15 days of leave to help",
    ),
    status: t("ใช้แล้วตั้งแต่ ธ.ค. 2568", "In force since December 2025"),
  },
  {
    item: t("5. ค่าจ้างขั้นต่ำ", "5. Minimum wage"),
    detail: t(
      "คณะกรรมการค่าจ้างชุดใหม่เตรียมประชุมนัดแรกในเดือนมกราคม 2570",
      "The new wage committee is preparing to hold its first meeting in January 2027",
    ),
    status: t("ยังไม่มีอัตราใหม่", "No new rate yet"),
  },
  {
    item: t("6. วันลาพักร้อน / ลาดูแลครอบครัว", "6. Annual leave / family care leave"),
    detail: t(
      "ร่างเพิ่มวันลาพักร้อนจาก 6 เป็น 10 วัน และลาดูแลครอบครัว 12 วัน (ได้ค่าจ้าง 50%)",
      "Draft to raise annual leave from 6 to 10 days and add 12 days of family care leave (at 50% of wages)",
    ),
    status: t("ยังเป็นร่างกฎหมาย", "Still a draft law"),
  },
];

const costs = (t: Say) => [
  {
    wage: t("15,000 บาท", "15,000 baht"),
    y2027: t("787.50 บาท", "787.50 baht"),
    y2029: t("787.50 บาท", "787.50 baht"),
    y2032: t("825 บาท", "825 baht"),
  },
  {
    wage: t("20,000 บาท", "20,000 baht"),
    y2027: t("925 บาท", "925 baht"),
    y2029: t("1,050 บาท", "1,050 baht"),
    y2032: t("1,100 บาท", "1,100 baht"),
  },
  {
    wage: t("30,000 บาท", "30,000 baht"),
    y2027: t("950 บาท", "950 baht"),
    y2029: t("1,075 บาท", "1,075 baht"),
    y2032: t("1,300 บาท", "1,300 baht"),
  },
];

const clauses = (t: Say) => [
  t(
    "แยกรายการค่าจ้าง เงินสมทบที่กฎหมายกำหนด สวัสดิการ และค่าบริหารจัดการออกจากกันอย่างโปร่งใส",
    "Separate wages, contributions required by law, benefits and the management fee from one another, openly.",
  ),
  t(
    "ระบุเงื่อนไขให้ชัดว่าเมื่ออัตราค่าจ้างขั้นต่ำหรืออัตราเงินสมทบเปลี่ยนแปลง จะเริ่มปรับราคาเมื่อใดและใช้เอกสารหลักฐานใดอ้างอิง",
    "State clearly when prices will change if the minimum wage or a contribution rate changes, and which documents will be used as proof.",
  ),
  t(
    "ตั้งงบประมาณสำรองเผื่อสำหรับค่าจ้างคนทดแทนในช่วงที่พนักงานใช้สิทธิลาคลอดและลาป่วยระยะยาว",
    "Set aside a reserve budget to pay for replacements while staff are on maternity leave or long-term sick leave.",
  ),
  t(
    "จัดทำฉากทัศน์จำลองค่าจ้างขั้นต่ำไว้ 3 ระดับล่วงหน้า เพื่อเตรียมรับมืองบประมาณโดยยังไม่ถือว่าเป็นอัตราจริง",
    "Prepare 3 minimum wage scenarios in advance, so that the budget is ready, without treating them as the real rate.",
  ),
];

const references = (t: Say): Source[] => [
  [
    t(
      "กรุงเทพธุรกิจ, พ.ร.ฎ. ใหม่ เลื่อนเก็บเงินกองทุนสงเคราะห์ลูกจ้าง เป็น ม.ค. 70",
      "Krungthep Turakij, New royal decree moves Employee Welfare Fund collection to January 2027 (in Thai)",
    ),
    "https://www.bangkokbiznews.com/news/1257560",
  ],
  [
    t(
      "Hfocus, อัตราเงินสะสมและเงินสมทบกองทุนสงเคราะห์ลูกจ้าง (ตุลาคม 2569)",
      "Hfocus, Savings and contribution rates of the Employee Welfare Fund (October 2026, in Thai)",
    ),
    "https://www.hfocus.org/content/2026/10/39905",
  ],
  [
    t(
      "ไทยรัฐ, กองทุนสงเคราะห์ลูกจ้าง ลูกจ้างกลุ่มไหนต้องจ่าย เงื่อนไขยกเว้น",
      "Thairath, Employee Welfare Fund: which employees must pay, and the exceptions (in Thai)",
    ),
    "https://www.thairath.co.th/scoop/interview/2950069",
  ],
  [
    t(
      "ประชาชาติธุรกิจ, กฎกระทรวงปรับเพดานค่าจ้างประกันสังคม มาตรา 33",
      "Prachachat Turakij, Ministerial regulation adjusts the Section 33 social security wage ceiling (in Thai)",
    ),
    "https://www.prachachat.net/sd/sdplus-hr/news-1936370",
  ],
  [
    t(
      "PPTV, กองทุนเงินทดแทนปรับลดเงินสมทบ มีผล 1 ม.ค. 2570",
      "PPTV, Workmen’s Compensation Fund lowers contributions from 1 January 2027 (in Thai)",
    ),
    "https://www.pptvhd36.com/wealth/economic/285327",
  ],
  [
    t(
      "PPTV, พ.ร.บ.คุ้มครองแรงงาน (ฉบับที่ 9) เพิ่มสิทธิลาคลอด 120 วัน",
      "PPTV, Labour Protection Act (No. 9) raises maternity leave to 120 days (in Thai)",
    ),
    "https://www.pptvhd36.com/news/%E0%B8%82%E0%B9%88%E0%B8%B2%E0%B8%A7%E0%B9%83%E0%B8%99%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%AA%E0%B8%B3%E0%B8%99%E0%B8%B1%E0%B8%81/261050",
  ],
  [
    t(
      "Thai PBS, ก.แรงงานจ่อเพิ่มวันลา-ปรับเพิ่มค่าจ้างขั้นต่ำ ปี 70 (24 ธันวาคม 2569)",
      "Thai PBS, Labour Ministry prepares more leave days and a minimum wage rise for 2027 (24 December 2026, in Thai)",
    ),
    "https://www.thaipbs.or.th/news/content/574729",
  ],
];

export default function LabourCosts2027({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const detail = t("รายละเอียดสำคัญ", "Key details");
  const status = t("สถานะปัจจุบัน", "Current status");
  const y2027 = t("ปี 2570", "2027");
  const y2029 = t("ปี 2572", "2029");
  const y2032 = t("ตั้งแต่ปี 2575", "From 2032");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              การจัดทำงบประมาณจ้างพนักงานจัดจ้าง (Outsource) มักเริ่มต้นจากการนำ <strong>“อัตราค่าจ้าง บวก ค่าบริหารจัดการ”</strong>{" "}
              แล้วค่อยมาพบกันกลางทางระหว่างปีว่ามีรายการต้นทุนทางกฎหมายที่ลืมใส่ไว้ สำหรับปี <strong>2570</strong>{" "}
              มีข้อกฎหมายและอัตราเงินสมทบหลายรายการที่เปลี่ยนแปลงไปพร้อมๆ กัน บางข้อทำให้ต้นทุนเพิ่มขึ้น บางข้อช่วยลดภาระลง
              และบางข้อยังคงเป็นร่างกฎหมายที่ต้องติดตามอย่างใกล้ชิด
            </>,
            <>
              A budget for outsourced staff usually starts from <strong>“the wage rate plus a management fee”</strong>.
              Then, halfway through the year, companies discover legal costs they forgot to include. For{" "}
              <strong>2027</strong>, several legal rules and contribution rates change at the same time. Some raise
              costs, some lower the burden, and some are still draft laws that need to be followed closely.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในบทความนี้ เราได้แยกแยะให้เห็นอย่างชัดเจนว่าสิ่งใดมีผลบังคับใช้แล้ว สิ่งใดจะเริ่มต้นในวันที่ <strong>1 มกราคม 2570</strong>{" "}
              และสิ่งใดที่ยังคงไม่แน่นอน พร้อมตัวอย่างตารางการคำนวณที่สามารถนำไปใช้ตั้งงบประมาณได้ทันที{" "}
              <em>(หมายเหตุ: ข้อมูลทั้งหมดเป็นข้อมูล ณ ปลายเดือนธันวาคม 2569)</em>
            </>,
            <>
              This article separates clearly what is already in force, what starts on <strong>1 January 2027</strong>{" "}
              and what is still uncertain, with sample calculation tables you can use for your budget right away.{" "}
              <em>(Note: all information is as of late December 2026.)</em>
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้ฝ่ายทรัพยากรบุคคลและฝ่ายจัดซื้อวางแผนงบประมาณได้อย่างครบถ้วน สามารถตรวจสอบสถานะของกฎหมายสำคัญได้จากตารางต่อไปนี้:",
            "To help HR and procurement plan a complete budget, the table below shows the status of the key laws:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("รายการกฎหมาย / เงินสมทบ", "Law / contribution")}</th>
              <th scope="col">{detail}</th>
              <th scope="col">{status}</th>
            </tr>
          </thead>
          <tbody>
            {changes(t).map((row) => (
              <tr key={row.item}>
                <th scope="row">{row.item}</th>
                <td data-l={detail}>{row.detail}</td>
                <td data-l={status}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            <>
              กองทุนนี้บังคับใช้กับนายจ้างที่มีลูกจ้างรวมทุกสาขาตั้งแต่ <strong>10 คนขึ้นไป</strong> และไม่มีกองทุนสำรองเลี้ยงชีพ (PVD) ให้แก่ลูกจ้าง
              โดยมีข้อยกเว้นสำหรับบางกิจการ เดิมทีกฎหมายมีกำหนดจะเริ่มในเดือนตุลาคม 2569 แต่ได้มีพระราชกฤษฎีกาเลื่อนมาเป็นวันที่{" "}
              <strong>1 มกราคม 2570</strong>
            </>,
            <>
              This fund applies to employers with <strong>10 or more employees</strong> across all branches who do not
              provide a provident fund (PVD) for them, with exceptions for some businesses. The law was originally due
              to start in October 2026, but a royal decree moved the date to <strong>1 January 2027</strong>.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              สำหรับกลุ่มพนักงานจัดจ้าง องค์กรผู้ว่าจ้างจำเป็นต้องสอบถามบริษัทจัดจ้างให้ชัดเจนว่า{" "}
              <em>“มีกองทุนสำรองเลี้ยงชีพครอบคลุมพนักงานกลุ่มนี้หรือไม่”</em> หากไม่มี จำเป็นต้องหักและนำส่งเงินเข้ากองทุนสงเคราะห์ลูกจ้างนี้
              และต้องตกลงในสัญญาให้ชัดเจนว่าส่วนของนายจ้างนั้นรวมอยู่ในค่าบริการแล้วหรือจะเรียกเก็บเพิ่มเติม
            </>,
            <>
              For outsourced staff, the hiring company needs to ask the outsourcing company clearly:{" "}
              <em>“Is this group of staff covered by a provident fund?”</em> If not, money must be deducted and paid
              into the Employee Welfare Fund. The contract must also state clearly whether the employer’s share is
              already included in the service fee or will be charged separately.
            </>,
          )}
        </p>{" "}
        <h2 id="part-4">{titles[3]}</h2>{" "}
        <p>
          {t(
            <>
              ตารางต่อไปนี้คำนวณเฉพาะ <strong>เงินสมทบประกันสังคม 5% ตามเพดาน</strong> รวมกับ{" "}
              <strong>เงินสมทบกองทุนสงเคราะห์ลูกจ้าง</strong> เท่านั้น{" "}
              <em>(ยังไม่รวมกองทุนเงินทดแทน ค่าล่วงเวลา วันลา สวัสดิการ และค่าบริหารจัดการ)</em>:
            </>,
            <>
              The table below covers only the <strong>5% social security contribution up to the ceiling</strong> plus
              the <strong>Employee Welfare Fund contribution</strong>{" "}
              <em>(not including the Workmen’s Compensation Fund, overtime, leave, benefits and the management fee)</em>
              :
            </>,
          )}
        </p>{" "}
        <table className="tb count">
          <thead>
            <tr>
              <th scope="col">{t("ค่าจ้างต่อเดือน", "Monthly wage")}</th>
              <th scope="col">{y2027}</th>
              <th scope="col">{y2029}</th>
              <th scope="col">{y2032}</th>
            </tr>
          </thead>
          <tbody>
            {costs(t).map((row) => (
              <tr key={row.wage}>
                <th scope="row">{row.wage}</th>
                <td data-l={y2027}>{row.y2027}</td>
                <td data-l={y2029}>{row.y2029}</td>
                <td data-l={y2032}>{row.y2032}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <p>
          {t(
            <>
              <strong>เหตุผลที่ตัวเลขขยับเพิ่มขึ้น:</strong> เพดานค่าจ้างประกันสังคมจะปรับขึ้นเป็น <strong>20,000 บาทในปี 2572</strong>{" "}
              และ <strong>23,000 บาทตั้งแต่ปี 2575</strong> ขณะที่อัตรากองทุนสงเคราะห์ลูกจ้างจะปรับขึ้นเป็น{" "}
              <strong>0.5% ตั้งแต่ปี 2575</strong> เป็นต้นไป ดังนั้น สัญญาจัดจ้างระยะยาวจึงควรระบุเงื่อนไขการปรับราคาตามกฎหมายเอาไว้เสมอ
            </>,
            <>
              <strong>Why the figures go up:</strong> the social security wage ceiling will rise to{" "}
              <strong>20,000 baht in 2029</strong> and <strong>23,000 baht from 2032</strong>, while the Employee
              Welfare Fund rate will rise to <strong>0.5% from 2032</strong> onwards. Long-term outsourcing contracts
              should therefore always state how prices will be adjusted when the law changes.
            </>,
          )}
        </p>{" "}
        <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            <>
              สำนักงานประกันสังคมคาดการณ์ว่าสถานประกอบการราว <strong>344,521 แห่ง (ประมาณ 75%)</strong>{" "}
              จะจ่ายเงินสมทบกองทุนเงินทดแทนน้อยลง และไม่มีนายจ้างรายใดต้องจ่ายเพิ่มขึ้นจากการปรับครั้งนี้ โดยยิ่งมีสถิติอุบัติเหตุน้อย
              ส่วนลดก็จะยิ่งมากขึ้น ดังนั้น ผู้ว่าจ้างควรถามบริษัทจัดจ้างว่าอัตราใหม่ของรหัสกิจการที่ใช้อยู่ในปัจจุบันเป็นเท่าไร
              และจะมีการปรับลดค่าบริการลงตามส่วนที่ประหยัดได้หรือไม่
            </>,
            <>
              The Social Security Office expects about <strong>344,521 workplaces (around 75%)</strong> to pay less into
              the Workmen’s Compensation Fund, and no employer will have to pay more because of this change. The fewer
              accidents on record, the bigger the discount. So hiring companies should ask the outsourcing company what
              the new rate is for the business code it uses now, and whether the service fee will be reduced by the
              amount saved.
            </>,
          )}
        </p>{" "}
        <h2 id="part-6">{titles[5]}</h2> <ul>{plainLines(clauses(t))}</ul> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            "ต้นทุนที่เพิ่มขึ้นจากกองทุนสงเคราะห์ลูกจ้างต่อพนักงานหนึ่งคนอาจดูไม่สูงมากนัก แต่เมื่อนำมาคูณด้วยจำนวนพนักงานทั้งหมดและรวมเข้ากับประกันสังคม วันลาที่เพิ่มขึ้น และค่าจ้างขั้นต่ำที่อาจเปลี่ยนแปลง ก็ย่อมส่งผลกระทบต่องบประมาณทั้งปีอย่างมีนัยสำคัญ การแจกแจงรายการให้เห็นชัดเจนจะช่วยให้ทั้งสองฝ่ายพูดคุยเจรจากันได้บนฐานข้อมูลจริงโดยไม่ต้องคาดเดา",
            "The extra cost of the Employee Welfare Fund per person may not look very high. But multiplied by the whole workforce, and added to social security, more leave days and a minimum wage that may change, it has a significant effect on the budget for the whole year. Listing every item clearly helps both sides negotiate on real data, without guessing.",
          )}
        </p>{" "}
        <p>
          {t(
            "ก่อนนำตัวเลขในบทความนี้ไปใช้งานจริง องค์กรควรตรวจสอบประกาศล่าสุดของกระทรวงแรงงานและสำนักงานประกันสังคมอีกครั้ง โดยเฉพาะเรื่องอัตราค่าจ้างขั้นต่ำและร่างกฎหมายวันลาซึ่งยังอยู่ระหว่างกระบวนการพิจารณา",
            "Before you use the figures in this article, please check the latest announcements from the Ministry of Labour and the Social Security Office again, especially on the minimum wage and the draft law on leave, which are still being considered.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references(t))}</ul>
        </div>
      </div>
    </Thai>
  );
}
