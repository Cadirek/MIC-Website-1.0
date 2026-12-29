import { say, type Lang } from "@/lib/lang";
import { COMPANY, hours, address } from "@/content/company";
import { Thai } from "@/lib/thai";
import { SocialLinks } from "../footer";
import { Icon } from "../icon";
import { CheckedForm } from "./checked-form";
import { FillFromLink } from "./fill-from-link";
import { PolicyLink } from "./policy-link";

const FROM_LINK = ["service", "topic"];

/** Contact details and form, shared by the home page and the contact page. "compact" leaves out the heading. */
export function ContactSection({ lang, compact }: { lang: Lang; compact?: boolean }) {
  const t = say(lang);
  return (
    <Thai>
      <section
        className={compact ? "sec contact compact" : "sec contact"}
        id="contact"
        aria-label={t("ติดต่อ MIC", "Contact MIC")}
      >
        <div className="wrap">
          <div className="hd">
            <p className="eb">Contact</p>
            <h2 className="t">
              {t(
                <>
                  เริ่มคุยกับ <span className="g nw">MIC</span>
                </>,
                <>
                  Start a conversation <span className="g">with MIC</span>
                </>,
              )}
            </h2>
            <p className="lead">
              {t(
                "กรอกข้อมูลสั้นๆ ทีมงานจะติดต่อกลับพร้อมข้อเสนอที่ตรงกับงานของคุณ",
                "Leave a few details and our team will get back to you with a proposal that fits",
              )}
            </p>
          </div>
          <div className="ct glass" id="form">
            <div className="info">
              <h3>{t("ติดต่อเราโดยตรง", "Contact us directly")}</h3>
              <p>
                {t(
                  <>
                    คุยเรื่องจัดหาพนักงาน งานอีเวนต์ <span className="nw">หรือทั้งสองบริการ</span>
                  </>,
                  <>Talk to us about staffing, events or both</>,
                )}
              </p>
              <ul className="cl">
                <li>
                  <span className="ic">
                    <Icon name="pin" />
                  </span>
                  <div>
                    <b>{t("สำนักงานใหญ่", "Head office")}</b>
                    <p>{address(t)}</p>
                    <a className="mapl" href={COMPANY.mapUrl} target="_blank" rel="noopener">
                      {t("เปิดใน Google Maps", "Open in Google Maps")}
                      <Icon name="ext" />
                    </a>
                  </div>
                </li>
                <li>
                  <span className="ic">
                    <Icon name="mail" />
                  </span>
                  <div>
                    <b>{t("อีเมล", "Email")}</b>
                    <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                    <a href={`mailto:${COMPANY.supportEmail}`}>{COMPANY.supportEmail}</a>
                  </div>
                </li>
                <li>
                  <span className="ic">
                    <Icon name="phone" />
                  </span>
                  <div>
                    <b>{t("โทรศัพท์", "Phone")}</b>
                    <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
                    <p>{t(<>แฟกซ์ {COMPANY.fax}</>, <>Fax {COMPANY.fax}</>)}</p>
                  </div>
                </li>
                <li>
                  <span className="ic">
                    <Icon name="clock" />
                  </span>
                  <div>
                    <b>{t("เวลาทำการ", "Office hours")}</b>
                    <p>{hours(t)}</p>
                  </div>
                </li>
              </ul>
              <p className="h">{t("ช่องทางออนไลน์", "Online")}</p>
              <SocialLinks lang={lang} filled />
            </div>
            <div>
              <h3>{t("ส่งข้อความถึงเรา", "Send us a message")}</h3>
              <CheckedForm
                form="contact"
                consent={t(
                  "กรุณายินยอมให้เก็บข้อมูลเพื่อติดต่อกลับ",
                  "Please allow us to store your details so we can contact you",
                )}
                done={t(
                  "ได้รับข้อมูลแล้ว ทีมงานจะติดต่อกลับทางเบอร์โทรที่ให้ไว้",
                  "We have your details. Our team will call you back on the number you gave.",
                )}
              >
                <FillFromLink names={FROM_LINK} brief />
                <label>
                  {t("บริการที่สนใจ", "Service")}
                  <select name="service">
                    <option value="outsourcing">Outsourcing</option>
                    <option value="events">Events</option>
                    <option value="both">{t("ทั้งสองบริการ", "Both services")}</option>
                  </select>
                </label>
                <label>
                  {t("เรื่องที่ต้องการ", "What do you need?")}
                  <input name="topic" type="text" placeholder={t("เช่น ต้องการพนักงานขาย 10 คน", "e.g. 10 sales staff")} />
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
                  {t("บริษัท", "Company")}
                  <input name="company" type="text" autoComplete="organization" />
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
                  {t("อีเมล", "Email")}
                  <input name="email" type="email" autoComplete="email" />
                </label>
                <label className="full">
                  {t("รายละเอียดเพิ่มเติม", "More details")}
                  <textarea
                    name="detail"
                    placeholder={t("จำนวนคน พื้นที่ วันเริ่มงาน หรือวันจัดงาน", "Headcount, location, start date or event date")}
                  />
                </label>
                <label className="full consent">
                  <input name="consent" type="checkbox" />
                  <span>
                    {t(
                      "ยินยอมให้ MIC Organize เก็บและใช้ข้อมูลนี้เพื่อติดต่อกลับ ตาม",
                      "I allow MIC Organize to store and use these details to contact me, as described in the ",
                    )}
                    <PolicyLink />
                  </span>
                </label>
                <div className="full">
                  <button className="btn b-pri" type="submit">
                    {t("ส่งข้อมูล", "Send")}
                  </button>
                </div>
              </CheckedForm>
            </div>
          </div>
        </div>
      </section>
    </Thai>
  );
}
