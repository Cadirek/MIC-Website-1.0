import type { Say } from "@/lib/lang";
import type { PhotoName } from "@/components/media";
import type { Unit } from "./types";

/*
 * Cards and page headers, in the order the site shows them. The text of each article is in content/articles.
 * Outsourcing and Events are mixed, with the newest methods and technology on top. The home page shows the first three.
 */
export type Post = {
  id: string;
  /** A photo from public/photos, and the part to keep when it is cropped. */
  photo: { name: PhotoName; position?: string };
  unit: Unit;
  title: string;
  intro: string;
  /** Shown before the date when the article names its author. */
  by?: string;
  minutes: number;
  updated: string;
};

export const posts = (t: Say): Post[] => [
  {
    id: "ai-brand-activation",
    photo: { name: "event-11", position: "50% 50%" },
    unit: "events",
    title: t(
      "Brand Activation ด้วย Generative AI: [สร้างประสบการณ์][ที่คนอยากแชร์]",
      "Brand activation with generative AI: experiences people want to share",
    ),
    intro: t(
      "ตัวอย่างจากแบรนด์จริง วิธีเลือกกิจกรรมให้ตรงโจทย์ คำนวณคิว และดูแลภาพใบหน้าตาม PDPA",
      "Real brand examples, matching the activity to the goal, working out queues, and handling faces under the PDPA.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "call-center-2027",
    photo: { name: "outsourcing-05", position: "80% 50%" },
    unit: "outsourcing",
    title: t(
      "ทิศทาง Outsource [Call Center ปี 2570 กับ] 5 เรื่อง[ที่องค์กรควรเตรียม]",
      "Outsourced call centers in 2027: 5 things to prepare for",
    ),
    intro: t(
      "5 แนวโน้มที่จะส่งผลต่อการจ้าง Outsource Call Center สิ่งที่ควรเตรียมในแต่ละเรื่อง และแผน 90 วันก่อนถึงรอบต่อสัญญา",
      "5 trends that will affect call center outsourcing, what to prepare for each, and a 90-day plan before your contract renewal.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-crowd-safety",
    photo: { name: "event-06", position: "50% 60%" },
    unit: "events",
    title: t(
      "AI ดูแลความหนาแน่น[ของผู้ร่วมงาน:] [ช่วยได้แค่ไหน] [และต้องเตรียมอะไร]",
      "AI and crowd density: how much it helps and what to prepare",
    ),
    intro: t(
      "บทเรียนจากไทย อังกฤษ และฝรั่งเศส แผนตอบสนอง 4 ระดับ และการนับคนโดยไม่เก็บใบหน้า",
      "Lessons from Thailand, England and France, a 4-level response plan, and counting without storing faces.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-event-assistant",
    photo: { name: "event-09", position: "50% 45%" },
    unit: "events",
    title: t(
      "ผู้ช่วย AI ในงานอีเวนต์: [ตอบคำถาม] [แปลภาษา] [และขึ้นคำบรรยายสด]",
      "AI assistants at events: answering questions, translating and live captions",
    ),
    intro: t(
      "บทเรียนจาก 3 งานจริง 5 ขั้นตอนการสร้างผู้ช่วยตอบคำถาม และงานที่ยังต้องใช้ล่ามมนุษย์",
      "Lessons from 3 real events, 5 steps to build an assistant, and the work that still needs human interpreters.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "outcome-pricing",
    photo: { name: "outsourcing-20", position: "50% 50%" },
    unit: "outsourcing",
    title: t(
      "[จากจ่ายตามจำนวนคน][สู่จ่ายตามผลลัพธ์:] [รูปแบบค่าบริการที่กำลังเปลี่ยน]",
      "From paying per head to paying for results: how outsourcing fees are changing",
    ),
    intro: t(
      "เทียบ 5 รูปแบบค่าบริการ ตัวอย่างแบบผสมพร้อมตัวเลข และ 4 ขั้นตอนเริ่มแบบคุมความเสี่ยง",
      "5 pricing models compared, a hybrid example with figures, and 4 steps to start with the risk under control.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-business-matching",
    photo: { name: "event-10", position: "50% 60%" },
    unit: "events",
    title: t(
      "Business Matching ด้วย AI: [จับคู่ธุรกิจ][ให้ได้นัดหมาย][ที่ตรงความต้องการ]",
      "Business matching with AI: meetings that fit what each side needs",
    ),
    intro: t(
      "ระบบจับคู่ทำงานอย่างไร วัดคุณภาพนัดหมายด้วยอะไร และงานแบบไหนที่คนควรจับคู่เอง",
      "How matching systems work, how to measure meeting quality, and when people should do the matching.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "skills-2032",
    photo: { name: "outsourcing-23", position: "70% 50%" },
    unit: "outsourcing",
    title: t(
      "ทักษะและงานที่จะเปลี่ยน[ถึงปี 2575:] [เตรียมพนักงานจัดจ้างอย่างไร]",
      "Skills and jobs that will change by 2032: how to prepare outsourced staff",
    ),
    intro: t(
      "ข้อมูลประเทศไทยจากรายงาน WEF พร้อมแผนพัฒนาทักษะ 12 เดือน",
      "Thailand data from the WEF report, with a 12-month skills plan.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "event-trends-2027",
    photo: { name: "event-19", position: "50% 90%" },
    unit: "events",
    title: t(
      "แนวโน้มงานอีเวนต์ปี 2570: [จัดน้อยลง ลึกขึ้น] [และต้องพิสูจน์ผล]",
      "Event trends for 2027: fewer, deeper and with proven results",
    ),
    intro: t(
      "6 แนวโน้มจากผลสำรวจปี 2569 สิ่งที่แบรนด์ควรทำ และ 5 คำถามก่อนอนุมัติแผนงานปีหน้า",
      "6 trends from 2026 surveys, what brands should do, and 5 questions before you approve next year’s plan.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "outsourcing-2027",
    photo: { name: "outsourcing-19", position: "50% 50%" },
    unit: "outsourcing",
    title: t(
      "แนวโน้ม Outsourcing ปี 2570 [กับ 6 คำถาม][ที่ผู้ว่าจ้างควรถามตัวเอง]",
      "Outsourcing trends for 2027 and 6 questions hiring companies should ask themselves",
    ),
    intro: t(
      "สัญญาณจากทั่วโลกและตลาดแรงงานไทย พร้อมแผนทบทวนสัญญาภายใน 30 วัน",
      "Signals from around the world and the Thai labour market, with a 30-day plan for reviewing your contracts.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "event-plan-2032",
    photo: { name: "event-24", position: "50% 70%" },
    unit: "events",
    title: t(
      "อุตสาหกรรมอีเวนต์ไทย[ถึงปี 2575:] [แผน 5 ปี][สำหรับผู้จัดงานและแบรนด์]",
      "The Thai event industry to 2032: a 5-year plan for organisers and brands",
    ),
    intro: t(
      "ตัวเลขตลาดวันนี้ 5 เรื่องที่น่าจะเปลี่ยน และแผนรายปีสำหรับผู้จัดงานและแบรนด์",
      "Today’s market figures, 5 likely changes, and a year-by-year plan for organisers and brands.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "client-plan-2032",
    photo: { name: "outsourcing-24", position: "100% 50%" },
    unit: "outsourcing",
    title: t(
      "แผน 5 ปีของผู้ว่าจ้าง [2570–2575:] [สัญญาที่ยืดหยุ่น][และทางออกที่เตรียมไว้]",
      "A 5-year plan for hiring companies, 2027–2032: flexible contracts and a prepared way out",
    ),
    intro: t(
      "หมุดเวลาสำคัญ 3 ฉากทัศน์ 5 ข้อสัญญา และแผนทางออกตั้งแต่วันแรก",
      "Key dates, 3 scenarios, 5 contract terms and an exit plan from day one.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-call-center",
    photo: { name: "outsourcing-03", position: "50% 50%" },
    unit: "outsourcing",
    title: t(
      "AI หรือพนักงาน: [ออกแบบ Call Center ให้คุ้มค่า][และยังดูแลลูกค้าได้ดี]",
      "AI or people: a call center that is good value and still cares for customers",
    ),
    intro: t(
      "แบ่งงานระหว่าง AI กับพนักงานตามความเสี่ยงของเรื่อง วัดความคุ้มค่าจากต้นทุนต่อเรื่องที่แก้จบ และกำหนดจุดส่งต่องานให้ชัดเจน",
      "Divide work between AI and staff by risk, measure value by the cost per resolved issue, and set clear points for handing over.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-stage-design",
    photo: { name: "event-03", position: "50% 45%" },
    unit: "events",
    title: t(
      "AI กับการออกแบบเวทีและบูธ: [จากไอเดียแรก][ถึงแบบที่ผลิตได้]",
      "AI in stage and booth design: from first idea to a design you can build",
    ),
    intro: t(
      "ใช้ภาพจาก AI ในช่วงใด ส่งต่อให้ผู้เชี่ยวชาญเมื่อไร และต้องเคลียร์สิทธิอะไรก่อนนำภาพไปใช้",
      "When to use AI images, when to hand over to specialists, and which rights to clear before you use them.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "what-is-ai-call-center",
    photo: { name: "outsourcing-07", position: "10% 50%" },
    unit: "outsourcing",
    title: t(
      "รู้จัก AI Call Center: [ทำงานอย่างไร] [และธุรกิจแบบใด][ควรเริ่มใช้]",
      "What is an AI call center? How it works and who should start",
    ),
    intro: t(
      "เกิดอะไรขึ้นบ้างในหนึ่งสาย ต่างจากระบบกดหมายเลขแบบเดิมอย่างไร พร้อมแบบประเมิน 6 ข้อและ 5 ขั้นตอนเริ่มทดลองใช้",
      "What happens in a single call, how it differs from press-a-number systems, a 6-point readiness check and 5 steps to a trial.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-events",
    photo: { name: "event-01", position: "50% 45%" },
    unit: "events",
    title: t(
      "AI กับงานอีเวนต์: [ใช้ตรงไหนได้ผล] [และตรงไหนต้องให้คนดูแล]",
      "AI in events: where it works and where people must take charge",
    ),
    intro: t(
      "งานใดให้ AI ช่วยได้ทันที งานใดต้องให้คนตัดสินใจ และวิธีเริ่มจากงานเดียวใน 4 ขั้นตอน",
      "What AI can help with now, what needs a person’s decision, and how to begin with one task in 4 steps.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-recruitment-tools",
    photo: { name: "outsourcing-10", position: "60% 50%" },
    unit: "outsourcing",
    title: t(
      "เลือกเครื่องมือ AI [สำหรับงานสรรหา:] [7 กลุ่มที่ HR ควรรู้จัก]",
      "Choosing AI recruitment tools: 7 groups HR should know",
    ),
    intro: t(
      "เริ่มจากปัญหาที่ต้องแก้ ทดสอบด้วยใบสมัครของตัวเอง แล้วให้คะแนนก่อนตัดสินใจซื้อ",
      "Start from the problem, test with your own applications, and score each system before you buy.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-event-planning",
    photo: { name: "event-02", position: "50% 45%" },
    unit: "events",
    title: t(
      "ใช้ AI วางแผนงานอีเวนต์: [จากบรีฟลูกค้า][ถึงแผนที่ทีมใช้ได้จริง]",
      "Planning events with AI: from the client’s brief to a plan your team can use",
    ),
    intro: t(
      "ให้ AI ช่วยตั้งคำถามกับบรีฟ เขียนคำสั่งให้ครบ 5 ส่วน และตรวจข้อเท็จจริงก่อนส่งแผนให้ลูกค้า",
      "Let AI question the brief, write prompts with 5 parts, and check the facts before the plan goes out.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "choose-partner",
    photo: { name: "outsourcing-02", position: "50% 50%" },
    unit: "outsourcing",
    title: t(
      "เลือกพันธมิตร Outsource [ในยุค AI ให้คุ้มค่า][และควบคุมความเสี่ยงได้]",
      "Choosing an outsourcing partner in the AI era: good value, controlled risk",
    ),
    intro: t(
      "ลำดับการตัดสินใจ ตั้งแต่เลือกงานที่ควรจ้าง คิดต้นทุนที่แท้จริง ตรวจสอบการใช้ AI จนถึงข้อตกลงที่ควรระบุไว้ในสัญญา",
      "The decision step by step: which work to outsource, what it really costs, how to check the AI, and what the contract should say.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-outsourcing",
    photo: { name: "outsourcing-01", position: "100% 50%" },
    unit: "outsourcing",
    title: t(
      "AI กับงาน Outsourcing: [ยกระดับบริการ][ตั้งแต่สรรหาคน][จนถึงวัดผล]",
      "AI in outsourcing: better service from hiring to results",
    ),
    intro: t(
      "งานส่วนใดควรให้ AI ช่วย งานส่วนใดต้องให้คนดูแล และควรตกลงอะไรกับผู้ให้บริการก่อนเริ่มใช้งานจริง",
      "Which work AI should help with, which work people must look after, and what to agree with your provider before you start.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-event-pr",
    photo: { name: "event-07", position: "50% 60%" },
    unit: "events",
    title: t(
      "AI กับการประชาสัมพันธ์[งานอีเวนต์:] [ทำได้เร็วขึ้น][โดยไม่โฆษณาเกินจริง]",
      "AI and event publicity: faster, without overselling",
    ),
    intro: t(
      "ให้ AI ทำส่วนที่ซ้ำ ให้คนตรวจข้อเท็จจริง ลิขสิทธิ์ และภาพที่ต้องตรงกับหน้างานจริง",
      "Let AI do the repetition, and let people check the facts, the copyright and that images match the real event.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-event-results",
    photo: { name: "event-12", position: "50% 60%" },
    unit: "events",
    title: t(
      "วัดผลงานอีเวนต์ด้วย AI: [จากความเห็นผู้ร่วมงาน][ถึงรายงานที่ใช้ตัดสินใจ]",
      "Measuring event results with AI: from guest comments to a report you can act on",
    ),
    intro: t(
      "ตกลงตัวชี้วัดก่อนวันงาน อ่านความเห็นด้วย AI คู่กับคน คิด ROI และทำรายงาน 1 หน้า",
      "Agree measures before the day, read comments with AI and people together, work out ROI, and write a 1-page report.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-recruitment",
    photo: { name: "outsourcing-08", position: "40% 50%" },
    unit: "outsourcing",
    title: t(
      "ใช้ AI ในงานสรรหาบุคลากร[อย่างมืออาชีพ:] [เร็วขึ้นโดยไม่พลาดคนที่ใช่]",
      "Using AI professionally in recruitment: faster, without missing the right person",
    ),
    intro: t(
      "แบ่งงานสรรหาเป็น 5 ช่วง ส่วนใดให้ AI ช่วย ส่วนใดคนต้องตัดสินใจ และต้องแจ้งอะไรให้ผู้สมัครทราบ",
      "Recruitment in 5 stages: where AI helps, where people must decide, and what to tell applicants.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-attendance",
    photo: { name: "event-08", position: "50% 45%" },
    unit: "events",
    title: t(
      "จากลงทะเบียน[ถึงมางานจริง:] [ใช้ข้อมูลและ AI] [ชวนคนที่ใช่][ให้มาถึงงาน]",
      "From registration to turning up: using data and AI to bring the right people",
    ),
    intro: t(
      "ชวนให้ตรงคน ถามเท่าที่จำเป็น คาดการณ์คนมาจริงทีละกลุ่ม และติดตาม 4 จังหวะจนถึงประตูงาน",
      "Invite the right people, ask only what you need, forecast each group, and follow up at 4 moments.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-event-staffing",
    photo: { name: "event-05", position: "50% 75%" },
    unit: "events",
    title: t(
      "AI กับการจัด[ทีมงานหน้างาน:] [คนพอ กะไม่ชน งานไม่สะดุด]",
      "AI in event staffing: enough people, no shift clashes, no hold-ups",
    ),
    intro: t(
      "คำนวณคนจากปริมาณงาน จับคู่คนให้ตรงกับจุดบริการ และเตรียมแผนสำรอง 3 ชั้นเมื่อมีคนขาด",
      "Work out staff from the workload, match people to each point, and keep a 3-layer plan for absences.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ai-venue-budget",
    photo: { name: "event-04", position: "50% 90%" },
    unit: "events",
    title: t(
      "เลือกสถานที่และคุมงบ[งานอีเวนต์ด้วย AI] [โดยไม่หลงราคาเริ่มต้น]",
      "Choosing a venue and controlling the budget with AI, beyond the starting price",
    ),
    intro: t(
      "ถามทุกสถานที่ด้วยคำถามชุดเดียวกัน เทียบยอดที่ต้องจ่ายจริง และไปดูสถานที่จริงก่อนตัดสินใจ",
      "Ask every venue the same questions, compare what you really pay, and visit before you decide.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "labour-costs-2027",
    photo: { name: "outsourcing-22", position: "60% 50%" },
    unit: "outsourcing",
    title: t(
      "ต้นทุนและกฎหมายแรงงาน[ปี 2570 ที่ต้องใส่][ในงบจ้างพนักงาน]",
      "2027 labour costs and laws to include in your staffing budget",
    ),
    intro: t(
      "อะไรมีผลแล้ว อะไรเริ่ม 1 มกราคม 2570 อะไรยังเป็นร่าง พร้อมตารางคำนวณ",
      "What is in force, what starts on 1 January 2027 and what is still a draft, with calculation tables.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "payroll-technology",
    photo: { name: "outsourcing-06", position: "30% 50%" },
    unit: "outsourcing",
    title: t(
      "เทคโนโลยี Payroll [ยุคใหม่:] [ทำเงินเดือนให้แม่นยำ] [ปลอดภัย และตรวจสอบได้]",
      "Modern payroll technology: accurate, secure and easy to check",
    ),
    intro: t(
      "ความผิดพลาดมักเริ่มตรงไหน เครื่องมือแต่ละแบบช่วยอะไรได้ และต้องตรวจสอบอะไรก่อนเปลี่ยนระบบหรือจ้างผู้ให้บริการ",
      "Where mistakes usually begin, what each tool can do, and what to check before you change systems or hire a provider.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "event-budget-2027",
    photo: { name: "event-20", position: "50% 70%" },
    unit: "events",
    title: t(
      "ตั้งงบอีเวนต์ปี 2570: [เมื่อต้นทุนขึ้น][แต่ผู้บริหารขอเห็นผลลัพธ์]",
      "Setting the 2027 event budget: when costs rise but management wants results",
    ),
    intro: t(
      "แบ่งงบเป็น 5 กอง ตัวอย่างเมื่อต้นทุนขึ้น 20% และวิธีเสนองบให้อนุมัติง่าย",
      "5 budget pots, an example for when costs rise by 20%, and how to present a budget for easy approval.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "hr-chatbot",
    photo: { name: "outsourcing-12", position: "50% 50%" },
    unit: "outsourcing",
    title: t(
      "HR Chatbot: [ผู้ช่วยตอบคำถามพนักงาน] [เริ่มอย่างไรให้คนใช้จริง]",
      "HR chatbots: how to start an assistant your staff will really use",
    ),
    intro: t(
      "เรื่องใดให้แชตบอตตอบ เรื่องใดต้องให้คนดูแล เตรียมข้อมูลอย่างไร และทำอย่างไรให้พนักงานกล้าใช้",
      "What a chatbot should answer, what people should handle, how to prepare, and how to earn your staff’s trust.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "event-ip",
    photo: { name: "event-23", position: "50% 45%" },
    unit: "events",
    title: t(
      "จากรับจ้างจัดงานสู่เจ้าของเทศกาล: [เมื่ออีเวนต์กลายเป็น][ทรัพย์สินทางปัญญา]",
      "From running events for clients to owning a festival: when an event becomes intellectual property",
    ),
    intro: t(
      "องค์ประกอบของงานที่คุ้มครองได้ ช่องทางรายได้ และ 4 ขั้นตอนเริ่มสร้างงานของตัวเอง",
      "The parts of an event you can protect, the ways it earns, and 4 steps to start your own.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "workforce-portfolio",
    photo: { name: "outsourcing-14", position: "50% 50%" },
    unit: "outsourcing",
    title: t(
      "บริหารกำลังคนเป็นพอร์ต: [ผสมพนักงานประจำ] [พนักงานจัดจ้าง] [งานโครงการ] [และระบบอัตโนมัติ]",
      "The workforce as a portfolio: permanent staff, outsourced staff, projects and automation",
    ),
    intro: t(
      "4 กลุ่มกำลังคนที่ควรผสมกัน 5 คำถามสำหรับแยกงาน และตัวอย่างร้านค้าปลีก 20 สาขา",
      "4 workforce groups to mix, 5 questions for sorting the work, and an example of a retailer with 20 branches.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "measure-events",
    photo: { name: "event-21", position: "50% 60%" },
    unit: "events",
    title: t(
      "วัดผลอีเวนต์ให้เกิน[ยอดคนเข้างาน:] [จากความไว้ใจถึงยอดขาย]",
      "Measuring events beyond attendance: from trust to sales",
    ),
    intro: t(
      "กรอบวัดผล 3 ชั้น ตัวชี้วัดตามชนิดงาน และตัวอย่างคำนวณผลตอบแทนจากการลงทุน",
      "A 3-tier framework, measures for each type of event, and an example of working out the return.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "new-talent-pools",
    photo: { name: "outsourcing-21", position: "60% 50%" },
    unit: "outsourcing",
    title: t(
      "แรงงานขาดแคลน[และสังคมสูงวัย:] [แหล่งคนใหม่][ที่องค์กรควรเปิดรับ]",
      "Labour shortages and an ageing society: new sources of people to welcome",
    ),
    intro: t(
      "5 กลุ่มคนที่มักถูกมองข้าม งานที่เหมาะ และ 4 ขั้นตอนปรับงานก่อนลงประกาศ",
      "5 groups that are often overlooked, the work that suits them, and 4 steps before you advertise.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "sustainable-events",
    photo: { name: "event-22", position: "50% 60%" },
    unit: "events",
    title: t(
      "งานอีเวนต์ที่ยั่งยืนและทุกคนเข้าถึงได้: [ต้องพิสูจน์ได้] [ไม่ใช่แค่ป้ายสีเขียว]",
      "Sustainable events that everyone can access: proof, not just a green sign",
    ),
    intro: t(
      "6 จุดที่เริ่มทำได้ทันทีพร้อมหลักฐานที่ควรเก็บ และการออกแบบงานให้ทุกคนเข้าร่วมได้",
      "6 areas to start on now, the proof to keep, and how to design events that everyone can join.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "ml-recruitment",
    photo: { name: "outsourcing-09", position: "60% 50%" },
    unit: "outsourcing",
    title: t(
      "Machine Learning [ในงานสรรหาบุคลากร:] [เข้าใจและตรวจสอบ][ก่อนเชื่อผล]",
      "Machine learning in recruitment: understand it and check it before you trust the result",
    ),
    intro: t(
      "คะแนนของผู้สมัครคิดมาจากอะไร บทเรียนจากองค์กรระดับโลก และ 3 วิธีตรวจสอบที่องค์กรทำเองได้",
      "Where an applicant’s score comes from, lessons from global companies and 3 checks you can do yourself.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "what-is-ats",
    photo: { name: "outsourcing-11", position: "50% 50%" },
    unit: "outsourcing",
    title: t(
      "ATS คืออะไร? [วางระบบติดตามผู้สมัคร][ให้ทำงานได้จริง]",
      "What is an ATS? Setting up applicant tracking that really works",
    ),
    intro: t(
      "ติดตามผู้สมัครตั้งแต่ยื่นใบสมัครจนถึงวันเริ่มงาน องค์กรแบบใดควรใช้ และแผนวางระบบ 6 สัปดาห์",
      "Follow each applicant from application to first day, see which companies need one, and use a 6-week plan.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "event-to-store",
    photo: { name: "event-15", position: "50% 50%" },
    unit: "events",
    title: t(
      "เชื่อมอีเวนต์กับออนไลน์และหน้าร้าน: [จากคนเดินผ่าน][สู่ลูกค้าที่กลับมาซื้อ]",
      "Linking events with online and stores: from passer-by to returning customer",
    ),
    intro: t(
      "5 จุดเชื่อมต่อ วัดผลด้วยโค้ดและคูปอง และหน้าที่ของทีมหน้างาน",
      "5 connecting points, measuring with codes and coupons, and what the on-site team must do.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "hands-on-events",
    photo: { name: "event-16", position: "50% 55%" },
    unit: "events",
    title: t(
      "ออกแบบประสบการณ์ที่คนได้ลงมือทำ [แทนงานสวย][ที่ถ่ายรูปแล้วจบ]",
      "Design experiences people take part in, not pretty events that end with a photo",
    ),
    intro: t(
      "คนมาร่วมงานเพราะอะไร เปลี่ยนการดูเป็นการลงมือทำ และ 5 ขั้นตอนออกแบบกิจกรรม",
      "Why people really come, how to turn watching into doing, and 5 steps to design an activity.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "outsourcing-360",
    photo: { name: "outsourcing-13", position: "50% 50%" },
    unit: "outsourcing",
    title: t(
      "บริการจัดจ้างพนักงาน 360 องศา คืออะไร? [และองค์กรควรได้อะไรบ้าง]",
      "What is 360-degree staff outsourcing, and what should your company get?",
    ),
    intro: t(
      "8 ส่วนที่บริการครบวงจรควรมี หน้าที่ที่ยังเป็นของผู้ว่าจ้าง และ 6 คำถามก่อนเซ็นสัญญา",
      "8 parts a full service should have, the duties that stay with you, and 6 questions to ask before you sign.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "micro-event",
    photo: { name: "event-17", position: "50% 60%" },
    unit: "events",
    title: t(
      "งานเล็กแต่ได้ผล: [Micro Event และโรดโชว์][สำหรับแบรนด์ไทย]",
      "Small but effective: micro events and roadshows for Thai brands",
    ),
    intro: t(
      "เลือกขนาดงานให้ตรงเป้าหมาย คิดต้นทุนต่อคนที่ได้คุยจริง และ 5 ขั้นตอนวางแผน",
      "Choosing the right size, the cost per person you really talked to, and 5 planning steps.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "call-center-cost",
    photo: { name: "outsourcing-04", position: "50% 50%" },
    unit: "outsourcing",
    title: t("ลดต้นทุน Call Center [โดยไม่ลดคุณภาพบริการ]", "Cutting call center costs without cutting service quality"),
    intro: t(
      "เริ่มจากลดเหตุที่ลูกค้าต้องติดต่อเข้ามา จัดกำลังคนให้ตรงกับช่วงที่มีงานจริง แล้วจึงลงทุนกับเทคโนโลยีตามลำดับความสำคัญ",
      "Start by reducing the reasons customers contact you, match staff to real demand, then invest in technology in order of importance.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "vendor-governance",
    photo: { name: "outsourcing-18", position: "10% 50%" },
    unit: "outsourcing",
    title: t(
      "กำกับดูแลผู้ให้บริการจัดจ้าง [ด้วย SLA, KPI] [และทีมกลางที่รู้ทั้งภาพ]",
      "Overseeing an outsourcing provider with SLAs, KPIs and a central team that sees it all",
    ),
    intro: t(
      "6 ตัวชี้วัดพร้อมวิธีคำนวณ จังหวะประชุมตลอดปี และ 4 ขั้นตอนตั้งทีมกลางขนาดเล็ก",
      "6 measures and how to calculate them, a meeting rhythm for the year, and 4 steps to a small central team.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "event-360",
    photo: { name: "event-13", position: "50% 50%" },
    unit: "events",
    title: t(
      "อีเวนต์ 360 องศา คืออะไร? [วางแผนให้ทุกช่องทาง][เล่าเรื่องเดียวกัน]",
      "What is a 360-degree event? Planning every channel to tell the same story",
    ),
    intro: t(
      "ความหมายที่แท้จริง แผนที่ก่อน ระหว่าง และหลังงาน พร้อม 5 ขั้นตอนที่ใช้ได้กับงานทุกขนาด",
      "What it really means, a map of before, during and after, and 5 steps for events of any size.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "staff-lifecycle",
    photo: { name: "outsourcing-15", position: "10% 50%" },
    unit: "outsourcing",
    title: t(
      "ดูแลพนักงานจัดจ้าง[ตลอดวงจร:] [ตั้งแต่วันสมัคร][ถึงวันพ้นงาน]",
      "Looking after outsourced staff all the way, from applying to leaving",
    ),
    intro: t(
      "แบ่งหน้าที่กันอย่างไรใน 6 ช่วงของการทำงาน และตัวเลข 4 ตัวที่ควรติดตามทุกเดือน",
      "How to share the work across 6 stages of employment, and 4 figures to follow every month.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "transition-90-days",
    photo: { name: "outsourcing-16", position: "40% 50%" },
    unit: "outsourcing",
    title: t(
      "เปลี่ยนมาใช้ผู้ให้บริการจัดจ้าง[อย่างไรไม่ให้งานสะดุด:] [แผนเปลี่ยนผ่าน 90 วัน]",
      "Moving to an outsourcing provider without disruption: a 90-day transition plan",
    ),
    intro: t(
      "แผน 6 ช่วงพร้อมเกณฑ์ผ่าน ข้อกฎหมายก่อนย้ายพนักงาน และทางถอยที่ควรเตรียมไว้",
      "A 6-stage plan with pass criteria, the legal points to check before moving staff, and a way back to prepare.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "event-safety",
    photo: { name: "event-18", position: "50% 60%" },
    unit: "events",
    title: t(
      "ความปลอดภัยและความเสี่ยงในงานอีเวนต์: [จากภาคผนวก][สู่หัวใจของแผน]",
      "Safety and risk at events: from the appendix to the heart of the plan",
    ),
    intro: t(
      "ตารางประเมินความเสี่ยง ผู้มีอำนาจสั่งหยุดงาน และ 4 ข้อสัญญาเมื่อแผนต้องเปลี่ยน",
      "A risk table, who can stop the event, and 4 contract terms for when the plan has to change.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "one-organizer",
    photo: { name: "event-14", position: "50% 50%" },
    unit: "events",
    title: t(
      "ผู้จัดงานรายเดียวครบวงจร [หรือแยกจ้างทีละราย:] [แบบไหนเหมาะกับงานของคุณ]",
      "One full-service organiser or separate suppliers: which suits your event?",
    ),
    intro: t(
      "เทียบ 6 มิติ คิดต้นทุนประสานงานที่ซ่อนอยู่ และ 6 คำถามก่อนเลือกผู้จัดงาน",
      "A comparison on 6 points, the hidden cost of coordination, and 6 questions to ask before you choose.",
    ),
    by: "MIC Organize",
    minutes: 5,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "section-11-1",
    photo: { name: "outsourcing-17", position: "60% 50%" },
    unit: "outsourcing",
    title: t(
      "สิทธิของพนักงานจัดจ้าง[และมาตรา 11/1:] [เรื่องที่ผู้ว่าจ้างต้องรู้]",
      "Outsourced staff rights and Section 11/1: what hiring companies must know",
    ),
    intro: t(
      "กฎหมายกำหนดหน้าที่ผู้ว่าจ้างไว้อย่างไร คำว่าเป็นธรรมหมายถึงอะไร และรายการตรวจสอบสำหรับ HR",
      "The duties the law gives hiring companies, what “fair” means, and a checklist for HR.",
    ),
    by: "MIC Organize",
    minutes: 6,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
];

export const POST_IDS = posts((th) => th).map((post) => post.id);
export const findPost = (t: Say, id: string) => posts(t).find((post) => post.id === id);
