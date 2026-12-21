import { say, type Lang, type Say } from "@/lib/lang";
import Image from "next/image";
import { Link } from "@/components/link";
import { COMPANY, hours, address } from "@/content/company";
import { eventTypes } from "@/content/events";
import { services } from "@/content/outsourcing";
import { Thai } from "@/lib/thai";
import { Icon, type IconName } from "./icon";
import { Soon } from "./soon";

const columns = (t: Say) => [
  { title: "Outsourcing", links: services(t).map((s) => ({ href: `/outsourcing#${s.id}`, text: s.title })) },
  { title: "Events", links: eventTypes(t).map((e) => ({ href: `/events#${e.id}`, text: e.title })) },
  {
    title: t("บริษัท", "Company"),
    links: [
      { href: "/about", text: t("เกี่ยวกับเรา", "About Us") },
      { href: "/works", text: t("ผลงาน", "Our Work") },
      { href: "/careers", text: t("ร่วมงานกับเรา", "Careers") },
      { href: "/insights", text: t("บทความ", "Insights") },
      { href: "/contact", text: t("ติดต่อเรา", "Contact Us") },
    ],
  },
];

const SOCIAL: { icon: IconName; name: string }[] = [
  { icon: "chat", name: "LINE" },
  { icon: "fb", name: "Facebook" },
  { icon: "ig", name: "Instagram" },
  { icon: "yt", name: "YouTube" },
];

/* Change each <Soon> to <a href="..."> once the real addresses are known. */
export function SocialLinks({ lang, filled }: { lang: Lang; filled?: boolean }) {
  const t = say(lang);
  return (
    <div className={filled ? "soc gr" : "soc"}>
      {SOCIAL.map(({ icon, name }) => (
        <Soon key={name} label={name} message={t(`ยังไม่ได้ใส่ลิงก์ ${name}`, `The ${name} link has not been added yet`)}>
          <Icon name={icon} />
        </Soon>
      ))}
    </div>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <footer>
        <div className="wrap">
          <div className="fgrid">
            <div>
              <Link className="logo" href="/" aria-label={t("MIC Organize หน้าแรก", "MIC Organize home")}>
                <Image src="/logo.png" width={271} height={150} alt="MIC Organize" />
              </Link>
              <p>
                {t(
                  <>
                    บริการพนักงาน Outsource <span className="nw">บริหารกระบวนการธุรกิจ</span>{" "}
                    <span className="nw">และจัดงานอีเวนต์การตลาด</span>
                  </>,
                  <>Outsourced staff, business process management and marketing events</>,
                )}
              </p>
            </div>
            {columns(t).map(({ title, links }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>
                  {links.map(({ href, text }) => (
                    <li key={href}>
                      <Link href={href}>{text}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3>{t("ติดต่อเรา", "Contact us")}</h3>
              <ul>
                <li>{hours(t)}</li>
                <li>{address(t)}</li>
                <li>
                  <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
                </li>
                <li>
                  <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="fbot">
            <span>© 2026 {COMPANY.name}</span>
            <nav aria-label={t("นโยบาย", "Policies")}>
              {[
                t("นโยบายความเป็นส่วนตัว", "Privacy policy"),
                t("นโยบายคุกกี้", "Cookie policy"),
                t("ตั้งค่าคุกกี้", "Cookie settings"),
              ].map((name) => (
                <Soon key={name} message={t(`ยังไม่มีหน้า${name}`, `The “${name}” page is not available yet`)}>
                  {name}
                </Soon>
              ))}
            </nav>
            <SocialLinks lang={lang} />
          </div>
        </div>
      </footer>
    </Thai>
  );
}
