import type { Say } from "@/lib/lang";
import type { IconName } from "@/components/icon";
import type { SceneName } from "@/components/media";
import type { Faq } from "./types";

/* Each type shows a photo from a real job (work = its id in works.ts) or a drawing (scene). */
export type EventType = {
  id: string;
  title: string;
  short: string;
  text: string;
  work: string[];
} & ({ photoOf: string; scene?: undefined } | { scene: SceneName; photoOf?: undefined });

export const eventTypes = (t: Say): EventType[] => [
  {
    id: "launch",
    title: t("งานเปิดตัวสินค้า", "Product launch"),
    short: t("ให้สื่อและลูกค้าได้ลองก่อนใคร", "Let media and customers try it first"),
    text: t(
      "เหมาะกับสินค้าใหม่ รุ่นใหม่ หรือแบรนด์ที่เข้าตลาดครั้งแรก",
      "For new products, new models or brands entering the market for the first time",
    ),
    work: [
      t("คอนเซ็ปต์และเรื่องเล่าของสินค้า", "Product concept and story"),
      t("เวที จอ และจุดทดลองสินค้า", "Stage, screens and product trial area"),
      t("เชิญสื่อและ KOL", "Media and KOL invitations"),
      t("ภาพและวิดีโอพร้อมใช้หลังงาน", "Photos and video ready to use after the event"),
    ],
    scene: "launch",
  },
  {
    id: "activation",
    title: t("Roadshow และ Activation", "Roadshow and activation"),
    short: t("พาสินค้าไปหาคนถึงที่", "Take the product to where people are"),
    text: t(
      "เหมาะกับสินค้าที่ต้องลอง ชิม หรือสาธิตก่อนซื้อ",
      "For products people need to try, taste or see demonstrated before buying",
    ),
    work: [
      t("บูธเคลื่อนที่และอุปกรณ์สาธิต", "Mobile booth and demonstration equipment"),
      t("ทีม Promoter และ MC", "Promoters and MC"),
      t("ประสานพื้นที่และใบอนุญาต", "Venue coordination and permits"),
      t("รายงานยอดแจกและยอดขายรายวัน", "Daily reports on samples and sales"),
    ],
    photoOf: "iris",
  },
  {
    id: "booth",
    title: t("บูธแสดงสินค้า", "Exhibition booth"),
    short: t("ให้คนในฮอลล์หยุดที่บูธของคุณ", "Make people in the hall stop at your booth"),
    text: t("เหมาะกับงานแสดงสินค้าและงานส่งเสริมการขาย", "For trade shows and sales promotion events"),
    work: [
      t("ออกแบบบูธ 3D และคุมการก่อสร้าง", "3D booth design and construction control"),
      t("ประสานผู้จัดงานและศูนย์แสดงสินค้า", "Coordination with the organiser and venue"),
      t("ทีมประจำบูธที่รู้จักสินค้า", "Booth staff who know the product"),
      t("เก็บรายชื่อลูกค้าที่สนใจ", "Lead collection"),
    ],
    photoOf: "fest",
  },
  {
    id: "corporate",
    title: t("สัมมนาและงานองค์กร", "Seminar and corporate event"),
    short: t("ประชุม สัมมนา และงานประจำปี", "Meetings, seminars and annual events"),
    text: t(
      "เหมาะกับงานที่ต้องตรงเวลาและรักษาภาพลักษณ์องค์กร",
      "For events that must run on time and protect the company’s image",
    ),
    work: [
      t("เวที แสง เสียง และจอภาพ", "Stage, lighting, sound and screens"),
      t("ลงทะเบียนและป้ายชื่อ", "Registration and name badges"),
      t("พิธีกร สคริปต์ และคิวงาน", "MC, script and running order"),
      t("บันทึกภาพหรือถ่ายทอดสด", "Recording or live streaming"),
    ],
    scene: "seminar",
  },
  {
    id: "gala",
    title: t("งานเลี้ยงและการแสดง", "Party and show"),
    short: t("ขอบคุณลูกค้า ระดมทุน และเทศกาล", "Thank customers, raise funds or celebrate a festival"),
    text: t("เหมาะกับงานที่อยากให้แขกประทับใจและพูดถึงต่อ", "For events you want guests to enjoy and keep talking about"),
    work: [
      t("โชว์ ดนตรีสด และคิวการแสดง", "Shows, live music and performance order"),
      t("ผังที่นั่งและอาหาร", "Seating plan and catering"),
      t("แสง สี เสียง และธีมงาน", "Lighting, sound and event theme"),
      t("ทีมต้อนรับแขก", "Guest welcome team"),
    ],
    photoOf: "band",
  },
];

