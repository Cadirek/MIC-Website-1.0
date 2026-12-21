import type { Say } from "@/lib/lang";
import type { Faq } from "./types";

/* Sample positions. Replace with real openings before launch. */
export type Job = {
  id: string;
  title: string;
  area: string;
  type: string;
  pay: string;
  duties: string[];
  needs: string[];
};

export const jobs = (t: Say): Job[] => [
  {
    id: "pc",
    title: t("พนักงานขาย (PC) [ประจำห้างสรรพสินค้า]", "Sales staff (PC), department store"),
    area: t("กรุงเทพฯ และปริมณฑล", "Bangkok and vicinity"),
    type: t("งานประจำ", "Permanent"),
    pay: "",
    duties: [
      t("แนะนำและสาธิตสินค้าให้ลูกค้า", "Present and demonstrate products to customers"),
      t("จัดเรียงสินค้าและเช็กสต็อก", "Arrange products and check stock"),
      t("ส่งรายงานยอดขายประจำวัน", "Send daily sales reports"),
    ],
    needs: [
      t("ยืนทำงานและเข้ากะได้", "Able to stand for long periods and work shifts"),
      t("ชอบพูดคุยกับลูกค้า", "Enjoys talking with customers"),
      t("มีประสบการณ์ขายจะพิจารณาเป็นพิเศษ", "Sales experience is an advantage"),
    ],
  },
  {
    id: "admin",
    title: t("เจ้าหน้าที่ธุรการ", "Administrative officer"),
    area: t("ชลบุรีและ EEC", "Chonburi and the EEC"),
    type: t("สัญญาจ้าง 1 ปี", "1-year contract"),
    pay: "",
    duties: [
      t("จัดทำและจัดเก็บเอกสาร", "Prepare and file documents"),
      t("ประสานงานกับฝ่ายต่างๆ และผู้รับจ้าง", "Coordinate with other departments and contractors"),
      t("บันทึกข้อมูลใน Excel", "Enter data in Excel"),
    ],
    needs: [
      t("ใช้ Excel และ Word ได้", "Able to use Excel and Word"),
      t("ละเอียดและตรงเวลา", "Careful and punctual"),
      t("เดินทางในพื้นที่ชลบุรีได้", "Able to travel in the Chonburi area"),
    ],
  },
  {
    id: "warehouse",
    title: t("พนักงานคลังสินค้า", "Warehouse staff"),
    area: t("กรุงเทพฯ และปริมณฑล", "Bangkok and vicinity"),
    type: t("งานประจำ", "Permanent"),
    pay: "",
    duties: [
      t("รับ จัดเก็บ และเบิกจ่ายสินค้า", "Receive, store and issue goods"),
      t("แพ็กสินค้าตามใบสั่ง", "Pack goods to order"),
      t("นับสต็อกตามรอบ", "Count stock on schedule"),
    ],
    needs: [
      t("ยกของและทำงานเป็นกะได้", "Able to lift goods and work shifts"),
      t("ทำตามกฎความปลอดภัย", "Follows safety rules"),
      t("ขับรถโฟล์คลิฟต์ได้จะพิจารณาเป็นพิเศษ", "Able to drive a forklift is an advantage"),
    ],
  },
  {
    id: "ba",
    title: "Beauty Advisor (BA)",
    area: t("ภาคเหนือ", "Northern Thailand"),
    type: t("งานประจำ", "Permanent"),
    pay: "",
    duties: [
      t("แนะนำสกินแคร์และเครื่องสำอาง", "Advise on skincare and cosmetics"),
      t("แต่งหน้าสาธิตที่เคาน์เตอร์", "Demonstrate make-up at the counter"),
      t("ดูแลเคาน์เตอร์และสต็อก", "Look after the counter and stock"),
    ],
    needs: [
      t("สนใจเรื่องความงาม พร้อมเรียนรู้สินค้า", "Interested in beauty and ready to learn the products"),
      t("ทำงานวันเสาร์และอาทิตย์ได้", "Able to work on Saturdays and Sundays"),
      t("สื่อสารกับลูกค้าได้ดี", "Communicates well with customers"),
    ],
  },
  {
    id: "event-crew",
    title: t("Staff งานอีเวนต์", "Event crew"),
    area: t("กรุงเทพฯ และปริมณฑล", "Bangkok and vicinity"),
    type: t("รายวัน", "Daily"),
    pay: "",
    duties: [
      t("ต้อนรับและลงทะเบียนผู้ร่วมงาน", "Welcome and register attendees"),
      t("ดูแลบูธหรือจุดกิจกรรม", "Look after a booth or activity area"),
      t("ช่วยเตรียมและเก็บงาน", "Help with set-up and clean-up"),
    ],
    needs: [
      t("อายุ 18 ปีขึ้นไป", "Aged 18 or over"),
      t("ยืนทำงานได้นาน", "Able to stand for long periods"),
      t("มาตรงเวลา", "Punctual"),
    ],
  },
  {
    id: "mc",
    title: t("พิธีกรงานอีเวนต์ (MC)", "Event MC"),
    area: t("ทั่วประเทศ", "Nationwide"),
    type: t("รายครั้ง", "Per event"),
    pay: "",
    duties: [
      t("ดำเนินรายการตามคิวงาน", "Host the event following the running order"),
      t("ชวนคนร่วมกิจกรรมหน้าบูธ", "Invite people to join booth activities"),
      t("ซ้อมสคริปต์กับทีมก่อนงาน", "Rehearse the script with the team before the event"),
    ],
    needs: [
      t("พูดชัดและแก้สถานการณ์ได้", "Speaks clearly and handles the unexpected"),
      t("มีคลิปผลงานให้ดู", "Has video clips of past work"),
      t("เดินทางต่างจังหวัดได้", "Able to travel to other provinces"),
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
    text: t("นัดสัมภาษณ์ทางโทรศัพท์หรือที่สำนักงาน", "To arrange an interview by phone or at the office"),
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
      "ทีม HR ติดต่อกลับภายใน X วันทำการ ถ้ายังไม่มีงานที่ตรง เราจะเก็บประวัติไว้ตามเวลาที่คุณยินยอม",
      "Our HR team replies within X working days. If there is no suitable job yet, we keep your details for as long as you allow.",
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
