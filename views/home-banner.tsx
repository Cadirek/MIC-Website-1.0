import { Fragment, type ReactNode } from "react";
import type { Say } from "@/lib/lang";
import { Banner } from "@/components/banner";
import { Link } from "@/components/link";
import { Photo, type PhotoName } from "@/components/media";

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

/** The slides of the home page banner, in order. The first one is the page's main heading. To add a slide, add one entry here. */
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
    position: "50% 20%",
    alt: t("MC ในชุดสีแดงยืนข้างเครื่องพิมพ์ Pantum ในร้าน OFM", "An MC in a red dress beside a Pantum printer in an OFM store"),
    className: "bn-store bn-high",
    eyebrow: "In-store Presenter",
    title: t(
      <>
        <span className="nw">MC แนะนำเครื่องพิมพ์</span>
        <br />
        <span className="nw">Pantum</span>
      </>,
      <>
        <span className="nw">MC presenting</span>
        <br />
        <span className="nw">Pantum printers</span>
      </>,
    ),
    text: (
      <>
        <span className="nw">OFM Central WestGate</span>
        <br />
        <span className="nw">{t("10–11 ตุลาคม 2569", "10–11 October 2026")}</span>
      </>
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
];

export function HomeBanner({ t }: { t: Say }) {
  const list = slides(t);
  return (
    <Banner label={t("บริการของ MIC Organize", "MIC Organize services")} photos={list.map((slide) => slide.photo)}>
      {list.map(({ photo, position, alt, className, eyebrow, title, text, href, button }, i) => {
        const Heading = i === 0 ? "h1" : "h2";
        return (
          <Fragment key={photo}>
            <Photo
              name={photo}
              position={position}
              sizes="(max-width: 900px) 100vw, 770px"
              first={i === 0}
              eager={i > 0}
              alt={alt}
            />
            <div className={className ? `bn-text ${className}` : "bn-text"}>
              <p className="bn-eb">{eyebrow}</p>
              <Heading>{title}</Heading>
              {text && <p>{text}</p>}
              <Link className="btn b-pri" href={href}>
                {button ?? t("ดูผลงานนี้", "See this work")}
              </Link>
            </div>
          </Fragment>
        );
      })}
    </Banner>
  );
}
