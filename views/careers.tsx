import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { FaqList, MiniSteps } from "@/components/ui";
import { Chips } from "@/components/forms/chips";
import { TabSet, TabList, Tab, TabPanel } from "@/components/tabs";
import { JobBoard, jobLines } from "@/components/jobs";
import { JobLineLink } from "@/components/job-line";
import { CheckedForm } from "@/components/forms/checked-form";
import { FillFromLink } from "@/components/forms/fill-from-link";
import { PolicyLink } from "@/components/forms/policy-link";
import { StartWhen } from "@/components/forms/start-when";
import { Thai, plain } from "@/lib/thai";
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
        <section id="jobs">
          <h1 className="sr">{t("ตำแหน่งงานที่เปิดรับ", "Open positions")}</h1>
          <JobBoard lang={lang} />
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
                  <JobLineLink jobs={jobLines(t)} named>
                    {t("สมัครผ่าน LINE", "Apply on LINE")}
                  </JobLineLink>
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
                        "ได้รับใบสมัครแล้ว ถ้าผ่านการคัดเลือก เราจะติดต่อกลับทางเบอร์โทรที่ให้ไว้",
                        "We have your application. If you are selected, we will call you on the number you gave.",
                      )}
                    >
                      <FillFromLink names={JOB_FROM_LINK} hash="job" />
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
                        {t("พื้นที่ที่สะดวกทำงาน", "Areas you can work in")}
                        <input name="area" type="text" placeholder={t("เช่น กรุงเทพฯ ชลบุรี", "e.g. Bangkok, Chonburi")} />
                      </label>
                      <StartWhen />
                      <label className="full">
                        {t("เรซูเม่หรือประวัติการทำงาน (ถ้ามี ไม่เกิน 5 MB)", "Résumé (optional, up to 5 MB)")}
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
                        <span>
                          {t(
                            "ยินยอมให้ MIC Organize เก็บและใช้ข้อมูลนี้เพื่อพิจารณาสมัครงาน ตาม",
                            "I allow MIC Organize to store and use these details to review my application, as described in the ",
                          )}
                          <PolicyLink />
                        </span>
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
                        <span>
                          {t(
                            "ยินยอมให้ MIC Organize เก็บข้อมูลนี้ไว้ติดต่อเมื่อมีงานที่ตรงกับคุณ ตาม",
                            "I allow MIC Organize to store these details and contact me when there is suitable work, as described in the ",
                          )}
                          <PolicyLink />
                        </span>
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
