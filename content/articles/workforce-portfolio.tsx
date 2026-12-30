import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, plainLines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t(
    "ทำไมองค์กรยุคใหม่จึงต้องคิดเรื่องกำลังคนแบบ “พอร์ต”",
    "Why modern companies need to think of the workforce as a “portfolio”",
  ),
  t("4 กลุ่มหลักในพอร์ตกำลังคน", "4 main groups in a workforce portfolio"),
  t("5 คำถามสำหรับแยกงานลงแต่ละกลุ่มในพอร์ต", "5 questions for placing work in each group of the portfolio"),
  t(
    "ตัวอย่างสมมติ: การจัดพอร์ตกำลังคนของร้านค้าปลีก 20 สาขา",
    "An invented example: the workforce portfolio of a retailer with 20 branches",
  ),
  t("4 ข้อผิดพลาดที่องค์กรควรหลีกเลี่ยง", "4 mistakes to avoid"),
  t("บทสรุป", "Conclusion"),
];

const groups = (t: Say) => [
  {
    group: t("1. พนักงานประจำ", "1. Permanent employees"),
    fits: t(
      "งานหลัก งานที่ถือความลับ และงานที่ต้องสะสมความรู้ระยะยาว",
      "Core work, confidential work and work that builds up knowledge over the long term",
    ),
    watch: t("มีต้นทุนคงที่สูง และปรับลดจำนวนได้ช้า", "High fixed costs, and slow to reduce in number"),
  },
  {
    group: t("2. พนักงานจัดจ้าง (Outsource)", "2. Outsourced staff"),
    fits: t(
      "งานที่มีมาตรฐานชัดเจน มีหลายสาขา หรือปริมาณงานขึ้นลงตามฤดูกาล",
      "Work with clear standards, many branches or volumes that rise and fall with the season",
    ),
    watch: t("ต้องดูแลสิทธิให้เป็นธรรมและสอนงานเท่าเทียมกัน", "Must receive fair rights and the same job training"),
  },
  {
    group: t("3. งานโครงการ (Project-based)", "3. Project-based work"),
    fits: t(
      "งานที่มีวันเริ่มต้น-สิ้นสุดชัดเจน และวัดผลจากงานส่งมอบ",
      "Work with clear start and end dates that is measured by what is delivered",
    ),
    watch: t("ต้องระบุขอบเขตงานให้ชัด มิฉะนั้นค่าใช้จ่ายจะบานปลาย", "The scope must be clear, or costs will grow out of control"),
  },
  {
    group: t("4. ระบบอัตโนมัติ (Automation)", "4. Automation"),
    fits: t(
      "งานที่ต้องทำซ้ำๆ มีข้อมูลครบถ้วน และตรวจสอบผลลัพธ์ได้",
      "Repeated work with complete data and results that can be checked",
    ),
    watch: t("ต้องมีคนคอยดูแลข้อยกเว้นและความถูกต้องเสมอ", "People must always look after exceptions and accuracy"),
  },
];

const questions = (t: Say) => [
  t(
    <>
      งานนี้เป็นเหตุผลหลักที่ลูกค้าเลือกใช้บริการเราหรือไม่ <em>(หากใช่ ควรเก็บแกนหลักนี้ไว้ในองค์กร)</em>
    </>,
    <>
      Is this work the main reason customers choose us? <em>(If so, keep this core inside the company.)</em>
    </>,
  ),
  t(
    <>
      ปริมาณงานในเดือนที่สูงสุดแตกต่างจากเดือนที่ต่ำสุดมากน้อยเพียงใด <em>(ยิ่งต่างมาก ยิ่งต้องการความยืดหยุ่น)</em>
    </>,
    <>
      How different is the amount of work in the busiest month from the quietest month?{" "}
      <em>(The bigger the difference, the more flexibility you need.)</em>
    </>,
  ),
  t(
    "ต้องใช้เวลากี่วันในการสอนคนใหม่ให้สามารถทำงานได้ตามมาตรฐาน",
    "How many days does it take to teach a new person to work to standard?",
  ),
  t(
    "งานนี้เกี่ยวข้องกับข้อมูลส่วนบุคคล เงินสด หรือความปลอดภัยในระดับใด",
    "How far does this work involve personal data, cash or safety?",
  ),
  t(
    "มีขั้นตอนใดบ้างที่ทำเหมือนเดิมทุกครั้งจนสามารถให้ระบบทำงานแทนได้",
    "Which steps are the same every time, so that a system could do them instead?",
  ),
];

