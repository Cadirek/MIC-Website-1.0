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
  minutes: number;
  updated: string;
};

export const posts = (t: Say): Post[] => [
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
