import { Fragment } from "react";
import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, type Item } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("5 ทิศทางสำคัญของ Outsource Call Center ในปี 2570", "5 key directions for outsourced call centers in 2027"),
  t("แผนเตรียมตัว 90 วันสำหรับองค์กร", "A 90-day plan to get ready"),
  t("บทสรุป", "Conclusion"),
];

type Trend = { title: string; text: string; prepare: string };

const trends = (t: Say): Trend[] => [
  {
    title: t(
      "AI ผู้ช่วยพนักงาน (Agent Assist) จะมาก่อน AI ที่ตอบแทนลูกค้า",
      "AI that assists staff (agent assist) will come before AI that answers customers",
    ),
    text: t(
      "การเปิดให้ AI สนทนากับลูกค้าโดยตรงยังคงมีความเสี่ยงในเรื่องการให้คำตอบที่ผิดพลาด หลายองค์กรจึงเลือกเริ่มต้นจากการนำ AI เข้ามาทำหน้าที่เป็นผู้ช่วยพนักงานก่อน เช่น ช่วยค้นหาคำตอบที่ถูกต้องระหว่างการสนทนา แนะนำขั้นตอนการแก้ไขปัญหาถัดไป และช่วยร่างสรุปข้อมูลหลังจบสาย โดยที่พนักงานยังคงเป็นผู้ตรวจสอบและตัดสินใจขั้นสุดท้าย วิธีนี้ช่วยให้องค์กรได้เรียนรู้ข้อจำกัดของระบบโดยที่ลูกค้าไม่ได้รับผลกระทบเชิงลบ",
      "Letting AI talk to customers directly still carries the risk of wrong answers. Many companies therefore start by using AI to assist their staff: finding the right answer during a conversation, suggesting the next step, and drafting a summary after the call. Staff still check the work and make the final decision. This way, a company learns the limits of the system without customers being affected.",
    ),
    prepare: t(
      "ปรับปรุงคู่มือการทำงานและคำตอบมาตรฐาน (Knowledge Base) ให้เป็นปัจจุบันอยู่เสมอ เพราะ AI จะสามารถแนะนำคำตอบได้ดีเท่ากับคุณภาพของข้อมูลที่องค์กรมีเท่านั้น",
      "keep your work guides and standard answers (knowledge base) up to date, because AI can only suggest answers as good as the information you have",
    ),
  },
  {
    title: t(
      "ลูกค้าเปลี่ยนช่องทางการติดต่อระหว่างเรื่องเดียวกัน (Omnichannel Seamlessness)",
      "Customers change channels during the same issue",
    ),
    text: t(
      "พฤติกรรมของลูกค้าในปัจจุบันมักมีการสลับช่องทางในการติดตามเรื่องเดิม เช่น ทักแชตสอบถามตอนเช้า โทรศัพท์ตามเรื่องตอนบ่าย และส่งรูปถ่ายหลักฐานทางอีเมลตอนเย็น หากแต่ละช่องทางแยกทีมงานและแยกระบบออกจากกัน ลูกค้าจะต้องเริ่มเล่าปัญหาใหม่ซ้ำแล้วซ้ำเล่า ดังนั้น การรวมประวัติการติดต่อไว้ในที่เดียวจึงมีความสำคัญยิ่งกว่าการเปิดช่องทางการติดต่อเพิ่ม",
      "Customers today often switch channels while following up on one issue: a chat in the morning, a phone call in the afternoon, and a photo as evidence by email in the evening. If each channel has its own team and its own system, they have to explain the problem again and again. Keeping the contact history in one place therefore matters more than opening more channels.",
    ),
    prepare: t(
      "จัดทำเลขอ้างอิง (Ticket ID) ชุดเดียวที่สามารถใช้งานได้ในทุกช่องทาง และกำหนดสิทธิ์การเข้าถึงข้อมูลให้ทีม Outsource มองเห็นข้อมูลได้เท่าที่จำเป็นต่อการปฏิบัติงาน",
      "set up one reference number (ticket ID) that works in every channel, and give the outsourced team access only to the data they need for the job",
    ),
  },
  {
    title: t("ความโปร่งใสที่ลูกค้าต้องรู้ว่ากำลังคุยกับ AI (AI Transparency)", "Customers must know when they are talking to AI"),
    text: t(
      "การเปิดเผยความจริงกำลังกลายเป็นมาตรฐานสากลที่หลายประเทศให้ความสำคัญ โดยกฎหมาย AI ของสหภาพยุโรป (EU AI Act) ได้วางหลักการให้ต้องแจ้งให้ผู้ใช้งานทราบทันทีเมื่อกำลังโต้ตอบกับระบบ AI แม้องค์กรไทยที่ให้บริการเฉพาะในประเทศอาจยังไม่อยู่ในข้อบังคับโดยตรง แต่การแจ้งให้ลูกค้าทราบตั้งแต่ต้นจะช่วยลดความเข้าใจผิดและช่วยรักษาความไว้วางใจต่อแบรนด์ในระยะยาว",
      "Being open about AI is becoming an international standard that many countries take seriously. The European Union’s AI Act sets out the principle that people must be told straight away when they are dealing with an AI system. Thai companies that serve only customers in Thailand may not be directly covered yet, but telling customers from the start reduces misunderstanding and helps to protect trust in your brand over the long term.",
    ),
    prepare: t(
      "จัดเตรียมข้อความแนะนำตัวของระบบอัตโนมัติที่ชัดเจน และออกแบบช่องทางหรือปุ่มขอพูดคุยกับพนักงานจริงให้ลูกค้ามองเห็นและกดใช้งานได้ง่าย",
      "write a clear introduction for the automated system, and make the option or button for talking to a real person easy to see and use",
    ),
  },
  {
    title: t(
      "ความปลอดภัยของข้อมูลส่วนบุคคลกลายเป็นเกณฑ์หลักในการคัดเลือก",
      "Personal data security becomes a main selection criterion",
    ),
    text: t(
      "Call Center คือหน่วยงานที่ต้องเข้าถึงข้อมูลสำคัญของลูกค้า ทั้งชื่อ เบอร์โทรศัพท์ ที่อยู่ และประวัติการซื้อขาย จึงตกเป็นเป้าหมายหลักของผู้ไม่หวังดี ทั้งในรูปแบบของการหลอกถามข้อมูลและการปลอมตัวเป็นลูกค้า องค์กรจึงต้องตรวจสอบผู้ให้บริการอย่างเข้มงวดในเรื่องการจำกัดสิทธิ์การเข้าถึง การบันทึกประวัติการใช้งานระบบ และระยะเวลาในการแจ้งเหตุละเมิดข้อมูล เนื่องจากกฎหมายกำหนดให้ผู้ควบคุมข้อมูลต้องแจ้งเหตุละเมิดที่มีความเสี่ยงภายใน 72 ชั่วโมงนับแต่ทราบเหตุเท่าที่จะทำได้",
      "A call center handles important customer data: names, phone numbers, addresses and purchase history. That makes it a main target for people who trick staff into giving out information or pretend to be customers. Check providers strictly on how they limit access, how they log use of the system, and how quickly they report a data breach, because the law requires the data controller to report a breach that carries risk within 72 hours of learning of it, as far as possible.",
    ),
    prepare: t(
      "กำหนดขั้นตอนการยืนยันตัวตนลูกค้าให้รัดกุม และจัดให้มีการซักซ้อมแผนรับมือเหตุการณ์ข้อมูลรั่วไหลร่วมกับผู้ให้บริการอย่างน้อยปีละ 1 ครั้ง",
      "set strict steps for confirming a customer’s identity, and practise your data breach plan with the provider at least once a year",
    ),
  },
  {
    title: t(
      "โครงสร้างค่าบริการจะผูกติดกับผลลัพธ์มากขึ้น (Outcome-Based Pricing)",
      "Fees will be tied more closely to results (outcome-based pricing)",
    ),
    text: t(
      "เมื่อระบบ AI เข้ามารับผิดชอบงานบางส่วนแทนมนุษย์ การคิดค่าบริการตามจำนวนที่นั่งหรือจำนวนพนักงาน (Seat-based Pricing) จึงเริ่มไม่สะท้อนปริมาณงานที่แท้จริง ส่งผลให้สัญญาจ้างยุคใหม่บางส่วนเริ่มเปลี่ยนมาคิดราคาตามจำนวนเรื่องหรือผลลัพธ์ที่ทำได้จริง แม้แนวทางนี้จะช่วยสร้างความเป็นธรรมมากขึ้น แต่องค์กรจำเป็นต้องนิยามคำว่า “แก้จบ” ให้ชัดเจน เช่น ลูกค้าจะต้องไม่ติดต่อกลับมาในเรื่องเดิมภายในระยะเวลา 7 วัน มิฉะนั้นอาจได้เพียงตัวเลขรายงานที่สวยงามแต่ลูกค้ายังคงไม่ได้รับคำตอบ",
      "As AI takes over part of the work, fees based on the number of seats or staff no longer reflect the real workload. Some newer contracts have begun to charge by the number of issues or by results. This can be fairer, but you need to define “resolved” clearly: for example, the customer does not come back about the same issue within 7 days. Otherwise, the report may look good while customers still have no answer.",
    ),
    prepare: t(
      "รวบรวมข้อมูลปริมาณงานย้อนหลัง 12 เดือน โดยแยกตามประเภทของเรื่องที่ลูกค้าติดต่อเข้ามา เพื่อใช้เป็นข้อมูลอ้างอิงในการต่อรองราคาและตั้งเป้าหมายร่วมกับผู้ให้บริการ",
      "gather 12 months of past volume, split by the type of issue, to use when you negotiate prices and set targets with the provider",
    ),
  },
];

