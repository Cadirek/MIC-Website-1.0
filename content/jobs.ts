import type { Say } from "@/lib/lang";
import { hours } from "./company";
import type { Faq } from "./types";

/** Where applicants can write to MIC and send their résumé. */
export const JOB_LINE = { id: "hellotaste", href: "https://line.me/ti/p/~hellotaste" };

/** An open position. The page shows only what MIC has announced. */
export type Job = {
  id: string;
  title: string;
  /** What the job is about, in one line. */
  summary: string;
  /** Province or region, for the area filter. */
  area: string;
  place: string;
  type: string;
  pay: string;
  hours: string;
  urgent?: boolean;
  duties: string[];
  needs: string[];
};

/** Newest first. Take a position out when it is filled. */
export const jobs = (t: Say): Job[] => [
  {
    id: "customer-service",
    title: "Customer Service",
    summary: t("งานเอกสาร ประสานงาน และสนับสนุนทีมขาย", "Documents, coordination and sales support"),
    area: t("กรุงเทพฯ", "Bangkok"),
    place: t("เขตสะพานสูง กรุงเทพฯ", "Saphan Sung, Bangkok"),
    type: t("งานประจำ", "Permanent"),
    pay: t("20,000 บาท / เดือน", "20,000 baht / month"),
    hours: hours(t),
    duties: [
      t("ดูแลงานเอกสาร", "Look after documents"),
      t(
        "ติดต่อประสานงานกับ Supplier และบุคคลทั้งภายในและภายนอก",
        "Coordinate with suppliers and people inside and outside the company",
      ),
      t("หาข้อมูลสนับสนุนการทำงานตามที่ฝ่ายขายร้องขอ", "Find information the sales team asks for"),
    ],
    needs: [
      t("เพศชาย อายุไม่เกิน 35 ปี", "Male, aged 35 or under"),
      t("มีรถมอเตอร์ไซค์ส่วนตัว", "Has own motorcycle"),
      t("ใช้ MS Office ได้เป็นอย่างดี", "Good command of MS Office"),
      t("มีประสบการณ์ทำอีเวนต์ไม่น้อยกว่า 2 ปี", "At least 2 years of event experience"),
      t("มีความรับผิดชอบ", "Responsible"),
    ],
  },
];

export const applySteps = (t: Say) => [
  {
    title: t("ส่งใบสมัคร", "Send your application"),
    text: t("ใช้แค่ชื่อกับเบอร์โทรก็เริ่มได้", "Your name and phone number are enough to start"),
  },
  {
    title: t("ทีม HR ติดต่อกลับ", "HR contacts you"),
    text: t(
      "ถ้าผ่านการคัดเลือก เราจะนัดสัมภาษณ์ทางโทรศัพท์หรือที่สำนักงาน",
      "If you are selected, we arrange an interview by phone or at the office",
    ),
  },
  {
    title: t("เซ็นสัญญาและปฐมนิเทศ", "Contract and orientation"),
    text: t("รู้วันเริ่มงาน ค่าจ้าง และสวัสดิการก่อนเซ็น", "You know the start date, pay and benefits before signing"),
  },
  {
    title: t("เริ่มงาน", "Start work"),
    text: t("มีผู้ดูแลจาก MIC ให้ปรึกษาตลอดสัญญา", "Someone at MIC supports you throughout your contract"),
  },
];

export const eventStaffRoles = (t: Say) => [
  t("พิธีกร (MC)", "MC"),
  t("Staff ลงทะเบียน", "Registration staff"),
  "Promoter",
  t("ทีมต้อนรับ", "Welcome team"),
  t("ทีมติดตั้ง", "Set-up crew"),
  t("ช่างภาพ", "Photographer"),
];
export const eventStaffDays = (t: Say) => [
  t("จันทร์–ศุกร์", "Monday–Friday"),
  t("เสาร์–อาทิตย์", "Saturday–Sunday"),
  t("ช่วงกลางคืน", "Evenings"),
  t("ไปต่างจังหวัดได้", "Can travel to other provinces"),
];

export const careersFaq = (t: Say): Faq[] => [
  {
    question: t("สมัครงานมีค่าใช้จ่ายไหม", "Is there a fee to apply?"),
    answer: t(
      "ไม่มี ถ้ามีคนขอให้โอนเงินก่อนเริ่มงานโดยอ้างชื่อ MIC อย่าโอน และโทรแจ้งเราที่ +66 2 540 5158",
      "No. If anyone asks you to transfer money before starting work and uses MIC’s name, do not pay, and call us at +66 2 540 5158.",
    ),
  },
  {
    question: t("สมัครแล้วรู้ผลเมื่อไร", "When will I hear back?"),
    answer: t(
      "เราติดต่อกลับผู้ที่ผ่านการคัดเลือก ถ้ายังไม่มีงานที่ตรง เราจะเก็บประวัติไว้ตามเวลาที่คุณยินยอม",
      "We contact applicants who are selected. If there is no suitable job yet, we keep your details for as long as you allow.",
    ),
  },
  {
    question: t("งานรายวันได้เงินเมื่อไร", "When are daily jobs paid?"),
    answer: t(
      "ระบุรอบจ่ายจริงของ MIC เช่น โอนทุกวันที่ X หรือภายใน X วันหลังจบงาน",
      "State MIC’s actual pay schedule, for example by transfer on the Xth, or within X days after the event.",
    ),
  },
  {
    question: t("ไม่มีประสบการณ์ สมัครได้ไหม", "Can I apply without experience?"),
    answer: t(
      "ได้ หลายตำแหน่งมีการสอนงานก่อนเริ่ม ดูคุณสมบัติในแต่ละตำแหน่ง",
      "Yes. Many positions include training before you start. See the requirements for each position.",
    ),
  },
];