export const pillars = (t: Say): { icon: IconName; title: string; text: string }[] => [
  {
    icon: "clip",
    title: t("วางแผนและโปรโมต", "Planning and promotion"),
    text: t(
      "วางคอนเซ็ปต์ให้ตรงเป้าหมายธุรกิจ คุมงบ และทำแคมเปญชวนคนมางาน",
      "We match the concept to your business goals, control the budget and run campaigns that bring people in",
    ),
  },
  {
    icon: "spark",
    title: t("งานครีเอทีฟ", "Creative work"),
    text: t("ออกแบบธีม เวที และกิจกรรมที่ให้คนมีส่วนร่วม", "Themes, stages and activities that get people involved"),
  },
  {
    icon: "truck",
    title: t("โลจิสติกส์", "Logistics"),
    text: t(
      "ดูแลผู้รับจ้าง สถานที่ ลงทะเบียน อาหาร และประสานงานหน้างาน",
      "Suppliers, venue, registration, catering and on-site coordination",
    ),
  },
  {
    icon: "mega",
    title: "Brand Activation",
    text: t(
      "ให้ลูกค้าได้ลองและผูกพันกับแบรนด์ เช่น Pop-up และงานเปิดตัว",
      "Let customers try your brand and connect with it, for example through pop-ups and launches",
    ),
  },
];

/* 14 columns: weeks 12 to 1 before the event, the event week, and the week after. */
export const timeline = (t: Say) => [
  {
    title: t("สรุปโจทย์ คอนเซ็ปต์ และงบ", "Agree on the brief, concept and budget"),
    when: t("สัปดาห์ที่ 12–11 ก่อนงาน", "Weeks 12–11 before the event"),
    from: 1,
    to: 2,
  },
  {
    title: t("จองสถานที่และขอใบอนุญาต", "Book the venue and apply for permits"),
    when: t("สัปดาห์ที่ 11–7 ก่อนงาน", "Weeks 11–7 before the event"),
    from: 2,
    to: 6,
  },
  {
    title: t("ออกแบบเวที บูธ และสื่อ", "Design the stage, booth and media"),
    when: t("สัปดาห์ที่ 10–6 ก่อนงาน", "Weeks 10–6 before the event"),
    from: 3,
    to: 7,
  },
  {
    title: t("โปรโมตและเปิดลงทะเบียน", "Promote and open registration"),
    when: t("สัปดาห์ที่ 7–1 ก่อนงาน", "Weeks 7–1 before the event"),
    from: 6,
    to: 12,
  },
  {
    title: t("ผลิตและเตรียมอุปกรณ์", "Produce and prepare equipment"),
    when: t("สัปดาห์ที่ 6–2 ก่อนงาน", "Weeks 6–2 before the event"),
    from: 7,
    to: 11,
  },
  {
    title: t("คัดทีมหน้างาน อบรม และซ้อม", "Choose, train and rehearse the on-site team"),
    when: t("สัปดาห์ที่ 4–1 ก่อนงาน", "Weeks 4–1 before the event"),
    from: 9,
    to: 12,
  },
  {
    title: t("ติดตั้งและจัดงาน", "Set up and run the event"),
    when: t("สัปดาห์ที่จัดงาน", "Event week"),
    from: 13,
    to: 13,
  },
  {
    title: t("สรุปผลและส่งรายงาน", "Review results and send the report"),
    when: t("1 สัปดาห์หลังงาน", "1 week after the event"),
    from: 14,
    to: 14,
  },
];