const plan = (t: Say): Item[] => [
  [
    t("วันที่ 1–30 (จัดระเบียบข้อมูลพื้นฐาน):", "Days 1–30 (organise the basics):"),
    t(
      "ดำเนินการจัดกลุ่มประเภทเรื่องที่ลูกค้าติดต่อเข้ามา และปรับปรุงฐานข้อมูลคำตอบมาตรฐานให้เป็นปัจจุบัน — ผลลัพธ์ที่ได้: รายการหัวข้อที่ลูกค้าติดต่อมากที่สุด 10 อันดับแรก",
      "group the issues customers contact you about and bring your standard answers up to date. Result: a list of the 10 most common topics.",
    ),
  ],
  [
    t("วันที่ 31–60 (ทดลองใช้งานจริง):", "Days 31–60 (try it for real):"),
    t(
      "นำระบบ AI ผู้ช่วยพนักงาน (Agent Assist) ไปทดลองใช้งานกับทีมงานขนาดเล็กจำนวน 1 ทีม — ผลลัพธ์ที่ได้: ตัวเลขเปรียบเทียบประสิทธิภาพการทำงานก่อนและหลังการทดลอง",
      "test agent assist with 1 small team. Result: performance figures from before and after the trial.",
    ),
  ],
  [
    t("วันที่ 61–90 (ปรับปรุงเงื่อนไขสัญญา):", "Days 61–90 (improve the contract terms):"),
    t(
      "ทบทวนตัวชี้วัดหลัก (KPI) โครงสร้างสัญญา และข้อตกลงด้านความปลอดภัยของข้อมูลส่วนบุคคล — ผลลัพธ์ที่ได้: ร่างเงื่อนไขและข้อกำหนดที่พร้อมสำหรับสัญญาจ้างในปีถัดไป",
      "review the main measures (KPIs), the contract structure and the terms on personal data security. Result: draft terms that are ready for next year’s contract.",
    ),
  ],
];

