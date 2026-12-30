import { say, type Lang, type Say } from "@/lib/lang";
import { Thai } from "@/lib/thai";
import { lines, sources, type Item, type Source } from "./labelled";

/* Section titles for the contents list. Heading number n has id="part-n". */
export const headings = (t: Say) => [
  t("บทนำ", "Introduction"),
  t("ขาดคนในบางสายงาน แต่กลับล้นในบางตำแหน่ง", "Short of people in some fields, too many in others"),
  t("อายุคือกำแพงที่องค์กรสร้างขึ้นมาเอง", "Age is a wall that companies build themselves"),
  t("แหล่งกำลังคน 5 กลุ่มที่องค์กรควรเปิดรับ และสิ่งที่ต้องปรับ", "5 groups your company should welcome, and what to change"),
  t("สิทธิประโยชน์ทางภาษีเมื่อจ้างผู้สูงอายุ", "Tax benefits when you hire older people"),
  t("4 ขั้นตอนการปรับงานก่อนปรับประกาศรับสมัคร", "4 steps to change the work before you change the advertisement"),
  t("บทสรุป", "Conclusion"),
];

const demand = (t: Say): Item[] => [
  [
    t("กลุ่มที่ความต้องการพุ่งสูง:", "Groups in high demand:"),
    t(
      <>
        งานขนส่งและคลังสินค้าเพิ่มขึ้น <strong>9–17%</strong> และงานช่างเทคนิคเพิ่มขึ้นถึง <strong>26–41%</strong>
      </>,
      <>
        transport and warehouse jobs rose <strong>9–17%</strong>, and technician jobs rose as much as{" "}
        <strong>26–41%</strong>.
      </>,
    ),
  ],
  [
    t("กลุ่มที่ความต้องการลดลง:", "Groups in lower demand:"),
    t(
      <>
        งานพนักงานแนะนำสินค้าในร้านลดลง <strong>55%</strong> และงานแคชเชียร์กับพนักงานเคาน์เตอร์ลดลง <strong>47%</strong>
      </>,
      <>
        in-store product promoter jobs fell <strong>55%</strong>, and cashier and counter staff jobs fell{" "}
        <strong>47%</strong>.
      </>,
    ),
  ],
];

const groups = (t: Say) => [
  {
    group: t("1. อายุ 45 ปีขึ้นไป", "1. People aged 45 and over"),
    work: t("บริการลูกค้า ตรวจงาน และสอนงาน", "Customer service, inspection and training others"),
    change: t("ตัดเกณฑ์อายุออก แล้วใช้แบบทดสอบงานจริงแทน", "Remove age limits and use a real work test instead"),
  },
  {
    group: t("2. ผู้เกษียณอายุ", "2. Retired people"),
    work: t("งานเบาบางช่วงเวลา และให้คำแนะนำ", "Light part-time work and giving advice"),
    change: t("จัดกะการทำงานสั้นๆ มีจุดนั่งพัก และใช้ตัวหนังสือใหญ่", "Arrange short shifts, places to sit and larger print"),
  },
  {
    group: t("3. ผู้ปกครองเด็กเล็ก", "3. Parents of small children"),
    work: t("งานเอกสาร และงานหน้าร้านช่วงกลางวัน", "Paperwork and in-store work in the middle of the day"),
    change: t(
      "จัดกะให้ตรงเวลาเรียน และแจ้งตารางงานล่วงหน้า",
      "Match shifts to school hours and give the schedule in advance",
    ),
  },
  {
    group: t("4. คนย้ายสายงาน", "4. People changing careers"),
    work: t("คลังสินค้า ศูนย์บริการ และธุรการ", "Warehouses, service centres and administration"),
    change: t("จัดสอนงานเข้มข้น 1–2 สัปดาห์ พร้อมมีพี่เลี้ยงดูแล", "Give 1–2 weeks of intensive training, with a mentor"),
  },
  {
    group: t("5. แรงงานต่างชาติ", "5. Foreign workers"),
    work: t("งานที่กฎหมายอนุญาตและขาดแคลนคน", "Work that the law allows and that is short of people"),
    change: t(
      "จัดการเอกสารครบถ้วน มีล่าม และคู่มือหลายภาษา",
      "Complete the documents, and provide an interpreter and manuals in several languages",
    ),
  },
];

