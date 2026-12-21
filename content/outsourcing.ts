import type { Say } from "@/lib/lang";
import type { IconName } from "@/components/icon";
import type { Faq } from "./types";

export type Service = {
  id: string;
  icon: IconName;
  title: string;
  short: string;
  text: string;
  work: string[];
  fits: string;
  term?: string;
  youGet: string;
  needsLicence?: boolean;
};

export const services = (t: Say): Service[] => [
  {
    id: "staff",
    icon: "team",
    title: t("จัดหาพนักงาน Outsource", "Outsourced staffing"),
    short: t(
      "จ้าง ดูแล [และจ่ายเงินเดือน]พนักงานแทนคุณ ทั้งรายวัน [ตามโครงการ] [และระยะยาว]",
      "We hire, manage and pay staff for you, daily, per project or long term",
    ),
    text: t(
      "MIC เป็นนายจ้างและดูแลพนักงานครบวงจร [ตั้งแต่สรรหา][จนถึงจ่ายเงินเดือน] ทีม HR ของคุณจึงโฟกัสงานหลักได้เต็มที่",
      "MIC is the employer and manages your staff end to end, from recruitment to payroll, so your HR team can focus on core work",
    ),
    work: [
      t("สรรหา คัดเลือก [และเช็กประวัติการทำงาน]", "Recruit, select and check work history"),
      t("ทำสัญญาจ้าง ขึ้นทะเบียนประกันสังคม [และจ่ายเงินเดือน]", "Sign contracts, register social security and pay salaries"),
      t("อบรมก่อนเริ่มงาน ติดตามงาน [และหาคนแทนเมื่อมีคนลา]", "Train before day one, follow up and replace staff on leave"),
    ],
    fits: t("งานที่ต้องใช้คนต่อเนื่อง งานด่วน งานตามฤดูกาล [และอีเวนต์]", "Ongoing work, urgent needs, seasonal peaks and events"),
    term: t("รายวัน รายเดือน ตามระยะโครงการ [หรือระยะยาว]", "Daily, monthly, for the length of a project, or long term"),
    youGet: t("ทีมพร้อมเริ่มงาน [และรายงานการเข้างาน][ทุกเดือน]", "A team ready to start, and a monthly attendance report"),
  },
  {
    id: "recruit",
    icon: "search",
    title: t("สรรหาและคัดเลือก", "Recruitment and selection"),
    short: t(
      "หาผู้สมัคร คัดกรอง [และสัมภาษณ์] [ให้คุณจ้างเป็นพนักงานประจำเอง]",
      "We find, screen and interview candidates for you to hire as your own staff",
    ),
    text: t(
      "เราหาผู้สมัครที่ตรงตำแหน่งให้คุณเลือก แล้วคุณจ้างเป็นพนักงานของบริษัทโดยตรง",
      "We find candidates who fit the position, and you hire them directly as your own employees",
    ),
    work: [
      t("วางเกณฑ์คัดเลือกและเขียนประกาศงานร่วมกับคุณ", "Set selection criteria and write the job post with you"),
      t("คัดใบสมัคร สัมภาษณ์รอบแรก และทดสอบทักษะ", "Screen applications, hold first interviews and test skills"),
      t("ส่งรายชื่อพร้อมบันทึกสัมภาษณ์ [แล้วนัดรอบสุดท้าย]", "Send a shortlist with interview notes and arrange the final round"),
    ],
    fits: t(
      "ตำแหน่งประจำที่หาคนยาก [หรือช่วงที่ทีม HR งานล้น]",
      "Permanent positions that are hard to fill, or times when HR is overloaded",
    ),
    youGet: t("รายชื่อผู้สมัครที่ผ่านเกณฑ์ [พร้อมเหตุผลที่แนะนำ]", "A shortlist of qualified candidates, with our reasons"),
    needsLicence: true,
  },
  {
    id: "payroll",
    icon: "pay",
    title: t("Payroll และงาน HR", "Payroll and HR"),
    short: t(
      "เงินเดือน สวัสดิการ ภาษี [และประกันสังคม] [ถูกต้องและตรงเวลา]",
      "Salaries, benefits, tax and social security, accurate and on time",
    ),
    text: t(
      "เราดูแลเงินเดือน สวัสดิการ และรายการหักต่าง ๆ [ให้ถูกต้องและตรงเวลา][ทุกงวด]",
      "We handle salaries, benefits and deductions accurately and on time, every pay period",
    ),
    work: [
      t(
        "คำนวณเงินเดือน ค่าล่วงเวลา ภาษีหัก ณ ที่จ่าย [และประกันสังคม]",
        "Calculate salaries, overtime, withholding tax and social security",
      ),
      t("ออกสลิปเงินเดือน และหนังสือรับรองภาษีปลายปี", "Issue payslips and year-end tax certificates"),
      t("แจ้งเข้าและออกประกันสังคม [พร้อมจัดเก็บสัญญาจ้าง]", "Register staff in and out of social security and file contracts"),
    ],
    fits: t(
      "บริษัทที่ไม่มีทีม Payroll หรือต้องการแยกข้อมูลเงินเดือนออกจากทีมภายใน",
      "Companies without a payroll team, or that want to keep salary data apart from internal teams",
    ),
    youGet: t("สรุปค่าใช้จ่ายรายงวด แยกตามแผนก", "A cost summary for each pay period, by department"),
  },
  {
    id: "bpo",
    icon: "flow",
    title: t("งานบริการลูกค้าและงานหลังบ้าน (BPO)", "Customer service and back office (BPO)"),
    short: t(
      "รับสาย ตอบแชต งานเอกสาร [และงานธุรการ][แทนองค์กร]",
      "Calls, chat, paperwork and administration on your behalf",
    ),
    text: t(
      "เรารับงานที่ต้องทำซ้ำทุกวันไปดูแลทั้งกระบวนการ [โดยวัดผลด้วยตัวชี้วัด][ที่ตกลงกัน]",
      "We take over whole processes that repeat every day, measured against the targets we agree",
    ),
    work: [
      t("งานบริการลูกค้าทางโทรศัพท์ อีเมล และแชต", "Customer service by phone, email and chat"),
      t("งานเอกสาร บันทึกข้อมูล และงานธุรการ", "Paperwork, data entry and administration"),
      t("งานต้อนรับและประสานงานในสำนักงาน", "Reception and office coordination"),
    ],
    fits: t("งานปริมาณมากที่ดึงเวลาทีมหลักของคุณ", "High-volume work that takes your core team’s time"),
    youGet: t(
      "ข้อตกลงระดับบริการ (SLA) และรายงานเทียบเป้าหมายทุกเดือน",
      "A service level agreement (SLA) and a monthly report against targets",
    ),
  },
];

