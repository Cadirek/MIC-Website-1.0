import type { EventDays } from "@/lib/event-date";
import type { Say } from "@/lib/lang";
import type { ShowPhoto } from "@/components/photo-show";
import { address, hours } from "./company";
import type { Faq } from "./types";

/** LINE ID for buttons that are not about one position. */
export const JOB_LINE = "hellotaste";

/** An open position. The page shows only what MIC has announced. */
export type Job = {
  id: string;
  title: string;
  /** What the job is about, in one line. */
  /** Province or region, for the area filter. */
  area: string;
  place: string;
  /** Full address, when "place" does not say it all. */
  address?: string;
  /** What to look up on Google Maps. */
  map: string;
  type: string;
  pay: string;
  /** Monthly pay in baht without extras, for the pay filter and for sorting. */
  salary: number;
  hours: string;
  urgent?: boolean;
  /** The day the position went on this site. */
  posted: EventDays[0];
  /** One photo stands still. Several change by themselves, in this order. */
  photos: ShowPhoto[];
  /** The client the staff work for. Its logo and "About the company" take the place of MIC's. */
  client?: { name: string; about: string; logo: { src: string; width: number; height: number } };
  duties?: string[];
  /** What comes on top of the pay. */
  income?: string[];
  /** Working days and hours, when "hours" does not say it all. */
  schedule?: string[];
  needs: string[];
  /** LINE ID that takes applications for this position. */
  line: string;
  /** What to send on LINE, when it is more than a résumé. */
  note?: string;
};

/** What the Panasonic positions have in common. Only the branch, its photos and the pay differ. */
const panasonicPc = (
  t: Say,
  branch: Pick<Job, "id" | "title" | "area" | "place" | "map" | "pay" | "salary" | "posted"> &
    Partial<Pick<Job, "photos">>,
): Job => ({
  type: t("งานประจำ", "Permanent"),
  hours: t("6 วัน / สัปดาห์ ตามเวลาห้าง", "6 days a week, store hours"),
  urgent: true,
  photos: [{ name: "event-crew", alt: t("ทีมงานอีเวนต์ถ่ายรูปร่วมกัน", "Event crew posing together") }],
  client: {
    name: "Panasonic",
    // Facts from panasonic.com/th/corporate/profile (overview.html and history.html), read on 26 December 2026.
    about: t(
      "บริษัท พานาโซนิค โซลูชั่นส์ (ประเทศไทย) จำกัด จำหน่ายหลอดไฟ LED ดาวน์ไลท์ โคมไฟ สวิตช์และเต้ารับ เครื่องปรับอากาศ และพัดลม กลุ่ม Panasonic เริ่มจำหน่ายสินค้าในไทยตั้งแต่ปี 2497 ตั้งโรงงานแห่งแรกในไทยเมื่อปี 2504 และปัจจุบันมีพนักงานในประเทศประมาณ 7,200 คน",
      "Panasonic Solutions (Thailand) Co., Ltd. sells LED bulbs, downlights, light fittings, switches and sockets, air conditioners and fans. The Panasonic Group has sold its products in Thailand since 1954, set up its first factory here in 1961, and now has about 7,200 staff in the country.",
    ),
    logo: { src: "/clients/panasonic.webp", width: 480, height: 73 },
  },
  income: [t("ค่าคอมมิชชัน", "Commission"), t("มี OT ให้ 30 ชั่วโมงต่อเดือน", "30 hours of overtime a month")],
  schedule: [
    t("ทำงาน 6 วัน หยุด 1 วันต่อสัปดาห์", "6 working days and 1 day off a week"),
    t("ทำงาน 8 ชั่วโมง พัก 1 ชั่วโมง รวม 9 ชั่วโมงต่อวัน", "8 working hours and a 1-hour break, 9 hours a day in total"),
    t("เวลาเข้า-ออกงานตามที่ห้างกำหนด", "Start and finish times are set by the store"),
  ],
  needs: [
    t("ชาย-หญิง อายุ 20–43 ปี", "Male or female, aged 20–43"),
    t("วุฒิ ม.3 ขึ้นไป", "Completed Mathayom 3 (grade 9) or higher"),
  ],
  line: "pinkie426",
  note: t(
    "ส่งประวัติการทำงานและสาขาที่ต้องการลงมาทาง LINE เราจะรีบติดต่อกลับ",
    "Send your résumé and the branch you want on LINE, and we will get back to you soon",
  ),
  ...branch,
});

/** Under "About the company" in the positions without a client. */
export const aboutMic = (t: Say) =>
  t(
    "MIC Organize ก่อตั้งขึ้นเพื่อยกระดับมาตรฐานการจัดงานในประเทศไทย วันนี้เราดูแลทั้งงานอีเวนต์และทีมพนักงานที่ทำงานให้ลูกค้าทุกวัน มีพนักงานในความดูแล 200+ คน และลูกค้าองค์กร 20+ ราย",
    "MIC Organize was founded to raise the standard of events in Thailand. Today we run events and look after the staff who work for our clients every day, with 200+ staff in our care and 20+ corporate clients.",
  );

