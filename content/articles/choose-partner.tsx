import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("งานใดควรจ้างภายนอก งานใดควรทำเอง (In-house vs. Outsourcing)", "What to outsource and what to keep in-house"),
  t("การคิดต้นทุนที่แท้จริงก่อนเปรียบเทียบราคา (Total Cost Evaluation)", "Work out the true cost before comparing prices"),
  t("การตรวจสอบเทคโนโลยี AI ของผู้ให้บริการให้ลึกกว่าคำว่า “มีหรือไม่มี”", "Look deeper than whether a provider “has AI”"),
  t("ความรับผิดชอบทางกฎหมายที่ไม่สามารถจ้างออกไปได้", "Legal duties you cannot outsource"),
  t("การทำข้อตกลงและ KPI ที่วัดผลได้จริง", "Agreements and KPIs you can measure"),
  t("บทสรุป", "Conclusion"),
];

const outsource = (t: Say): Item[] => [
  [
    t("ปริมาณงานไม่คงที่:", "Changing volume:"),
    t(
      "มีความต้องการกำลังคนขึ้นลงตามฤดูกาลหรือตามระยะเวลาของโครงการ",
      "the number of people you need rises and falls with the season or the project",
    ),
  ],
  [
    t("มีขั้นตอนชัดเจน:", "Clear steps:"),
    t(
      "สามารถกำหนดมาตรฐานการทำงานและส่งต่องานให้ทีมภายนอกปฏิบัติตามได้ง่าย",
      "you can set working standards and hand the work to an outside team easily",
    ),
  ],
  [
    t("ต้องใช้ทักษะเฉพาะทาง:", "Specialist skills:"),
    t(
      "เป็นความเชี่ยวชาญเฉพาะด้านที่องค์กรไม่ได้มีความจำเป็นต้องใช้งานทุกวัน",
      "the work needs expertise that your company does not use every day",
    ),
  ],
];

const costs = (t: Say): Item[] => [
  [
    t("ค่าแรงและสวัสดิการ (Wages & Benefits):", "Wages and benefits:"),
    t(
      "หากทำเององค์กรต้องรับผิดชอบเงินเดือน ค่าล่วงเวลา เงินสมทบประกันสังคม และวันลาตามกฎหมาย ส่วนเมื่อจ้าง Outsource ค่าใช้จ่ายเหล่านี้จะถูกรวมอยู่ในค่าบริการ ซึ่งองค์กรควรขอรายละเอียดแจกแจงให้ชัดเจนว่ารวมรายการใดบ้าง",
      "In-house, you pay salaries, overtime, social security contributions and statutory leave. With outsourcing, these costs are part of the service fee, so ask for a clear breakdown of what it includes.",
    ),
  ],
  [
    t("การสรรหาและฝึกอบรม (Recruitment & Training):", "Recruitment and training:"),
    t(
      "การทำเองมีต้นทุนค่าประกาศรับสมัครงาน รวมถึงเวลาที่ใช้ในการสัมภาษณ์และสอนงาน ส่วนการจ้าง Outsource ควรมีข้อตกลงที่ชัดเจนว่าฝ่ายใดเป็นผู้รับผิดชอบการอบรม และผู้ให้บริการสามารถจัดหาคนทดแทนได้ภายในกี่วัน",
      "In-house, you pay for job ads and spend time on interviews and training. With outsourcing, agree clearly who is responsible for training and how many days the provider needs to find a replacement.",
    ),
  ],
  [
    t("ระบบและอุปกรณ์การทำงาน (Systems & Equipment):", "Systems and equipment:"),
    t(
      "หากดำเนินการเององค์กรต้องลงทุนค่าจัดซื้อ ค่าดูแลรักษา และค่าลิขสิทธิ์ซอฟต์แวร์ เมื่อจ้าง Outsource จึงควรถามให้ชัดว่าจะใช้ระบบหรืออุปกรณ์ของฝ่ายใด และฝ่ายใดเป็นผู้รับภาระค่าใช้จ่าย",
      "In-house, you pay for purchases, maintenance and software licences. With outsourcing, ask whose systems or equipment will be used and who pays for them.",
    ),
  ],
  [
    t("การกำกับดูแลและบริหารจัดการ (Management & Supervision):", "Management and supervision:"),
    t(
      "การทำเองใช้เวลาของหัวหน้างานและฝ่ายบุคคลในการดูแลโดยตรง ส่วนการจ้าง Outsource จะเปลี่ยนเป็นเวลาของผู้ประสานงานและการตรวจสอบรายงานผลการดำเนินงาน",
      "In-house, supervisors and HR spend their time managing people directly. With outsourcing, that becomes a coordinator’s time and the time spent checking performance reports.",
    ),
  ],
];

