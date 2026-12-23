import type { Say } from "@/lib/lang";
import type { Unit } from "./types";

/* Photos come from MIC's own portfolio. Titles, clients and places describe what is visible in each photo and still need MIC's confirmation. */
export type Work = {
  id: string;
  unit: Unit;
  kind: string;
  client: string;
  title: string;
  place: string;
  /** Day of the event. Leave out when MIC has not supplied it. */
  date?: string;
  alt: string;
  text: string;
  /** Which part of the photo stays visible when it is cropped. */
  position?: string;
};

export const works = (t: Say): Work[] => [
  {
    id: "fest",
    unit: "events",
    kind: t("บูธแสดงสินค้า", "Exhibition booth"),
    client: "SCGP",
    title: t("บูธบรรจุภัณฑ์อาหาร Fest", "Fest food packaging booth"),
    place: t("งานแสดงสินค้า", "Trade show"),
    alt: t(
      "ทีมงานสามคนยืนประจำบูธ Fest by SCGP ในงานแสดงสินค้า",
      "Three staff members at the Fest by SCGP booth at a trade show",
    ),
    text: t(
      "ทีมงานสามคนประจำบูธ Fest by SCGP ซึ่งจัดแสดงบรรจุภัณฑ์อาหารในงานแสดงสินค้า",
      "Three staff members at the Fest by SCGP booth, which displayed food packaging at a trade show",
    ),
    position: "50% 62%",
  },
  {
    id: "band",
    unit: "events",
    kind: t("งานเลี้ยงและดนตรีสด", "Parties and live music"),
    client: "",
    title: t("วงดนตรีสดบนเวทีงานเลี้ยง", "Live band on a party stage"),
    place: "",
    alt: t("นักร้องและวงดนตรีสดบนเวทีใต้แสงสีน้ำเงิน", "Singers and a live band on stage under blue light"),
    text: t(
      "นักร้องสองคนและวงดนตรีเล่นสดบนเวทีใต้แสงสีน้ำเงิน",
      "Two singers and a band playing live on stage under blue light",
    ),
    position: "50% 80%",
  },
  {
    id: "panasonic",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic",
    title: t("กิจกรรมถ่านไฟฉายกับนักเรียน", "Battery activity with students"),
    place: t("สปป.ลาว", "Laos"),
    alt: t("นักเรียนชูมือหน้าเต็นท์กิจกรรมของ Panasonic", "Students raising their hands in front of a Panasonic activity tent"),
    text: t(
      "นักเรียนถือของที่ระลึกหน้าเต็นท์กิจกรรมของ Panasonic",
      "Students holding souvenirs in front of a Panasonic activity tent",
    ),
  },
  {
    id: "iris",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "IRIS OHYAMA",
    title: t("ออกบูธน้ำแร่อัดก๊าซจากญี่ปุ่น", "Booth for sparkling mineral water from Japan"),
    place: t("งานกิจกรรมกลางแจ้ง", "Outdoor event"),
    alt: t(
      "ทีมงานถ่ายรูปรวมหน้าบูธน้ำแร่ IRIS OHYAMA",
      "The team in a group photo in front of the IRIS OHYAMA mineral water booth",
    ),
    text: t(
      "ทีมงานถ่ายรูปรวมหน้าบูธน้ำแร่อัดก๊าซ IRIS OHYAMA ในงานกลางแจ้ง",
      "The team in a group photo in front of the IRIS OHYAMA sparkling mineral water booth at an outdoor event",
    ),
  },
  {
    id: "brother",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "Brother",
    title: t("MC แนะนำเครื่องพิมพ์และหมึก", "MC presenting printers and ink"),
    place: t("ร้าน OFM", "OFM store"),
    alt: t(
      "MC ถือไมโครโฟนแนะนำหมึกพิมพ์หน้าโต๊ะวางเครื่องพิมพ์ Brother",
      "An MC with a microphone presenting ink in front of a table of Brother printers",
    ),
    text: t(
      "MC แนะนำเครื่องพิมพ์และหมึก Brother ให้ลูกค้าในร้าน",
      "An MC presenting Brother printers and ink to customers in a store",
    ),
  },
  {
    id: "dahua",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "Dahua",
    title: t("พนักงานแนะนำจอเกมมิ่ง", "Staff presenting gaming monitors"),
    place: t("ร้านค้าไอที", "IT store"),
    alt: t(
      "พนักงานสองคนในชุดยูนิฟอร์ม Dahua หน้าชั้นวางจอเกมมิ่ง",
      "Two staff members in Dahua uniforms in front of shelves of gaming monitors",
    ),
    text: t(
      "พนักงานสองคนในชุดยูนิฟอร์ม Dahua ประจำจุดขายจอเกมมิ่ง",
      "Two staff members in Dahua uniforms at a gaming monitor display",
    ),
  },
  {
    id: "blackmores-booth",
    unit: "events",
    kind: t("บูธแสดงสินค้า", "Exhibition booth"),
    client: "Blackmores",
    title: t("บูธ Blackmores", "Blackmores booth"),
    place: "BTS Visionary Park",
    date: t("18 ธันวาคม 2569", "18 December 2026"),
    alt: t("ทีมงานสามคนหน้าบูธ Blackmores", "Three staff members at the Blackmores booth"),
    text: t(
      "ทีมงานสามคนประจำบูธ Blackmores ที่ BTS Visionary Park วันที่ 18 ธันวาคม 2569",
      "Three staff members at the Blackmores booth at BTS Visionary Park on 18 December 2026",
    ),
    position: "50% 78%",
  },
  {
    id: "blackmores-draw",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Blackmores",
    title: t("กิจกรรมจับรางวัล Blackmores รอบ 2", "Blackmores prize draw, round 2"),
    place: "",
    date: t("18 ธันวาคม 2569", "18 December 2026"),
    alt: t("สามคนจับรางวัลจากกล่องชิ้นส่วนของ Blackmores", "Three people drawing prizes from a Blackmores entry box"),
    text: t(
      "บรรยากาศการจับรางวัลจากกล่องชิ้นส่วน ในกิจกรรมจับแจกรางวัลของ Blackmores รอบ 2 วันที่ 18 ธันวาคม 2569",
      "Drawing entries from the box in round 2 of the Blackmores prize draw on 18 December 2026",
    ),
    position: "50% 28%",
  },
  {
    id: "wonderfruit-crew",
    unit: "outsourcing",
    kind: t("ทีมงานเทศกาลและอีเวนต์", "Festival and event crew"),
    client: "Wonderfruit",
    title: t("ทีมงานเทศกาล Wonderfruit 2026", "Festival crew for Wonderfruit 2026"),
    place: "",
    date: t("1–7 ธันวาคม 2569", "1–7 December 2026"),
    alt: t("ทีมงานห้าคนที่เคาน์เตอร์จุดเติมเงินในงาน Wonderfruit", "Five crew members at a top-up counter at Wonderfruit"),
    text: t(
      "ทีมงานจุดเติมเงินในงาน Wonderfruit 2026 งานส่วนอื่นที่ทีมดูแล ได้แก่ บัญชีและตรวจสอบ สินค้าที่ระลึกและสต็อก จุดให้ข้อมูล สวัสดิการ และการเดินทาง",
      "The top-up crew at Wonderfruit 2026. The team also covered account and audit, merchandise and stock, information, welfare and transportation.",
    ),
    position: "50% 40%",
  },
  {
    id: "battery-exchange-laos",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: "Battery Exchange Laos",
    place: t("ปากงึม 2 นครหลวงเวียงจันทน์ สปป.ลาว", "Pak Ngum 2, Vientiane Capital, Laos"),
    date: t("14 ธันวาคม 2569", "14 December 2026"),
    alt: t(
      "ทีมงาน ครู และนักเรียนถือป้าย Battery Class ของ Panasonic Energy หน้าอาคารเรียน",
      "Crew, teachers and students holding a Panasonic Energy Battery Class banner in front of a school building",
    ),
    text: t(
      "ทีมงานกับครูและนักเรียนในกิจกรรม Battery Class ของ Panasonic Energy ที่ปากงึม 2 นครหลวงเวียงจันทน์ วันที่ 14 ธันวาคม 2569",
      "Crew, teachers and students at a Panasonic Energy Battery Class in Pak Ngum 2, Vientiane Capital, on 14 December 2026",
    ),
    position: "50% 60%",
  },
  {
    id: "blackmores-makro",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "Blackmores",
    title: t("ทีมประจำจุดขาย Blackmores", "Blackmores in-store team"),
    place: "Makro Happitat",
    date: t("17–22 พฤศจิกายน 2569", "17–22 November 2026"),
    alt: t(
      "พนักงานหลังเคาน์เตอร์ Blackmores Fizzers ที่ Makro Happitat",
      "Staff member behind the Blackmores Fizzers counter at Makro Happitat",
    ),
    text: t(
      "พนักงานประจำจุดขาย Blackmores Fizzers ที่ Makro Happitat วันที่ 17–22 พฤศจิกายน 2569",
      "In-store staff at the Blackmores Fizzers counter at Makro Happitat, 17–22 November 2026",
    ),
    position: "50% 60%",
  },
  {
    id: "pantum-ofm",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "Pantum",
    title: t("MC แนะนำเครื่องพิมพ์ Pantum", "MC presenting Pantum printers"),
    place: "OFM Central WestGate",
    date: t("10–11 ตุลาคม 2569", "10–11 October 2026"),
    alt: t("MC ในชุดสีแดงยืนข้างเครื่องพิมพ์ Pantum ในร้าน OFM", "An MC in a red dress beside a Pantum printer in an OFM store"),
    text: t(
      "MC แนะนำเครื่องพิมพ์ Pantum ที่ร้าน OFM Central WestGate วันที่ 10–11 ตุลาคม 2569",
      "An MC presenting Pantum printers at OFM Central WestGate, 10–11 October 2026",
    ),
    position: "50% 40%",
  },
  {
    id: "spark-your-move",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "IRIS OHYAMA",
    title: "Spark Your Move",
    place: "Bardo One Bangkok",
    date: t("17 ตุลาคม 2569", "17 October 2026"),
    alt: t(
      "ห้าคนถือขวดน้ำแร่หน้ารถเข็น Spark Your Move ที่ Bardo One Bangkok",
      "Five people holding bottles of mineral water by the Spark Your Move cart at Bardo One Bangkok",
    ),
    text: t(
      "MIC ดูแลการติดตั้ง รื้อถอน และทีมงานในกิจกรรม Spark Your Move ของ IRIS OHYAMA ที่ Bardo One Bangkok วันที่ 17 ตุลาคม 2569",
      "MIC handled set-up, tear-down and staffing for IRIS OHYAMA’s Spark Your Move at Bardo One Bangkok on 17 October 2026",
    ),
    position: "50% 30%",
  },
  {
    id: "fest-makro",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "SCGP",
    title: t("ทีมขาย Fest ที่ Makro 9 สาขา", "Fest sales team at 9 Makro stores"),
    place: t("Makro 9 สาขา", "9 Makro stores"),
    date: t("17–21 ธันวาคม 2569", "17–21 December 2026"),
    alt: t(
      "ภาพรวมพนักงานขายห้าคน แต่ละคนถือสินค้า Fest หน้าชั้นวางใน Makro",
      "Five photos side by side, each of a sales team member holding Fest products at a Makro shelf",
    ),
    text: t(
      "ทีมขาย Fest by SCGP ประจำ Makro 9 สาขา ได้แก่ ศรีนครินทร์ ลาดพร้าว บางบอน บางบัวทอง เชียงใหม่ เชียงใหม่ 2 อุดรธานี สงขลา และพัทยาใต้ วันที่ 17–21 ธันวาคม 2569 ภาพนี้รวมจากภาพถ่ายของพนักงานแต่ละคน",
      "The Fest by SCGP sales team at 9 Makro stores: Srinakarin, Lat Phrao, Bang Bon, Bang Bua Thong, Chiang Mai, Chiang Mai 2, Udon Thani, Songkhla and South Pattaya, 17–21 December 2026. The picture combines separate photos of each person.",
    ),
    position: "50% 26%",
  },
];

export const WORK_IDS = works((th) => th).map((work) => work.id);
export const findWork = (t: Say, id: string) => works(t).find((work) => work.id === id);
