import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("จุดเริ่มต้นของตลาดอีเวนต์ไทยในปัจจุบัน", "Where the Thai event market stands today"),
  t("5 เรื่องสำคัญที่น่าจะเปลี่ยนไปในอีก 5 ปีข้างหน้า", "5 important things likely to change in the next 5 years"),
  t("แผนปฏิบัติการรายปี (พ.ศ. 2570–2575)", "A year-by-year action plan (2027–2032)"),
  t("ลงทุนกับ “คน” ก่อน “อุปกรณ์”", "Invest in “people” before “equipment”"),
  t("การเตรียมแผนรับมือสำหรับ 3 สถานการณ์เศรษฐกิจ", "Prepare for 3 economic situations"),
  t("บทสรุป", "Conclusion"),
];

const changes = (t: Say): Item[] => [
  [
    t("การวัดผลด้วยมูลค่าจริง:", "Measuring by real value:"),
    t(
      "องค์กรจะเปลี่ยนจากการนับจำนวนผู้เข้าร่วมงาน มาเป็นมูลค่าทางเศรษฐกิจและยอดขายที่เกิดขึ้นจริง",
      "organisations will move from counting attendees to the economic value and sales that really result.",
    ),
  ],
  [
    t("ความยั่งยืนคือมาตรฐาน:", "Sustainability as the standard:"),
    t(
      "ข้อมูลด้านสิ่งแวดล้อมและการลดคาร์บอนจะกลายเป็นเอกสารปกติที่ต้องแนบในการเสนองาน",
      "environmental data and carbon reduction will become ordinary documents in every proposal.",
    ),
  ],
  [
    t("AI รับช่วงงานซ้ำ:", "AI takes over repeated tasks:"),
    t(
      "เทคโนโลยี AI จะเข้ามาจัดการตารางงานและรายงานสรุป ส่วนมนุษย์จะโฟกัสที่ความคิดสร้างสรรค์และการบริหารหน้างาน",
      "AI will handle schedules and summary reports, while people focus on creative ideas and running the site.",
    ),
  ],
  [
    t("ตลาดแบ่งขั้วชัดเจน:", "A clearly divided market:"),
    t(
      "งานใหญ่ระดับหมุดหมาย (Flagship Event) และงานขนาดเล็กเฉพาะกลุ่ม (Micro Event) จะเติบโตควบคู่กัน ในขณะที่งานขนาดกลางที่ไม่มีจุดเด่นจะอยู่ยากขึ้น",
      "flagship events and micro events for specific groups will grow side by side, while mid-size events with nothing special will find it harder to survive.",
    ),
  ],
  [
    t("เทศกาลเมืองรองเติบโต:", "Festivals grow in secondary cities:"),
    t(
      "เมืองรองจะสร้างงานเทศกาลของตนเองมากขึ้น และต้องการทีมงานมืออาชีพที่สามารถทำงานร่วมกับชุมชนท้องถิ่นได้",
      "these cities will create more festivals of their own, and will need professional teams who can work with local communities.",
    ),
  ],
];

const plan = (t: Say) => [
  {
    year: t("2570", "2027"),
    organizer: t(
      "จัดทำแบบฟอร์มรายงานผลและตารางประเมินความเสี่ยงมาตรฐาน",
      "Make a standard results report and a standard risk table",
    ),
    brand: t(
      "ทบทวนปฏิทินงานประจำปี และตัดงานที่ไม่มีเป้าหมายชัดเจนออก",
      "Review the yearly calendar and cut events with no clear goal",
    ),
  },
  {
    year: t("2571", "2028"),
    organizer: t(
      "เริ่มจัดเก็บข้อมูลคาร์บอนฟุตพริ้นท์และต้นทุนจริงในทุกงาน",
      "Begin recording the carbon footprint and real cost of every event",
    ),
    brand: t(
      "ใส่เกณฑ์ด้านความยั่งยืนไว้ในเอกสารเชิญเสนองาน (RFP)",
      "Put sustainability criteria in the request for proposal (RFP)",
    ),
  },
  {
    year: t("2572", "2029"),
    organizer: t("ทดลองริเริ่มสร้างงานอีเวนต์ที่เป็นทรัพย์สินของตนเอง 1 งาน", "Try creating 1 event that you own yourself"),
    brand: t("เชื่อมโยงข้อมูลจากงานอีเวนต์เข้ากับฐานข้อมูลลูกค้า (CRM)", "Connect event data to the customer database (CRM)"),
  },
  {
    year: t("2573", "2030"),
    organizer: t("เริ่มนำเสนอรูปแบบค่าบริการที่ผูกกับผลลัพธ์ทางธุรกิจบางส่วน", "Begin to offer fees partly tied to business results"),
    brand: t("ทำสัญญาระยะยาวร่วมกับผู้จัดงานหลัก 2–3 ราย", "Sign long-term contracts with 2–3 main organisers"),
  },
  {
    year: t("2574–2575", "2031–2032"),
    organizer: t(
      "ขยายงานที่พิสูจน์ผลแล้วไปยังเมืองอื่น หรือขายสิทธิ์จัดงาน",
      "Take proven events to other cities, or sell the right to hold them",
    ),
    brand: t(
      "มีงานประจำปีที่เป็นเอกลักษณ์ซึ่งลูกค้ารอคอยและจดจำได้",
      "Have a distinctive yearly event that customers wait for and remember",
    ),
  },
];

