"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { COMPANY } from "@/content/company";
import { jobs } from "@/content/jobs";
import { LANGS, localPath, plainPath, type Say } from "@/lib/lang";
import { useHash } from "@/lib/use-hash";
import { Icon } from "./icon";
import { useLang, useSay } from "./lang";
import { JobLineLink } from "./jobs";
import { Link } from "./link";
import { Soon } from "./soon";
import { ThemeToggle } from "./theme-toggle";

const menu = (t: Say) => [
  { href: "/outsourcing", text: "Outsourcing" },
  { href: "/events", text: "Events" },
  { href: "/works", text: t("ผลงาน", "Our Work") },
  { href: "/insights", text: t("บทความ", "Insights") },
  { href: "/about", text: t("เกี่ยวกับเรา", "About") },
  { href: "/careers", text: t("ร่วมงานกับเรา", "Careers"), small: true },
  { href: "/contact", text: t("ติดต่อเรา", "Contact") },
];

const aboutMenu = (t: Say) => [
  { href: "/about", text: t("เกี่ยวกับ MIC", "About MIC") },
  { href: "/outsourcing#process", text: t("กระบวนการจัดหาพนักงาน", "Our staffing process") },
  { href: "/outsourcing#faq", text: t("คำถามที่พบบ่อย", "FAQ") },
  { href: "/insights", text: t("ข่าวสารและกิจกรรม", "News and activities") },
  { href: "/careers", text: t("ร่วมงานกับ MIC", "Work with MIC") },
];

/* Same width as in styles/site.css: above it the menu is a row, below it a panel. */
const isRow = () => matchMedia("(min-width: 1181px)").matches;

/* Opens the contact form with the service of the current page already chosen. */
const contactLink = (pathname: string) => {
  const service = ["outsourcing", "events"].find((name) => pathname.startsWith(`/${name}`));
  return service ? `/contact?service=${service}` : "/contact";
};

/* Links to the same page in the other language. The page reloads, because each language has its own layout. */
function LanguageLinks({ names, className }: { names: { th: string; en: string }; className?: string }) {
  const lang = useLang();
  const path = plainPath(usePathname());
  return LANGS.filter((code) => names[code]).map((code) => (
    <a
      key={code}
      className={className}
      href={localPath(code, path)}
      hrefLang={code}
      lang={code}
      aria-current={code === lang ? "true" : undefined}
      onClick={(event) => {
        event.currentTarget.hash = location.hash;
      }}
    >
      {names[code]}
    </a>
  ));
}

/* "About" stays a link. Its list opens on hover, or with the arrow button for touch and keyboard. */
function AboutMenu({ text, current }: { text: string; current: boolean }) {
  const t = useSay();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLButtonElement>(null);
  const hovered = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !isRow()) return;
      if (box.current?.contains(document.activeElement)) arrow.current?.focus();
      setOpen(false);
    };
    const onPress = (event: PointerEvent) => {
      if (isRow() && !box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  const hover = (event: ReactPointerEvent, inside: boolean) => {
    if (event.pointerType !== "mouse" || !isRow()) return;
    hovered.current = inside;
    setOpen(inside);
  };

  return (
    <div
      className={open ? "nsub open" : "nsub"}
      ref={box}
      onPointerEnter={(event) => hover(event, true)}
      onPointerLeave={(event) => hover(event, false)}
      onBlur={(event) => {
        if (isRow() && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Link href="/about" aria-current={current ? "page" : undefined} onClick={() => setOpen(false)}>
        {text}
      </Link>
      <button
        type="button"
        ref={arrow}
        aria-expanded={open}
        aria-controls="about-menu"
        aria-label={t("เมนูย่อยของเกี่ยวกับเรา", "More under About")}
        onClick={(event) => {
          event.stopPropagation();
          setOpen(hovered.current || !open);
        }}
      >
        <Icon name="down" />
      </button>
      <div className="nsub-list" id="about-menu">
        <ul>
          {aboutMenu(t).map(({ href, text }) => (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)}>
                {text}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const lang = useLang();
  const t = useSay();
  const pathname = plainPath(usePathname());
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site">
      <div className="bar">
        <Link className="logo" href="/" aria-label={t("MIC Organize หน้าแรก", "MIC Organize home")}>
          <Image src="/logo.png" width={271} height={150} alt="MIC Organize" preload />
        </Link>
        <nav
          id="site-nav"
          aria-label={t("เมนูหลัก", "Main menu")}
          className={open ? "open" : undefined}
          onClick={() => setOpen(false)}
        >
          {menu(t).map(({ href, text, small }) => {
            const current = pathname === href || pathname.startsWith(`${href}/`);
            if (href === "/about") return <AboutMenu key={href} text={text} current={current} />;
            return (
              <Link
                key={href}
                href={href}
                className={small ? "m-only" : undefined}
                aria-current={current ? "page" : undefined}
              >
                {text}
              </Link>
            );
          })}
          <LanguageLinks
            className="xs-only"
            names={lang === "th" ? { th: "", en: "English" } : { th: "ภาษาไทย", en: "" }}
          />
        </nav>
        <div className="acts">
          <ThemeToggle />
          <div className="seg" role="group" aria-label={t("ภาษา", "Language")}>
            <LanguageLinks names={{ th: "TH", en: "EN" }} />
          </div>
          <Link className="btn b-glass" href="/careers">
            {t("สมัครงาน", "Careers")}
          </Link>
          <Link className="btn b-pri" href={contactLink(pathname)}>
            {t("ขอใบเสนอราคา", "Get a quote")}
            <Icon name="arrow" />
          </Link>
        </div>
        <button
          type="button"
          className="menu"
          ref={button}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t("ปิดเมนู", "Close menu") : t("เปิดเมนู", "Open menu")}
          onClick={() => setOpen(!open)}
        >
          <span />
        </button>
      </div>
    </header>
  );
}

/** Buttons fixed to the bottom of the screen on phones. */
export function MobileBar() {
  const t = useSay();
  const pathname = plainPath(usePathname());
  const { hash } = useHash();
  const [text, href] = pathname.startsWith("/careers")
    ? [
        t("สมัครงาน", "Apply now"),
        jobs(t).some((job) => job.id === hash) ? `/careers?job=${hash}#apply` : "/careers#apply",
      ]
    : pathname.startsWith("/events")
      ? [t("ส่ง Brief งาน", "Send a brief"), "/events#brief"]
      : [t("ขอใบเสนอราคา", "Get a quote"), contactLink(pathname)];
  return (
    <div className="mbar" role="group" aria-label={t("ติดต่อด่วน", "Quick contact")}>
      {pathname.startsWith("/careers") ? (
        <JobLineLink>LINE</JobLineLink>
      ) : (
        <Soon
          className="btn b-line"
          message={t("ยังไม่ได้ใส่ลิงก์ LINE Official Account", "The LINE Official Account link has not been added yet")}
        >
          LINE
        </Soon>
      )}
      <a className="btn b-glass" href={COMPANY.phoneHref}>
        {t("โทร", "Call")}
      </a>
      <Link className="btn b-pri" href={href}>
        {text}
      </Link>
    </div>
  );
}