const aiQuestions = (t: Say): Item[] => [
  [
    t("ขอบเขตการใช้งานจริง:", "Actual use:"),
    t(
      "นำ AI ไปใช้ในขั้นตอนใดของงาน และในอดีตขั้นตอนนั้นมีวิธีดำเนินการอย่างไร",
      "which step of the work uses AI, and how was that step done before?",
    ),
  ],
  [
    t("การตรวจสอบคุณภาพ:", "Quality checks:"),
    t(
      "มีใครเป็นผู้ตรวจสอบความถูกต้องของผลลัพธ์จาก AI ก่อนส่งมอบงานให้องค์กร",
      "who checks that the AI’s results are correct before the work is delivered to you?",
    ),
  ],
  [
    t("การจัดการข้อผิดพลาด:", "Handling mistakes:"),
    t(
      "ในอดีตเคยพบความผิดพลาดแบบใดจากการทำงานของ AI และมีแนวทางแก้ไขอย่างไร",
      "what mistakes has the AI made in the past, and how were they fixed?",
    ),
  ],
  [
    t("ความปลอดภัยของข้อมูล:", "Data security:"),
    t(
      "ข้อมูลขององค์กรถูกส่งไปประมวลผลที่ใด และมีการแยกข้อมูลออกจากลูกค้ารายอื่นอย่างชัดเจนหรือไม่",
      "where is your data processed, and is it clearly kept apart from other clients’ data?",
    ),
  ],
  [
    t("แผนสำรองฉุกเฉิน:", "Backup plan:"),
    t(
      "หากระบบ AI หรือซอฟต์แวร์เกิดหยุดทำงานกะทันหัน งานจะยังสามารถดำเนินต่อไปได้ด้วยวิธีใด",
      "if the AI system or software suddenly stops, how will the work continue?",
    ),
  ],
];

const laws = (t: Say): Item[] => [
  [
    t("กฎหมายคุ้มครองแรงงาน (มาตรา 11/1):", "Labour protection law (Section 11/1):"),
    t(
      "กำหนดว่าหากผู้ประกอบกิจการให้ผู้อื่นจัดหาคนมาทำงานซึ่งเป็นส่วนหนึ่งของกระบวนการผลิตหรือธุรกิจ ให้ถือว่าผู้ประกอบกิจการเป็นนายจ้างของพนักงานกลุ่มนั้นด้วย และต้องดูแลให้พนักงานที่ทำงานลักษณะเดียวกันได้รับสิทธิประโยชน์และสวัสดิการที่เป็นธรรมโดยไม่เลือกปฏิบัติเทียบเท่าพนักงานประจำขององค์กร",
      "if a business has someone else supply people for work that is part of its production process or business, it is also treated as those people’s employer. It must make sure that people doing the same kind of work receive fair benefits and welfare, without discrimination, as its permanent employees do.",
    ),
  ],
  [
    t("กฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA):", "Personal data protection law (PDPA):"),
    t(
      "หากเกิดเหตุการณ์ข้อมูลส่วนบุคคลรั่วไหลจนอาจส่งผลกระทบต่อสิทธิของเจ้าของข้อมูล องค์กรในฐานะผู้ควบคุมข้อมูลส่วนบุคคลมีหน้าที่ต้องแจ้งเหตุแก่สำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) ภายใน 72 ชั่วโมงนับแต่ทราบเหตุเท่าที่จะทำได้ ดังนั้น สัญญาจ้างจึงจำเป็นต้องกำหนดระยะเวลาให้ผู้ให้บริการแจ้งเหตุแก่เราเร็วพอที่จะดำเนินการตามกำหนดเวลาของกฎหมายได้ทัน",
      "if personal data leaks in a way that may affect people’s rights, your company, as the data controller, must notify the Office of the Personal Data Protection Committee (PDPC) within 72 hours of learning of it, as far as possible. The contract must therefore say how soon the provider has to tell you, so that you can meet the legal deadline.",
    ),
  ],
];

