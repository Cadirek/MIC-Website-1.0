import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { plainLines, sources, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("การต้อนรับที่ดีสร้างผลลัพธ์ได้จริง แม้จะเป็นงานระยะสั้น", "A good welcome brings real results, even for short-term work"),
  t("6 ช่วงวงจรการทำงานที่ต้องมีผู้รับผิดชอบชัดเจน", "6 stages of the working cycle that need someone clearly responsible"),
  t("การสื่อสารที่สม่ำเสมอ สำคัญกว่าที่หลายองค์กรคิด", "Regular contact matters more than many companies think"),
  t("เปิดเส้นทางการเติบโตให้มองเห็นอนาคต", "Open a path to grow, so people can see a future"),
  t("4 ตัวเลขสำคัญที่ควรติดตามทุกเดือน", "4 key figures to follow every month"),
  t("บทสรุป", "Conclusion"),
];

const stages = (t: Say) => [
  {
    stage: t("1. ก่อนรับเข้าทำงาน", "1. Before hiring"),
    provider: t(
      "ชี้แจงลักษณะงาน รายได้ และเงื่อนไขตามความเป็นจริง",
      "Explain the work, the pay and the conditions as they really are",
    ),
    client: t("ให้รายละเอียดเนื้องานและพาดูพื้นที่หน้างาน", "Give details of the work and show people the site"),
  },
  {
    stage: t("2. ก่อนวันเริ่มงาน", "2. Before the first day"),
    provider: t(
      "จัดทำสัญญา แจ้งสถานที่ เวลานัดหมาย และเครื่องแต่งกาย",
      "Prepare the contract and tell people the place, the time and what to wear",
    ),
    client: t("เตรียมบัตรพนักงาน ระบบงาน อุปกรณ์ และพี่เลี้ยง", "Prepare staff cards, system access, equipment and a mentor"),
  },
  {
    stage: t("3. วันแรกของการทำงาน", "3. The first day at work"),
    provider: t("ส่งเจ้าหน้าที่ไปต้อนรับหน้างาน หรือโทรศัพท์ติดตาม", "Send someone to welcome them on site, or follow up by phone"),
    client: t("แนะนำทีมงาน กฎความปลอดภัย และจุดพักผ่อน", "Introduce the team, the safety rules and the rest area"),
  },
  {
    stage: t("4. ช่วง 30 วันแรก", "4. The first 30 days"),
    provider: t("โทรศัพท์สอบถามสารทุกข์สุกดิบในวันที่ 3, 7 และ 30", "Call to ask how things are going on days 3, 7 and 30"),
    client: t(
      "หัวหน้างานให้คำแนะนำและประเมินผลสัปดาห์ละครั้ง",
      "The supervisor gives advice and assesses the work once a week",
    ),
  },
  {
    stage: t("5. ระหว่างการจ้างงาน", "5. During employment"),
    provider: t("จ่ายเงินเดือนตรงเวลา รับเรื่องร้องเรียน และอบรมเพิ่มเติม", "Pay on time, take complaints and give more training"),
    client: t("มอบสิทธิประโยชน์อย่างเป็นธรรม และชื่นชมเมื่อทำผลงานได้ดี", "Give fair benefits, and praise good work"),
  },
  {
    stage: t("6. วันพ้นสภาพ/จบสัญญา", "6. Leaving or end of contract"),
    provider: t(
      "จ่ายเงินงวดสุดท้ายครบถ้วน ออกเอกสาร และเสนองานถัดไป",
      "Pay the last wages in full, issue documents and offer the next job",
    ),
    client: t(
      "เรียกเก็บอุปกรณ์ ปิดสิทธิ์การใช้งานระบบ และให้คำแนะนำ",
      "Collect equipment, close system access and give feedback",
    ),
  },
];

