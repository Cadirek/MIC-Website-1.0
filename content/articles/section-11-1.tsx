import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("มาตรา 11/1 กำหนดไว้อย่างไร?", "What does Section 11/1 say?"),
  t("คำว่า “เป็นธรรม” ในทางกฎหมายตีความอย่างไร?", "What does “fair” mean in law?"),
  t("ใครต้องรับผิดชอบเรื่องใด? (ตารางแบ่งภาระหน้าที่)", "Who is responsible for what? (How the duties are shared)"),
  t("การเลิกสัญญาบริการ ไม่ได้แปลว่าสิทธิของพนักงานจะจบลง", "Ending the service contract does not end the staff’s rights"),
  t("รายการตรวจสอบ (Checklist) สำหรับฝ่ายทรัพยากรบุคคล (HR)", "A checklist for human resources (HR)"),
  t("บทสรุป", "Conclusion"),
];

const paragraphs = (t: Say): Item[] => [
  [
    t("วรรคแรก (สถานะนายจ้างร่วม):", "First paragraph (also an employer):"),
    t(
      <>
        เมื่อผู้ประกอบกิจการมอบหมายให้บุคคลอื่นจัดหาคนมาทำงานให้ ซึ่งไม่ใช่การประกอบธุรกิจจัดหางาน
        และงานนั้นเป็นส่วนหนึ่งของกระบวนการผลิตหรือธุรกิจในความรับผิดชอบของผู้ประกอบกิจการ กฎหมายให้ถือว่า{" "}
        <strong>“ผู้ประกอบกิจการเป็นนายจ้างของพนักงานเหล่านั้นด้วย”</strong> ไม่ว่าผู้จัดหาคนจะเป็นผู้ควบคุมงานหรือเป็นผู้จ่ายค่าจ้างก็ตาม
      </>,
      <>
        when a business operator has someone else supply people to work for it, other than through a job placement
        business, and that work is part of the production process or business under the operator’s responsibility, the
        law treats <strong>“the business operator as an employer of those workers too”</strong>, whether or not the
        supplier is the one who supervises the work or pays the wages.
      </>,
    ),
  ],
  [
    t("วรรคสอง (สิทธิประโยชน์ที่เป็นธรรม):", "Second paragraph (fair benefits):"),
    t(
      <>
        ผู้ประกอบกิจการต้องดำเนินการให้พนักงานจัดจ้างที่ทำงานในลักษณะเดียวกันกับลูกจ้างโดยตรง
        ได้รับสิทธิประโยชน์และสวัสดิการที่เป็นธรรมโดยไม่เลือกปฏิบัติ ซึ่ง <strong>มาตรา 144/1</strong> ได้กำหนดโทษปรับไว้ไม่เกิน{" "}
        <strong>100,000 บาท</strong> สำหรับผู้ประกอบกิจการที่ไม่ปฏิบัติตาม
      </>,
      <>
        the business operator must make sure that outsourced staff who do the same kind of work as its direct employees
        receive fair benefits and welfare without discrimination. <strong>Section 144/1</strong> sets a fine of up to{" "}
        <strong>100,000 baht</strong> for operators who do not comply.
      </>,
    ),
  ],
];

const shared = (t: Say) => [
  {
    issue: t("ค่าจ้างและล่วงเวลา (OT)", "Wages and overtime (OT)"),
    agency: t("จ่ายเงินให้ถูกต้องตามสัญญาและกฎหมาย", "Pay correctly under the contract and the law"),
    client: t("ส่งข้อมูลเวลาทำงานให้ถูกต้อง และอาจต้องร่วมรับผิด", "Send correct working-time data, and may share liability"),
  },
  {
    issue: t("สวัสดิการ", "Welfare"),
    agency: t("จัดให้ตามเงื่อนไขในสัญญาจ้าง", "Provide what the employment contract says"),
    client: t("ให้สิทธิประโยชน์ที่เป็นธรรมแก่คนที่ทำงานลักษณะเดียวกัน", "Give fair benefits to people who do the same kind of work"),
  },
  {
    issue: t("เงินชดเชย", "Severance pay"),
    agency: t("จ่ายเมื่อมีการเลิกจ้างและเข้าเกณฑ์กฎหมาย", "Pay when employment is terminated and the legal conditions are met"),
    client: t("ตรวจสอบความรับผิดร่วมเมื่อสิ้นสุดสัญญาบริการ", "Check for shared liability when the service contract ends"),
  },
  {
    issue: t("ความปลอดภัย", "Safety"),
    agency: t("ฝึกอบรมเบื้องต้นและจัดหาอุปกรณ์", "Give basic training and provide equipment"),
    client: t("ดูแลพื้นที่ เครื่องจักร และการสอนงานหน้างาน", "Look after the site, the machinery and on-the-job training"),
  },
  {
    issue: t("ข้อมูลส่วนบุคคล (PDPA)", "Personal data (PDPA)"),
    agency: t("จัดเก็บและใช้งานเท่าที่จำเป็น", "Keep and use only what is needed"),
    client: t("จำกัดผู้เข้าถึงข้อมูล และมีข้อตกลงรองรับชัดเจน", "Limit who can see the data, and have a clear agreement in place"),
  },
];