const steps = (t: Say): Item[] => [
  [
    t("แยกงานย่อย:", "Break the job into tasks:"),
    t(
      "แตกงานใน 1 ตำแหน่งออกเป็นงานย่อยๆ เพื่อดูว่างานใดต้องใช้แรงงานมาก หรือใช้เวลาเฉพาะบางช่วง",
      "divide 1 position into smaller tasks, to see which ones need a lot of physical effort or only take place at certain times.",
    ),
  ],
  [
    t("ใช้อุปกรณ์ทุ่นแรง:", "Use equipment that saves effort:"),
    t(
      "นำเครื่องมือเข้ามาช่วย เช่น รถเข็น โต๊ะปรับระดับ หรือเครื่องสแกนบาร์โค้ด เพื่อเปิดโอกาสให้คนหลากหลายวัยทำงานได้",
      "bring in tools such as trolleys, height-adjustable tables or barcode scanners, so that people of many ages can do the work.",
    ),
  ],
  [
    t("เปลี่ยนข้อความในประกาศ:", "Change the wording of the advertisement:"),
    t(
      <>
        ลบข้อจำกัดเรื่องอายุและวุฒิการศึกษาออก แล้วเขียนระบุเป็น <strong>“สิ่งที่ต้องทำได้จริง”</strong> แทน
      </>,
      <>
        remove limits on age and education, and write <strong>“what the person must really be able to do”</strong>{" "}
        instead.
      </>,
    ),
  ],
  [
    t("ทดลองนำร่อง:", "Run a pilot:"),
    t(
      "ทดลองเปิดรับใน 1 สาขาเป็นเวลา 3 เดือน แล้วนำตัวเลขอัตราการอยู่ครบ การขาดงาน และความพึงพอใจของลูกค้ามาเปรียบเทียบ",
      "open the job at 1 branch for 3 months, then compare how many people stay, absence and customer satisfaction.",
    ),
  ],
];

const references = (t: Say): Source[] => [
  [
    t(
      "PPTV, กกร. ยื่นหนังสือขอแก้ปัญหาขาดแคลนแรงงาน",
      "PPTV, JSCCIB submits a letter asking for action on the labour shortage (in Thai)",
    ),
    "https://www.pptvhd36.com/wealth/economic/276234",
  ],
  [
    "The Nation, Thailand’s skills mismatch deepens as AI reshapes job market ahead of 2027",
    "https://www.nationthailand.com/business/economy/40073893",
  ],
  [
    t(
      "Policy Watch Thai PBS, ผลวิจัยแรงงานไทยทยอยออกจากระบบเมื่ออายุมากขึ้น",
      "Policy Watch Thai PBS, Research finds Thai workers gradually leave the formal system as they get older (in Thai)",
    ),
    "https://policywatch.thaipbs.or.th/article/economy-321",
  ],
  [
    t(
      "กรุงเทพธุรกิจ, ภาคธุรกิจกับการจ้างงานผู้สูงอายุ",
      "Krungthep Turakij, Businesses and the employment of older people (in Thai)",
    ),
    "https://www.bangkokbiznews.com/business/economic/1175846",
  ],
  [
    t("โพสต์ทูเดย์, สิทธิภาษีจากการจ้างผู้สูงอายุ", "Post Today, Tax benefits from hiring older people (in Thai)"),
    "https://www.posttoday.com/blogs/columnist/748365",
  ],
];

