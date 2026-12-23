import { byNewest, type EventDays } from "@/lib/event-date";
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
  /** Days of the event. They also set the order of the works and of the home page banner. Leave out when MIC has not supplied them. */
  days?: EventDays;
  alt: string;
  text: string;
  /** Which part of the photo stays visible when it is cropped. */
  position?: string;
};

/** Add a new work at the end. Its days decide where visitors see it. */
const list = (t: Say): Work[] => [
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
    days: ["2026-12-18"],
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
    days: ["2026-12-18"],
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
    days: ["2026-12-01", "2026-12-07"],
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
    days: ["2026-12-14"],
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
    days: ["2026-11-17", "2026-11-22"],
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
    title: t("Pantum ที่ OFM Central WestGate", "Pantum at OFM Central WestGate"),
    place: "OFM Central WestGate",
    days: ["2026-10-10", "2026-10-11"],
    alt: t(
      "MC ในชุดสีแดงยิ้มและผายมือแนะนำเครื่องพิมพ์ Pantum ในร้าน OFM",
      "A smiling MC in a red dress showing Pantum printers in an OFM store",
    ),
    text: t(
      "MC แนะนำเครื่องพิมพ์ Pantum ที่ร้าน OFM Central WestGate วันที่ 10–11 ตุลาคม 2569",
      "An MC presenting Pantum printers at OFM Central WestGate, 10–11 October 2026",
    ),
    position: "50% 15%",
  },
  {
    id: "spark-your-move",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "IRIS OHYAMA",
    title: "Spark Your Move",
    place: "Bardo One Bangkok",
    days: ["2026-10-17"],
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
    days: ["2026-12-17", "2026-12-21"],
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
  {
    id: "blackmores-draw-1",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Blackmores",
    title: t("Blackmores Lucky Draw รอบ 1", "Blackmores Lucky Draw, round 1"),
    place: "",
    days: ["2026-11-06"],
    alt: t("สามคนยืนถือถุงของขวัญหลังกล่องชิ้นส่วนของ Blackmores", "Three people with a gift bag behind a Blackmores entry box"),
    text: t(
      "กิจกรรมจับแจกรางวัล Blackmores Fizzers รอบ 1 วันที่ 6 พฤศจิกายน 2569 ในงานมีกล่องชิ้นส่วน จอแสดงผล ป้ายสินค้า และโต๊ะของรางวัล",
      "Round 1 of the Blackmores Fizzers prize draw on 6 November 2026, with an entry box, a screen, product banners and a prize table",
    ),
    position: "50% 35%",
  },
  {
    id: "iris-pinklao",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "IRIS OHYAMA",
    title: t("IRIS OHYAMA ที่ Watsons Central Pinklao", "IRIS OHYAMA at Watsons Central Pinklao"),
    place: "Watsons Central Pinklao",
    days: ["2026-11-06", "2026-11-08"],
    alt: t(
      "พนักงานขายถือทิชชูเปียก IRIS OHYAMA ข้างบูธสินค้า",
      "A sales team member holding IRIS OHYAMA wet wipes beside the product booth",
    ),
    text: t(
      "พนักงานขายประจำบูธ IRIS OHYAMA ที่ Watsons Central Pinklao วันที่ 6–8 พฤศจิกายน 2569 พร้อมโปรโมชันซื้อสินค้า IRIS ทุก 3 ชิ้น รับของแถมฟรี 1 ชิ้น",
      "Sales staff at the IRIS OHYAMA booth at Watsons Central Pinklao, 6–8 November 2026, with a free gift for every 3 IRIS items bought",
    ),
    position: "50% 25%",
  },
  {
    id: "iris-utcc",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "IRIS OHYAMA",
    title: t("Crystal Spark ที่มหาวิทยาลัยหอการค้าไทย", "Crystal Spark at UTCC"),
    place: t("มหาวิทยาลัยหอการค้าไทย", "University of the Thai Chamber of Commerce"),
    days: ["2026-10-28"],
    alt: t(
      "ทีมงานสองคนถือป้ายสินค้าข้างรถเข็นและถังแช่น้ำแร่ Crystal Spark",
      "Two team members holding signs beside a Crystal Spark cart and ice chest",
    ),
    text: t(
      "ทีมงานประจำบูธน้ำแร่ธรรมชาติอัดก๊าซ Crystal Spark ของ IRIS OHYAMA ที่มหาวิทยาลัยหอการค้าไทย วันที่ 28 ตุลาคม 2569 ในงานมีรถเข็น ถังแช่ และป้ายสินค้า",
      "Booth staff for IRIS OHYAMA’s Crystal Spark sparkling mineral water at the University of the Thai Chamber of Commerce on 28 October 2026, with a cart, an ice chest and product signs",
    ),
    position: "50% 15%",
  },
  {
    id: "fizzers-roadshow",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Blackmores",
    title: t("Blackmores FiZZERS Roadshow", "Blackmores FiZZERS Roadshow"),
    place: "",
    days: ["2026-10-09", "2026-10-11"],
    alt: t(
      "ภาพรวมทีมงานสี่คน แต่ละคนยืนที่บูธ Blackmores FiZZERS ในร้านค้า",
      "Four photos side by side, each of a team member at a Blackmores FiZZERS booth in a store",
    ),
    text: t(
      "ทีมงานประจำบูธ Blackmores FiZZERS Roadshow วันที่ 9–11 ตุลาคม 2569 ในร้านค้ามีเคาน์เตอร์ ป้าย และสินค้าให้ลูกค้าได้รู้จัก ภาพนี้รวมจากภาพถ่ายของทีมงานแต่ละคน",
      "Booth staff for the Blackmores FiZZERS Roadshow, 9–11 October 2026, with a counter, signs and products in store. The picture combines separate photos of each person.",
    ),
    position: "50% 26%",
  },
  {
    id: "pantum-fashion",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "Pantum",
    title: t("Pantum ที่ OFM Fashion Island", "Pantum at OFM Fashion Island"),
    place: "OFM Fashion Island",
    days: ["2026-09-18", "2026-09-20"],
    alt: t(
      "MC ในชุดสีแดงผายมือไปที่เครื่องพิมพ์ Pantum ในร้าน OFM",
      "An MC in a red dress showing Pantum printers in an OFM store",
    ),
    text: t(
      "MC แนะนำเครื่องพิมพ์ Pantum และพูดคุยกับลูกค้าที่ร้าน OFM Fashion Island วันที่ 18–20 กันยายน 2569",
      "An MC presenting Pantum printers and talking with customers at OFM Fashion Island, 18–20 September 2026",
    ),
    position: "50% 15%",
  },
  {
    id: "quantum-commvault",
    unit: "events",
    kind: t("สัมมนาและงานองค์กร", "Seminars and corporate events"),
    client: "Quantum x Commvault",
    title: t("MC สองภาษา งาน Quantum x Commvault", "Bilingual MC for Quantum x Commvault"),
    place: "",
    days: ["2026-09-15"],
    alt: t("MC ในชุดสูทสีขาวพูดบนเวทีหน้าจอ Quantum", "An MC in a white suit speaking in front of a Quantum screen"),
    text: t(
      "MIC ดูแล MC สองภาษาและเขียนสคริปต์สำหรับงาน Quantum x Commvault วันที่ 15 กันยายน 2569",
      "MIC provided a bilingual MC and wrote the MC script for the Quantum x Commvault event on 15 September 2026",
    ),
    position: "50% 50%",
  },
  {
    id: "pantum-rama2",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "Pantum",
    title: t("Pantum ที่ OFM Central Rama 2", "Pantum at OFM Central Rama 2"),
    place: "OFM Central Rama 2",
    days: ["2026-09-11", "2026-09-13"],
    alt: t(
      "พนักงานในชุดสีแดงผายมือแนะนำเครื่องพิมพ์ Pantum ในร้าน OFM",
      "A presenter in a red dress showing Pantum printers in an OFM store",
    ),
    text: t(
      "พนักงานแนะนำเครื่องพิมพ์ Pantum ที่ร้าน OFM Central Rama 2 วันที่ 11–13 กันยายน 2569",
      "A presenter introducing Pantum printers at OFM Central Rama 2, 11–13 September 2026",
    ),
    position: "50% 15%",
  },
  {
    id: "battery-roiet",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: t("Battery Exchange ร้อยเอ็ด", "Battery Exchange Roi Et"),
    place: t("อำเภอเมืองสรวง จังหวัดร้อยเอ็ด", "Mueang Suang, Roi Et"),
    days: ["2026-10-11"],
    alt: t(
      "ผู้ร่วมกิจกรรมยิ้มและถือของที่ระลึกหน้าเต็นท์ Panasonic มีทีมงานชูมืออยู่ด้านหลัง",
      "Smiling participants holding souvenirs in front of a Panasonic tent, with a crew member cheering behind",
    ),
    text: t(
      "ผู้ร่วมกิจกรรมกับทีมงานที่เต็นท์ Panasonic ในกิจกรรม Battery Exchange อำเภอเมืองสรวง จังหวัดร้อยเอ็ด วันที่ 11 ตุลาคม 2569",
      "Participants and crew at the Panasonic tent during Battery Exchange in Mueang Suang, Roi Et, on 11 October 2026",
    ),
    position: "50% 20%",
  },
  {
    id: "battery-phitsanulok",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: t("Battery Exchange พิษณุโลก", "Battery Exchange Phitsanulok"),
    place: t("อำเภอบางกระทุ่ม จังหวัดพิษณุโลก", "Bang Krathum, Phitsanulok"),
    days: ["2026-11-11"],
    alt: t(
      "ทีมงานและผู้ร่วมกิจกรรม 6 คนยิ้มและยกนิ้วหน้าเต็นท์ Panasonic",
      "Six crew members and participants smiling with thumbs up in front of Panasonic tents",
    ),
    text: t(
      "ทีมงานและผู้ร่วมกิจกรรมหน้าเต็นท์ Panasonic ในกิจกรรม Battery Exchange อำเภอบางกระทุ่ม จังหวัดพิษณุโลก วันที่ 11 พฤศจิกายน 2569",
      "Crew and participants at the Panasonic tents during Battery Exchange in Bang Krathum, Phitsanulok, on 11 November 2026",
    ),
    position: "50% 20%",
  },
  {
    id: "battery-nan",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: t("Battery Exchange น่าน", "Battery Exchange Nan"),
    place: t("อำเภอเวียงสา จังหวัดน่าน", "Wiang Sa, Nan"),
    days: ["2026-11-13"],
    alt: t(
      "ทีมงาน 6 คนในเสื้อ Panasonic ยืนที่โต๊ะถ่านไฟฉายใต้เต็นท์กิจกรรม",
      "Six crew members in Panasonic shirts at a battery table under an activity tent",
    ),
    text: t(
      "ทีมงานที่เต็นท์ Panasonic ในกิจกรรม Battery Exchange อำเภอเวียงสา จังหวัดน่าน วันที่ 13 พฤศจิกายน 2569",
      "The crew at the Panasonic tent during Battery Exchange in Wiang Sa, Nan, on 13 November 2026",
    ),
    position: "50% 20%",
  },
  {
    id: "battery-chiangrai",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: t("Battery Exchange เชียงราย", "Battery Exchange Chiang Rai"),
    place: t("อำเภอแม่จัน จังหวัดเชียงราย", "Mae Chan, Chiang Rai"),
    days: ["2026-11-16"],
    alt: t(
      "ทีมงานและนักเรียนยกนิ้วและถือป้าย Battery Class ของ Panasonic Energy",
      "Crew and students with thumbs up holding a Panasonic Energy Battery Class banner",
    ),
    text: t(
      "ทีมงานกับนักเรียนในกิจกรรม Battery Class ของ Panasonic Energy อำเภอแม่จัน จังหวัดเชียงราย วันที่ 16 พฤศจิกายน 2569",
      "Crew and students at a Panasonic Energy Battery Class in Mae Chan, Chiang Rai, on 16 November 2026",
    ),
    position: "50% 60%",
  },
  {
    id: "battery-buriram",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: t("Battery Exchange บุรีรัมย์", "Battery Exchange Buri Ram"),
    place: t("อำเภอหนองกี่ จังหวัดบุรีรัมย์", "Nong Ki, Buri Ram"),
    days: ["2026-08-14"],
    alt: t(
      "ทีมงานและนักเรียนยืนหน้าเวทีพร้อมป้าย Battery Class ของ Panasonic Energy",
      "Crew and students in front of a stage with a Panasonic Energy Battery Class banner",
    ),
    text: t(
      "ทีมงานกับนักเรียนในกิจกรรม Battery Class ของ Panasonic Energy อำเภอหนองกี่ จังหวัดบุรีรัมย์ วันที่ 14 สิงหาคม 2569",
      "Crew and students at a Panasonic Energy Battery Class in Nong Ki, Buri Ram, on 14 August 2026",
    ),
    position: "50% 45%",
  },
  {
    id: "iris-tsuruha",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "IRIS OHYAMA",
    title: t("Crystal Spark ที่ Tsuruha The Street Ratchada", "Crystal Spark at Tsuruha The Street Ratchada"),
    place: "Tsuruha The Street Ratchada",
    days: ["2026-08-11", "2026-08-13"],
    alt: t(
      "พนักงานในผ้ากันเปื้อนสีแดงถือขวดน้ำแร่ Crystal Spark ข้างบูธในร้าน Tsuruha",
      "A team member in a red apron holding a bottle of Crystal Spark beside the booth in a Tsuruha store",
    ),
    text: t(
      "พนักงานประจำบูธน้ำแร่ Crystal Spark ของ IRIS OHYAMA ที่ Tsuruha The Street Ratchada วันที่ 11–13 สิงหาคม 2569",
      "A team member at the IRIS OHYAMA Crystal Spark mineral water booth at Tsuruha The Street Ratchada, 11–13 August 2026",
    ),
    position: "50% 20%",
  },
  {
    id: "battery-udon",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: t("Battery Exchange อุดรธานี", "Battery Exchange Udon Thani"),
    place: t("อำเภอบ้านดุง จังหวัดอุดรธานี", "Ban Dung, Udon Thani"),
    days: ["2026-10-16"],
    alt: t(
      "ทีมงานและเด็กๆ ถือป้าย Battery Class ของ Panasonic Energy หน้าเต็นท์กิจกรรม",
      "Crew and children holding a Panasonic Energy Battery Class banner in front of an activity tent",
    ),
    text: t(
      "ทีมงานกับเด็กๆ ในกิจกรรม Battery Class ของ Panasonic Energy อำเภอบ้านดุง จังหวัดอุดรธานี วันที่ 16 ตุลาคม 2569",
      "Crew and children at a Panasonic Energy Battery Class in Ban Dung, Udon Thani, on 16 October 2026",
    ),
    position: "50% 20%",
  },
  {
    id: "battery-krabi",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: t("Battery Exchange กระบี่", "Battery Exchange Krabi"),
    place: t("อำเภอเหนือคลอง จังหวัดกระบี่", "Nuea Khlong, Krabi"),
    days: ["2026-09-15"],
    alt: t(
      "เด็กๆ ถือเสื้อที่ระลึกหน้าเต็นท์ Panasonic โดยมีทีมงาน 3 คนยิ้มอยู่ด้านหลัง",
      "Children holding souvenir T-shirts in front of a Panasonic tent, with three smiling crew members behind",
    ),
    text: t(
      "ทีมงานกับเด็กๆ ที่เต็นท์ Panasonic ในกิจกรรม Battery Exchange อำเภอเหนือคลอง จังหวัดกระบี่ วันที่ 15 กันยายน 2569",
      "Crew and children at the Panasonic tent during Battery Exchange in Nuea Khlong, Krabi, on 15 September 2026",
    ),
    position: "50% 30%",
  },
  {
    id: "battery-ratchaburi",
    unit: "events",
    kind: t("Roadshow และ Activation", "Roadshow and activation"),
    client: "Panasonic Energy",
    title: t("Battery Exchange ราชบุรี", "Battery Exchange Ratchaburi"),
    place: t("อำเภอปากท่อ จังหวัดราชบุรี", "Pak Tho, Ratchaburi"),
    days: ["2026-09-10"],
    alt: t(
      "ทีมงานและผู้ร่วมกิจกรรมมอบของที่ระลึกหน้าเต็นท์ Panasonic",
      "Crew and participants handing over souvenirs in front of Panasonic tents",
    ),
    text: t(
      "ทีมงานและผู้ร่วมกิจกรรมที่เต็นท์ Panasonic ในกิจกรรม Battery Exchange อำเภอปากท่อ จังหวัดราชบุรี วันที่ 10 กันยายน 2569",
      "Crew and participants at the Panasonic tents during Battery Exchange in Pak Tho, Ratchaburi, on 10 September 2026",
    ),
    position: "50% 30%",
  },
  {
    id: "pantum-seacon",
    unit: "outsourcing",
    kind: t("ทีมประจำจุดขาย", "In-store team"),
    client: "Pantum",
    title: t("Pantum ที่ OFM Seacon Srinakarin", "Pantum at OFM Seacon Srinakarin"),
    place: "OFM Seacon Srinakarin",
    days: ["2026-09-08", "2026-09-10"],
    alt: t(
      "MC ในชุดสีแดงยิ้มและถือไมค์ข้างเครื่องพิมพ์ Pantum ในร้าน OFM",
      "A smiling MC in a red dress with a microphone beside Pantum printers in an OFM store",
    ),
    text: t(
      "MC แนะนำเครื่องพิมพ์ Pantum ที่ร้าน OFM Seacon Srinakarin วันที่ 8–10 กันยายน 2569",
      "An MC presenting Pantum printers at OFM Seacon Srinakarin, 8–10 September 2026",
    ),
    position: "50% 15%",
  },
  {
    id: "brother-temca",
    unit: "outsourcing",
    kind: t("ทีมงานเทศกาลและอีเวนต์", "Festival and event crew"),
    client: "Brother",
    title: t("ทีมเก็บแบบสอบถาม Brother ที่ TEMCA M&E Expo", "Brother survey team at TEMCA M&E Expo"),
    place: t("สวนนงนุชพัทยา", "Nongnooch Garden Pattaya"),
    days: ["2026-08-21", "2026-08-22"],
    alt: t(
      "พนักงานเก็บแบบสอบถามยิ้มและถือป้าย QR ระหว่างผู้เข้าชมงาน 2 คนหน้าบูธ Brother",
      "A smiling survey team member holding a QR sign between two visitors at the Brother booth",
    ),
    text: t(
      "พนักงานเก็บแบบสอบถามที่บูธ Brother ในงาน TEMCA M&E Expo Thailand 2026 สวนนงนุชพัทยา วันที่ 21–22 สิงหาคม 2569",
      "Survey staff at the Brother booth during TEMCA M&E Expo Thailand 2026, Nongnooch Garden Pattaya, 21–22 August 2026",
    ),
    position: "50% 50%",
  },
  {
    id: "nakarat-awards",
    unit: "outsourcing",
    kind: t("ทีมงานเทศกาลและอีเวนต์", "Festival and event crew"),
    client: "",
    title: t("ทีมลงทะเบียน The Nakarat Awards 2026", "Registration team for The Nakarat Awards 2026"),
    place: t("โรงละครอักษรา คิง\u00a0เพา\u2060เวอร์ รางน้ำ", "Aksra Theatre, King Power Rangnam"),
    days: ["2026-08-09"],
    alt: t(
      "ทีมลงทะเบียนในชุดสีดำยืนเรียงแถวบนเวทีหน้าจอ The Nakarat Awards 2026",
      "The registration team in black lined up on stage in front of The Nakarat Awards 2026 screen",
    ),
    text: t(
      "ทีมลงทะเบียนในงานประกาศรางวัลนาคราชอวอร์ด ที่โรงละครอักษรา คิง เพาเวอร์ รางน้ำ วันที่ 9 สิงหาคม 2569",
      "The registration team at The Nakarat Awards 2026, Aksra Theatre, King Power Rangnam, on 9 August 2026",
    ),
    position: "50% 50%",
  },
];

/** All works, from the newest event to the oldest. Works without days come last. */
export const works = (t: Say) => list(t).sort((a, b) => byNewest(a.days, b.days));
/** The types of work, for the filter buttons. In the order of the list above, so the buttons stay in place when a work is added. */
export const workKinds = (t: Say) => [...new Set(list(t).map((work) => work.kind))];
export const WORK_IDS = works((th) => th).map((work) => work.id);
export const findWork = (t: Say, id: string) => works(t).find((work) => work.id === id);