/* lead says who is mainly responsible. */
export const roles = (t: Say): { task: string; mic: string; client: string; lead: "mic" | "client" | "both" }[] => [
  {
    task: t("กำหนดตำแหน่งและค่าจ้าง", "Set positions and pay"),
    mic: t("แนะนำช่วงค่าจ้างในตลาด", "Advises on market pay"),
    client: t("ตัดสินใจ", "Decides"),
    lead: "client",
  },
  {
    task: t("สรรหาและสัมภาษณ์รอบแรก", "Recruitment and first interviews"),
    mic: t("รับผิดชอบ", "Responsible"),
    client: t("สัมภาษณ์รอบสุดท้าย", "Holds the final interview"),
    lead: "mic",
  },
  {
    task: t("สัญญาจ้าง เงินเดือน ภาษี และประกันสังคม", "Contracts, pay, tax and social security"),
    mic: t("รับผิดชอบ", "Responsible"),
    client: t("ยืนยันเวลาทำงานทุกงวด", "Confirms working hours each period"),
    lead: "mic",
  },
  {
    task: t("มอบหมายและสอนงานประจำวัน", "Daily assignments and training"),
    mic: t("ติดตามผลทุกเดือน", "Follows up every month"),
    client: t("รับผิดชอบ", "Responsible"),
    lead: "client",
  },
  {
    task: t("สวัสดิการและความปลอดภัยในที่ทำงาน", "Benefits and workplace safety"),
    mic: t("ดูแลร่วมกัน", "Shared"),
    client: t("ดูแลร่วมกัน", "Shared"),
    lead: "both",
  },
  {
    task: t("หาคนแทนเมื่อมีคนลาหรือลาออก", "Replacing staff who are on leave or resign"),
    mic: t("รับผิดชอบ", "Responsible"),
    client: t("แจ้งล่วงหน้าเมื่อรู้แผน", "Gives notice when plans are known"),
    lead: "mic",
  },
];

export const positions = (t: Say): { icon: IconName; title: string; items: string[] }[] => [
  {
    icon: "store",
    title: t("งานขายและการตลาดภาคสนาม", "Field sales and marketing"),
    items: [
      t("พนักงานขาย (PC)", "Sales staff (PC)"),
      "Beauty Advisor (BA)",
      t("พนักงานแนะนำสินค้า", "Product advisors"),
      "Promoter",
      t("พนักงานจัดเรียงสินค้า", "Merchandisers"),
    ],
  },
  {
    icon: "case",
    title: t("งานสำนักงานและบริการลูกค้า", "Office and customer service"),
    items: [
      t("ธุรการและประสานงาน", "Administration and coordination"),
      t("พนักงานต้อนรับ", "Receptionists"),
      t("บันทึกข้อมูล", "Data entry"),
      t("พนักงานรับสาย (Call Center)", "Call center agents"),
      t("แอดมินตอบแชต", "Chat agents"),
    ],
  },
  {
    icon: "box",
    title: t("คลังสินค้า ขนส่ง และการผลิต", "Warehouse, delivery and production"),
    items: [
      t("พนักงานคลังสินค้า", "Warehouse staff"),
      t("พนักงานแพ็กสินค้า", "Packers"),
      t("พนักงานขับรถส่งของ", "Delivery drivers"),
      t("พนักงานฝ่ายผลิต", "Production staff"),
    ],
  },
  {
    icon: "mic",
    title: t("งานอีเวนต์และเทศกาล", "Events and festivals"),
    items: [
      t("พิธีกร (MC)", "MC"),
      t("Staff ลงทะเบียน", "Registration staff"),
      t("ทีมติดตั้ง", "Set-up crew"),
      t("ทีมงานเทศกาล", "Festival crew"),
    ],
  },
];