const figures = (t: Say) => [
  t(
    "จำนวนผู้สมัครที่ผ่านการสัมภาษณ์แล้ว แต่ไม่เดินทางมาเริ่มงานจริง (No-Show)",
    "The number of applicants who passed the interview but did not turn up to start work (no-shows)",
  ),
  t(
    <>
      อัตราการลาออกภายในช่วง <strong>30 วันแรก</strong> พร้อมระบุเหตุผล 3 อันดับแรก
    </>,
    <>
      The resignation rate in the <strong>first 30 days</strong>, with the top 3 reasons
    </>,
  ),
  t(
    "จำนวนเรื่องร้องเรียนเกี่ยวกับความผิดพลาดของเงินเดือน และระยะเวลาที่ใช้ในการแก้ไข",
    "The number of complaints about pay errors, and the time taken to fix them",
  ),
  t(
    "สัดส่วนของพนักงานที่ตัดสินใจกลับมาทำงานซ้ำ หรือได้งานต่อเนื่องหลังจบสัญญา",
    "The share of staff who decide to come back, or who get their next job straight after the contract ends",
  ),
];

const references = (t: Say): Source[] => [
  [
    t(
      "Smith และคณะ, Organizational Benefits of Onboarding Contingent Workers, Journal of Business and Psychology",
      "Smith et al., Organizational Benefits of Onboarding Contingent Workers, Journal of Business and Psychology",
    ),
    "https://digitalcommons.usf.edu/psy_facpub/2527",
  ],
  ["Bullhorn, GRID 2023 Talent Trends Report", "https://www.bullhorn.com/grid/grid-2023-talent-trends-report/"],
  [
    "World Employment Confederation, Industry Impact Report 2026",
    "https://wecglobal.org/publication-post/industry-impact-report-2026/",
  ],
];