const checklist = (t: Say) => [
  t(
    "จัดทำตารางเปรียบเทียบสิทธิประโยชน์ของพนักงานประจำกับพนักงานจัดจ้างที่ทำงานลักษณะเดียวกัน พร้อมระบุเหตุผลของข้อที่แตกต่างกันไว้ให้ชัดเจน",
    "Make a table comparing the benefits of permanent employees with those of outsourced staff who do the same kind of work, and write down the reason for each difference clearly.",
  ),
  t(
    "ระบุเงื่อนไขในสัญญาบริการให้ชัดว่าฝ่ายใดเป็นผู้รับผิดชอบจ่ายส่วนต่างของสวัสดิการ และกำหนดรอบการจ่ายเมื่อใด",
    "State clearly in the service contract which side pays any difference in welfare, and when it is paid.",
  ),
  t(
    "ขอหลักฐานการจ่ายค่าจ้างและใบเสร็จการนำส่งเงินสมทบประกันสังคมทุกงวดก่อนที่จะอนุมัติจ่ายค่าบริการ",
    "Ask for proof of wage payments and receipts for social security contributions for every pay period before you approve the service fee.",
  ),
  t(
    "กำหนดขั้นตอนปฏิบัติให้ชัดเจนเมื่อสิ้นสุดสัญญาบริการ รวมถึงระบุผู้รับผิดชอบเรื่องการจ่ายค่าชดเชย",
    "Set clear steps for when the service contract ends, including who is responsible for severance pay.",
  ),
  t(
    "นำสัญญาและระเบียบปฏิบัติมาทบทวนร่วมกับที่ปรึกษากฎหมายปีละ 1 ครั้ง เนื่องจากแนวคำพิพากษาอาจมีการเปลี่ยนแปลงได้",
    "Review contracts and working rules with a legal adviser once a year, because the direction of court judgments may change.",
  ),
];

const references = (t: Say): Source[] => [
  [
    t(
      "Legardy, ลูกจ้าง Outsource และรับเหมาช่วง ใครเป็นนายจ้างตาม ม.11/1",
      "Legardy, Outsourced and subcontracted workers: who is the employer under Section 11/1? (in Thai)",
    ),
    "https://legardy.com/blogs/outsourcing-subcontracting-labour-liability-thailand",
  ],
  [
    t(
      "กระทรวงแรงงาน เผยแพร่ผ่าน ThaiPR.net, สิทธิของลูกจ้างรับเหมาค่าแรง",
      "Ministry of Labour, published through ThaiPR.net, The rights of contract labour (in Thai)",
    ),
    "https://www.thaipr.net/?p=3108545",
  ],
  [
    "Tilleke & Gibbins, Subcontracted Workers and Employer Liability",
    "https://www.tilleke.com/insights/subcontracted-workers-and-employer-liability/",
  ],
];