const people = (t: Say): Item[] => [
  [
    t("ระบุ 5 บทบาทที่ขาดไม่ได้:", "Name the 5 roles you cannot do without:"),
    t(
      "กำหนดตำแหน่งงานหลักที่สำคัญที่สุด พร้อมจัดเตรียมคนสำรองไว้อย่างน้อย 1 คนต่อบทบาท",
      "decide which positions matter most, and have at least 1 backup person for each role.",
    ),
  ],
  [
    t("ถอดบทเรียนภายใน 7 วัน:", "Learn the lessons within 7 days:"),
    t(
      "ประชุมสรุปข้อผิดพลาดหลังจบงานทุกครั้งภายใน 7 วัน และนำข้อมูลไปแก้ไขคู่มือการทำงานทันที",
      "meet within 7 days of every event to go over the mistakes, and correct the working manual right away.",
    ),
  ],
  [
    t("เปิดรับเสียงจากหน้างาน:", "Listen to the people on site:"),
    t(
      "เปิดโอกาสให้ทีมปฏิบัติงานหน้างานได้นำเสนอแนวทางปรับปรุงการทำงาน และมอบเครดิตให้เมื่อนำไปใช้งานได้จริง",
      "give the on-site team a chance to suggest better ways of working, and give them credit when an idea is put to use.",
    ),
  ],
];

