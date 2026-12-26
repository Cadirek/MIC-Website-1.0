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
];

export const POST_IDS = posts((th) => th).map((post) => post.id);
export const findPost = (t: Say, id: string) => posts(t).find((post) => post.id === id);
