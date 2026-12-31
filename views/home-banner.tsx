import { Fragment, type ReactNode } from "react";
import { works } from "@/content/works";
import { byNewest } from "@/lib/event-date";
import type { Say } from "@/lib/lang";
import { Banner } from "@/components/banner";
import { Link } from "@/components/link";
import { Photo, type PhotoName } from "@/components/media";
import { NewYear } from "@/components/new-year";

type Slide = {
  photo: PhotoName;
  /** Which part of the photo stays visible, e.g. "50% 60%". */
  position: string;
  alt: string;
  /** Extra classes on the text box that tune the fade over the photo, from styles/site.css (bn-slim, bn-crew ...). */
  className?: string;
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  href: string;
  /** Defaults to "See this work". */
  button?: string;
};

/** How many slides of works the banner shows. */
const SHOWN = 10;

/** The New Year greeting before all other slides. Set it to false when the season is over. */
const NEW_YEAR = true;

/**
 * The slides of the home page banner. To add one, put it at the top of this list.
 * Visitors see the newest events only, from the newest to the oldest, by the days in content/works.ts. Events of the
 * same days keep the order of this list. Slides that show no work come last, so they show only when works are few.
 */
const slides = (t: Say): Slide[] => [
  {
    photo: "band",
    position: "50% 60%",
    alt: t("วงดนตรีแสดงสดบนเวที", "A live band on stage"),
    eyebrow: "Outsourcing & Creative Events",
    title: t(
      <>
        <span className="nw">บริการจัดหาพนักงาน</span> <span className="nw">และจัดกิจกรรมการตลาด</span>{" "}
        <span className="hl">
          <span className="nw">ที่ใช่</span>
          <span className="nw">สำหรับธุรกิจของคุณ</span>
        </span>
      </>,
      <>
        Recruitment and marketing events, <span className="hl">the right fit for your business</span>
      </>,
    ),
    href: "/contact",
    button: t("ขอใบเสนอราคา", "Get a quote"),
  },
  {
    photo: "mic-office",
    position: "92% 25%",
    alt: t("เจ้าหน้าที่สวมหูฟังทำงานกับแล็ปท็อป", "Headset agents working on laptops"),
    eyebrow: "Outsourcing Services",
    title: t(
      <>
        <span className="nw">บริการจัดหาพนักงาน</span>
        <span className="nw">สำหรับองค์กร</span>
      </>,
      <>Staffing for organizations</>,
    ),
    text: t(
      <>
        <span className="nw">สรรหา</span> <span className="nw">จัดจ้าง</span> <span className="nw">ดูแล</span>{" "}
        <span className="nw">จ่ายเงินเดือน</span> <span className="nw">นำส่งเอกสาร</span>{" "}
        <span className="nw">จบในที่เดียว</span>
      </>,
      <>Recruitment, hiring, staff care, payroll and paperwork in one place</>,
    ),
    href: "/outsourcing",
    button: t("ดูบริการ Outsourcing", "See Outsourcing"),
  },
  {
    photo: "fest",
    position: "50% 45%",
    alt: t("ทีมงานที่บูธแสดงสินค้า Fest", "Staff at the Fest exhibition booth"),
    eyebrow: "Marketing & Creative Events",
    title: t(
      <>
        จัดงานอีเวนต์และ<span className="nw">กิจกรรมการตลาด</span>
      </>,
      <>Marketing events and activities</>,
    ),
    text: t(
      <>
        <span className="nw">งานเปิดตัวสินค้า</span> <span className="nw">Roadshow และ Activation</span>{" "}
        <span className="nw">บูธแสดงสินค้า</span> <span className="nw">สัมมนาและงานองค์กร</span>
      </>,
      <>Product launches, roadshows, exhibition booths, seminars and corporate events</>,
    ),
    href: "/events",
    button: t("ดูบริการอีเวนต์", "See Events"),
  },
  {
    photo: "blackmores-booth",
    position: "50% 78%",
    alt: t("ทีมงานสามคนหน้าบูธ Blackmores", "Three staff members at the Blackmores booth"),
    className: "bn-slim bn-low",
    eyebrow: "Exhibition Booth",
    title: t(
      <>
        <span className="nw">บูธ Blackmores ที่</span>
        <br />
        <span className="nw">BTS Visionary Park</span>
      </>,
      <>
        <span className="nw">Blackmores booth at</span>
        <br />
        <span className="nw">BTS Visionary Park</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">ทีมงานประจำบูธ</span> <span className="nw">18 ธันวาคม 2569</span>
      </>,
      <>Booth staff, 18 December 2026</>,
    ),
    href: "/works/blackmores-booth",
  },
  {
    photo: "blackmores-draw",
    position: "50% 28%",
    alt: t("สามคนจับรางวัลจากกล่องชิ้นส่วนของ Blackmores", "Three people drawing prizes from a Blackmores entry box"),
    className: "bn-slim",
    eyebrow: "Marketing Activation",
    title: t(
      <>
        <span className="nw">กิจกรรมจับรางวัล</span>
        <br />
        <span className="nw">Blackmores รอบ 2</span>
      </>,
      <>
        <span className="nw">Blackmores</span>
        <br />
        <span className="nw">prize draw, round 2</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">จับและแจกรางวัล</span> <span className="nw">18 ธันวาคม 2569</span>
      </>,
      <>Draw and prize giving, 18 December 2026</>,
    ),
    href: "/works/blackmores-draw",
  },
  {
    photo: "wonderfruit-crew",
    position: "50% 40%",
    alt: t("ทีมงานห้าคนที่เคาน์เตอร์จุดเติมเงินในงาน Wonderfruit", "Five crew members at a top-up counter at Wonderfruit"),
    className: "bn-crew",
    eyebrow: "Festival & Event Crew",
    title: t(
      <>
        <span className="nw">ทีมงานเทศกาล</span>
        <br />
        <span className="nw">Wonderfruit 2026</span>
      </>,
      <>
        <span className="nw">Festival crew for</span>
        <br />
        <span className="nw">Wonderfruit 2026</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">จุดเติมเงิน บัญชี สต็อก</span>
        <br />
        <span className="nw">จุดให้ข้อมูล และการเดินทาง</span>
      </>,
      <>
        <span className="nw">Top-up, accounts, stock,</span>
        <br />
        <span className="nw">information and transport</span>
      </>,
    ),
    href: "/works/wonderfruit-crew",
  },
  {
    photo: "battery-exchange-laos",
    position: "50% 58%",
    alt: t(
      "ทีมงาน ครู และนักเรียนถือป้าย Battery Class ของ Panasonic Energy หน้าอาคารเรียน",
      "Crew, teachers and students holding a Panasonic Energy Battery Class banner in front of a school building",
    ),
    className: "bn-team",
    eyebrow: "Roadshow & Activation",
    title: (
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Laos</span>
      </>
    ),
    text: t(
      <>
        <span className="nw">กิจกรรมของ Panasonic Energy</span>
        <br />
        <span className="nw">ปากงึม 2 นครหลวงเวียงจันทน์</span>
      </>,
      <>
        <span className="nw">A Panasonic Energy activity</span>
        <br />
        <span className="nw">Pak Ngum 2, Vientiane Capital</span>
      </>,
    ),
    href: "/works/battery-exchange-laos",
  },
  {
    photo: "blackmores-makro",
    position: "50% 74%",
    alt: t(
      "พนักงานหลังเคาน์เตอร์ Blackmores Fizzers ที่ Makro Happitat",
      "Staff member behind the Blackmores Fizzers counter at Makro Happitat",
    ),
    className: "bn-store",
    eyebrow: "In-store Team",
    title: t(
      <>
        <span className="nw">ทีมประจำจุดขาย</span>
        <br />
        <span className="nw">Blackmores</span>
      </>,
      <>
        <span className="nw">Blackmores</span>
        <br />
        <span className="nw">in-store team</span>
      </>,
    ),
    text: (
      <>
        <span className="nw">Makro Happitat</span>
        <br />
        <span className="nw">{t("17–22 พฤศจิกายน 2569", "17–22 November 2026")}</span>
      </>
    ),
    href: "/works/blackmores-makro",
  },
  {
    photo: "pantum-ofm",
    position: "50% 4%",
    alt: t(
      "MC ในชุดสีแดงยิ้มและผายมือแนะนำเครื่องพิมพ์ Pantum ในร้าน OFM",
      "A smiling MC in a red dress showing Pantum printers in an OFM store",
    ),
    className: "bn-wall",
    eyebrow: "In-store Presenter",
    title: t(
      <>
        <span className="nw">Pantum ที่ OFM</span>
        <br />
        <span className="nw">Central WestGate</span>
      </>,
      <>
        <span className="nw">Pantum at OFM</span>
        <br />
        <span className="nw">Central WestGate</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">MC แนะนำเครื่องพิมพ์ในร้าน</span>
        <br />
        <span className="nw">10–11 ตุลาคม 2569</span>
      </>,
      <>
        <span className="nw">MC presenting printers in store</span>
        <br />
        <span className="nw">10–11 October 2026</span>
      </>,
    ),
    href: "/works/pantum-ofm",
  },
  {
    photo: "spark-your-move",
    position: "50% 15%",
    alt: t(
      "ห้าคนถือขวดน้ำแร่หน้ารถเข็น Spark Your Move ที่ Bardo One Bangkok",
      "Five people holding bottles of mineral water by the Spark Your Move cart at Bardo One Bangkok",
    ),
    className: "bn-crew bn-cart",
    eyebrow: "Brand Activation",
    title: (
      <>
        <span className="nw">Spark Your Move</span>
        <br />
        <span className="nw">IRIS OHYAMA</span>
      </>
    ),
    text: (
      <>
        <span className="nw">Bardo One Bangkok</span>
        <br />
        <span className="nw">{t("17 ตุลาคม 2569", "17 October 2026")}</span>
      </>
    ),
    href: "/works/spark-your-move",
  },
  {
    photo: "fest-makro",
    position: "50% 26%",
    alt: t(
      "ภาพรวมพนักงานขายห้าคน แต่ละคนถือสินค้า Fest หน้าชั้นวางใน Makro",
      "Five photos side by side, each of a sales team member holding Fest products at a Makro shelf",
    ),
    className: "bn-wall",
    eyebrow: "In-store Team",
    title: t(
      <>
        <span className="nw">ทีมขาย Fest</span>
        <br />
        <span className="nw">ที่ Makro 9 สาขา</span>
      </>,
      <>
        <span className="nw">Fest sales team</span>
        <br />
        <span className="nw">at 9 Makro stores</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">กรุงเทพฯ ปริมณฑล และต่างจังหวัด</span>
        <br />
        <span className="nw">17–21 ธันวาคม 2569</span>
      </>,
      <>
        <span className="nw">Greater Bangkok and other provinces</span>
        <br />
        <span className="nw">17–21 December 2026</span>
      </>,
    ),
    href: "/works/fest-makro",
  },
  {
    photo: "blackmores-draw-1",
    position: "50% 35%",
    alt: t("สามคนยืนถือถุงของขวัญหลังกล่องชิ้นส่วนของ Blackmores", "Three people with a gift bag behind a Blackmores entry box"),
    className: "bn-slim",
    eyebrow: "Marketing Activation",
    title: t(
      <>
        <span className="nw">Blackmores</span>
        <br />
        <span className="nw">Lucky Draw รอบ 1</span>
      </>,
      <>
        <span className="nw">Blackmores</span>
        <br />
        <span className="nw">Lucky Draw, round 1</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">กิจกรรมจับแจกรางวัล</span>
        <br />
        <span className="nw">6 พฤศจิกายน 2569</span>
      </>,
      <>
        <span className="nw">Prize draw and giving</span>
        <br />
        <span className="nw">6 November 2026</span>
      </>,
    ),
    href: "/works/blackmores-draw-1",
  },
  {
    photo: "iris-pinklao",
    position: "50% 22%",
    alt: t(
      "พนักงานขายถือทิชชูเปียก IRIS OHYAMA ข้างบูธสินค้า",
      "A sales team member holding IRIS OHYAMA wet wipes beside the product booth",
    ),
    className: "bn-wall",
    eyebrow: "In-store Team",
    title: t(
      <>
        <span className="nw">IRIS OHYAMA</span>
        <br />
        <span className="nw">ที่ Central Pinklao</span>
      </>,
      <>
        <span className="nw">IRIS OHYAMA</span>
        <br />
        <span className="nw">at Central Pinklao</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">พนักงานขายประจำบูธ Watsons</span>
        <br />
        <span className="nw">6–8 พฤศจิกายน 2569</span>
      </>,
      <>
        <span className="nw">Booth sales staff at Watsons</span>
        <br />
        <span className="nw">6–8 November 2026</span>
      </>,
    ),
    href: "/works/iris-pinklao",
  },
  {
    photo: "iris-utcc",
    position: "50% 8%",
    alt: t(
      "ทีมงานสองคนถือป้ายสินค้าข้างรถเข็นและถังแช่น้ำแร่ Crystal Spark",
      "Two team members holding signs beside a Crystal Spark cart and ice chest",
    ),
    className: "bn-wall",
    eyebrow: "Marketing Activation",
    title: t(
      <>
        <span className="nw">Crystal Spark</span>
        <br />
        <span className="nw">ที่ ม.หอการค้าไทย</span>
      </>,
      <>
        <span className="nw">Crystal Spark</span>
        <br />
        <span className="nw">at UTCC</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">ทีมงานประจำบูธ IRIS OHYAMA</span>
        <br />
        <span className="nw">28 ตุลาคม 2569</span>
      </>,
      <>
        <span className="nw">Booth team for IRIS OHYAMA</span>
        <br />
        <span className="nw">28 October 2026</span>
      </>,
    ),
    href: "/works/iris-utcc",
  },
  {
    photo: "fizzers-roadshow",
    position: "50% 26%",
    alt: t(
      "ภาพรวมทีมงานสี่คน แต่ละคนยืนที่บูธ Blackmores FiZZERS ในร้านค้า",
      "Four photos side by side, each of a team member at a Blackmores FiZZERS booth in a store",
    ),
    className: "bn-wall",
    eyebrow: "Marketing Activation",
    title: t(
      <>
        <span className="nw">Blackmores</span>
        <br />
        <span className="nw">FiZZERS Roadshow</span>
      </>,
      <>
        <span className="nw">Blackmores</span>
        <br />
        <span className="nw">FiZZERS Roadshow</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">ทีมงานประจำบูธในร้านค้า</span>
        <br />
        <span className="nw">9–11 ตุลาคม 2569</span>
      </>,
      <>
        <span className="nw">In-store booth team</span>
        <br />
        <span className="nw">9–11 October 2026</span>
      </>,
    ),
    href: "/works/fizzers-roadshow",
  },
  {
    photo: "pantum-fashion",
    position: "50% 4%",
    alt: t(
      "MC ในชุดสีแดงผายมือไปที่เครื่องพิมพ์ Pantum ในร้าน OFM",
      "An MC in a red dress showing Pantum printers in an OFM store",
    ),
    className: "bn-wall",
    eyebrow: "In-store Presenter",
    title: t(
      <>
        <span className="nw">Pantum ที่ OFM</span>
        <br />
        <span className="nw">Fashion Island</span>
      </>,
      <>
        <span className="nw">Pantum at OFM</span>
        <br />
        <span className="nw">Fashion Island</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">MC แนะนำเครื่องพิมพ์ในร้าน</span>
        <br />
        <span className="nw">18–20 กันยายน 2569</span>
      </>,
      <>
        <span className="nw">MC presenting printers in store</span>
        <br />
        <span className="nw">18–20 September 2026</span>
      </>,
    ),
    href: "/works/pantum-fashion",
  },
  {
    photo: "quantum-mc",
    position: "60% 5%",
    alt: t(
      "ภาพรวม 2 ภาพของ MC ในชุดสูทสีขาว บนเวทีหน้าจอ Quantum และภาพระยะใกล้",
      "Two photos combined: an MC in a white suit on stage by a Quantum screen, and a close-up",
    ),
    className: "bn-wall",
    eyebrow: "Bilingual MC",
    title: t(
      <>
        <span className="nw">Quantum</span>
        <br />
        <span className="nw">x Commvault</span>
      </>,
      <>
        <span className="nw">Quantum</span>
        <br />
        <span className="nw">x Commvault</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">MC สองภาษาและสคริปต์งาน</span>
        <br />
        <span className="nw">15 กันยายน 2569</span>
      </>,
      <>
        <span className="nw">Bilingual MC and MC script</span>
        <br />
        <span className="nw">15 September 2026</span>
      </>,
    ),
    href: "/works/quantum-commvault",
  },
  {
    photo: "pantum-rama2",
    position: "50% 5%",
    alt: t(
      "พนักงานในชุดสีแดงผายมือแนะนำเครื่องพิมพ์ Pantum ในร้าน OFM",
      "A presenter in a red dress showing Pantum printers in an OFM store",
    ),
    className: "bn-wall",
    eyebrow: "In-store Presenter",
    title: t(
      <>
        <span className="nw">Pantum ที่ OFM</span>
        <br />
        <span className="nw">Central Rama 2</span>
      </>,
      <>
        <span className="nw">Pantum at OFM</span>
        <br />
        <span className="nw">Central Rama 2</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">พนักงานแนะนำเครื่องพิมพ์ในร้าน</span>
        <br />
        <span className="nw">11–13 กันยายน 2569</span>
      </>,
      <>
        <span className="nw">Presenting printers in store</span>
        <br />
        <span className="nw">11–13 September 2026</span>
      </>,
    ),
    href: "/works/pantum-rama2",
  },
  {
    photo: "battery-roiet",
    position: "50% 0%",
    alt: t(
      "ผู้ร่วมกิจกรรมยิ้มและถือของที่ระลึกหน้าเต็นท์ Panasonic มีทีมงานชูมืออยู่ด้านหลัง",
      "Smiling participants holding souvenirs in front of a Panasonic tent, with a crew member cheering behind",
    ),
    className: "bn-wall bn-group",
    eyebrow: "Roadshow & Activation",
    title: t(
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">ร้อยเอ็ด</span>
      </>,
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Roi Et</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">กิจกรรมถ่านไฟฉาย Panasonic</span>
        <br />
        <span className="nw">อำเภอเมืองสรวง 11 ตุลาคม 2569</span>
      </>,
      <>
        <span className="nw">A Panasonic battery activity</span>
        <br />
        <span className="nw">Mueang Suang, 11 October 2026</span>
      </>,
    ),
    href: "/works/battery-roiet",
  },
  {
    photo: "battery-phitsanulok",
    position: "50% 2%",
    alt: t(
      "ทีมงานและผู้ร่วมกิจกรรม 6 คนยิ้มและยกนิ้วหน้าเต็นท์ Panasonic",
      "Six crew members and participants smiling with thumbs up in front of Panasonic tents",
    ),
    className: "bn-wall bn-tent",
    eyebrow: "Roadshow & Activation",
    title: t(
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">พิษณุโลก</span>
      </>,
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Phitsanulok</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">กิจกรรมถ่านไฟฉาย Panasonic</span>
        <br />
        <span className="nw">อำเภอบางกระทุ่ม 11 พฤศจิกายน 2569</span>
      </>,
      <>
        <span className="nw">A Panasonic battery activity</span>
        <br />
        <span className="nw">Bang Krathum, 11 November 2026</span>
      </>,
    ),
    href: "/works/battery-phitsanulok",
  },
  {
    photo: "battery-nan",
    position: "50% 4%",
    alt: t(
      "ทีมงาน 6 คนในเสื้อ Panasonic ยืนที่โต๊ะถ่านไฟฉายใต้เต็นท์กิจกรรม",
      "Six crew members in Panasonic shirts at a battery table under an activity tent",
    ),
    className: "bn-wall bn-group",
    eyebrow: "Roadshow & Activation",
    title: t(
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">น่าน</span>
      </>,
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Nan</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">กิจกรรมถ่านไฟฉาย Panasonic</span>
        <br />
        <span className="nw">อำเภอเวียงสา 13 พฤศจิกายน 2569</span>
      </>,
      <>
        <span className="nw">A Panasonic battery activity</span>
        <br />
        <span className="nw">Wiang Sa, 13 November 2026</span>
      </>,
    ),
    href: "/works/battery-nan",
  },
  {
    photo: "battery-chiangrai",
    position: "50% 65%",
    alt: t(
      "ทีมงานและนักเรียนยกนิ้วและถือป้าย Battery Class ของ Panasonic Energy",
      "Crew and students with thumbs up holding a Panasonic Energy Battery Class banner",
    ),
    className: "bn-wall bn-group",
    eyebrow: "Roadshow & Activation",
    title: t(
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">เชียงราย</span>
      </>,
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Chiang Rai</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">ห้องเรียนแบตเตอรี่ของ Panasonic Energy</span>
        <br />
        <span className="nw">อำเภอแม่จัน 16 พฤศจิกายน 2569</span>
      </>,
      <>
        <span className="nw">A Panasonic Energy Battery Class</span>
        <br />
        <span className="nw">Mae Chan, 16 November 2026</span>
      </>,
    ),
    href: "/works/battery-chiangrai",
  },
  {
    photo: "battery-buriram",
    position: "50% 55%",
    alt: t(
      "ทีมงานและนักเรียนยืนหน้าเวทีพร้อมป้าย Battery Class ของ Panasonic Energy",
      "Crew and students in front of a stage with a Panasonic Energy Battery Class banner",
    ),
    className: "bn-wall bn-full bn-group",
    eyebrow: "Roadshow & Activation",
    title: t(
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">บุรีรัมย์</span>
      </>,
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Buri Ram</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">ห้องเรียนแบตเตอรี่ของ Panasonic Energy</span>
        <br />
        <span className="nw">อำเภอหนองกี่ 14 สิงหาคม 2569</span>
      </>,
      <>
        <span className="nw">A Panasonic Energy Battery Class</span>
        <br />
        <span className="nw">Nong Ki, 14 August 2026</span>
      </>,
    ),
    href: "/works/battery-buriram",
  },
  {
    photo: "iris-tsuruha",
    position: "50% 10%",
    alt: t(
      "พนักงานในผ้ากันเปื้อนสีแดงถือขวดน้ำแร่ Crystal Spark ข้างบูธในร้าน Tsuruha",
      "A team member in a red apron holding a bottle of Crystal Spark beside the booth in a Tsuruha store",
    ),
    className: "bn-wall",
    eyebrow: "In-store Team",
    title: t(
      <>
        <span className="nw">Crystal Spark</span>
        <br />
        <span className="nw">ที่ Tsuruha</span>
      </>,
      <>
        <span className="nw">Crystal Spark</span>
        <br />
        <span className="nw">at Tsuruha</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">พนักงานประจำบูธ The Street Ratchada</span>
        <br />
        <span className="nw">11–13 สิงหาคม 2569</span>
      </>,
      <>
        <span className="nw">Booth staff at The Street Ratchada</span>
        <br />
        <span className="nw">11–13 August 2026</span>
      </>,
    ),
    href: "/works/iris-tsuruha",
  },
  {
    photo: "battery-udon",
    position: "50% 10%",
    alt: t(
      "ทีมงานและเด็กๆ ถือป้าย Battery Class ของ Panasonic Energy หน้าเต็นท์กิจกรรม",
      "Crew and children holding a Panasonic Energy Battery Class banner in front of an activity tent",
    ),
    className: "bn-wall bn-tent",
    eyebrow: "Roadshow & Activation",
    title: t(
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">อุดรธานี</span>
      </>,
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Udon Thani</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">ห้องเรียนแบตเตอรี่ของ Panasonic Energy</span>
        <br />
        <span className="nw">อำเภอบ้านดุง 16 ตุลาคม 2569</span>
      </>,
      <>
        <span className="nw">A Panasonic Energy Battery Class</span>
        <br />
        <span className="nw">Ban Dung, 16 October 2026</span>
      </>,
    ),
    href: "/works/battery-udon",
  },
  {
    photo: "battery-krabi",
    position: "50% 10%",
    alt: t(
      "เด็กๆ ถือเสื้อที่ระลึกหน้าเต็นท์ Panasonic โดยมีทีมงาน 3 คนยิ้มอยู่ด้านหลัง",
      "Children holding souvenir T-shirts in front of a Panasonic tent, with three smiling crew members behind",
    ),
    className: "bn-wall bn-group",
    eyebrow: "Roadshow & Activation",
    title: t(
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">กระบี่</span>
      </>,
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Krabi</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">กิจกรรมถ่านไฟฉาย Panasonic</span>
        <br />
        <span className="nw">อำเภอเหนือคลอง 15 กันยายน 2569</span>
      </>,
      <>
        <span className="nw">A Panasonic battery activity</span>
        <br />
        <span className="nw">Nuea Khlong, 15 September 2026</span>
      </>,
    ),
    href: "/works/battery-krabi",
  },
  {
    photo: "battery-ratchaburi",
    position: "50% 20%",
    alt: t(
      "ทีมงานและผู้ร่วมกิจกรรมมอบของที่ระลึกหน้าเต็นท์ Panasonic",
      "Crew and participants handing over souvenirs in front of Panasonic tents",
    ),
    className: "bn-wall bn-tent",
    eyebrow: "Roadshow & Activation",
    title: t(
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">ราชบุรี</span>
      </>,
      <>
        <span className="nw">Battery Exchange</span>
        <br />
        <span className="nw">Ratchaburi</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">กิจกรรมถ่านไฟฉาย Panasonic</span>
        <br />
        <span className="nw">อำเภอปากท่อ 10 กันยายน 2569</span>
      </>,
      <>
        <span className="nw">A Panasonic battery activity</span>
        <br />
        <span className="nw">Pak Tho, 10 September 2026</span>
      </>,
    ),
    href: "/works/battery-ratchaburi",
  },
  {
    photo: "pantum-seacon",
    position: "50% 5%",
    alt: t(
      "MC ในชุดสีแดงยิ้มและถือไมค์ข้างเครื่องพิมพ์ Pantum ในร้าน OFM",
      "A smiling MC in a red dress with a microphone beside Pantum printers in an OFM store",
    ),
    className: "bn-wall",
    eyebrow: "In-store Presenter",
    title: t(
      <>
        <span className="nw">Pantum ที่ OFM</span>
        <br />
        <span className="nw">Seacon Srinakarin</span>
      </>,
      <>
        <span className="nw">Pantum at OFM</span>
        <br />
        <span className="nw">Seacon Srinakarin</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">MC แนะนำเครื่องพิมพ์ในร้าน</span>
        <br />
        <span className="nw">8–10 กันยายน 2569</span>
      </>,
      <>
        <span className="nw">MC presenting printers in store</span>
        <br />
        <span className="nw">8–10 September 2026</span>
      </>,
    ),
    href: "/works/pantum-seacon",
  },
  {
    photo: "brother-temca",
    position: "50% 85%",
    alt: t(
      "พนักงานเก็บแบบสอบถามยิ้มและถือป้าย QR ระหว่างผู้เข้าชมงาน 2 คนหน้าบูธ Brother",
      "A smiling survey team member holding a QR sign between two visitors at the Brother booth",
    ),
    className: "bn-wall bn-group",
    eyebrow: "Survey Team",
    title: t(
      <>
        <span className="nw">ทีมเก็บแบบสอบถาม</span>
        <br />
        <span className="nw">บูธ Brother</span>
      </>,
      <>
        <span className="nw">Survey team</span>
        <br />
        <span className="nw">at the Brother booth</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">TEMCA M&amp;E Expo สวนนงนุชพัทยา</span>
        <br />
        <span className="nw">21–22 สิงหาคม 2569</span>
      </>,
      <>
        <span className="nw">TEMCA M&amp;E Expo, Nongnooch Pattaya</span>
        <br />
        <span className="nw">21–22 August 2026</span>
      </>,
    ),
    href: "/works/brother-temca",
  },
  {
    photo: "nakarat-awards",
    position: "50% 62%",
    alt: t(
      "ทีมลงทะเบียนในชุดสีดำยืนเรียงแถวบนเวทีหน้าจอ The Nakarat Awards 2026",
      "The registration team in black lined up on stage in front of The Nakarat Awards 2026 screen",
    ),
    className: "bn-wall bn-full bn-group",
    eyebrow: "Registration Team",
    title: t(
      <>
        <span className="nw">ทีมลงทะเบียน</span>
        <br />
        <span className="nw">The Nakarat Awards</span>
      </>,
      <>
        <span className="nw">Registration team</span>
        <br />
        <span className="nw">The Nakarat Awards</span>
      </>,
    ),
    text: t(
      <>
        <span className="nw">โรงละครอักษรา คิง เพาเวอร์ รางน้ำ</span>
        <br />
        <span className="nw">9 สิงหาคม 2569</span>
      </>,
      <>
        <span className="nw">Aksra Theatre, King Power Rangnam</span>
        <br />
        <span className="nw">9 August 2026</span>
      </>,
    ),
    href: "/works/nakarat-awards",
  },
];