const cases = (t: Say): Item[] => [
  [
    t("กรณีปกติ:", "Normal times:"),
    t(
      "เน้นการรักษามาตรฐานคุณภาพของงานและการวัดผลลัพธ์ให้ชัดเจน",
      "focus on keeping the quality of the work and measuring results clearly.",
    ),
  ],
  [
    t("กรณีเศรษฐกิจดี:", "A good economy:"),
    t(
      "เตรียมความพร้อมของกำลังคนสำรอง และรีบเจรจาล็อกราคากับผู้รับช่วงงาน (Subcontractors) ล่วงหน้า",
      "have extra staff ready, and agree on fixed prices with subcontractors early.",
    ),
  ],
  [
    t("กรณีงบประมาณถูกตัด:", "When budgets are cut:"),
    t(
      <>
        จัดเตรียมรูปแบบงานขนาดเล็กที่ใช้งบประมาณน้อย แต่ยังคงสามารถรักษาความสัมพันธ์อันดีกับลูกค้าไว้ได้{" "}
        <em>(ธุรกิจที่มีฐานรายได้จากหลากหลายกลุ่มลูกค้าจะสามารถผ่านช่วงเวลายากลำบากไปได้ดีกว่า)</em>
      </>,
      <>
        prepare small, low-budget formats that still keep a good relationship with customers.{" "}
        <em>(A business that earns from many groups of customers gets through hard times better.)</em>
      </>,
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    t(
      "ผู้จัดการออนไลน์, ทีเส็บกับทิศทางงานแสดงสินค้าไทยปี 2570",
      "MGR Online, TCEB and the direction of Thai trade shows in 2027 (in Thai)",
    ),
    "https://mgronline.com/business/detail/9690000121410",
  ],
  [
    t("ฐานเศรษฐกิจ, ซีเอ็มโอมองตลาดอีเวนต์ปี 2569", "Thansettakij, CMO’s view of the event market in 2026 (in Thai)"),
    "https://www.thansettakij.com/business/marketing/648364",
  ],
  [
    "TTR Weekly, TCEB pursues net-zero carbon targets",
    "https://www.ttrweekly.com/site/2026/01/tceb-pursues-net-zero-carbon-targets",
  ],
  [
    "Thailand NOW, CEA Forum 2026: From Cultural Capital to Creative IP Economy",
    "https://www.thailandnow.in.th/?p=18638",
  ],
];

export default function EventPlan2032({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const organizer = t("สำหรับฝั่งผู้จัดงาน (Organizer)", "For organisers");
  const brand = t("สำหรับฝั่งแบรนด์ผู้ว่าจ้าง (Brand)", "For brands that hire them");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>
        <p>
          {t(
            <>
              ระยะเวลา 5 ปี นานเพียงพอที่จะทำให้โครงสร้างของตลาดเปลี่ยนแปลงไปอย่างสิ้นเชิง
              แต่ก็สั้นพอที่การตัดสินใจในวันนี้จะส่งผลกระทบโดยตรงต่อความอยู่รอดในอนาคต ผู้จัดงานที่เริ่มต้นลงทุนในเรื่อง{" "}
              <strong>“คน ระบบ และชื่อเสียง”</strong> ตั้งแต่ปี 2570 ย่อมยืนอยู่ในจุดที่แตกต่างอย่างสิ้นเชิงกับผู้ที่ยังคงรับงานไปวันๆ
              เมื่อเดินทางมาถึงปี <strong>2575 (2032)</strong>
            </>,
            <>
              Five years is long enough to change the structure of a market completely, yet short enough for today’s
              decisions to affect directly who survives. By <strong>2032</strong>, organisers who begin investing in{" "}
              <strong>“people, systems and reputation”</strong> from 2027 will stand in a completely different place
              from those who still take work one day at a time.
            </>,
          )}
        </p>
        <p>
          {t(
            "สำหรับบทความส่งท้ายในชุดนี้ เราได้รวบรวมตัวเลขสำคัญของตลาดอีเวนต์ประเทศไทย ภาพรวมแนวโน้มที่จะเปลี่ยนแปลงไป พร้อมนำเสนอแผนปฏิบัติการรายปีที่สามารถนำไปปรับใช้ได้ทั้งฝั่งผู้จัดงาน (Organizer) และฝั่งแบรนด์ผู้ว่าจ้าง",
            "This last article in the series brings together key figures on the Thai event market and the trends ahead, with a year-by-year action plan for both organisers and the brands that hire them.",
          )}
        </p>
        <h2 id="part-2">{titles[1]}</h2>
        <p>
          {t(
            <>
              สำนักงานส่งเสริมการจัดประชุมและนิทรรศการ (ทีเส็บ / TCEB) รายงานว่าในปีงบประมาณ 2569 อุตสาหกรรมไมซ์ (MICE)
              ของไทยมีนักเดินทางเข้าร่วมรวม <strong>27.67 ล้านคน</strong> สร้างรายได้ <strong>156,860 ล้านบาท</strong> เติบโตขึ้น{" "}
              <strong>5.66%</strong> และตั้งเป้าหมายรายได้ในปี 2570 ไว้ที่ <strong>158,446 ล้านบาท</strong>{" "}
              โดยประเทศไทยยังคงครองอันดับ 1 ด้านพื้นที่ขายงานแสดงสินค้านานาชาติสูงสุดในอาเซียนต่อเนื่องเป็นปีที่ 4
            </>,
            <>
              The Thailand Convention and Exhibition Bureau (TCEB) reports that in fiscal year 2026, Thailand’s MICE
              industry had <strong>27.67 million</strong> travellers and earned <strong>156.86 billion baht</strong>, up{" "}
              <strong>5.66%</strong>. Its income target for 2027 is <strong>158.446 billion baht</strong>. Thailand also
              kept its number 1 place in ASEAN for international trade show space sold, for the 4th year in a row.
            </>,
          )}
        </p>
        <p>
          {t(
            <>
              อย่างไรก็ตาม ตลาดรับจัดงานอีเวนต์ทั่วไปกลับมีภาพรวมที่ท้าทายกว่ามาก โดยบริษัท <em>ซีเอ็มโอ จำกัด (มหาชน)</em>{" "}
              ประเมินว่าตลาดอีเวนต์ไทยที่ไม่รวมคอนเสิร์ตมีมูลค่าราว <strong>18,000 ล้านบาทต่อปี</strong> ท่ามกลางจำนวนคู่แข่งที่เพิ่มขึ้น
              ต้นทุนที่พุ่งสูงขึ้น และปัญหาการขาดแคลนบุคลากรที่มีทักษะรอบด้าน ทั้งความคิดสร้างสรรค์ เทคโนโลยี และการบริหารโครงการ
            </>,
            <>
              The general event market, however, is much more challenging. <em>CMO Public Company Limited</em> puts the
              Thai event market, not counting concerts, at around <strong>18 billion baht a year</strong>, with more
              competitors, fast-rising costs and a shortage of people with all-round skills in creative work, technology
              and project management.
            </>,
          )}
        </p>
        <h2 id="part-3">{titles[2]}</h2>
        <ul>{lines(changes(t))}</ul>
        <p>
          <em>
            {t(
              "(หมายเหตุ: ทั้ง 5 ข้อข้างต้นเป็นการประเมินของผู้เขียนจากแหล่งข้อมูลในชุดบทความนี้ ไม่ใช่ข้อเท็จจริงที่เกิดขึ้นแล้ว จึงควรนำกลับมาทบทวนใหม่อย่างสม่ำเสมอในทุกๆ ปี)",
              "(Note: all 5 points are the author’s own view, based on the sources in this series. They are not facts that have already happened, so they should be reviewed again every year.)",
            )}
          </em>
        </p>
        <h2 id="part-4">{titles[3]}</h2>
        <p>
          {t(
            "เพื่อให้ทั้งฝั่งผู้จัดงานและฝั่งแบรนด์สามารถวางแผนก้าวเดินไปพร้อมๆ กัน สามารถใช้กรอบแนวทางดังต่อไปนี้:",
            "To help organisers and brands plan and move forward together, use this framework:",
          )}
        </p>
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ช่วงปี", "Year")}</th>
              <th scope="col">{organizer}</th>
              <th scope="col">{brand}</th>
            </tr>
          </thead>
          <tbody>
            {plan(t).map((row) => (
              <tr key={row.year}>
                <th scope="row">{row.year}</th>
                <td data-l={organizer}>{row.organizer}</td>
                <td data-l={brand}>{row.brand}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2 id="part-5">{titles[4]}</h2>
        <p>
          {t(
            "อุปกรณ์อย่างจอ LED และเครื่องเสียงสามารถเช่าหามาใช้งานได้เสมอ แต่ผู้ควบคุมงานที่ใจเย็น โปรดิวเซอร์ที่คุมงบประมาณเป็น และหัวหน้าทีมที่สามารถบริหารจัดการพนักงานชั่วคราวได้ดีนั้น ไม่สามารถหาเช่าได้ง่ายๆ ผู้จัดงานจึงควรสร้างเส้นทางการเติบโตให้แก่ทีมหน้างาน ฝึกสอนการใช้ข้อมูลและ AI พร้อมทั้งจัดเก็บรายชื่อทีมงานที่มีคุณภาพไว้สำหรับเรียกใช้งานซ้ำ",
            "LED screens and sound systems can always be rented. A supervisor who stays calm, a producer who can control a budget and a team leader who manages temporary staff well cannot be rented so easily. Organisers should therefore give the on-site team a path to grow, teach them to use data and AI, and keep a list of good people to call again.",
          )}
        </p>
        <ol>{lines(people(t))}</ol>
        <h2 id="part-6">{titles[5]}</h2>
        <ul>{lines(cases(t))}</ul>
        <h2 id="part-7">{titles[6]}</h2>
        <p>
          {t(
            <>
              ตลาดอีเวนต์ของประเทศไทยมีข้อได้เปรียบทั้งในด้านขนาด สถานที่จัดงาน และเสน่ห์ทางวัฒนธรรม สิ่งที่จะแยก <strong>“ผู้นำ”</strong>{" "}
              ออกจาก <strong>“ผู้ตาม”</strong> เมื่อเดินทางมาถึงปี 2575 คือความสามารถในการพิสูจน์ผลลัพธ์ที่จับต้องได้ การดูแลบุคลากร
              และความสามารถในการสร้างสรรค์งานที่ผู้ร่วมงานอยากเดินทางกลับมาอีกครั้ง
            </>,
            <>
              Thailand’s event market has advantages in size, venues and cultural charm. By 2032, what will separate{" "}
              <strong>“leaders”</strong> from <strong>“followers”</strong> is the ability to prove results people can
              see, to look after their staff, and to create events that guests want to come back to.
            </>,
          )}
        </p>
        <p>
          {t(
            "องค์กรไม่จำเป็นต้องลงมือทำทุกข้อให้เสร็จสิ้นภายในปีแรก เพียงแค่เลือกเรื่องสำคัญ 1 เรื่องจากแผนปี 2570 มาทำให้เป็นมาตรฐาน แล้วค่อยๆ เพิ่มเติมทีละขั้นตอน เพราะการลงมือทำสิ่งเล็กๆ อย่างสม่ำเสมอตลอดระยะเวลา 5 ปี ย่อมสร้างผลลัพธ์ที่ยั่งยืนยิ่งกว่าการเปลี่ยนแปลงครั้งใหญ่เพียงครั้งเดียว",
            "You do not have to finish everything in the first year. Choose 1 important item from the 2027 plan, make it your standard, then add the rest step by step. Small things done regularly for 5 years bring more lasting results than one big change.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>{sources(references(t))}</ul>
        </div>
      </div>
    </Thai>
  );
}