export const workSteps = (t: Say) => [
  {
    title: t("รับโจทย์", "Your request"),
    client: t(
      "ตำแหน่ง จำนวนคน ระยะเวลาจ้าง และสภาพการทำงาน",
      "Positions, headcount, hiring period and working conditions",
    ),
    mic: t(
      "รูปแบบการจ้างที่แนะนำ และใบเสนอราคาที่แจกแจงทุกรายการ",
      "A recommended hiring model and a quote that lists every item",
    ),
  },
  {
    title: t("ทำสัญญาบริการ", "Service agreement"),
    client: t(
      "สวัสดิการของพนักงานประจำ และกฎความปลอดภัยของหน้างาน",
      "Your permanent staff’s benefits, and site safety rules",
    ),
    mic: t(
      "สัญญาระหว่างบริษัทที่ระบุขอบเขตงาน ตัวชี้วัด และเวลาหาคนแทน",
      "A company-to-company agreement setting out scope, targets and replacement times",
    ),
  },
  {
    title: t("สรรหา จ้าง และปฐมนิเทศ", "Recruit, hire and onboard"),
    client: t("เวลาสัมภาษณ์รอบสุดท้าย และผู้ดูแลหน้างาน", "Time for final interviews, and a site supervisor"),
    mic: t(
      "พนักงานที่ผ่านการคัดเลือกและปฐมนิเทศ พร้อมเอกสารการจ้างครบ",
      "Selected staff who completed orientation, with full paperwork",
    ),
  },
  {
    title: t("จ่ายเงินเดือนและดูแลพนักงาน", "Payroll and staff care"),
    client: t("ยืนยันเวลาทำงานทุกงวด", "Confirmation of working hours each period"),
    mic: t(
      "เงินเดือน สวัสดิการ และรายการหักที่ถูกต้องตรงเวลา และคนแทนเมื่อมีคนลา",
      "Accurate, on-time pay, benefits and deductions, and replacements when someone is away",
    ),
  },
  {
    title: t("วางบิลและปรับปรุงงาน", "Invoice and improve"),
    client: t("ความเห็นต่อการทำงานทุกเดือน", "Feedback on performance every month"),
    mic: t(
      "ใบแจ้งหนี้รายงวด รายงานการเข้างาน และแผนปรับปรุงงานร่วมกัน",
      "An invoice each period, an attendance report and a shared improvement plan",
    ),
  },
];

export const quoteNeeds = (t: Say) => [
  t("ตำแหน่งและหน้าที่หลัก", "Positions and main duties"),
  t("จำนวนคน วันเริ่มงาน และระยะเวลาจ้าง", "Headcount, start date and hiring period"),
  t("สถานที่และเวลาทำงาน", "Location and working hours"),
  t("ค่าจ้างและสวัสดิการที่ตั้งไว้", "Planned pay and benefits"),
];

export const quoteLines = (t: Say): { title: string; text: string; highlight?: boolean }[] => [
  {
    title: t("ค่าจ้างพนักงาน", "Staff pay"),
    text: t("ตามอัตราที่ตกลง จ่ายให้พนักงานเต็มจำนวน", "At the agreed rate, paid to the staff in full"),
  },
  {
    title: t("ประกันสังคมและกองทุนเงินทดแทน", "Social security and workmen’s compensation fund"),
    text: t("ส่วนของนายจ้าง ตามอัตราที่กฎหมายกำหนด", "The employer’s share, at the rates set by law"),
  },
  {
    title: t("สวัสดิการและค่าล่วงเวลา", "Benefits and overtime"),
    text: t("ตามนโยบายของคุณ", "According to your policy"),
  },
  {
    title: t("ยูนิฟอร์ม อุปกรณ์ และค่าอบรม", "Uniforms, equipment and training"),
    text: t("เฉพาะรายการที่ใช้จริง", "Only what is actually used"),
  },
  {
    title: t("ค่าบริหารจัดการของ MIC", "MIC management fee"),
    text: t("แยกบรรทัดให้เห็นชัด", "Shown clearly on its own line"),
    highlight: true,
  },
  {
    title: t("ภาษีมูลค่าเพิ่ม", "Value added tax"),
    text: t("ตามกฎหมาย", "As required by law"),
  },
];

