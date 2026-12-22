import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Link } from "@/components/link";
import { Icon } from "@/components/icon";
import { Photo } from "@/components/media";
import { Soon } from "@/components/soon";
import { Ticks, FaqList, MiniSteps, Chips } from "@/components/ui";
import { TabSet, TabList, Tab, TabPanel } from "@/components/tabs";
import { JobBoard } from "@/components/jobs";
import { CheckedForm } from "@/components/forms/checked-form";
import { FillFromLink } from "@/components/forms/fill-from-link";
import { Thai, plain } from "@/lib/thai";
import { jobPerks } from "@/content/home";
import { jobs, applySteps, eventStaffRoles, eventStaffDays, careersFaq } from "@/content/jobs";

export const careersMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/careers", {
    title: t("ร่วมงานกับเรา", "Careers"),
    description: t(
      "ตำแหน่งงานขาย งานสำนักงาน คลังสินค้า และงานอีเวนต์กับ MIC Organize",
      "Sales, office, warehouse and event jobs with MIC Organize",
    ),
  });
};

const JOB_FROM_LINK = ["job"];
const TAB_LINKS = { apply: "job", "event-staff": "staff" };

export function CareersPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner">
        <section className="ph">
          <div className="wrap split">
            <div>
              <p className="eb">Work With Us</p>
              <h1>
                {t(
                  <>
                    หางานที่ใช่ <span className="g nw">กับ MIC</span>
                  </>,
                  <>
                    Find the right job <span className="g">with MIC</span>
                  </>,
                )}
              </h1>
              <p className="lead">
                {t(
                  <>
                    งานขายหน้าร้าน งานสำนักงาน คลังสินค้า และงานอีเวนต์ <span className="nw">มีทั้งงานประจำและรายวัน</span>
                  </>,
                  <>In-store sales, office, warehouse and event jobs, both permanent and daily</>,
                )}
              </p>
              <Ticks items={jobPerks(t)} />
              <div className="row">
                <Link className="btn b-pri" href="/careers#jobs">
                  {t("ดูตำแหน่งงาน", "See open positions")}
                  <Icon name="arrow" />
                </Link>
                <Link className="btn b-glass" href="/careers#event-staff">
                  {t("ลงทะเบียนทีมงานอีเวนต์", "Register as event crew")}
                </Link>
              </div>
            </div>
            <div className="mos">
              <figure className="pic">
                <Photo
                  first
                  name="iris"
                  alt={t("ทีมงานถ่ายรูปรวมหน้าบูธในงานกิจกรรม", "The team in a group photo in front of a booth at an event")}
                />
              </figure>
              <figure className="pic">
                <Photo name="brother" alt={t("MC แนะนำสินค้าในร้าน", "An MC presenting products in a store")} />
              </figure>
            </div>
          </div>
        </section>

        <section className="sec" id="jobs" aria-labelledby="c-jb">
          <div className="wrap">
            <div className="hl">
              <p className="eb">Open Positions</p>
              <h2 className="t" id="c-jb">
                {t(
                  <>
                    ตำแหน่ง<span className="g nw">ที่เปิดรับ</span>
                  </>,
                  <>
                    Open <span className="g">positions</span>
                  </>,
                )}
              </h2>
            </div>
            <JobBoard />
            <p className="small">
              {t(
                "ตำแหน่งตัวอย่างสำหรับต้นแบบ ยังไม่ใช่ประกาศรับสมัครจริง",
                "Sample positions for the prototype, not real job openings",
              )}
            </p>
          </div>
        </section>

        <section className="sec" id="apply" aria-labelledby="c-ap">
          <div className="wrap">
            <div className="apw glass">
              <span className="anchor" id="event-staff" />
              <div>
                <p className="eb">Apply</p>
                <h2 className="t" id="c-ap">
                  {t(
                    <>
                      สมัครงาน<span className="g nw">ในไม่กี่นาที</span>
                    </>,
                    <>
                      Apply <span className="g">in minutes</span>
                    </>,
                  )}
                </h2>
                <MiniSteps items={applySteps(t)} />
                <div className="row">
                  <Soon
                    className="btn b-line"
                    message={t(
                      "ยังไม่ได้ใส่ลิงก์ LINE Official Account",
                      "The LINE Official Account link has not been added yet",
                    )}
                  >
                    {t("สมัครผ่าน LINE", "Apply on LINE")}
                  </Soon>
                </div>
              </div>
              <div>
                <TabSet first="job" links={TAB_LINKS}>
                  <TabList label={t("เลือกแบบฟอร์ม", "Choose a form")} className="tabs">
                    <Tab id="job">{t("สมัครตำแหน่งงาน", "Apply for a job")}</Tab>
                    <Tab id="staff">{t("ทีมงานอีเวนต์", "Event crew")}</Tab>
                  </TabList>
                  <TabPanel id="job">
                    <CheckedForm
                      form="job"
                      consent={t(
                        "กรุณายินยอมให้เก็บข้อมูลเพื่อพิจารณาสมัครงาน",
                        "Please allow us to store your details to review your application",
                      )}
                      done={t(
                        "ได้รับใบสมัครแล้ว ทีม HR จะติดต่อกลับทางเบอร์โทรที่ให้ไว้",
                        "We have your application. Our HR team will call you back on the number you gave.",
                      )}
                    >
                      <FillFromLink names={JOB_FROM_LINK} />
                      <label className="full">
                        {t("ตำแหน่งที่สนใจ", "Position")}
                        <select name="job">
                          {jobs(t).map((job) => (
                            <option key={job.id} value={job.id}>
                              {plain(job.title)}
                            </option>
                          ))}
                          <option value="any">{t("ฝากประวัติไว้ก่อน", "Keep my details for future openings")}</option>
                        </select>
                      </label>
                      <label>
                        <span>
                          {t(
                            <>
                              ชื่อ-นามสกุล <span className="rq">*</span>
                            </>,
                            <>
                              Full name <span className="rq">*</span>
                            </>,
                          )}
                        </span>
                        <input name="name" type="text" autoComplete="name" required data-n={t("ชื่อ", "your name")} />
                      </label>
                      <label>
                        <span>
                          {t(
                            <>
                              เบอร์โทร <span className="rq">*</span>
                            </>,
                            <>
                              Phone number <span className="rq">*</span>
                            </>,
                          )}
                        </span>
                        <input
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          data-n={t("เบอร์โทร", "your phone number")}
                        />
                      </label>
                      <label>
                        LINE ID
                        <input name="line" type="text" />
                      </label>
                      <label>
                        {t("เริ่มงานได้เมื่อไร", "When can you start?")}
                        <input
                          name="start"
                          type="text"
                          placeholder={t("เช่น ทันที หรือต้นเดือนหน้า", "e.g. immediately, or early next month")}
                        />
                      </label>
                      <label className="full">
                        {t("เรซูเม่ (ถ้ามี ไม่เกิน 5 MB)", "Résumé (optional, up to 5 MB)")}
                        <input name="file" type="file" accept=".pdf,.doc,.docx,.jpg,.png" />
                        {t(
                          <>
                            <span className="tip">ยังไม่ต้องส่งสำเนาบัตรประชาชนหรือเลขบัญชีธนาคารในขั้นนี้</span>
                          </>,
                          <>
                            <span className="tip">
                              Please don’t send a copy of your ID card or your bank account number at this stage
                            </span>
                          </>,
                        )}
                      </label>
                      <label className="full consent">
                        <input name="consent" type="checkbox" />
                        {t(
                          "ยินยอมให้ MIC Organize เก็บและใช้ข้อมูลนี้เพื่อพิจารณาสมัครงาน ตามนโยบายความเป็นส่วนตัว",
                          "I allow MIC Organize to store and use these details to review my application, as described in the privacy policy",
                        )}
                      </label>
                      <div className="full">
                        <button className="btn b-pri" type="submit">
                          {t("ส่งใบสมัคร", "Send application")}
                        </button>
                      </div>
                    </CheckedForm>
                  </TabPanel>
                  <TabPanel id="staff">
                    <CheckedForm
                      form="crew"
                      consent={t(
                        "กรุณายินยอมให้เก็บข้อมูลไว้ติดต่อเรื่องงาน",
                        "Please allow us to store your details to contact you about work",
                      )}
                      done={t(
                        "ลงทะเบียนแล้ว ทีมงานจะติดต่อเมื่อมีงานที่ตรงกับคุณ",
                        "You are registered. We will contact you when there is suitable work.",
                      )}
                    >
                      <label>
                        <span>
                          {t(
                            <>
                              ชื่อ-นามสกุล <span className="rq">*</span>
                            </>,
                            <>
                              Full name <span className="rq">*</span>
                            </>,
                          )}
                        </span>
                        <input name="name" type="text" autoComplete="name" required data-n={t("ชื่อ", "your name")} />
                      </label>
                      <label>
                        <span>
                          {t(
                            <>
                              เบอร์โทร <span className="rq">*</span>
                            </>,
                            <>
                              Phone number <span className="rq">*</span>
                            </>,
                          )}
                        </span>
                        <input
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          data-n={t("เบอร์โทร", "your phone number")}
                        />
                      </label>
                      <label>
                        LINE ID
                        <input name="line" type="text" />
                      </label>
                      <label>
                        {t("จังหวัดที่สะดวก", "Provinces you can work in")}
                        <input name="area" type="text" placeholder={t("เช่น กรุงเทพฯ ชลบุรี", "e.g. Bangkok, Chonburi")} />
                      </label>
                      <fieldset className="full">
                        <legend>{t("งานที่สนใจ", "Work you are interested in")}</legend>
                        <Chips type="checkbox" name="role" options={eventStaffRoles(t)} />
                      </fieldset>
                      <fieldset className="full">
                        <legend>{t("วันที่ว่าง", "Days you are available")}</legend>
                        <Chips type="checkbox" name="day" options={eventStaffDays(t)} />
                      </fieldset>
                      <label className="full consent">
                        <input name="consent" type="checkbox" />
                        {t(
                          "ยินยอมให้ MIC Organize เก็บข้อมูลนี้ไว้ติดต่อเมื่อมีงานที่ตรงกับคุณ ตามนโยบายความเป็นส่วนตัว",
                          "I allow MIC Organize to store these details and contact me when there is suitable work, as described in the privacy policy",
                        )}
                      </label>
                      <div className="full">
                        <button className="btn b-pri" type="submit">
                          {t("ลงทะเบียน", "Register")}
                        </button>
                      </div>
                    </CheckedForm>
                  </TabPanel>
                </TabSet>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="faq" aria-labelledby="c-fq">
          <div className="wrap faq">
            <div>
              <p className="eb">FAQ</p>
              <h2 className="t" id="c-fq">
                {t(
                  <>
                    คำถามจาก<span className="g nw">ผู้สมัครงาน</span>
                  </>,
                  <>
                    Questions from <span className="g">applicants</span>
                  </>,
                )}
              </h2>
              <p className="small">
                {t("คำตอบเป็นร่าง ให้ปรับตามนโยบายจริงของ MIC", "Draft answers. Adjust them to MIC’s actual policy.")}
              </p>
            </div>
            <div>
              <FaqList items={careersFaq(t)} />
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