const terms = (t: Say): Item[] => [
  [
    t("ตัวชี้วัดหลัก (KPI):", "Key measures (KPIs):"),
    t(
      "กำหนดไม่เกิน 5 ตัวชี้วัดสำคัญ พร้อมระบุสูตรและวิธีคำนวณที่ทั้งสองฝ่ายเข้าใจตรงกัน",
      "set no more than 5, with a formula and method that both sides understand in the same way",
    ),
  ],
  [
    t("รอบการรายงานผล:", "Reporting:"),
    t(
      "กำหนดความถี่ในการส่งรายงาน และระบุชื่อผู้รับผิดชอบหลักของทั้งสองฝ่ายอย่างชัดเจน",
      "say how often reports are sent, and name the main contact on each side",
    ),
  ],
  [
    t("เงื่อนไขเมื่อไม่เป็นไปตามเป้าหมาย:", "Missed targets:"),
    t(
      "ระบุแนวทางแก้ไขหรือบทลงโทษที่จะเกิดขึ้น หากผลงานไม่ถึงเป้าหมายที่กำหนดติดต่อกัน",
      "state the corrective steps or penalties if results stay below target several times in a row",
    ),
  ],
  [
    t("การเปลี่ยนแปลงเทคโนโลยี:", "Changes in technology:"),
    t(
      "กำหนดให้ผู้ให้บริการต้องแจ้งล่วงหน้าทุกครั้งหากมีการเปลี่ยนระบบการทำงานหรือนำเครื่องมือ AI ใหม่เข้ามาใช้",
      "require the provider to tell you in advance every time it changes its systems or brings in a new AI tool",
    ),
  ],
  [
    t("แผนการส่งมอบงานคืน (Exit Plan):", "Exit plan:"),
    t(
      "ระบุขั้นตอนและวิธีการส่งคืนงาน รวมถึงการส่งคืนหรือทำลายข้อมูลอย่างปลอดภัยเมื่อสิ้นสุดสัญญา",
      "set out how the work is handed back, and how data is safely returned or destroyed when the contract ends",
    ),
  ],
];