const mix = (t: Say): Item[] => [
  [
    t("พนักงานประจำ 140 คน:", "140 permanent employees:"),
    t("ดูแลงานหลักและรับหน้าที่เป็นหัวหน้ากะประจำสาขา", "look after the core work and act as shift leaders in each branch."),
  ],
  [
    t("พนักงานจัดจ้างตลอดปี 60 คน:", "60 outsourced staff all year:"),
    t("ประจำในสาขาที่มีอัตราการเข้า-ออกของพนักงานสูง", "work in branches where many staff come and go."),
  ],
  [
    t("พนักงานจัดจ้างตามฤดูกาล 80 คน:", "80 seasonal outsourced staff:"),
    t("เสริมทัพเฉพาะช่วง 3 เดือนปลายปีที่ยอดขายพุ่งสูง", "join only for the last 3 months of the year, when sales jump."),
  ],
  [
    t("ระบบอัตโนมัติ:", "Automation:"),
    t("นำระบบนับสต๊อกเข้ามาช่วยลดภาระงานซ้ำตอนปิดร้าน", "a stock-counting system cuts repeated work at closing time."),
  ],
];

const mistakes = (t: Say) => [
  t(
    <>
      นำพนักงานจัดจ้างมาใช้เพื่อกดค่าจ้างหรือลดสวัสดิการ ทั้งที่ทำงานในลักษณะเดียวกับพนักงานประจำ ซึ่งมีความเสี่ยงขัดต่อ{" "}
      <strong>มาตรา 11/1</strong> ของพระราชบัญญัติคุ้มครองแรงงาน
    </>,
    <>
      Using outsourced staff to push down pay or cut benefits when they do the same kind of work as permanent employees,
      which risks breaking <strong>Section 11/1</strong> of the Labour Protection Act.
    </>,
  ),
  t(
    "ปล่อยให้แต่ละแผนกต่างคนต่างจ้างเองจนไม่มีใครในองค์กรทราบจำนวนกำลังคนทั้งหมด",
    "Letting each department hire on its own until nobody in the company knows the total workforce.",
  ),
  t(
    <>
      มองว่าพนักงานจัดจ้างเป็น “คนนอก” ทั้งที่รายงานของ <em>สมาพันธ์การจ้างงานโลก (WEC)</em> ระบุว่า <strong>86%</strong>{" "}
      ของงานที่บริษัทจัดหาแรงงานส่งคนไปนั้นเป็นงานเต็มเวลา
    </>,
    <>
      Seeing outsourced staff as “outsiders”, when a report by the <em>World Employment Confederation (WEC)</em> says
      that <strong>86%</strong> of the assignments that staffing companies fill are full-time.
    </>,
  ),
  t(
    "นำระบบอัตโนมัติเข้ามาแทนที่คนโดยไม่ได้วางแผนการโยกย้ายตำแหน่งงานหรือการฝึกอบรมทักษะใหม่ (Reskill)",
    "Replacing people with automation without a plan to move them to other jobs or to train them in new skills (reskilling).",
  ),
];

const references = (t: Say): Source[] => [
  [
    "KellyOCG, Why one size does not fit all in workforce strategies",
    "https://www.kellyocg.com/insights/one-size-does-not-fit-all-new-realities-reshape-how-companies-develop-workforce-strategies/",
  ],
  [
    t("KPMG, Rewriting the outsourcing playbook (2568)", "KPMG, Rewriting the outsourcing playbook (2025)"),
    "https://kpmg.com/us/en/articles/2025/rewriting-outsourcing-playbook-ai-automation-platforms.html",
  ],
  [
    "Deloitte, Global Outsourcing Survey 2024",
    "https://www.deloitte.com/global/en/issues/work/global-outsourcing-survey.html",
  ],
  [
    "World Employment Confederation, Industry Impact Report 2026",
    "https://wecglobal.org/publication-post/industry-impact-report-2026/",
  ],
];

