import type { ReactNode } from "react";
import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { sources, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("จากเรื่องดีที่ควรทำ สู่เงื่อนไขมาตรฐานของการจัดงาน", "From a nice thing to do to a standard condition"),
  t("เริ่มต้นลงมือทำจาก 6 จุดที่เห็นผลลัพธ์ชัดเจน", "Start with 6 areas where results are easy to see"),
  t("การเข้าถึงได้ของทุกคน (Accessibility) ต้องเริ่มตั้งแต่หน้าลงทะเบียน", "Accessibility has to start on the registration page"),
  t("สื่อสารเท่าที่สามารถพิสูจน์ได้จริง", "Say only what you can prove"),
  t("บทสรุป", "Conclusion"),
];

const areas = (t: Say) => [
  {
    area: t("การเดินทาง", "Travel"),
    act: t("เลือกสถานที่ใกล้รถไฟฟ้า หรือจัดรถรับส่งร่วมกัน", "Choose a venue near a train station, or arrange a shared shuttle"),
    proof: t("ข้อมูลวิธีเดินทางจากแบบฟอร์มลงทะเบียน", "How people travelled, from the registration form"),
  },
  {
    area: t("ฉากและบูธ", "Sets and booths"),
    act: t(
      "ใช้โครงสร้างเช่า ออกแบบให้ถอดใช้ซ้ำได้ และไม่พิมพ์ปี ค.ศ./พ.ศ.",
      "Rent the structures, design them to be taken apart and reused, and do not print the year",
    ),
    proof: t("รายการวัสดุและสัดส่วนของที่นำกลับมาใช้ซ้ำ", "A list of materials and the share that was reused"),
  },
  {
    area: t("อาหาร", "Food"),
    act: t(
      "ยืนยันจำนวนยอดจริง 3 วันก่อนงาน และเลือกวัตถุดิบตามฤดูกาล",
      "Confirm the real number 3 days before the event and choose ingredients in season",
    ),
    proof: t("ตัวเลขน้ำหนักอาหารเหลือและยอดที่นำไปบริจาค", "The weight of leftover food and the amount donated"),
  },
  {
    area: t("พลังงาน", "Energy"),
    act: t(
      "เลือกใช้หลอดไฟ LED และปิดอุปกรณ์ไฟฟ้าเมื่ออยู่นอกเวลาใช้งาน",
      "Use LED lights and switch off equipment when it is not needed",
    ),
    proof: t("หน่วยการใช้ไฟฟ้า หรือชั่วโมงการเปิดเครื่องปั่นไฟ", "Units of electricity used, or the hours the generator ran"),
  },
  {
    area: t("การจัดการขยะ", "Waste"),
    act: t("ตั้งจุดแยกขยะ 4 ถัง โดยมีเจ้าหน้าที่ยืนคอยแนะนำ", "Set up 4-bin sorting points with staff standing by to help"),
    proof: t("น้ำหนักขยะแยกตามแต่ละประเภท", "The weight of each type of waste"),
  },
  {
    area: t("ของแจก", "Giveaways"),
    act: t(
      "ให้ผู้ร่วมงานเลือกรับเฉพาะสิ่งที่ต้องการ หรือเปลี่ยนเป็นสิทธิ์ดิจิทัล",
      "Let guests take only what they want, or give digital rewards instead",
    ),
    proof: t("จำนวนที่สั่งผลิตจริงเทียบกับจำนวนที่เหลือ", "The number produced compared with the number left over"),
  },
];