export default function ChoosePartner({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่องค์กรต่างมองหาความยืดหยุ่นและประสิทธิภาพในการดำเนินงาน เมื่อเปรียบเทียบผู้ให้บริการ Outsourcing Service ตัวเลขแรกที่หลายองค์กรให้ความสำคัญมักเป็นเพียงค่าบริการต่อคน แต่ในความเป็นจริง ราคานั้นบอกเพียงส่วนหนึ่งของต้นทุนทั้งหมด และแทบไม่สะท้อนเลยว่าผู้ให้บริการจะมีวิธีรับมืออย่างไรเมื่อเกิดปัญหาขึ้นหน้างาน",
            "Companies today want flexibility and efficiency. When they compare outsourcing providers, the first number many look at is the fee per person. In reality, that price shows only part of the total cost, and says almost nothing about how the provider will respond when something goes wrong on site.",
          )}
        </p>
        <p>
          {t(
            "ยิ่งในช่วงที่ผู้ให้บริการแทบทุกรายต่างนำเสนอจุดขายเรื่องเทคโนโลยีปัญญาประดิษฐ์ (AI) การคัดเลือกพันธมิตรจึงจำเป็นต้องพิจารณาให้ลึกซึ้งยิ่งขึ้น ในบทความนี้ เราจะนำเสนอลำดับขั้นตอนการตัดสินใจอย่างเป็นระบบ ตั้งแต่การเลือกงานที่เหมาะสม การคำนวณต้นทุนที่แท้จริง การตรวจสอบเทคโนโลยี AI ไปจนถึงข้อตกลงทางกฎหมายที่ควรระบุไว้ในสัญญา",
            "Now that almost every provider promotes its artificial intelligence (AI), choosing a partner takes closer thought. This article sets out the decision step by step: choosing the right work, calculating the true cost, checking the AI, and agreeing the legal terms that belong in the contract.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            "เพื่อให้การจ้างงานแบบ Outsourcing เกิดความคุ้มค่าสูงสุด องค์กรควรคัดแยกประเภทงานให้ชัดเจน โดยงานที่เหมาะกับการจ้างภายนอกมักมีลักษณะสำคัญดังนี้",
            "To get the best value from outsourcing, first sort your work clearly by type. Work that suits an outside provider usually has these features:",
          )}
        </p>
        <ul>{lines(outsource(t))}</ul>
        <p>
          {t(
            "ในทางกลับกัน งานที่เป็นจุดแข็งหลักของธุรกิจ (Core Competency) งานที่ต้องตัดสินใจเชิงนโยบาย และงานที่ยังไม่มีขั้นตอนการทำงานที่ชัดเจน ควรดำเนินการเองภายในองค์กรก่อน เพราะการจ้างงานที่ยังไม่เป็นระบบออกไปภายนอก เท่ากับเป็นการส่งปัญหาเดิมไปอยู่ในพื้นที่ที่องค์กรตรวจสอบและมองเห็นได้ยากยิ่งขึ้น",
            "On the other hand, keep in-house, at least at first, the work that is your core competency, work that needs policy decisions, and work that has no clear steps yet. Outsourcing work that is not yet organised only moves the same problem to a place where it is harder to see and check.",
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "การประเมินความคุ้มค่าไม่ควรดูเพียงตัวเลขในใบเสนอราคา แต่ควรเปรียบเทียบโครงสร้างต้นทุนทั้งหมดระหว่างการทำเองและการจ้าง Outsource ใน 4 มิติหลัก ได้แก่",
            "Do not judge value by the figure on the quotation alone. Compare the full cost of doing the work yourself with the cost of outsourcing it, in 4 main areas:",
          )}
        </p>
        <ol>{lines(costs(t))}</ol>
        <p>
          {t(
            "นอกจากนี้ ต้นทุนแฝงที่มักถูกมองข้ามคือ ต้นทุนในช่วงเปลี่ยนผ่าน (Transition Cost) ทั้งระยะเวลาในการถ่ายทอดงาน การทำงานคู่ขนาน และประสิทธิภาพงานที่อาจยังไม่เต็มร้อยในเดือนแรก ซึ่งองค์กรควรเผื่องบประมาณส่วนนี้ไว้ตั้งแต่ต้น",
            "One hidden cost is often missed: the transition. Handing over the work takes time, both teams may work side by side for a while, and performance may not be at its best in the first month. Allow for this in the budget from the start.",
          )}
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เมื่อผู้ให้บริการนำเสนอว่าใช้เทคโนโลยี AI ในการบริหารจัดการงาน องค์กรควรตั้งคำถามเชิงลึก 5 ข้อ เพื่อแยกแยะระหว่างการใช้งานจริงกับการกล่าวอ้างทางการตลาด",
            "When a provider says it uses AI to manage the work, ask these 5 questions to tell real use from marketing claims:",
          )}
        </p>
        <ul>{lines(aiQuestions(t))}</ul>
        <p>
          {t(
            "ผู้ให้บริการที่มีการใช้งานเทคโนโลยีจริงจะสามารถตอบคำถามเหล่านี้ได้ด้วยตัวอย่างและตัวเลขที่ชัดเจน ส่วนคำตอบที่มีแต่ชื่อเทคโนโลยีโดยขาดรายละเอียด มักเป็นสัญญาณเตือนว่าองค์กรควรขอดูการทำงานจริงก่อนตัดสินใจ",
            "A provider that really uses the technology can answer with clear examples and numbers. An answer that only names technologies, without details, is often a sign that you should ask to see it at work before you decide.",
          )}
        </p>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "แม้จะมีการจ้างผู้ให้บริการภายนอกเข้ามาดูแลกำลังคน แต่มีข้อกฎหมายสำคัญ 2 ด้านที่องค์กรผู้ว่าจ้างยังคงต้องแบกรับความรับผิดชอบร่วมด้วย ได้แก่",
            "Even when an outside provider manages the workforce, the hiring company still shares responsibility under 2 important areas of Thai law:",
          )}
        </p>
        <ul>{lines(laws(t))}</ul>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            "เพื่อป้องกันความขัดแย้งและควบคุมมาตรฐานการให้บริการในระยะยาว สัญญาจ้างควรระบุข้อตกลงที่สามารถวัดผลได้อย่างเป็นรูปธรรม ดังนี้",
            "To prevent disputes and keep service standards steady over the long term, the contract should contain terms that can actually be measured:",
          )}
        </p>
        <ul>{lines(terms(t))}</ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            "พันธมิตร Outsourcing Service ที่เหมาะสมที่สุดสำหรับองค์กร ไม่จำเป็นต้องเป็นผู้ให้บริการที่เสนอราคาถูกที่สุดหรือมีเทคโนโลยีที่ล้ำสมัยที่สุด แต่ต้องเป็นพันธมิตรที่สามารถอธิบายกระบวนการทำงานได้อย่างโปร่งใส เปิดเผยโครงสร้างตัวเลขอย่างชัดเจน และพร้อมรับผิดชอบเมื่อเกิดข้อผิดพลาด",
            "The best outsourcing partner for your company is not necessarily the cheapest or the one with the most advanced technology. It is the one that can explain openly how it works, show clearly how its figures are made up, and take responsibility when mistakes happen.",
          )}
        </p>
        <p>
          {t(
            "ก่อนลงนามในสัญญา องค์กรควรตรวจสอบให้แน่ใจว่ามีคำตอบที่ชัดเจนครบทั้ง 4 เรื่อง ได้แก่ งานใดที่ควรจ้าง ต้นทุนรวมทั้งหมดเท่าไร มีเกณฑ์วัดผลอย่างไร และหากยุติสัญญาจะรับงานกลับมาดูแลได้อย่างไร นอกจากนี้ ในประเด็นที่เกี่ยวข้องกับกฎหมายแรงงานและข้อมูลส่วนบุคคล ควรให้ที่ปรึกษากฎหมายตรวจสอบร่างสัญญาอย่างละเอียดทุกครั้ง เพื่อให้การร่วมงานเป็นไปอย่างคุ้มค่า ปลอดภัย และเติบโตอย่างยั่งยืน",
            "Before you sign, make sure you have clear answers to 4 questions: which work to outsource, what the total cost is, how results are measured, and how you would take the work back if the contract ends. On labour law and personal data, always have a legal adviser check the draft contract in detail, so that the partnership is good value, safe and able to grow sustainably.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541 และที่แก้ไขเพิ่มเติม",
                "Labour Protection Act B.E. 2541 (1998), Thailand, and its amendments",
              )}
            </li>
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
                "Personal Data Protection Act B.E. 2562 (2019), Thailand (PDPA)",
              )}
            </li>
            <li>
              <a
                href="https://www.tilleke.com/insights/subcontracted-workers-and-employer-liability/"
                target="_blank"
                rel="noopener"
              >
                Tilleke & Gibbins, Subcontracted Workers and Employer Liability
              </a>
            </li>
            <li>
              <a
                href="https://iapp.org/news/a/thailand-s-pdpc-clarifies-data-breach-notification-requirements"
                target="_blank"
                rel="noopener"
              >
                IAPP, Thailand’s PDPC clarifies data breach notification requirements
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
