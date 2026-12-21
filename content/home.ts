import type { Say } from "@/lib/lang";
import type { Unit } from "./types";

export const goals = (t: Say): { unit: Unit; title: string; text: string }[] => [
  {
    unit: "outsourcing",
    title: t("ต้องการพนักงานด่วน", "Need staff quickly"),
    text: t("หาคนทำงานให้ทันวันเริ่มงานที่กำหนด", "People in place by your start date"),
  },
  {
    unit: "outsourcing",
    title: t("ลดภาระงาน HR และ Payroll", "Less HR and payroll work"),
    text: t("ให้เราดูแลเงินเดือน สัญญาจ้าง [และประกันสังคม]", "We handle pay, contracts and social security"),
  },
  {
    unit: "both",
    title: t("ทีม PC/BA ประจำจุดขาย", "In-store PC/BA team"),
    text: t("พนักงานขายและแนะนำสินค้า[ในห้างและร้านค้า]", "Staff who sell and present products in malls and shops"),
  },
  {
    unit: "events",
    title: t("เปิดตัวสินค้าใหม่", "Launch a new product"),
    text: t("คอนเซ็ปต์ โปรดักชัน และดูแลวันงาน", "Concept, production and event-day management"),
  },
  {
    unit: "events",
    title: t("Roadshow และ Sampling", "Roadshow and sampling"),
    text: t("ออกบูธ แจกชิม และกิจกรรมเคลื่อนที่", "Booths, tastings and mobile activities"),
  },
  {
    unit: "events",
    title: t("สัมมนาและงานองค์กร", "Seminars and corporate events"),
    text: t("ประชุม สัมมนา งานเลี้ยง และงานประจำปี", "Meetings, seminars, parties and annual events"),
  },
];

export const steps = (t: Say) => [
  {
    title: t("รับโจทย์", "Understand the brief"),
    text: t("คุยตำแหน่ง จำนวนคน งบประมาณ [และวันเริ่มงาน]", "Positions, headcount, budget and start date"),
  },
  {
    title: t("สรรหาและคัดเลือก", "Recruit and select"),
    text: t("คัดผู้สมัครที่ตรงคุณสมบัติให้คุณเลือก", "We shortlist qualified candidates for you to choose from"),
  },
  {
    title: t("เริ่มงานและดูแลรายวัน", "Start work and daily care"),
    text: t("ปฐมนิเทศ ติดตามการทำงาน [และดูแลสวัสดิการ]", "Orientation, follow-up and staff benefits"),
  },
  {
    title: t("รายงานและหาคนแทน", "Report and replace"),
    text: t(
      "สรุปผลรายเดือน [และหาคนแทน][ตามเวลาในสัญญา]",
      "Monthly reports, and replacements within the time in the contract",
    ),
  },
];

export const flow = (t: Say): { unit: Unit; label: string; title: string; text: string }[] => [
  {
    unit: "both",
    label: t("ทั้งสองทีม", "Both teams"),
    title: t("วางแผนแคมเปญ", "Plan the campaign"),
    text: t("กำหนดเป้าหมาย พื้นที่ [และงบประมาณร่วมกัน]", "Set the goals, areas and budget together"),
  },
  {
    unit: "events",
    label: "Events",
    title: t("จัดงานเปิดตัวสินค้า", "Run the product launch"),
    text: t("สร้างการรับรู้ด้วยงานเปิดตัว[และคอนเทนต์ออนไลน์]", "Build awareness with a launch event and online content"),
  },
  {
    unit: "outsourcing",
    label: "Outsourcing",
    title: t("ทีม PC/BA ประจำจุดขาย", "In-store PC/BA team"),
    text: t("ต่อยอดเป็นยอดขายในห้างและร้านค้า", "Turn interest into sales in malls and shops"),
  },
  {
    unit: "both",
    label: t("ทั้งสองทีม", "Both teams"),
    title: t("รายงานผล", "Report the results"),
    text: t("สรุปยอดขาย จำนวนผู้ร่วมงาน [และสิ่งที่ควรปรับ]", "Sales, attendance and what to improve"),
  },
];

export const jobPerks = (t: Say) => [
  t("สัญญาจ้างชัดเจน มีประกันสังคมตามกฎหมาย", "Clear contracts, with social security as required by law"),
  t("มีงานหลายพื้นที่ เลือกงานใกล้บ้านได้", "Jobs in many areas, so you can work near home"),
  t("ทีม HR ของ MIC ดูแลตลอดสัญญา", "MIC’s HR team supports you throughout your contract"),
];