export default function NewTalentPools({ lang }: { lang: Lang }) {
  const t = say(lang);
  const titles = headings(t);
  const work = t("ลักษณะงานที่เหมาะสม", "Suitable work");
  const change = t("สิ่งที่องค์กรจำเป็นต้องปรับ", "What your company needs to change");
  return (
    <Thai>
      <div className="prose">
        <h2 id="part-1">{titles[0]}</h2>{" "}
        <p>
          {t(
            <>
              ผู้ประกอบการจำนวนมากกำลังบ่นเป็นเสียงเดียวกันว่า <em>“หาคนทำงานไม่ได้”</em> ในขณะที่ข่าวเศรษฐกิจก็รายงานว่า{" "}
              <em>“จำนวนคนว่างงานเพิ่มขึ้น”</em> ความย้อนแย้งทั้งสองเรื่องนี้เกิดขึ้นพร้อมกันได้จริง
              เพราะคนที่ว่างงานกับตำแหน่งงานที่เปิดรับนั้นไม่ตรงกัน ทั้งในด้านทักษะ พื้นที่ทำงาน ช่วงเวลา และ <strong>“ข้อจำกัดเรื่องอายุ”</strong>{" "}
              ที่นายจ้างเป็นผู้กำหนดขึ้นเอง
            </>,
            <>
              Many businesses are complaining with one voice that they <em>“cannot find people to work”</em>, while the
              economic news reports that <em>“the number of unemployed people is rising”</em>. Both can be true at the
              same time, because the people who are out of work do not match the jobs on offer: in skills, workplace,
              working hours and the <strong>“age limits”</strong> that employers set themselves.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในบทความนี้ เราจะพาไปดูตัวเลขสถานการณ์ตลาดแรงงานล่าสุดของประเทศไทย พร้อมนำเสนอ <strong>“แหล่งคน 5 กลุ่ม”</strong>{" "}
              ที่องค์กรมักมองข้าม และแนวทางการปรับลักษณะงานให้คนกลุ่มนั้นสามารถเข้ามาทำงานได้อย่างเต็มประสิทธิภาพ
              เพราะการเปิดรับสมัครเพียงอย่างเดียวโดยไม่ปรับรูปแบบงานมักไม่ได้ผลลัพธ์ตามต้องการ
            </>,
            <>
              This article looks at the latest figures on the Thai labour market, presents{" "}
              <strong>“5 groups of people”</strong> that companies often overlook, and explains how to adjust jobs so
              that these people can work at their best. Simply opening applications without changing the work rarely
              brings the results you want.
            </>,
          )}
        </p>{" "}
        <h2 id="part-2">{titles[1]}</h2>{" "}
        <p>
          {t(
            <>
              คณะกรรมการร่วมภาคเอกชน 3 สถาบัน (กกร.) ประเมินว่าประเทศไทยกำลังเผชิญภาวะขาดแคลนแรงงานอย่างเข้มข้นมากกว่า{" "}
              <strong>500,000 คน</strong> ซึ่งส่งผลกระทบโดยตรงต่อภาคอุตสาหกรรม ก่อสร้าง เกษตร ท่องเที่ยว และบริการ ในขณะที่อีกด้านหนึ่ง
              ข้อมูลไตรมาส 3 ปี 2569 กลับพบว่ามีผู้ว่างงานราว <strong>430,000 คน</strong> หรือคิดเป็น <strong>1.02%</strong>
            </>,
            <>
              The Joint Standing Committee on Commerce, Industry and Banking (JSCCIB) estimates that Thailand faces a
              severe shortage of more than <strong>500,000 workers</strong>, which directly affects industry,
              construction, farming, tourism and services. On the other side, figures for the third quarter of 2026 show
              about <strong>430,000 unemployed people</strong>, or <strong>1.02%</strong>.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ความแตกต่างนี้ยิ่งเห็นได้ชัดเจนขึ้นจากข้อมูลประกาศรับสมัครงานของ <em>JOBBKK</em> ในช่วง 9 เดือนแรกของปี 2569
              เมื่อเทียบกับปีก่อนหน้า:
            </>,
            <>
              The difference is even clearer in <em>JOBBKK</em> data on job advertisements for the first 9 months of
              2026, compared with the year before:
            </>,
          )}
        </p>{" "}
        <ul>{lines(demand(t))}</ul>{" "}
        <p>
          {t(
            <>
              ดังนั้น พนักงานที่เคยทำงานหน้าร้านจึงถือเป็น <strong>“แหล่งกำลังคนสำคัญ”</strong> ที่สามารถขยับมาเติมเต็มในงานบริการลูกค้า
              งานคลังสินค้า หรือธุรการประจำสาขาได้ หากองค์กรจัดให้มีการสอนงานระยะสั้นและวางเส้นทางเติบโตให้ชัดเจน
            </>,
            <>
              So people who used to work in stores are an <strong>“important source of people”</strong> who can move
              into customer service, warehouse work or branch administration, if the company provides short training and
              lays out a clear path for growth.
            </>,
          )}
        </p>{" "}
        <h2 id="part-3">{titles[2]}</h2>{" "}
        <p>
          {t(
            <>
              สถาบันวิจัยเศรษฐกิจป๋วย อึ๊งภากรณ์ พบว่าแรงงานไทยถึง <strong>65%</strong> อยู่ในภาคแรงงานนอกระบบ
              โดยผู้คนเริ่มทยอยออกจากงานในระบบตั้งแต่อายุ 30 ปี แต่ประกาศรับสมัครงานส่วนใหญ่ในตลาดกลับยังคงระบุต้องการคนอายุต่ำกว่า 35 ปี
              ส่งผลให้องค์กรที่ยังยึดติดกับเกณฑ์อายุในประกาศงานกำลัง <strong>“ตัดผู้สมัครที่มีศักยภาพจำนวนมากออกไปตั้งแต่ก้าวแรก”</strong>
            </>,
            <>
              The Puey Ungphakorn Institute for Economic Research found that as many as <strong>65%</strong> of Thai
              workers are in the informal sector, and that people start to leave formal jobs from the age of 30. Yet
              most job advertisements still ask for people under 35. Companies that hold on to age limits in their
              advertisements are therefore{" "}
              <strong>“cutting out a large number of capable applicants at the very first step”</strong>.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            <>
              ในประเทศไทยมีตัวอย่างองค์กรที่ทำเรื่องนี้ได้สำเร็จแล้ว เช่น โครงการ <strong>Café Amazon for Chance</strong>{" "}
              ที่มีสาขาซึ่งดำเนินการโดยผู้สูงวัยถึง <strong>372 จาก 400 สาขา</strong> (ณ เดือนมีนาคม 2568) ขณะที่ <em>แม็คโคร</em> และ{" "}
              <em>โลตัส</em> ก็เปิดรับผู้ที่มีอายุ 60 ปีขึ้นไปเข้ามาดูแลงานจัดเรียงสินค้า ชั่งน้ำหนัก และบริการลูกค้า
              โดยจัดตารางเวลาทำงานให้มีความยืดหยุ่น
            </>,
            <>
              Some organisations in Thailand have already done this successfully. In the{" "}
              <strong>Café Amazon for Chance</strong> project, <strong>372 of 400 branches</strong> are run by older
              people (as of March 2025). <em>Makro</em> and <em>Lotus’s</em> also welcome people aged 60 and over to
              arrange goods, weigh products and serve customers, with flexible working hours.
            </>,
          )}
        </p>{" "}
        <h2 id="part-4">{titles[3]}</h2>{" "}
        <p>
          {t(
            "เพื่อให้การเปิดรับคนหลากหลายกลุ่มประสบความสำเร็จ องค์กรควรจับคู่ลักษณะงานและปรับสภาพแวดล้อมให้เหมาะสม ดังนี้:",
            "To make hiring from a wider range of people successful, match each group with suitable work and adjust the workplace as follows:",
          )}
        </p>{" "}
        <table className="tb">
          <thead>
            <tr>
              <th scope="col">{t("กลุ่มกำลังคน", "Group")}</th>
              <th scope="col">{work}</th>
              <th scope="col">{change}</th>
            </tr>
          </thead>
          <tbody>
            {groups(t).map((row) => (
              <tr key={row.group}>
                <th scope="row">{row.group}</th>
                <td data-l={work}>{row.work}</td>
                <td data-l={change}>{row.change}</td>
              </tr>
            ))}
          </tbody>
        </table>{" "}
        <h2 id="part-5">{titles[4]}</h2>{" "}
        <p>
          {t(
            <>
              กรมสรรพากรมีมาตรการส่งเสริมให้นิติบุคคลสามารถนำรายจ่ายค่าจ้างของลูกจ้างที่มีอายุ <strong>60 ปีขึ้นไป</strong>{" "}
              มาหักเป็นรายจ่ายทางภาษีได้มากกว่าปกติ โดยมีเงื่อนไขสำคัญเกี่ยวกับระดับอัตราค่าจ้าง การจ้างงานจริง และความสัมพันธ์กับเจ้าของกิจการ
              ทั้งนี้ หากองค์กรใช้บริการผ่านบริษัทจัดจ้าง (Outsource) ควรตรวจสอบให้ชัดเจนว่าฝ่ายใดมีสถานะเป็นนายจ้างที่มีสิทธิใช้มาตรการภาษีนี้
              และตรวจสอบหลักเกณฑ์ล่าสุดก่อนนำไปตั้งงบประมาณ
            </>,
            <>
              The Revenue Department has a measure that lets companies deduct more than the normal amount for the wages
              of employees aged <strong>60 and over</strong>. There are important conditions on the wage level, real
              employment and the relationship with the owner of the business. If your company uses an outsourcing
              company, check clearly which side is the employer with the right to use this tax measure, and check the
              latest rules before you put it in the budget.
            </>,
          )}
        </p>{" "}
        <h2 id="part-6">{titles[5]}</h2> <ol>{lines(steps(t))}</ol> <h2 id="part-7">{titles[6]}</h2>{" "}
        <p>
          {t(
            <>
              ปัญหาการขาดแคลนแรงงานจะไม่หายไปเองเมื่อประเทศไทยก้าวเข้าสู่สังคมสูงวัยอย่างเต็มตัว องค์กรที่จะสามารถดึงตัวคนทำงานได้ก่อนคู่แข่ง
              คือองค์กรที่ <strong>“ปรับงานให้คนหลากหลายกลุ่มทำได้”</strong> ไม่ใช่องค์กรที่ลงประกาศรับสมัครงานมากที่สุด
            </>,
            <>
              The labour shortage will not go away by itself as Thailand becomes a fully aged society. The companies
              that attract workers before their competitors will be those that{" "}
              <strong>“adjust the work so that many groups of people can do it”</strong>, not those that post the most
              job advertisements.
            </>,
          )}
        </p>{" "}
        <p>
          {t(
            "ในจุดนี้ ผู้ให้บริการจัดจ้างสามารถเข้ามาช่วยเติมเต็มได้อย่างมาก เพราะมองเห็นทั้งฐานข้อมูลคนและลักษณะงานจากหลากหลายบริษัท ดังนั้น องค์กรผู้ว่าจ้างควรลองสอบถามผู้ให้บริการของตนดูว่ามีแหล่งคนในกลุ่มเหล่านี้รองรับบ้างหรือไม่ เคยปรับงานให้คนกลุ่มนั้นอย่างไร และได้ผลลัพธ์จริงเป็นอย่างไรบ้าง",
            "Here, an outsourcing provider can help a great deal, because it sees both the pool of people and the types of work across many companies. So hiring companies should ask their provider whether it has people from these groups, how it has adjusted work for them, and what the real results were.",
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