export default function CallCenter2027({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            "ในยุคดิจิทัลที่พฤติกรรมของลูกค้าและเทคโนโลยีเปลี่ยนแปลงอย่างรวดเร็ว รูปแบบของบริการ Outsource Call Center กำลังก้าวข้ามจากการเป็นเพียง “บริการจัดหาคนรับสาย” ไปสู่การเป็นบริการที่ผสานรวมกำลังคน ระบบอัตโนมัติ และฐานข้อมูลเข้าไว้ด้วยกันอย่างลงตัว องค์กรที่ยังคงต่อสัญญาจ้างด้วยเงื่อนไขและโครงสร้างเดิมในทุกๆ ปี อาจต้องจ่ายค่าบริการเท่าเดิม แต่กลับได้รับมาตรฐานการบริการที่ไม่สามารถตามทันความคาดหวังของลูกค้าได้อีกต่อไป",
            "Customer behaviour and technology are changing fast. Outsourced call centers are moving beyond simply “supplying people to answer calls” towards a service that brings together people, automation and data. Companies that renew the same contract on the same terms every year may pay the same fee, but receive a standard of service that no longer keeps up with what customers expect.",
          )}
        </p>
        <p>
          {t(
            "ในบทความนี้ เราได้รวบรวม 5 แนวโน้มสำคัญที่จะส่งผลกระทบโดยตรงต่อการจ้างงาน Outsource Call Center ในปี 2570 พร้อมสิ่งที่องค์กรควรจัดเตรียมล่วงหน้า และแผนปฏิบัติการ 90 วันเพื่อช่วยให้ธุรกิจสามารถเริ่มต้นปรับตัวได้อย่างเป็นระบบและคุ้มค่าที่สุด",
            "This article covers 5 important trends that will directly affect call center outsourcing in 2027, what to prepare for each one, and a 90-day action plan to help your business adapt in an organised way that gives the best value.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        {trends(t).map((trend, i) => (
          <Fragment key={trend.title}>
            <h3>
              {i + 1}. {trend.title}
            </h3>
            <p>{trend.text}</p>
            <ul>{lines([[t("สิ่งที่ควรเตรียม:", "What to prepare:"), trend.prepare]])}</ul>
          </Fragment>
        ))}
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้การเปลี่ยนผ่านและเตรียมความพร้อมสำหรับสัญญาจ้างในปี 2570 เป็นไปอย่างราบรื่น องค์กรสามารถดำเนินการตามแผน 3 ระยะ ดังนี้",
            "For a smooth transition and to be ready for your 2027 contract, follow this plan in 3 stages:",
          )}
        </p>
        <ul>{lines(plan(t))}</ul>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "ทิศทางของ Outsource Call Center ในปี 2570 ไม่ได้มุ่งเน้นไปที่การนำระบบมาแทนที่มนุษย์ทั้งหมด แต่มุ่งเน้นไปที่การส่งเสริมให้พนักงานสามารถทำงานร่วมกับข้อมูลที่ดียิ่งขึ้น มีความโปร่งใสเปิดเผยกับลูกค้ามากขึ้น และวัดความสำเร็จกันที่ผลลัพธ์สุดท้ายที่ลูกค้าได้รับ",
            "In 2027, outsourced call centers will not be about replacing everyone with a system. The focus is on helping staff work with better information, being more open with customers, and measuring success by the result the customer finally gets.",
          )}
        </p>
        <p>
          {t(
            "องค์กรไม่จำเป็นต้องลงมือเปลี่ยนแปลงทั้ง 5 เรื่องในเวลาเดียวกัน เพียงเริ่มต้นจากการทำความเข้าใจว่าลูกค้าติดต่อเข้ามาด้วยเรื่องใดบ้าง แล้วนำข้อมูลเหล่านั้นไปพูดคุยเจรจากับผู้ให้บริการก่อนถึงรอบต่อสัญญา ก็จะช่วยสร้างความได้เปรียบและความคุ้มค่าได้มากกว่าการมุ่งเน้นต่อรองเพียงเรื่องราคาแต่อย่างเดียว",
            "You do not need to change all 5 things at once. Start by understanding what customers contact you about, then take that information to your provider before the contract is due for renewal. This will give you a stronger position and better value than negotiating on price alone.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
                "Personal Data Protection Act B.E. 2562 (2019), Thailand (PDPA)",
              )}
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
            <li>
              <a
                href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"
                target="_blank"
                rel="noopener"
              >
                European Commission, AI Act
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
