import { say, type Lang } from "@/lib/lang";
import { Link } from "@/components/link";
import { Thai } from "@/lib/thai";

export function NotFoundPage({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner">
        <section className="ph cen">
          <div className="wrap">
            <p className="eb">404</p>
            <h1>{t("ไม่พบหน้านี้", "Page not found")}</h1>
            <p className="lead">
              {t(
                "ลิงก์อาจเปลี่ยนไปแล้ว ลองเริ่มจากหน้าแรกหรือติดต่อเรา",
                "The link may have changed. Try the home page or contact us.",
              )}
            </p>
            <div className="row mid">
              <Link className="btn b-pri" href="/">
                {t("กลับหน้าแรก", "Back to home")}
              </Link>
              <Link className="btn b-glass" href="/contact">
                {t("ติดต่อเรา", "Contact us")}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
