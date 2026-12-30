import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { Link } from "@/components/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/cards";
import { Icon } from "@/components/icon";
import { Photo } from "@/components/media";
import { ARTICLES, type ArticleId } from "@/content/articles";
import { findPost, posts } from "@/content/posts";
import { UNIT_CHIP, unitLabel } from "@/content/types";
import { phrases, plain, Thai } from "@/lib/thai";

export const postMeta = (lang: Lang, id: string) => {
  const post = findPost(say(lang), id);
  return post ? pageMeta(lang, `/insights/${id}`, { title: plain(post.title), description: plain(post.intro) }) : {};
};

export function ArticlePage({ lang, id }: { lang: Lang; id: string }) {
  const t = say(lang);
  const post = findPost(t, id);
  if (!post) notFound();
  const { Body, headings } = ARTICLES[post.id as ArticleId];
  const staffing = post.unit === "outsourcing";
  const by = post.by ? t(`โดย ${post.by} · `, `By ${post.by} · `) : "";
  const all = posts(t);
  const place = all.findIndex((other) => other.id === post.id);
  // The articles after this one, then those before it, with the same topic first.
  const others = [...all.slice(place + 1), ...all.slice(0, place)];
  const next = [
    ...others.filter((other) => other.unit === post.unit),
    ...others.filter((other) => other.unit !== post.unit),
  ].slice(0, 3);
  return (
    <Thai>
      <div className="inner">
        <section className="ph">
          <div className="wrap">
            <Link className="back" href="/insights">
              <Icon name="back" />
              {t("บทความทั้งหมด", "All articles")}
            </Link>
            <div className="split ah">
              <div>
                <span className={`chip ${UNIT_CHIP[post.unit]}`}>{unitLabel(t)[post.unit]}</span>
                <h1>{phrases(post.title)}</h1>
                <p className="meta">
                  {t(
                    `${by}อัปเดต${post.updated} · อ่านประมาณ ${post.minutes} นาที`,
                    `${by}Updated ${post.updated} · ${post.minutes} min read`,
                  )}
                </p>
                <p className="lead">{phrases(post.intro)}</p>
              </div>
              <div className="pic">
                <Photo {...post.photo} alt="" first />
              </div>
            </div>
            <div className="ax">
              <nav className="toc" aria-label={t("หัวข้อในบทความ", "Sections in this article")}>
                <b>{t("ในบทความนี้", "In this article")}</b>
                {headings(t).map((heading, i) => (
                  <a href={`#part-${i + 1}`} key={heading}>
                    {heading}
                  </a>
                ))}
              </nav>
              <Body lang={lang} />
            </div>
            <div className="cta on aend">
              <div>
                <h2>
                  {staffing
                    ? t("กำลังหาผู้ให้บริการ Outsource", "Looking for an outsourcing provider?")
                    : t("กำลังวางแผนงานอีเวนต์", "Planning an event?")}
                </h2>
                <p>
                  {staffing
                    ? t(
                        "ให้เราช่วยเทียบสวัสดิการและเสนอราคาที่แจกแจงทุกรายการ",
                        "We can compare benefits for you and prepare a quote with every item listed",
                      )
                    : t(
                        "ส่ง Brief สั้นๆ แล้วให้ทีมงานช่วยวางแผนและเช็กใบอนุญาต",
                        "Send a short brief and our team will help with planning and permits",
                      )}
                </p>
              </div>
              <div className="row">
                <Link className="btn b-pri" href={staffing ? "/contact?service=outsourcing" : "/events#brief"}>
                  {staffing ? t("ขอใบเสนอราคา", "Get a quote") : t("ส่ง Brief งาน", "Send a brief")}
                  <Icon name="arrow" />
                </Link>
              </div>
            </div>
            <h2 className="t">
              {t(
                <>
                  อ่าน<span className="g">ต่อ</span>
                </>,
                <>
                  Read <span className="g">next</span>
                </>,
              )}
            </h2>
            <div className="plist">
              {next.map((other) => (
                <PostCard lang={lang} post={other} key={other.id} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </Thai>
  );
}