export default function WorkforcePortfolio({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const fits = t("เหมาะกับงานแบบใด", "Work that suits it");
  const watch = t("ข้อควรระวังสำคัญ", "Main points to watch");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              หลายองค์กรยังคงวางแผนกำลังคนด้วยคำถามเดิมๆ เพียงข้อเดียวว่า <em>“จะรับพนักงานประจำหรือจะใช้ Outsource ดี”</em>{" "}
              ทั้งที่ในความเป็นจริง งานภายในบริษัทเดียวกันมีความแตกต่างกันอย่างมาก บางงานต้องอาศัยคนเดิมทำต่อเนื่องหลายปี
              บางงานหนักเฉพาะช่วงเทศกาล บางงานมีขอบเขตจบเป็นโครงการ และบางงานระบบอัตโนมัติสามารถทำแทนได้แล้ว
            </>,
            <>
              Many companies still plan their workforce with the same single question:{" "}
              <em>“Should we hire permanent staff or outsource?”</em> In reality, the work inside one company varies a
              great deal. Some jobs need the same person for many years, some are heavy only in festival seasons, some
              end when a project ends, and some can already be done by automation.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              แนวคิดที่ผู้บริหารฝ่ายทรัพยากรบุคคล (HR) และฝ่ายจัดซื้อพูดถึงมากขึ้นในปัจจุบัน คือการ{" "}
              <strong>“บริหารกำลังคนเหมือนพอร์ตการลงทุน”</strong> โดยกระจายรูปแบบการจ้างงานให้เหมาะสมกับลักษณะงานจริง
              และปรับเปลี่ยนสัดส่วนเมื่อสถานการณ์ทางธุรกิจเปลี่ยนแปลงไป ในบทความนี้
              เราจะพาไปดูแนวทางการจัดพอร์ตกำลังคนที่บริษัทขนาดกลางสามารถนำไปปฏิบัติได้จริง
            </>,
            <>
              An idea that HR and procurement executives now talk about more is to{" "}
              <strong>“manage the workforce like an investment portfolio”</strong>: spread the types of employment to
              suit the real nature of the work, and change the proportions when the business situation changes. This
              article looks at how a medium-sized company can put a workforce portfolio into practice.
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              <em>KellyOCG</em> ได้สรุปประเด็นจากวงสนทนาของผู้บริหารในสิงคโปร์และสตอกโฮล์มว่า
              องค์กรที่มีความคล่องตัวสูงไม่มีส่วนผสมของแรงงานแบบตายตัวอีกต่อไป แต่เลือกใช้ทั้งพนักงานประจำ พนักงานชั่วคราว ฟรีแลนซ์
              งานจ้างเหมาบริการ และระบบอัตโนมัติ โดยพิจารณาจากทักษะ คุณภาพ ความเร็ว และต้นทุนเป็นหลัก
            </>,
            <>
              <em>KellyOCG</em> summed up talks among executives in Singapore and Stockholm: highly agile companies no
              longer have a fixed mix of labour. They use permanent employees, temporary staff, freelancers, contracted
              services and automation, choosing mainly by skills, quality, speed and cost.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ตัวเลขจากหลายแหล่งชี้ให้เห็นว่าส่วนผสมกำลังคนนี้กำลังขยับตัวครั้งใหญ่ โดย <em>KPMG</em> อ้างอิงผลสำรวจที่ทำร่วมกับ <em>HFS</em>{" "}
              เมื่อกลางปี 2568 ว่า <strong>ภายในเวลา 2 ปี งานจ้างภายนอกที่ใช้แรงงานคนเป็นหลักจะลดลงจาก 55% เหลือ 37%</strong>{" "}
              ของการส่งมอบบริการ ในขณะที่งานที่ใช้ซอฟต์แวร์เป็นหลักจะเพิ่มขึ้นจาก <strong>14% เป็น 30%</strong>
            </>,
            <>
              Figures from several sources show that this mix is making a big shift. <em>KPMG</em> cites a survey it did
              with <em>HFS</em> in mid-2025:{" "}
              <strong>within 2 years, outsourcing that relies mainly on people will fall from 55% to 37%</strong> of
              service delivery, while work that relies mainly on software will rise from <strong>14% to 30%</strong>.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              อย่างไรก็ตาม การขยับตัวไม่ได้เกิดขึ้นเพียงทิศทางเดียว ผลสำรวจผู้บริหารกว่า 500 คนของ <em>Deloitte</em> พบว่า{" "}
              <strong>70% เคยดึงงานบางส่วนกลับมาทำเอง (Insourcing)</strong> ในช่วง 5 ปีที่ผ่านมา แต่ในเวลาเดียวกัน{" "}
              <strong>80% ก็ยังคงหรือเพิ่มงบประมาณการจ้างภายนอก</strong> สิ่งนี้สะท้อนว่าองค์กรยุคใหม่เลือกพิจารณาทีละเนื้องาน
              ไม่ได้เทใจเลือกข้างใดข้างหนึ่งทั้งหมด
            </>,
            <>
              However, the shift does not go in only one direction. <em>Deloitte</em>’s survey of more than 500
              executives found that <strong>70% had brought some work back in-house (insourcing)</strong> over the past
              5 years, but at the same time <strong>80% are keeping or raising their outsourcing budget</strong>. This
              shows that modern companies decide one piece of work at a time, and do not put everything on one side.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้เห็นภาพรวมการผสมผสานที่ลงตัว องค์กรสามารถแบ่งบทบาทของแต่ละกลุ่มได้ดังนี้:",
            "To see what a good mix looks like, a company can divide the role of each group like this:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("กลุ่มกำลังคน", "Workforce group")}</th>
              <th scope="col">{fits}</th>
              <th scope="col">{watch}</th>
            </tr>
          </thead>
          <tbody>
            {groups(t).map((row) => (
              <tr key={row.group}>
                <th scope="row">{row.group}</th>
                <td data-l={fits}>{row.fits}</td>
                <td data-l={watch}>{row.watch}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-4">{titles[3]}</h2> <ol>{plainLines(questions(t))}</ol> <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            <>
              สมมติว่าบริษัทต้องใช้พนักงานหน้าร้านในช่วงปกติ <strong>200 คน</strong> และต้องเพิ่มเป็น <strong>280 คน</strong> ในช่วง 3
              เดือนปลายปี หากรับพนักงานประจำทั้งหมด 280 คน องค์กรจะต้องแบกรับกำลังคนส่วนเกินถึง 80 คนอยู่ถึง 9 เดือน
              แต่หากรับประจำไว้เพียงพอดีช่วงปกติแล้วค่อยออกไปหาคนเพิ่มเองทุกปลายปี ก็จะมีความเสี่ยงที่จะหาคนไม่ทันเวลา
            </>,
            <>
              Suppose a company needs <strong>200 people</strong> in its stores in normal months and must go up to{" "}
              <strong>280 people</strong> in the last 3 months of the year. If it hires all 280 as permanent employees,
              it carries 80 extra people for 9 months. But if it hires permanently only for the normal level and looks
              for more people by itself at the end of every year, it risks not finding them in time.
            </>,
          )}
        </p>{" "}
        <p>{t("พอร์ตกำลังคนที่สมดุลสำหรับกรณีนี้ อาจจัดสรรได้เป็น:", "A balanced portfolio for this case could be:")}</p>{" "}
        <ul>{lines(mix(t))}</ul>{" "}
        <p>
          {t(
            <>
              จากนั้นองค์กรจึงนำตัวเลขยอดขายจริงมาทบทวนสัดส่วนพอร์ตทุกๆ 6 เดือน <em>(หมายเหตุ: ตัวเลขชุดนี้จัดทำขึ้นเพื่อแสดงวิธีคิดเท่านั้น)</em>
            </>,
            <>
              The company then uses real sales figures to review the proportions of the portfolio every 6 months.{" "}
              <em>(Note: these figures are made up only to show the way of thinking.)</em>
            </>,
          )}
        </p>{" "}
        <h2 id="part-6">{titles[5]}</h2> <ul>{plainLines(mistakes(t))}</ul> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            "การจัดพอร์ตกำลังคนช่วยให้องค์กรเลิกตัดสินใจแบบสุดทาง แต่หันมาเลือกรูปแบบการจ้างงานให้สอดคล้องกับลักษณะงานจริงมากขึ้น โดยให้พนักงานประจำดูแลแกนหลักของธุรกิจ พนักงานจัดจ้างช่วยสร้างความยืดหยุ่น งานโครงการเข้ามาเติมทักษะเฉพาะทาง และระบบอัตโนมัติช่วยลดภาระงานที่ซ้ำซาก",
            "A workforce portfolio helps a company stop making all-or-nothing decisions and choose types of employment that match the real work. Permanent employees look after the core of the business, outsourced staff add flexibility, project work brings in special skills, and automation cuts repeated work.",
          )}
        </p>{" "}
        <p>
          {t(
            "จุดเริ่มต้นที่ดีที่สุดคือการทำรายการงานทั้งหมดในองค์กร ตอบคำถามทั้ง 5 ข้อให้ครบถ้วน รวบรวมข้อมูลคนทุกประเภทไว้ในฐานข้อมูลเดียวกัน แล้วหมั่นกลับมาทบทวนทุกๆ ครึ่งปี เพราะพอร์ตกำลังคนที่ลงตัวเมื่อปีที่แล้ว อาจไม่เหมาะกับความท้าทายในปีหน้าอีกต่อไป",
            "The best place to start is to list all the work in the company, answer all 5 questions, and put data about every type of worker in one database. Then review it every half year, because a workforce portfolio that worked well last year may no longer suit next year’s challenges.",
          )}
        </p>
        <div className="src">
          {t("อ้างอิง", "References")}
          <ul>
            {sources(references(t))}
            <li>
              {t(
                "พระราชบัญญัติคุ้มครองแรงงาน พ.ศ. 2541 และที่แก้ไขเพิ่มเติม",
                "Labour Protection Act B.E. 2541 (1998), Thailand, and its amendments",
              )}
            </li>
          </ul>
        </div>
      </div>
    </Thai>
  );
}