export const outsourcingFaq = (t: Say): Faq[] => [
  {
    question: t("Outsource ต่างจากการจ้างพนักงานเองอย่างไร", "How is outsourcing different from hiring staff yourself?"),
    answer: t(
      "MIC เป็นนายจ้างตามสัญญาจ้าง และดูแลการสรรหา เงินเดือน ภาษี และประกันสังคมให้ทั้งหมด คุณจึงลดงานเอกสารและความเสี่ยงในการบริหารคน และยังสั่งงานพนักงานได้ตามปกติ",
      "MIC is the employer under the employment contract and handles recruitment, pay, tax and social security. You cut paperwork and people-management risk, and still direct the staff’s daily work.",
    ),
  },
  {
    question: t("MIC ดูแลเรื่องกฎหมายแรงงานและประกันสังคมให้ไหม", "Does MIC handle labour law and social security?"),
    answer: t(
      "ดูแลให้ ทั้งสัญญาจ้าง การแจ้งเข้าและออกประกันสังคม และภาษีหัก ณ ที่จ่าย ส่วนสวัสดิการที่เป็นธรรมตามมาตรา 11/1 เราช่วยวางเงื่อนไขกับคุณตั้งแต่ทำสัญญา",
      "Yes: employment contracts, social security registration and withholding tax. For fair benefits under Section 11/1, we help you set the terms when the contract is made.",
    ),
  },
  {
    question: t("จัดหาพนักงานตำแหน่งไหนได้บ้าง", "Which positions can you staff?"),
    answer: t(
      "ตั้งแต่งานขายหน้าร้าน งานสำนักงานและบริการลูกค้า คลังสินค้าและการผลิต จนถึงทีมงานอีเวนต์ ดูรายละเอียดในหัวข้อตำแหน่งที่จัดหาได้",
      "From in-store sales, office and customer service, warehouse and production to event crews. See the positions section for details.",
    ),
  },
  {
    question: t("ดูแลให้พนักงานทำงานได้ตามมาตรฐานอย่างไร", "How do you keep staff working to standard?"),
    answer: t(
      "ผู้ประสานงานของ MIC ติดตามงานกับหัวหน้างานของคุณ ส่งรายงานการเข้างานทุกเดือน และวัดผลตามตัวชี้วัดในสัญญา ถ้าใครทำงานไม่ตรงที่คาดไว้ เราคุยปรับการทำงานก่อน แล้วเปลี่ยนคนตามเงื่อนไขในสัญญาถ้ายังไม่ดีขึ้น",
      "Your MIC coordinator follows up with your supervisors, sends a monthly attendance report and measures work against the contract targets. If someone falls short, we first work with them to improve, then replace them under the contract terms if needed.",
    ),
  },
  {
    question: t("คิดค่าบริการอย่างไร", "How is pricing calculated?"),
    answer: t(
      "คิดจากต้นทุนจริงของพนักงานบวกค่าบริหารจัดการที่ตกลงกัน และแยกทุกรายการในใบเสนอราคา ราคาขึ้นกับตำแหน่ง จำนวนคน และระยะเวลาจ้าง",
      "Real staff costs plus an agreed management fee, with every item shown separately on the quote. The price depends on the positions, headcount and hiring period.",
    ),
  },
  {
    question: t("จ้างขั้นต่ำกี่คน และกี่เดือน", "What is the minimum headcount and contract length?"),
    answer: t(
      "ขึ้นกับตำแหน่งและพื้นที่ ตัวอย่างเช่น เริ่มที่ X คน สัญญาอย่างน้อย X เดือน",
      "It depends on the position and area. For example, from X people on a contract of at least X months.",
    ),
  },
  {
    question: t("รับพนักงาน Outsource เป็นพนักงานประจำได้ไหม", "Can we hire outsourced staff as permanent employees?"),
    answer: t(
      "ได้ ตกลงเงื่อนไขการโอนย้ายและค่าธรรมเนียมไว้ในสัญญาตั้งแต่แรก",
      "Yes. The transfer terms and fee are agreed in the contract from the start.",
    ),
  },
  {
    question: t("ข้อมูลของพนักงานและผู้สมัครเก็บอย่างไร", "How do you keep staff and applicant data?"),
    answer: t(
      "เก็บเท่าที่จำเป็นตาม PDPA กำหนดคนที่เข้าถึงได้ และลบเมื่อครบเวลาที่แจ้งไว้",
      "We keep only what is needed under the PDPA, limit who can see it, and delete it when the stated period ends.",
    ),
  },
];