export function HomeBanner({ t }: { t: Say }) {
  const days = new Map(works(t).map((work) => [`/works/${work.id}`, work.days]));
  const list = slides(t)
    .sort((a, b) => byNewest(days.get(a.href), days.get(b.href)))
    .slice(0, SHOWN);
  return (
    <>
      {/* The slides change with every new work, so the main heading of the page stands apart from them. */}
      <h1 className="sr">
        {t("MIC Organize บริการจัดหาพนักงานและจัดกิจกรรมการตลาด", "MIC Organize recruitment and marketing events")}
      </h1>
      <Banner
        label={t("บริการของ MIC Organize", "MIC Organize services")}
        photos={[...(NEW_YEAR ? [null] : []), ...list.map((slide) => slide.photo)]}
      >
        {NEW_YEAR && <NewYear key="new-year" />}
        {list.map(({ photo, position, alt, className, eyebrow, title, text, href, button }, i) => (
          <Fragment key={photo}>
            <Photo
              name={photo}
              position={position}
              sizes="(max-width: 900px) 100vw, 770px"
              first={!NEW_YEAR && i === 0}
              eager={NEW_YEAR || i > 0}
              alt={alt}
            />
            <div className={className ? `bn-text ${className}` : "bn-text"}>
              <p className="bn-eb">{eyebrow}</p>
              <h2>{title}</h2>
              {text && <p>{text}</p>}
              <Link className="btn b-pri" href={href}>
                {button ?? t("ดูผลงานนี้", "See this work")}
              </Link>
            </div>
          </Fragment>
        ))}
      </Banner>
    </>
  );
}