export default function StaffLifecycle({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const provider = t("หน้าที่ของผู้ให้บริการ (Agency)", "The provider’s duties (agency)");
  const client = t("หน้าที่ของผู้ว่าจ้าง (Client)", "The hiring company’s duties (client)");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            "พนักงานจัดจ้าง (Outsource) จำนวนมากต้องเริ่มต้นทำงานวันแรกด้วยความสับสน โดยไม่ทราบว่าต้องไปรายงานตัวกับใคร หากมีข้อสงสัยเรื่องเงินเดือนต้องสอบถามที่ไหน และใครคือหัวหน้างานตัวจริง ความไม่ชัดเจนเล็กๆ น้อยๆ เหล่านี้เองที่เป็นสาเหตุหลักทำให้พนักงานลาออกตั้งแต่สัปดาห์แรกๆ และบีบให้ผู้ว่าจ้างต้องกลับไปเริ่มต้นกระบวนการหาคนใหม่ซ้ำอีก",
            "Many outsourced staff begin their first day confused. They do not know who to report to, where to ask about their pay or who their real supervisor is. These small uncertainties are a main reason why people resign in the first few weeks and force the hiring company to start looking for someone new all over again.",
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ดังนั้น การดูแลพนักงานจัดจ้างจึงไม่ควรจบลงเพียงแค่วันส่งตัวเข้าพื้นที่ ในบทความนี้ เราจะพาไปไล่เรียงดูทีละช่วงเวลาว่าทั้ง{" "}
              <strong>“ผู้ให้บริการ”</strong> และ <strong>“ผู้ว่าจ้าง”</strong> ควรแบ่งหน้าที่กันดูแลอย่างไร
              เพื่อให้พนักงานอยู่กับงานได้นานขึ้นและสร้างผลงานได้ดีขึ้น
            </>,
            <>
              Looking after outsourced staff should therefore not end on the day they are sent to the site. This article
              goes through each stage and shows how <strong>“the provider”</strong> and{" "}
              <strong>“the hiring company”</strong> should share the work, so that people stay longer and perform
              better.
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              งานวิจัยที่ตีพิมพ์ในวารสาร <em>Journal of Business and Psychology</em> ได้ทำการศึกษาพนักงานไม่ประจำ 2 กลุ่ม ได้แก่
              กลุ่มแรกจำนวน 121 คน และกลุ่มที่สองซึ่งเป็นพนักงานตามฤดูกาลจำนวน 378 คน (โดยติดตามผล 3 ช่วงเวลา) พบว่า{" "}
              <strong>
                การปฐมนิเทศที่ดีคือจุดเริ่มต้นสำคัญที่ทำให้พนักงานมีใจให้กับงาน ประเมินผลงานของตนเองดีขึ้น
                และตั้งใจที่จะกลับมาทำงานกับองค์กรเดิมอีกในอนาคต
              </strong>
            </>,
            <>
              Research published in the <em>Journal of Business and Psychology</em> studied 2 groups of non-permanent
              workers: 121 people in the first group and 378 seasonal workers in the second (followed at 3 points in
              time). It found that{" "}
              <strong>
                good onboarding is an important starting point: people feel more committed to the work, rate their own
                performance higher and intend to come back to the same company in the future
              </strong>
              .
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ผลลัพธ์นี้สวนทางกับความเชื่อเดิมๆ ที่ว่า <em>“จ้างระยะสั้นแล้วไม่จำเป็นต้องลงทุนดูแลคน”</em>{" "}
              โดยเฉพาะงานที่จำเป็นต้องจ้างคนซ้ำในทุกฤดูกาล การได้พนักงานคนเดิมที่รู้งานอยู่แล้วกลับมาช่วย
              จะช่วยประหยัดเวลาและต้นทุนในการสอนงานใหม่ไปได้มหาศาล
            </>,
            <>
              This goes against the old belief that <em>“short-term staff are not worth investing in”</em>. When you
              have to hire again every season, getting back the same people who already know the job saves a great deal
              of time and training cost.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้การดูแลพนักงานเป็นไปอย่างราบรื่นและไร้รอยต่อ ทั้งสองฝ่ายควรตกลงแบ่งบทบาทหน้าที่กันตั้งแต่ต้น ดังนี้:",
            "To make staff care smooth and seamless, both sides should agree on their roles from the start:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("ช่วงเวลา", "Stage")}</th>
              <th scope="col">{provider}</th>
              <th scope="col">{client}</th>
            </tr>
          </thead>
          <tbody>
            {stages(t).map((row) => (
              <tr key={row.stage}>
                <th scope="row">{row.stage}</th>
                <td data-l={provider}>{row.provider}</td>
                <td data-l={client}>{row.client}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-4">{titles[3]}</h2>{" "}
        <p>
          {t(
            <>
              ผลสำรวจจาก <em>Bullhorn</em> (ผู้พัฒนาซอฟต์แวร์สำหรับธุรกิจจัดหางาน) ซึ่งสอบถามพนักงานชั่วคราวกว่า 1,000 คนทั่วโลกในปี 2566
              พบว่า <strong>57% คิดที่จะย้ายไปทำงานประจำหากมีโอกาส</strong>{" "}
              และกลุ่มพนักงานที่ได้รับการติดต่อสื่อสารอย่างสม่ำเสมอมีแนวโน้มที่จะกลับมาทำงานร่วมกับบริษัทเดิมสูงกว่า
              โดยเฉพาะอย่างยิ่งเมื่อมีการเสนองานชิ้นใหม่ให้ก่อนที่งานเดิมจะจบลง
            </>,
            <>
              A survey by <em>Bullhorn</em> (which develops software for recruitment businesses) asked more than 1,000
              temporary workers around the world in 2023. It found that{" "}
              <strong>57% would think of moving to a permanent job if they had the chance</strong>. Workers who were
              contacted regularly were more likely to work with the same company again, especially when a new job was
              offered before the old one ended.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              <em>
                (หมายเหตุ: ตัวเลขชุดนี้มาจากต่างประเทศและจัดทำโดยผู้ขายระบบ จึงควรใช้เพื่อเป็นแนวทางในการปรับปรุง ไม่ใช่เป้าหมายตายตัว)
              </em>{" "}
              อย่างไรก็ตาม บทเรียนที่สามารถนำมาปรับใช้ในประเทศไทยได้ทันที คือการกำหนด <strong>“วันโทรศัพท์ติดตามผล”</strong> ไว้ในแผนงาน
              และเริ่มพูดคุยเรื่องโอกาสงานถัดไปอย่างน้อย 1 เดือนก่อนที่สัญญาจ้างปัจจุบันจะสิ้นสุดลง
            </>,
            <>
              <em>
                (Note: these figures come from other countries and from a company that sells such systems, so use them
                as a guide for improvement, not as a fixed target.)
              </em>{" "}
              Still, one lesson can be used in Thailand right away: put <strong>“follow-up call days”</strong> in the
              plan, and start talking about the next job at least 1 month before the current contract ends.
            </>,
          )}
        </p>{" "}
        <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            <>
              รายงานของ <em>สมาพันธ์การจ้างงานโลก (WEC)</em> ระบุว่า{" "}
              <strong>23% ของพนักงานที่บริษัทจัดหาแรงงานส่งไปทำงาน ได้รับข้อเสนอให้บรรจุเป็นพนักงานประจำ</strong> ดังนั้น
              องค์กรผู้ว่าจ้างที่มีเส้นทางการบรรจุลักษณะนี้อยู่แล้วควรสื่อสารเงื่อนไขให้ชัดเจนตั้งแต่แรก เช่น อายุงานขั้นต่ำ ระดับผลการประเมินที่ต้องทำได้
              และช่วงเวลาที่เปิดรับสมัคร
            </>,
            <>
              A report by the <em>World Employment Confederation (WEC)</em> says that{" "}
              <strong>23% of the workers placed by staffing companies were offered a permanent job</strong>. Hiring
              companies that already have such a path should explain the conditions clearly from the beginning, such as
              the minimum length of service, the assessment result needed and when applications open.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "ในกรณีที่องค์กรยังไม่สามารถบรรจุเป็นพนักงานประจำได้ ก็ยังคงสามารถเปิดทางเลือกอื่นเพื่อสร้างแรงจูงใจได้เช่นกัน อาทิ การเลื่อนตำแหน่งขึ้นเป็นหัวหน้าทีมของพนักงานจัดจ้าง การย้ายไปประจำสาขาที่เหมาะสมกว่า หรือการออกใบรับรองทักษะการทำงานเพื่อนำไปใช้ต่อยอดในสายอาชีพต่อไป",
            "If your company cannot offer permanent jobs yet, it can still open other choices that motivate people, such as promotion to leader of the outsourced team, a move to a branch that suits them better, or a certificate of their skills to use in the next step of their career.",
          )}
        </p>{" "}
        <h2 id="part-6">{titles[5]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้ทราบสัญญาณปัญหาได้ทันท่วงที ควรเก็บสถิติต่อไปนี้เป็นประจำทุกเดือน:",
            "To see warning signs in time, record these figures every month:",
          )}
        </p>{" "}
        <ul>{plainLines(figures(t))}</ul> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            "พนักงานจัดจ้างจะสามารถทำงานอยู่กับองค์กรได้ยาวนานก็ต่อเมื่อข้อมูลที่ได้รับก่อนเริ่มงานตรงกับความเป็นจริง วันแรกมีคนคอยให้การต้อนรับ ได้รับเงินเดือนถูกต้องตรงเวลา และมองเห็นชัดเจนว่าหากตั้งใจทำงานดีแล้วจะมีทางไปต่อ เรื่องเหล่านี้ไม่ได้ใช้งบประมาณมากมายแต่อย่างใด แต่จำเป็นต้องมีผู้รับผิดชอบดูแลอย่างต่อเนื่องในทุกช่วงเวลา",
            "Outsourced staff stay with a company for a long time only when what they were told before starting matches reality, someone welcomes them on the first day, their pay is correct and on time, and they can clearly see that good work leads somewhere. None of this needs a large budget, but it does need someone responsible at every stage.",
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ผู้ว่าจ้างและผู้ให้บริการควรร่วมกันตกลงตารางการดูแลพนักงานให้เรียบร้อยก่อนจะส่งคนชุดแรกเข้าพื้นที่ และใช้ตัวเลขสถิติใน{" "}
              <strong>“ช่วง 30 วันแรก”</strong> เป็นสัญญาณเตือนภัยสำคัญ เพราะปัญหาส่วนใหญ่มักเริ่มต้นแสดงให้เห็นตั้งแต่ช่วงเวลานี้
            </>,
            <>
              The hiring company and the provider should agree on a schedule for looking after staff before the first
              group is sent to the site. Use the figures from <strong>“the first 30 days”</strong> as an important
              warning signal, because most problems start to show in this period.
            </>,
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
