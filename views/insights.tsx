import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { PostCard } from "@/components/cards";
import { PostsPage } from "@/components/filter-list";
import { plain, Thai } from "@/lib/thai";
import { ARTICLES, type ArticleId } from "@/content/articles";
import { posts } from "@/content/posts";
import { unitLabel } from "@/content/types";

export const insightsMeta = (lang: Lang) => {
  const t = say(lang);
  return pageMeta(lang, "/insights", {
    title: t("บทความ", "Insights"),
    description: t(
      "บทความเรื่องการจ้างพนักงาน Outsource และการจัดงานอีเวนต์ สำหรับทีม HR และการตลาด",
      "Articles on outsourced staffing and event planning for HR and marketing teams",
    ),
  });
};

export function InsightsIndex({ lang }: { lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <div className="inner">
        <PostsPage
          header={
            <Thai>
              <h1>
                {t(
                  <>
                    บทความจาก <span className="g nw">MIC</span>
                  </>,
                  <>
                    Articles from <span className="g nw">MIC</span>
                  </>,
                )}
              </h1>
              <p className="lead">
                {t(
                  <>
                    เรื่องที่ HR และทีมการตลาด<span className="nw">ใช้ตัดสินใจได้จริง</span>
                  </>,
                  <>Practical topics that help HR and marketing teams decide</>,
                )}
              </p>
            </Thai>
          }
          kinds={[unitLabel(t).outsourcing, unitLabel(t).events]}
          items={posts(t).map((post, i) => ({
            id: post.id,
            kind: unitLabel(t)[post.unit],
            card: <PostCard lang={lang} post={post} full first={!i} />,
            text: plain(
              [unitLabel(t)[post.unit], post.title, post.intro, ...ARTICLES[post.id as ArticleId].headings(t)].join(
                " ",
              ),
            ),
          }))}
        />
      </div>
    </Thai>
  );
}