/** Newest first. Take a position out when it is filled. */
export const jobs = (t: Say): Job[] => [
  panasonicPc(t, {
    id: "pc-panasonic-si-racha",
    photos: [
      {
        name: "si-racha-lighting",
        alt: t("แผนกโคมไฟและหลอดไฟ โฮมโปร ศรีราชา", "The lighting department at HomePro Si Racha"),
      },
      {
        name: "si-racha-wall-lamps",
        alt: t("โคมไฟติดผนังที่เปิดไฟโชว์บนชั้นวาง", "Lit wall lamps on display along the shelves"),
      },
      {
        name: "si-racha-bulbs",
        alt: t("หลอดไฟและโคมแขวนที่เปิดไฟโชว์ใต้เพดาน", "Lit bulbs and hanging lamps on display under the ceiling"),
      },
    ],
    title: t(
      "พนักงานขาย (PC) [หลอดไฟ Panasonic] [โฮมโปร ศรีราชา]",
      "Sales staff (PC), [Panasonic light bulbs,] [HomePro Si Racha]",
    ),
    area: t("ชลบุรี", "Chonburi"),
    place: t("โฮมโปร ศรีราชา", "HomePro Si Racha"),
    map: "โฮมโปร ศรีราชา",
    pay: t("12,000 + 500 บาท / เดือน", "12,000 + 500 baht / month"),
    salary: 12000,
    posted: "2026-12-26",
  }),
  panasonicPc(t, {
    id: "pc-panasonic-mega-bangna",
    photos: [
      {
        name: "homepro-lamps",
        alt: t("โคมไฟและหลอดไฟที่เปิดไฟโชว์สองข้างทางเดิน", "Lit lamps and bulbs on display on both sides of an aisle"),
      },
      {
        name: "homepro-pendants",
        alt: t("โคมแขวนที่เปิดไฟโชว์ใต้เพดานของโฮมโปร", "Lit hanging lamps under the ceiling of a HomePro store"),
      },
      { name: "homepro-front", alt: t("ป้ายหน้าร้านโฮมโปร", "The sign at the front of a HomePro store") },
    ],
    title: t(
      "พนักงานขาย (PC) [หลอดไฟ Panasonic] [โฮมโปร เมกาบางนา]",
      "Sales staff (PC), [Panasonic light bulbs,] [HomePro Mega Bangna]",
    ),
    area: t("สมุทรปราการ", "Samut Prakan"),
    place: t("โฮมโปร เมกาบางนา", "HomePro Mega Bangna"),
    map: "โฮมโปร เมกาบางนา",
    pay: t("11,160 + 500 บาท / เดือน", "11,160 + 500 baht / month"),
    salary: 11160,
    posted: "2026-12-26",
  }),
  {
    id: "customer-service",
    title: "Customer Service",
    area: t("กรุงเทพฯ", "Bangkok"),
    place: t("เขตสะพานสูง กรุงเทพฯ", "Saphan Sung, Bangkok"),
    address: address(t),
    map: "บริษัท เอ็มไอซี ออแกไนซ์ จำกัด",
    type: t("งานประจำ", "Permanent"),
    pay: t("20,000 บาท / เดือน", "20,000 baht / month"),
    salary: 20000,
    hours: hours(t),
    urgent: true,
    posted: "2026-12-26",
    photos: [
      {
        name: "mic-office",
        alt: t("พนักงานออฟฟิศและเจ้าหน้าที่สวมหูฟังทำงานกับแล็ปท็อป", "Office staff and headset agents working on laptops"),
      },
    ],
    duties: [
      t(
        "ติดต่อประสานงานกับ Supplier และบุคคลทั้งภายในและภายนอก",
        "Coordinate with suppliers and people inside and outside the company",
      ),
      t("หาข้อมูลสนับสนุนการทำงานตามที่ฝ่ายขายร้องขอ", "Find information the sales team asks for"),
      t("ดูแลงานเอกสาร", "Look after documents"),
    ],
    needs: [
      t("เพศชาย อายุไม่เกิน 35 ปี", "Male, aged 35 or under"),
      t("มีรถมอเตอร์ไซค์ส่วนตัว", "Has own motorcycle"),
      t("ใช้ MS Office ได้เป็นอย่างดี", "Good command of MS Office"),
      t("มีประสบการณ์ทำอีเวนต์ไม่น้อยกว่า 2 ปี", "At least 2 years of event experience"),
      t("มีความรับผิดชอบ", "Responsible"),
    ],
    line: "hellotaste",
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
