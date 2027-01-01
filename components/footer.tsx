import { say, type Lang, type Say } from "@/lib/lang";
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

/* An entry without an address shows a message instead: add `href` once the account is open. */
const SOCIAL: { icon: IconName; name: string; href?: string }[] = [
  { icon: "chat", name: "LINE", href: "https://line.me/R/ti/p/%40579abtrx" },
  { icon: "fb", name: "Facebook", href: "https://www.facebook.com/MICorganize" },
  { icon: "ig", name: "Instagram", href: "https://www.instagram.com/micorganize/" },
  { icon: "yt", name: "YouTube", href: "https://www.youtube.com/@micorganize" },
  { icon: "tiktok", name: "TikTok", href: "https://www.tiktok.com/@mic.organize" },
  { icon: "twitter", name: "X", href: "https://x.com/micorganize" },
];

export function SocialLinks({ lang, filled }: { lang: Lang; filled?: boolean }) {
  const t = say(lang);
  return (
    <div className={filled ? "soc gr" : "soc"}>
      {SOCIAL.map(({ icon, name, href }) =>
        href ? (
          <a key={name} href={href} target="_blank" rel="noopener" aria-label={name}>
            <Icon name={icon} />
          </a>
        ) : (
          <Soon key={name} label={name} message={t(`ยังไม่ได้ใส่ลิงก์ ${name}`, `The ${name} link has not been added yet`)}>
            <Icon name={icon} />
          </Soon>
        ),
      )}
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
                <img loading="lazy" src="/logo.webp" width={271} height={150} alt="MIC Organize" />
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
            <span>
              © {new Date().getFullYear()} {COMPANY.name}
            </span>
            <nav aria-label={t("นโยบาย", "Policies")}>
              <Link href="/privacy">{t("นโยบายความเป็นส่วนตัว", "Privacy policy")}</Link>
              <Link href="/privacy#cookies">{t("นโยบายคุกกี้", "Cookie policy")}</Link>
            </nav>
            <SocialLinks lang={lang} />
          </div>
        </div>
      </footer>
    </Thai>
  );
}
