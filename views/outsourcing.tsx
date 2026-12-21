import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Link } from "@/components/link";
import { Icon } from "@/components/icon";
import { Photo } from "@/components/media";
import { Ticks, FaqList } from "@/components/ui";
import { Waiting } from "@/components/waiting";
import { Thai, phrases } from "@/lib/thai";
import { COMPANY, hours } from "@/content/company";
import { services, roles, positions, workSteps, quoteNeeds, quoteLines, outsourcingFaq } from "@/content/outsourcing";

export const outsourcingMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/outsourcing", {
    title: "Outsourcing",
    description: t(
      "บริการจัดหาพนักงาน Outsource ครบวงจร ตั้งแต่สรรหา จ้าง ดูแล จนถึงจ่ายเงินเดือน พร้อมบริการสรรหาและคัดเลือก Payroll และ BPO โดย MIC Organize",
      "End-to-end staff outsourcing, from recruitment and hiring to staff care and payroll, plus recruitment, payroll and BPO services by MIC Organize",
    ),
  });
};

export function OutsourcingPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner">
        <section className="ph">
          <div className="wrap split">
            <div>
              <p className="eb">Outsourcing Services</p>
              <h1>
                {t(
                  <>
                    บริการจัดหาพนักงาน <span className="g nw">สำหรับองค์กร</span>
                  </>,
                  <>
                    Staff outsourcing services <span className="g">for organizations</span>
                  </>,
                )}
              </h1>
              <p className="lead">
                {t(
                  <>
                    ครบวงจรตั้งแต่สรรหา จ้าง ดูแล <span className="nw">จนถึงจ่ายเงินเดือน</span>{" "}
                    <span className="nw">ช่วยลดต้นทุนและงานเอกสาร</span>{" "}
                    <span className="nw">ให้ทีม HR โฟกัสธุรกิจหลักได้เต็มที่</span>
                  </>,
                  <>
                    End to end, from recruitment and hiring to staff care and payroll. Cut costs and paperwork, and free
                    your HR team to focus on your core business.
                  </>,
                )}
              </p>
              <div className="row">
                <Link className="btn b-pri" href="/contact?service=outsourcing">
                  {t("ปรึกษาและขอใบเสนอราคา", "Talk to us and get a quote")}
                  <Icon name="arrow" />
                </Link>
                <Link className="btn b-glass" href="/outsourcing#services">
                  {t("ดูบริการทั้ง 4 ด้าน", "See all 4 services")}
                </Link>
              </div>
            </div>
            <div className="mos">
              <figure className="pic">
                <Photo
                  first
                  name="fest"
                  alt={t("ทีมงานสามคนยืนประจำบูธ Fest by SCGP", "Three staff members at the Fest by SCGP booth")}
                  position="50% 62%"
                />
              </figure>
              <figure className="pic">
                <Photo
                  name="dahua"
                  alt={t("พนักงานสองคนในชุดยูนิฟอร์มประจำจุดขายจอเกมมิ่ง", "Two uniformed staff at a gaming monitor display")}
                />
              </figure>
            </div>
          </div>
        </section>

        <section className="sec" id="services" aria-labelledby="o-sv">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Services</p>
              <h2 className="t" id="o-sv">
                {t(
                  <>
                    4 บริการ <span className="g nw">ใช้แยกหรือใช้รวมกันได้</span>
                  </>,
                  <>
                    4 services, <span className="g">separate or combined</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  <>
                    ทุกบริการออกแบบตามโจทย์ของคุณ <span className="nw">เพิ่มหรือลดคนได้ตามปริมาณงาน</span>{" "}
                    <span className="nw">และวัดผลด้วยตัวชี้วัดที่ตกลงกัน</span>
                  </>,
                  <>
                    Every service is shaped around your needs, scales with your workload and is measured against agreed
                    targets
                  </>,
                )}
              </p>
            </div>
            <div className="srows">
              {services(t).map((s) => (
                <article className="srow glass" id={s.id} key={s.id}>
                  <div>
                    <span className="ico">
                      <Icon name={s.icon} />
                    </span>
                    <h3>{s.title}</h3>
                    <p className="d">{phrases(s.text)}</p>
                    {s.needsLicence && (
                      <p className="lic">
                        {t(
                          <>เลขที่ใบอนุญาตจัดหางาน: {COMPANY.recruitmentLicence || <Waiting />}</>,
                          <>Recruitment licence no.: {COMPANY.recruitmentLicence || <Waiting />}</>,
                        )}
                      </p>
                    )}
                    <Link
                      className="btn b-glass sm"
                      href={{ pathname: "/contact", query: { service: "outsourcing", topic: s.title } }}
                    >
                      {t("สอบถามบริการนี้", "Ask about this service")}
                    </Link>
                  </div>
                  <div>
                    <h4 className="lab">{t("สิ่งที่ MIC ทำ", "What MIC does")}</h4>
                    <Ticks items={s.work} />
                  </div>
                  <div className="r">
                    <div>
                      <h4 className="lab">{t("เหมาะกับ", "Best for")}</h4>
                      <p>{phrases(s.fits)}</p>
                    </div>
                    {s.term && (
                      <div>
                        <h4 className="lab">{t("ระยะเวลาจ้าง", "Hiring period")}</h4>
                        <p>{phrases(s.term)}</p>
                      </div>
                    )}
                    <div>
                      <h4 className="lab">{t("คุณได้รับ", "You get")}</h4>
                      <p>{phrases(s.youGet)}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="roles" aria-labelledby="o-rl">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Who Does What</p>
              <h2 className="t" id="o-rl">
                {t(
                  <>
                    รู้ชัดว่าใครดูแลอะไร <span className="g nw">ก่อนเริ่มงาน</span>
                  </>,
                  <>
                    Know who handles what <span className="g">before work starts</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  "ตัวอย่างการแบ่งหน้าที่ของบริการจัดหาพนักงาน Outsource",
                  "An example of how duties are divided for outsourced staffing",
                )}
              </p>
            </div>
            <table className="tb">
              <thead>
                <tr>
                  <th scope="col">{t("เรื่อง", "Task")}</th>
                  <th scope="col">MIC</th>
                  <th scope="col">{t("องค์กรของคุณ", "Your company")}</th>
                </tr>
              </thead>
              <tbody>
                {roles(t).map(({ task, mic, client, lead }) => (
                  <tr key={task}>
                    <th scope="row">{task}</th>
                    <td data-l="MIC" className={lead !== "client" ? "own" : undefined}>
                      <span>
                        {lead !== "client" && <Icon name="check" />}
                        {mic}
                      </span>
                    </td>
                    <td data-l={t("องค์กรของคุณ", "Your company")} className={lead !== "mic" ? "own" : undefined}>
                      <span>
                        {lead !== "mic" && <Icon name="check" />}
                        {client}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="law">
              <span className="ic">
                <Icon name="scale" />
              </span>
              <h3>{t("กฎหมายถือว่าผู้ว่าจ้างเป็นนายจ้างด้วย", "By law, the hiring company is an employer too")}</h3>
              <p>
                {t(
                  <>
                    ตามมาตรา 11/1 ของ <span className="nw">พ.ร.บ.คุ้มครองแรงงาน</span>{" "}
                    ถ้างานนั้นเป็นส่วนหนึ่งของการผลิตหรือธุรกิจของคุณ กฎหมายถือว่าคุณเป็นนายจ้างของพนักงาน Outsource ด้วย
                    และคนที่ทำงานแบบเดียวกับพนักงานประจำต้องได้สวัสดิการที่เป็นธรรมโดยไม่เลือกปฏิบัติ{" "}
                    <Link className="tl nw" href="/insights/outsource-5">
                      อ่าน 5 เรื่องที่ HR ควรรู้
                    </Link>
                  </>,
                  <>
                    Under Section 11/1 of the Labour Protection Act, if the work is part of your production or business,
                    the law treats you as an employer of the outsourced staff as well. People doing the same kind of
                    work as your permanent staff must receive fair benefits without discrimination.{" "}
                    <Link className="tl" href="/insights/outsource-5">
                      Read 5 things HR should know
                    </Link>
                  </>,
                )}
              </p>
            </div>
          </div>
        </section>

        <section className="sec" id="positions" aria-labelledby="o-ps">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Positions</p>
              <h2 className="t" id="o-ps">
                {t(
                  <>
                    ตำแหน่งที่<span className="g nw">จัดหาได้</span>
                  </>,
                  <>
                    Positions <span className="g">we can fill</span>
                  </>,
                )}
              </h2>
              <p className="lead">
                {t(
                  <>
                    ทีมของ MIC ทำงานให้แบรนด์ในหลายธุรกิจ <span className="nw">ทั้งค้าปลีก</span>{" "}
                    <span className="nw">อิเล็กทรอนิกส์และไอที</span> <span className="nw">สุขภาพและความงาม</span>{" "}
                    <span className="nw">บรรจุภัณฑ์อาหาร</span> <span className="nw">และงานอีเวนต์</span>
                  </>,
                  <>
                    MIC teams work for brands in retail, electronics and IT, health and beauty, food packaging and
                    events
                  </>,
                )}
              </p>
            </div>
            <div className="poss">
              <div className="posg">
                {positions(t).map(({ icon, title, items }) => (
                  <div key={title}>
                    <span className="ico">
                      <Icon name={icon} />
                    </span>
                    <h3>{title}</h3>
                    <ul>
                      {items.map((item) => (
                        <li key={item}>{phrases(item)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="shots">
                <Link className="pic" href="/works/dahua">
                  <Photo
                    name="dahua"
                    alt={t("พนักงานประจำจุดขายจอเกมมิ่ง Dahua", "Staff at a Dahua gaming monitor display")}
                  />
                  <b>
                    {t("พนักงานประจำจุดขาย Dahua", "In-store staff for Dahua")}
                    <Icon name="arrow" />
                  </b>
                </Link>
                <Link className="pic" href="/works/brother">
                  <Photo
                    name="brother"
                    alt={t("MC แนะนำเครื่องพิมพ์ Brother ในร้าน", "An MC presenting Brother printers in a store")}
                  />
                  <b>
                    {t("MC แนะนำสินค้า Brother", "MC presenting Brother products")}
                    <Icon name="arrow" />
                  </b>
                </Link>
                <Link className="pic" href="/works/wonderfruit-crew">
                  <Photo
                    name="wonderfruit-crew"
                    position="50% 90%"
                    alt={t("ทีมงานจุดเติมเงินในงาน Wonderfruit", "Crew at a Wonderfruit top-up counter")}
                  />
                  <b>
                    {t("ทีมงานเทศกาล Wonderfruit", "Festival crew for Wonderfruit")}
                    <Icon name="arrow" />
                  </b>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="process" aria-labelledby="o-pc">
          <div className="wrap">
            <div className="hl">
              <p className="eb">How It Works</p>
              <h2 className="t" id="o-pc">
                {t(
                  <>
                    ขั้นตอนมาตรฐาน 5 ขั้น <span className="g nw">ตั้งแต่รับโจทย์ถึงวางบิล</span>
                  </>,
                  <>
                    A standard 5-step process, <span className="g">from request to invoice</span>
                  </>,
                )}
              </h2>
            </div>
            <ol className="plan">
              {workSteps(t).map(({ title, client, mic }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <div>
                    <h4 className="lab">{t("คุณเตรียม", "You prepare")}</h4>
                    <p>{client}</p>
                  </div>
                  <div>
                    <h4 className="lab">{t("MIC ส่งมอบ", "MIC delivers")}</h4>
                    <p>{mic}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec" id="pricing" aria-labelledby="o-pr">
          <div className="wrap">
            <div className="bills">
              <div>
                <p className="eb">Pricing</p>
                <h2 className="t" id="o-pr">
                  {t(
                    <>
                      ใบเสนอราคา<span className="nw">ที่เห็นต้นทุน</span>
                      <span className="g nw">ทุกบรรทัด</span>
                    </>,
                    <>
                      A quote that shows the cost <span className="g">on every line</span>
                    </>,
                  )}
                </h2>
                <p className="lead">
                  {t(
                    <>
                      คิดจากต้นทุนจริงบวกค่าบริหาร (Cost-Plus) <span className="nw">คุณเห็นแยกกันว่าส่วนไหนถึงมือพนักงาน</span>{" "}
                      <span className="nw">ส่วนไหนจ่ายตามกฎหมาย</span> <span className="nw">และส่วนไหนเป็นค่าบริหาร</span>ของ
                      MIC
                    </>,
                    <>
                      Real costs plus a management fee (cost-plus). You see separately what goes to the staff, what is
                      paid by law and what is MIC’s management fee
                    </>,
                  )}
                </p>
                <h3 className="sub" style={{ marginTop: "34px" }}>
                  {t("บอก 4 เรื่องนี้ จะได้ราคาเร็วขึ้น", "Tell us these 4 things for a faster quote")}
                </h3>
                <Ticks items={quoteNeeds(t)} />
                <div className="row">
                  <Link className="btn b-pri" href="/contact?service=outsourcing">
                    {t("ขอใบเสนอราคา", "Get a quote")}
                    <Icon name="arrow" />
                  </Link>
                </div>
              </div>
              <div className="paper">
                <h3>
                  {t(
                    <>
                      ใบเสนอราคา <small>ตัวอย่างหัวข้อ ต่อคนต่อเดือน</small>
                    </>,
                    <>
                      Quote <small>Sample items, per person per month</small>
                    </>,
                  )}
                </h3>
                <ul>
                  {quoteLines(t).map(({ title, text, highlight }) => (
                    <li className={highlight ? "k" : undefined} key={title}>
                      <b>{title}</b>
                      <span>{text}</span>
                      <i>X,XXX</i>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="faq" aria-labelledby="o-fq">
          <div className="wrap faq">
            <div>
              <p className="eb">FAQ</p>
              <h2 className="t" id="o-fq">
                {t(
                  <>
                    คำถามก่อน<span className="g nw">เซ็นสัญญา</span>
                  </>,
                  <>
                    Questions before <span className="g">you sign</span>
                  </>,
                )}
              </h2>
              <p className="small">
                {t(
                  "คำตอบเป็นร่าง ให้ปรับตามเงื่อนไขสัญญาจริงของ MIC",
                  "Draft answers. Adjust them to MIC’s actual contract terms.",
                )}
              </p>
            </div>
            <div>
              <FaqList items={outsourcingFaq(t)} />
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="cta on">
              <div>
                <h2>
                  {t(
                    <>
                      <span className="nw">เล่าโจทย์เรื่องคนให้เราฟัง</span>{" "}
                      <span className="nw">แล้วรับใบเสนอราคาที่แจกแจงทุกรายการ</span>
                    </>,
                    <>Tell us what your team needs, and get a quote that lists every item</>,
                  )}
                </h2>
                <p>
                  {t(
                    <>หรือโทรคุยกับทีมงานได้ในเวลาทำการ {hours(t)}</>,
                    <>Or call our team during office hours, {hours(t)}</>,
                  )}
                </p>
              </div>
              <div className="row">
                <Link className="btn b-pri" href="/contact?service=outsourcing">
                  {t("ขอใบเสนอราคา", "Get a quote")}
                  <Icon name="arrow" />
                </Link>
                <a className="btn b-glass" href={COMPANY.phoneHref}>
                  {t(<>โทร {COMPANY.phone}</>, <>Call {COMPANY.phone}</>)}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