export default function Section111({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const agency = t("หน้าที่ของบริษัทจัดจ้าง (Agency)", "The outsourcing company’s duties (agency)");
  const client = t("หน้าที่ของผู้ว่าจ้าง (Client)", "The hiring company’s duties (client)");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              ความเข้าใจผิดที่พบได้บ่อยที่สุดในหลายองค์กร คือการคิดว่า{" "}
              <em>“เมื่อพนักงานรับเงินเดือนจากบริษัทจัดจ้าง (Outsource) องค์กรผู้ว่าจ้างก็ไม่มีหน้าที่ทางกฎหมายใดๆ ต่อพนักงานคนนั้น”</em>{" "}
              ซึ่งความเข้าใจนี้ไม่ถูกต้อง กฎหมายคุ้มครองแรงงานได้กำหนดหน้าที่ของผู้ประกอบกิจการเอาไว้อย่างชัดเจน
              และเคยมีคดีที่ศาลมีคำพิพากษาสั่งให้ผู้ว่าจ้างต้องจ่ายเงินย้อนหลังมาแล้ว
            </>,
            <>
              The most common misunderstanding in many companies is the idea that{" "}
              <em>
                “when staff are paid by an outsourcing company, the hiring company has no legal duty to them at all”
              </em>
              . This is not correct. The labour protection law sets out the duties of the business operator clearly, and
              there has already been a case in which the court ordered the hiring company to make back payments.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในบทความนี้ เราจะพาไปทำความเข้าใจ <strong>มาตรา 11/1</strong> และข้อกฎหมายที่เกี่ยวข้องด้วยภาษาที่เข้าใจง่าย
              พร้อมรายการตรวจสอบ (Checklist) ที่ฝ่ายทรัพยากรบุคคลสามารถนำไปใช้งานได้ทันที{" "}
              <em>(หมายเหตุ: เนื้อหาในบทความนี้เป็นข้อมูลความรู้ทั่วไป ไม่ใช่คำปรึกษากฎหมายสำหรับกรณีใดกรณีหนึ่งโดยเฉพาะ)</em>
            </>,
            <>
              This article explains <strong>Section 11/1</strong> and the related legal points in plain language, with a
              checklist that HR can use right away.{" "}
              <em>(Note: this article is general information, not legal advice for any particular case.)</em>
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2> <ul>{lines(paragraphs(t))}</ul> <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            <>
              <em>Legardy</em> ได้สรุปคำพิพากษาศาลฎีกาที่ <strong>3229/2566</strong> ไว้ว่า
              มีบริษัทแห่งหนึ่งจ่ายโบนัสให้แก่ลูกจ้างโดยตรงทุกคน แต่ไม่ยอมจ่ายให้กับลูกจ้างรับเหมาค่าแรงที่ทำงานในสายการผลิตเหมือนกันมาราว 3 ปี
              ศาลพิจารณาว่าเป็นการเลือกปฏิบัติและมีคำสั่งให้จ่ายโบนัสเป็นเงิน <strong>124,796 บาท</strong> พร้อมดอกเบี้ย
            </>,
            <>
              <em>Legardy</em> sums up Supreme Court judgment <strong>3229/2566</strong> as follows: a company paid a
              bonus to all its direct employees but refused to pay it to contract workers who had done the same work on
              the production line for about 3 years. The court found this to be discrimination and ordered the company
              to pay bonuses of <strong>124,796 baht</strong> plus interest.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              อย่างไรก็ตาม ในคดีเดียวกัน ศาลไม่ได้สั่งจ่ายทุกรายการที่ลูกจ้างเรียกร้อง โดยค่าเช่าบ้านและเบี้ยขยันไม่ได้รับตามคำพิพากษา
              สิ่งนี้สะท้อนให้เห็นว่า <strong>“ความเป็นธรรมไม่ได้แปลว่าต้องจ่ายเท่ากันทุกบาททุกสตางค์”</strong>{" "}
              แต่ต้องใช้เงื่อนไขเดียวกันและสามารถอธิบายเหตุผลของความแตกต่างได้ ส่วนการตัดสิทธิประโยชน์ทั้งหมดเพียงเพราะสถานะเป็น{" "}
              <em>“พนักงานจัดจ้าง”</em> คือแนวทางที่มีความเสี่ยงทางกฎหมายสูงที่สุด
            </>,
            <>
              However, in the same case the court did not order payment of everything the workers asked for. The
              judgment did not grant the housing allowance or the diligence allowance. This shows that{" "}
              <strong>“fair does not mean paying exactly the same down to the last satang”</strong>. It means using the
              same conditions and being able to explain the reasons for any difference. Cutting all benefits only
              because someone is <em>“outsourced staff”</em> is the approach with the highest legal risk.
            </>,
          )}
        </p>{" "}
        <h2 id="part-4">{titles[3]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้การทำงานร่วมกันมีความชัดเจนและลดความเสี่ยงทางกฎหมาย สามารถแบ่งความรับผิดชอบระหว่างสองฝ่ายได้ดังนี้:",
            "To keep the work together clear and reduce legal risk, the two sides can share responsibility like this:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ประเด็น", "Issue")}</th>
              <th scope="col">{agency}</th>
              <th scope="col">{client}</th>
            </tr>
          </thead>
          <tbody>
            {shared(t).map((row) => (
              <tr key={row.issue}>
                <th scope="row">{row.issue}</th>
                <td data-l={agency}>{row.agency}</td>
                <td data-l={client}>{row.client}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            <>
              เมื่อสัญญาระหว่างบริษัทผู้ว่าจ้างกับบริษัทจัดจ้างสิ้นสุดลง สิทธิของพนักงานไม่ได้หายไปด้วย
              องค์กรต้องพิจารณาว่าบริษัทจัดจ้างยังคงมีงานรองรับและจ่ายค่าจ้างให้พนักงานต่อหรือไม่ หากเข้าข่ายเป็นการเลิกจ้าง
              พนักงานที่ทำงานติดต่อกันครบ <strong>120 วัน</strong> ย่อมมีสิทธิได้รับค่าชดเชยตาม <strong>มาตรา 118</strong>
            </>,
            <>
              When the contract between the hiring company and the outsourcing company ends, the staff’s rights do not
              disappear with it. You must consider whether the outsourcing company still has work for them and keeps
              paying their wages. If it counts as termination, staff who have worked continuously for{" "}
              <strong>120 days</strong> are entitled to severance pay under <strong>Section 118</strong>.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              นอกจากนี้ <strong>การทำสัญญาจ้างรายปีให้ตรงกับรอบสัญญาบริการก็ไม่ได้ช่วยยกเว้นค่าชดเชยโดยอัตโนมัติ</strong>{" "}
              เพราะข้อยกเว้นในกฎหมายกำหนดไว้แคบมาก เช่น ต้องเป็นงานในโครงการเฉพาะที่ไม่ใช่งานปกติของธุรกิจ งานอันมีลักษณะเป็นครั้งคราว
              หรืองานตามฤดูกาล ซึ่งต้องเสร็จสิ้นภายในเวลาไม่เกิน 2 ปี และต้องทำสัญญาเป็นหนังสือไว้ตั้งแต่เริ่มต้นจ้างเท่านั้น
            </>,
            <>
              In addition,{" "}
              <strong>
                one-year employment contracts that match the service contract do not automatically remove the duty to
                pay severance
              </strong>
              . The exceptions in the law are very narrow: the work must be, for example, a specific project that is not
              the normal work of the business, occasional work or seasonal work. It must be finished within 2 years, and
              there must be a written contract from the very start of employment.
            </>,
          )}
        </p>{" "}
        <h2 id="part-6">{titles[5]}</h2> <ul>{plainLines(checklist(t))}</ul> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            <>
              หัวใจสำคัญของมาตรา 11/1 มีหลักการง่ายๆ เพียงข้อเดียว คือ{" "}
              <strong>“ใครที่ได้รับประโยชน์จากแรงงานในธุรกิจของตนเอง ผู้นั้นต้องมีส่วนร่วมดูแลให้เกิดความเป็นธรรม”</strong>{" "}
              การใช้บริการผ่านบริษัทจัดจ้างจึงเป็นเครื่องมือที่ช่วยเพิ่มความยืดหยุ่นและลดภาระการบริหารจัดการ
              แต่ไม่ใช่ช่องทางในการลดทอนสิทธิประโยชน์ของพนักงาน
            </>,
            <>
              At the heart of Section 11/1 is one simple principle:{" "}
              <strong>“whoever benefits from labour in their own business must share in making sure it is fair”</strong>
              . Using an outsourcing company is a tool that adds flexibility and lightens the management load, but it is
              not a way to reduce staff benefits.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "องค์กรที่จัดทำตารางเปรียบเทียบสิทธิอย่างโปร่งใส มีเหตุผลรองรับความแตกต่างอย่างชัดเจน และหมั่นตรวจสอบหลักฐานการจ่ายเงินในทุกงวด จะช่วยลดได้ทั้งความเสี่ยงทางกฎหมายและความรู้สึกแบ่งแยกภายในทีมงานเดียวกัน",
            "A company that compares benefits openly, has clear reasons for the differences and checks proof of payment every pay period will reduce both its legal risk and the feeling of division inside one team.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            {sources(references(t))}
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541 และที่แก้ไขเพิ่มเติม",
                "Labour Protection Act B.E. 2541 (1998), Thailand, and its amendments",
              )}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