export const briefQuestions = (t: Say) => [
  {
    name: "type",
    label: t("ประเภทงาน", "Event type"),
    options: [...eventTypes(t).map((e) => e.title), t("ยังไม่แน่ใจ", "Not sure yet")],
  },
  {
    name: "size",
    label: t("จำนวนผู้ร่วมงาน", "Number of attendees"),
    options: [
      t("ไม่เกิน 100 คน", "Up to 100"),
      t("100–300 คน", "100–300"),
      t("300–1,000 คน", "300–1,000"),
      t("มากกว่า 1,000 คน", "More than 1,000"),
    ],
  },
  {
    name: "when",
    label: t("จัดงานเมื่อไร", "When is the event?"),
    options: [
      t("ภายใน 1 เดือน", "Within 1 month"),
      t("1–3 เดือน", "1–3 months"),
      t("มากกว่า 3 เดือน", "More than 3 months"),
      t("ยังไม่กำหนด", "Not decided yet"),
    ],
  },
  {
    name: "budget",
    label: t("งบประมาณ", "Budget"),
    options: [
      t("ไม่เกิน 3 แสนบาท", "Up to 300,000 baht"),
      t("3 แสน–1 ล้านบาท", "300,000–1 million baht"),
      t("1–3 ล้านบาท", "1–3 million baht"),
      t("มากกว่า 3 ล้านบาท", "More than 3 million baht"),
      t("ยังไม่กำหนด", "Not decided yet"),
    ],
  },
];

export const eventsFaq = (t: Say): Faq[] => [
  {
    question: t("ต้องติดต่อล่วงหน้านานแค่ไหน", "How far in advance should we contact you?"),
    answer: t(
      "งานเปิดตัวสินค้าขนาดกลางควรเริ่มอย่างน้อย 3 เดือนก่อนงาน บูธสำเร็จรูปหรืองานขนาดเล็กใช้เวลาน้อยกว่านั้น",
      "For a mid-size product launch, start at least 3 months ahead. Ready-made booths and small events take less time.",
    ),
  },
  {
    question: t("งบจำกัด จัดงานได้ไหม", "Can you work with a limited budget?"),
    answer: t(
      "ได้ บอกงบตั้งแต่ตอน Brief เราจะเสนอทางเลือกที่ต่างกันอย่างน้อย 2 แบบ พร้อมบอกว่าแต่ละแบบตัดอะไรออก",
      "Yes. Tell us the budget in the brief and we will propose at least 2 options, and say what each one leaves out.",
    ),
  },
  {
    question: t("จัดงานต่างจังหวัดหรือต่างประเทศได้ไหม", "Can you run events in other provinces or abroad?"),
    answer: t("ได้ ดูตัวอย่าง", "Yes. For example, see the"),
    link: {
      text: t("กิจกรรม Panasonic ที่ สปป.ลาว", "Panasonic activity in Laos"),
      href: "/works/panasonic",
    },
  },
  {
    question: t("ถ้าฝนตกหรือต้องเลื่อนงาน ทำอย่างไร", "What happens if it rains or the event is postponed?"),
    answer: t(
      "งานกลางแจ้งทุกงานมีแผนสำรอง ส่วนค่าใช้จ่ายเมื่อเลื่อนหรือยกเลิกระบุไว้ในสัญญา",
      "Every outdoor event has a back-up plan. The cost of postponing or cancelling is stated in the contract.",
    ),
  },
  {
    question: t("วัดผลงานอีเวนต์อย่างไร", "How do you measure the results of an event?"),
    answer: t(
      "ตกลงตัวชี้วัดก่อนเริ่ม เช่น จำนวนผู้ร่วมงาน รายชื่อลูกค้าที่สนใจ และยอดขายหน้างาน แล้วส่งรายงานหลังงาน",
      "We agree on the measures before we start, such as attendance, leads and on-site sales, then send a report after the event.",
    ),
  },
];