const access = (t: Say): ReactNode[] => [
  t(
    "สอบถามความต้องการพิเศษด้านอาหาร การเคลื่อนไหว การได้ยิน และการมองเห็น ตั้งแต่ในหน้าแบบฟอร์มลงทะเบียนด้วยถ้อยคำที่สุภาพ",
    "Ask politely on the registration form about special needs for food, movement, hearing and sight",
  ),
  t(
    "จัดเตรียมทางลาด ทางเดินที่มีความกว้างเพียงพอสำหรับรถเข็น (Wheelchair) และจุดที่นั่งพักทุกระยะ",
    "Provide ramps, walkways wide enough for wheelchairs, and places to sit along the way",
  ),
  t(
    "ใช้ตัวอักษรขนาดใหญ่ สีที่มีความตัดกันชัดเจน (High Contrast) และใส่คำบรรยายใต้ภาพ (Subtitles) บนวิดีโอทุกชิ้น",
    "Use large letters and high-contrast colours, and put subtitles on every video",
  ),
  t(
    <>
      จัดเตรียม <strong>“มุมสงบ” (Quiet Zone)</strong> สำหรับผู้สูงอายุ เด็กเล็ก หรือผู้ที่มีความไวต่อแสงและเสียง
    </>,
    <>
      Prepare a <strong>“quiet zone”</strong> for older people, small children and anyone sensitive to light and sound
    </>,
  ),
  t(
    "สื่อสารรายละเอียดสิ่งอำนวยความสะดวกเหล่านี้ให้ทราบล่วงหน้าก่อนวันงาน เพื่อให้ผู้ร่วมงานตัดสินใจเดินทางมาได้อย่างมั่นใจ",
    "Tell people about these facilities before the event, so that they can decide to come with confidence",
  ),
];

const references: Source[] = [
  [
    "TTR Weekly, TCEB pursues net-zero carbon targets",
    "https://www.ttrweekly.com/site/2026/01/tceb-pursues-net-zero-carbon-targets",
  ],
  [
    "IMPACT Muang Thong Thani, Sustainable Event Venue under ISO 20121:2024",
    "https://www.impact.co.th/en/news-media/article/sustainable-event-at-impact",
  ],
  [
    "Derse, 10 Statistics from EventTrack 2026",
    "https://derse.com/blog/10-statistics-every-experiential-marketer-should-know",
  ],
  [
    "Luxury Travel Advisor, Amex GBT 2027 Global Meetings and Events Forecast",
    "https://www.luxurytraveladvisor.com/your-business/amex-gbt-personalization-beats-instagram-bait-2027-meetings-forecast",
  ],
];

