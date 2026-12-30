import type { Say } from "@/lib/lang";
import type { PhotoName } from "@/components/media";
import type { Unit } from "./types";

/* Cards and page headers. The text of each article is in content/articles. */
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
    id: "ai-outsourcing",
    photo: { name: "city-office", position: "50% 40%" },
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
    id: "choose-partner",
    photo: { name: "mic-office", position: "15% 50%" },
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
    id: "ai-call-center",
    photo: { name: "mic-office", position: "100% 50%" },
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
    id: "call-center-cost",
    photo: { name: "call-center", position: "50% 30%" },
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
    id: "call-center-2027",
    photo: { name: "office-team", position: "50% 30%" },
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
    id: "payroll-technology",
    photo: { name: "payroll-desk", position: "50% 30%" },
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
    id: "what-is-ai-call-center",
    photo: { name: "call-center-pair", position: "50% 30%" },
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
    id: "ai-recruitment",
    photo: { name: "dahua", position: "50% 30%" },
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
    id: "ml-recruitment",
    photo: { name: "office-pair", position: "50% 30%" },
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
    id: "ai-recruitment-tools",
    photo: { name: "office-desk", position: "50% 50%" },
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
    id: "what-is-ats",
    photo: { name: "pantum-ofm", position: "50% 20%" },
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
    id: "hr-chatbot",
    photo: { name: "iris", position: "50% 60%" },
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
    id: "ai-events",
    photo: { name: "blackmores-draw-1", position: "50% 40%" },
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
    id: "ai-event-planning",
    photo: { name: "brother", position: "50% 40%" },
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
    id: "ai-stage-design",
    photo: { name: "fest", position: "50% 60%" },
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
    id: "ai-venue-budget",
    photo: { name: "blackmores-booth", position: "50% 0" },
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
    id: "ai-event-staffing",
    photo: { name: "event-crew", position: "0 50%" },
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
    id: "ai-crowd-safety",
    photo: { name: "band", position: "50% 40%" },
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
    id: "ai-event-pr",
    photo: { name: "pantum-seacon", position: "30% 30%" },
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
    id: "ai-attendance",
    photo: { name: "nakarat-awards", position: "50% 40%" },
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
    id: "ai-event-assistant",
    photo: { name: "wonderfruit-crew", position: "50% 40%" },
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
    id: "ai-business-matching",
    photo: { name: "office-pair", position: "50% 30%" },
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
    id: "ai-brand-activation",
    photo: { name: "iris", position: "50% 40%" },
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
    id: "ai-event-results",
    photo: { name: "brother-temca", position: "50% 30%" },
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
    id: "event-360",
    photo: { name: "spark-your-move", position: "50% 40%" },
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
    id: "one-organizer",
    photo: { name: "quantum-commvault", position: "50% 20%" },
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
    id: "event-to-store",
    photo: { name: "iris-utcc", position: "50% 50%" },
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
    photo: { name: "blackmores-draw", position: "50% 40%" },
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
    id: "micro-event",
    photo: { name: "fizzers-roadshow", position: "50% 40%" },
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
    id: "event-safety",
    photo: { name: "event-crew", position: "50% 40%" },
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
    id: "event-trends-2027",
    photo: { name: "fest", position: "50% 60%" },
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
    id: "event-budget-2027",
    photo: { name: "payroll-desk", position: "50% 30%" },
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
    id: "measure-events",
    photo: { name: "quantum-mc", position: "70% 50%" },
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
    id: "sustainable-events",
    photo: { name: "battery-ratchaburi", position: "50% 40%" },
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
    id: "event-ip",
    photo: { name: "band", position: "50% 40%" },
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
    id: "event-plan-2032",
    photo: { name: "nakarat-awards", position: "50% 60%" },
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
    id: "outsource-5",
    photo: { name: "mic-office", position: "0 50%" },
    unit: "outsourcing",
    title: t("5 เรื่องที่ HR ควรรู้ก่อนจ้างพนักงาน Outsource", "5 things HR should know before hiring outsourced staff"),
    intro: t(
      "พนักงาน Outsource ช่วยเพิ่มคนได้เร็ว แต่ความรับผิดชอบบางอย่างยังอยู่กับองค์กรผู้ว่าจ้าง เช็ก 5 เรื่องนี้ก่อนเซ็นสัญญา",
      "Outsourced staff let you add people quickly, but some responsibilities stay with the hiring company. Check these 5 points before you sign.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "launch-checklist",
    photo: { name: "quantum-commvault", position: "50% 0" },
    unit: "events",
    title: t("เช็กลิสต์[งานเปิดตัวสินค้า] [ตั้งแต่ 3 เดือน]ก่อนงาน", "Product launch checklist: from 3 months before the event"),
    intro: t(
      "งานเปิดตัวที่ราบรื่นเตรียมกันหลายสัปดาห์ก่อนวันงาน ใช้เช็กลิสต์ [20 ข้อนี้][ไล่งานทีละช่วง]",
      "A smooth launch is prepared many weeks ahead. Use this 20-point checklist to work through each stage.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "roadshow-popup",
    photo: { name: "spark-your-move", position: "50% 30%" },
    unit: "events",
    title: t("Roadshow หรือ [Pop-up] [แบบไหนคุ้มงบกว่า]", "Roadshow or pop-up: which gives better value?"),
    intro: t(
      "Roadshow จ่ายกับการเดินทางและติดตั้งซ้ำ ส่วน Pop-up จ่ายกับค่าพื้นที่และการตกแต่ง [เทียบกันได้][ด้วยตัวเลขเดียว]",
      "A roadshow spends on travel and repeated set-up, while a pop-up spends on space and decoration. One number lets you compare them.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "lucky-draw",
    photo: { name: "blackmores-draw", position: "50% 28%" },
    unit: "events",
    title: t("จัดชิงโชคในงานอีเวนต์ [ต้องขออนุญาตก่อนไหม]", "Does a lucky draw at an event need a permit?"),
    intro: t(
      "ต้องขอ ถ้าให้รางวัลด้วยการเสี่ยงโชคเพื่อส่งเสริมการขาย และต้องได้ใบอนุญาตก่อนเริ่มกิจกรรม",
      "Yes, if you give prizes by chance to promote sales. You must have the permit before the activity starts.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "pc-ba-merchandiser",
    photo: { name: "blackmores-makro", position: "50% 30%" },
    unit: "outsourcing",
    title: t("[PC, BA และ Merchandiser] [ต่างกันอย่างไร]", "PC, BA or merchandiser: which one do you need?"),
    intro: t(
      "สามตำแหน่งนี้อยู่หน้าร้านเหมือนกัน แต่ทำงานคนละอย่างและวัดผลคนละแบบ เลือกให้ตรงกับปัญหาของร้านก่อนขอคน",
      "All three work in stores, but their duties and measures differ. Match the role to your store’s problem before you request staff.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "event-brief",
    photo: { name: "nakarat-awards", position: "50% 60%" },
    unit: "events",
    title: t("เขียน Brief งานอีเวนต์ [ให้ได้ราคาที่เทียบกันได้]", "How to write an event brief that gets comparable quotes"),
    intro: t(
      "Brief ที่ชัดช่วยให้ทุกรายเสนอราคาจากโจทย์เดียวกัน เตรียม 8 เรื่องนี้ให้ครบก่อนส่ง",
      "A clear brief makes every organiser quote for the same job. Prepare these 8 things before you send it.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "measure-sales-team",
    photo: { name: "fest-makro", position: "50% 30%" },
    unit: "outsourcing",
    title: t("วัดผลทีมขายหน้าร้าน [ด้วยตัวเลขอะไรบ้าง]", "Which numbers show how an in-store sales team performs?"),
    intro: t(
      "ยอดขายอย่างเดียวบอกไม่ได้ว่าทีมทำงานดีหรือแค่อยู่สาขาที่คนเยอะ เริ่มจากตัวเลข 4 ตัวนี้",
      "Sales alone cannot tell you whether the team is good or the store is just busy. Start with these 4 numbers.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "festival-crew",
    photo: { name: "wonderfruit-crew", position: "50% 60%" },
    unit: "events",
    title: t("เตรียมทีมงานเทศกาล [ต้องใช้กี่คน จัดกะอย่างไร]", "Festival crew: how many people, and how to set shifts"),
    intro: t(
      "เริ่มจากแบ่งจุดบริการ แล้วคำนวณจากชั่วโมงที่คนแน่นที่สุด จะรู้จำนวนคนที่ต้องใช้จริง",
      "List the service points, then plan from the busiest hour to find how many people you really need.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "compare-quotes",
    photo: { name: "fizzers-roadshow", position: "50% 25%" },
    unit: "outsourcing",
    title: t("เทียบใบเสนอราคา Outsource [ให้เห็นต้นทุนจริง]", "How to compare outsourcing quotes by their real cost"),
    intro: t(
      "ใบเสนอราคาที่ถูกกว่าอาจยังไม่รวมทุกอย่าง แยกราคาเป็น 3 ก้อน แล้วเทียบด้วยตัวเลขเดียว",
      "The cheaper quote may leave things out. Split the price into 3 parts, then compare with one number.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "booth-design",
    photo: { name: "blackmores-booth", position: "50% 60%" },
    unit: "events",
    title: t("จัดบูธอย่างไร [ให้คนหยุดและเดินเข้ามา]", "How to lay out a booth that makes people stop"),
    intro: t(
      "บูธสวยอย่างเดียวไม่พอ คนต้องเข้าใจเร็ว เดินเข้าง่าย และมีของให้ลอง",
      "A good-looking booth is not enough. People need to understand it fast, walk in easily and find something to try.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "train-sales-team",
    photo: { name: "iris-pinklao", position: "50% 30%" },
    unit: "outsourcing",
    title: t("อบรมพนักงานขาย [ต้องสอนอะไรก่อนลงร้าน]", "What to teach sales staff before their first day"),
    intro: t(
      "หนึ่งวันก็พอ ถ้าสอนเฉพาะเรื่องที่ต้องใช้ขายจริง มีตารางตัวอย่างให้นำไปปรับใช้",
      "One day is enough if you teach only what staff need to sell. A sample schedule is included.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "choose-mc",
    photo: { name: "quantum-mc", position: "70% 50%" },
    unit: "events",
    title: t("เลือกพิธีกรงานองค์กร [ต้องดูอะไรบ้าง]", "How to choose an MC for a corporate event"),
    intro: t(
      "พิธีกรที่เก่งในงานหนึ่งอาจไม่เหมาะกับอีกงาน เริ่มจากประเภทงาน แล้วดูวิดีโอจริงก่อนตัดสินใจ",
      "An MC who shines at one event may not suit another. Start from the type of event, then watch real footage.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "seasonal-staff",
    photo: { name: "event-crew", position: "50% 50%" },
    unit: "outsourcing",
    title: t("เพิ่มพนักงานช่วงขายดี [ต้องเริ่มหาคนเมื่อไร]", "Extra staff for peak season: when to start looking"),
    intro: t(
      "เริ่มล่วงหน้า 6–8 สัปดาห์ คำนวณจำนวนจากยอดปีก่อน และเผื่อคนที่มาไม่ได้",
      "Start 6–8 weeks ahead, work out numbers from last year and allow for people who cannot come.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "after-event-report",
    photo: { name: "brother-temca", position: "50% 40%" },
    unit: "events",
    title: t("สรุปผลหลังงานอีเวนต์ [ให้เห็นความคุ้มค่า]", "An after-event report that shows the value"),
    intro: t(
      "รายงานที่ดีตอบได้ในหน้าแรกว่าได้ตามเป้าไหม และผลลัพธ์หนึ่งหน่วยใช้เงินเท่าไร",
      "A good report says on page one whether you reached the goal, and what each result cost.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "payroll-handover",
    photo: { name: "mic-office", position: "100% 50%" },
    unit: "outsourcing",
    title: t("จ้างทำ Payroll [ต้องเตรียมข้อมูลอะไร]", "Outsourcing payroll: what to prepare"),
    intro: t(
      "เตรียมข้อมูลตั้งต้นครั้งเดียว แล้วส่งเฉพาะสิ่งที่เปลี่ยนในแต่ละเดือน พร้อมวันครบกำหนดที่ห้ามพลาด",
      "Prepare the starting data once, then send only what changes each month. Includes the dates you cannot miss.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "product-sampling",
    photo: { name: "iris-utcc", position: "50% 40%" },
    unit: "events",
    title: t("แจกสินค้าตัวอย่าง [อย่างไรให้รู้ว่าได้ผล]", "Product sampling: how to know it worked"),
    intro: t(
      "แจกหมดเร็วไม่ได้แปลว่าได้ผล ผูกตัวอย่างกับคูปอง แล้วเทียบแต่ละจุดด้วยตัวเลข",
      "Running out fast does not mean it worked. Link samples to coupons and compare each spot with numbers.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "keep-store-staff",
    photo: { name: "iris-tsuruha", position: "60% 30%" },
    unit: "outsourcing",
    title: t("ลดการลาออกของทีมหน้าร้าน [เริ่มแก้ตรงไหน]", "Keeping in-store staff: where to start"),
    intro: t(
      "ดูก่อนว่าคนออกช่วงไหน เพราะคนที่ออกสัปดาห์แรกกับคนที่ออกหลังหกเดือนมีเหตุผลต่างกัน",
      "See when people leave first. Those who go in the first week and those who go after six months have different reasons.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
  {
    id: "company-party",
    photo: { name: "band", position: "50% 50%" },
    unit: "events",
    title: t("จัดงานเลี้ยงบริษัท [เริ่มเตรียมอะไรก่อน]", "Planning a company party: what comes first"),
    intro: t(
      "ตกลงวัน จำนวนคน และงบต่อคนให้ได้ก่อน แล้วเรื่องอื่นจะตัดสินใจง่ายขึ้น",
      "Settle the date, headcount and budget per person first, and everything else becomes easier to decide.",
    ),
    minutes: 2,
    updated: t("ธันวาคม 2569", "December 2026"),
  },
];

export const POST_IDS = posts((th) => th).map((post) => post.id);
export const findPost = (t: Say, id: string) => posts(t).find((post) => post.id === id);