export default function SustainableEvents({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const act = t("สิ่งที่ลงมือทำได้ทันที", "What you can do now");
  const proof = t("หลักฐานที่ควรจัดเก็บ", "Proof to keep");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              คำว่า “รักษ์โลก” มักปรากฏอยู่บนฉากเวทีและสื่อประชาสัมพันธ์ของงานอีเวนต์จำนวนมาก แต่ทันทีที่งานจบลง ฉากเหล่านั้นกลับถูกนำไปทิ้งทั้งผืน
              ผู้ร่วมงานและลูกค้าองค์กรในยุคนี้เริ่มสังเกตเห็นความไม่สอดคล้องกันดังกล่าว และเริ่มมองหา <strong>“หลักฐานที่จับต้องได้”</strong>{" "}
              แทนการรับฟังคำสัญญาเพียงอย่างเดียว
            </>,
            <>
              The words “eco-friendly” appear on the stage sets and publicity of many events. As soon as the event ends,
              the whole set is thrown away. Guests and corporate clients have begun to notice the contradiction, and to
              look for <strong>“proof they can see”</strong> instead of promises alone.
            </>,
          )}
        </p>
        <p>
          {t(
            "นอกจากนี้ ความหมายของความยั่งยืนยังครอบคลุมไปถึงการออกแบบให้งานเปิดกว้างสำหรับผู้คนทุกกลุ่มอย่างเท่าเทียม ในบทความนี้ เราจะพาไปทำความเข้าใจสิ่งที่กำลังเปลี่ยนแปลงในประเทศไทย พร้อมนำเสนอรายการปฏิบัติที่องค์กรสามารถเริ่มต้นทำได้ทันทีโดยไม่จำเป็นต้องใช้งบประมาณสูง",
            "Sustainability also means designing events that are open to every group of people on equal terms. This article explains what is changing in Thailand and offers a list of actions you can start right away, without a large budget.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              สำนักงานส่งเสริมการจัดประชุมและนิทรรศการ (ทีเส็บ / TCEB) ได้ตั้งเป้าหมายลดการปล่อยก๊าซเรือนกระจกจากอุตสาหกรรมไมซ์ให้ได้{" "}
              <strong>20,000 ตันคาร์บอนไดออกไซด์เทียบเท่า</strong> ภายในปี 2573 โดยในปีงบประมาณ 2568 งานจำนวน 232
              งานได้ช่วยกันลดการปล่อยก๊าซลงได้ราว 2,446 ตัน (เพิ่มขึ้นจาก 780 ตันในปีก่อนหน้า) นอกจากนี้
              ทีเส็บยังได้ปรับเงื่อนไขให้ผู้เสนองานต้องวางแผนจัดงานแบบเป็นกลางทางคาร์บอน พร้อมมีการคำนวณคาร์บอนฟุตพริ้นท์ประกอบเสมอ
            </>,
            <>
              The Thailand Convention and Exhibition Bureau (TCEB) aims to cut greenhouse gas emissions from the MICE
              industry by <strong>20,000 tonnes of carbon dioxide equivalent</strong> by 2030. In fiscal year 2025, 232
              events together cut about 2,446 tonnes, up from 780 tonnes the year before. TCEB has also changed its
              conditions: anyone proposing an event must plan for it to be carbon neutral and always include a carbon
              footprint calculation.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ในฝั่งของสถานที่จัดงานก็เริ่มปรับตัวไปในทิศทางเดียวกัน โดย <em>อิมแพ็ค เมืองทองธานี</em>{" "}
              ระบุว่าได้รับการรับรองมาตรฐานการจัดงานอย่างยั่งยืน <strong>ISO 20121:2024</strong> และมีแนวทางปฏิบัติที่ชัดเจน เช่น
              การนำของตกแต่งกลับมาใช้ซ้ำ การจัดจุดเติมน้ำดื่ม การบริจาคอาหารส่วนเกิน และการคัดแยกขยะ
            </>,
            <>
              Venues are moving the same way. <em>IMPACT Muang Thong Thani</em> says it is certified to{" "}
              <strong>ISO 20121:2024</strong>, the standard for sustainable events, and has clear practices such as
              reusing decorations, providing drinking water refill points, donating surplus food and sorting waste.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              สอดคล้องกับฝั่งของผู้ร่วมงาน โดยผลสำรวจ <em>EventTrack 2026</em> ในสหรัฐอเมริกาพบว่า{" "}
              <strong>73% ของผู้ร่วมงานใส่ใจเรื่องความยั่งยืน</strong> ขณะที่รายงานของ <em>Amex GBT</em> ระบุว่า{" "}
              <strong>“การเข้าถึงได้ของทุกคน” (Accessibility)</strong>{" "}
              คือประเด็นด้านความยั่งยืนและการมีส่วนร่วมที่ผู้จัดงานให้ความสำคัญเป็นอันดับหนึ่งในปี 2570 สูงถึง <strong>47%</strong>
            </>,
            <>
              Guests feel the same. The US survey <em>EventTrack 2026</em> found that{" "}
              <strong>73% of attendees care about sustainability</strong>. The <em>Amex GBT</em> report says that{" "}
              <strong>“accessibility”</strong> is planners’ number one sustainability and inclusion topic for 2027,
              chosen by as many as <strong>47%</strong>.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <p>
          {t(
            "เพื่อให้ทีมงานสามารถเก็บหลักฐานและวัดผลความยั่งยืนได้อย่างเป็นรูปธรรม สามารถเริ่มต้นจากตารางปฏิบัติการต่อไปนี้:",
            "To help the team keep proof and measure sustainability in a concrete way, start with this action table:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ส่วนของงาน", "Part of the event")}</th>
              <th scope="col">{act}</th>
              <th scope="col">{proof}</th>
            </tr>
          </thead>
          <tbody>
            {areas(t).map((row) => (
              <tr key={row.area}>
                <th scope="row">{row.area}</th>
                <td data-l={act}>{row.act}</td>
                <td data-l={proof}>{row.proof}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-4">{titles[3]}</h2>
        <ul>
          {access(t).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            <>
              ทีมการตลาดควรหลีกเลี่ยงการใช้คำกว้างๆ เช่น <em>“งานสีเขียว”</em> หรือ <em>“งานไร้คาร์บอน”</em>{" "}
              หากยังไม่มีการคำนวณอย่างเป็นทางการ แต่ให้เลือกเขียนสื่อสารจากสิ่งที่ลงมือทำจริงแทน เช่น{" "}
              <strong>“งานนี้ใช้โครงสร้างบูธซ้ำ 70% และบริจาคอาหารส่วนเกินจำนวน 45 กิโลกรัม”</strong>{" "}
              และหากมีการซื้อคาร์บอนเครดิตเพื่อชดเชย ก็ควรระบุให้ชัดเจนว่าองค์กรลดก๊าซได้เองเท่าไร ชดเชยไปเท่าไร
              และเครดิตดังกล่าวมาจากโครงการใด
            </>,
            <>
              Marketing teams should avoid broad words such as <em>“green event”</em> or <em>“zero-carbon event”</em> if
              there is no formal calculation behind them. Write about what you really did instead, for example,{" "}
              <strong>“This event reused 70% of its booth structures and donated 45 kilograms of surplus food.”</strong>{" "}
              If you bought carbon credits to offset emissions, say clearly how much you cut yourselves, how much you
              offset, and which project the credits came from.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              ปัจจุบันมีเครื่องมือเริ่มต้นให้ใช้งานได้ฟรีแล้ว โดยทีเส็บมี <strong>“เครื่องคำนวณการหลีกเลี่ยงคาร์บอน”</strong> สำหรับผู้จัดงาน
              และองค์การบริหารจัดการก๊าซเรือนกระจก (อบก.) ก็มีแอปพลิเคชัน <strong>Zero Carbon</strong>{" "}
              สำหรับใช้ติดตามและบันทึกผลลัพธ์ได้อย่างสะดวก
            </>,
            <>
              Free tools are now available to help you start. TCEB has a <strong>“carbon avoidance calculator”</strong>{" "}
              for organisers, and the Thailand Greenhouse Gas Management Organization (TGO) has the{" "}
              <strong>Zero Carbon</strong> application, which makes it easy to follow and record results.
            </>,
          )}
        </p>
        <h2 id="part-6">{titles[5]}</h2>
        <p>
          {t(
            <>
              การจัดงานอีเวนต์ที่ยั่งยืนไม่จำเป็นต้องสมบูรณ์แบบตั้งแต่ครั้งแรกที่ทำ แต่ต้อง <strong>“ซื่อสัตย์กับตัวเลข”</strong> เพียงแค่เลือกทำ 2–3
              จุดที่เห็นผลลัพธ์ชัดเจน เก็บหลักฐานให้ครบถ้วน และสื่อสารอย่างตรงไปตรงมาว่าสิ่งใดที่ยังคงทำไม่ได้ในครั้งนี้
            </>,
            <>
              A sustainable event does not have to be perfect the first time, but it must be{" "}
              <strong>“honest with its numbers”</strong>. Choose 2–3 areas where results are easy to see, keep complete
              proof, and say openly what you could not do this time.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              เมื่อผู้จัดงานสามารถวัดผลได้อย่างเป็นรูปธรรมและเปิดพื้นที่ให้ผู้คนทุกกลุ่มสามารถเข้าร่วมงานได้อย่างเท่าเทียม ความยั่งยืนจะเปลี่ยนสถานะจาก{" "}
              <em>“ค่าใช้จ่ายที่ต้องมานั่งอธิบาย”</em> ไปเป็น <strong>“ข้อได้เปรียบสำคัญในการเสนองาน”</strong> ที่ลูกค้าองค์กรให้ความไว้วางใจ
            </>,
            <>
              When organisers can measure results in a concrete way and give every group of people an equal chance to
              join, sustainability stops being <em>“a cost we have to explain”</em> and becomes{" "}
              <strong>“a key advantage when we pitch for work”</strong> that corporate clients trust.
            </>,
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references)}</ul>
        </div>
      </div>
    </Thai>
  );
}
