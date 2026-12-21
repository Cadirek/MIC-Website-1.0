import { say, type Lang } from "@/lib/lang";
import { pageMeta } from "@/lib/page-meta";
import { PostCard, FeaturedPost } from "@/components/cards";
import { PostsPage } from "@/components/filter-list";
import { Thai } from "@/lib/thai";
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
              <p className="eb">Insights</p>
              <h1>
                {t(
                  <>
                    บทความและ<span className="g nw">ความรู้</span>
                  </>,
                  <>
                    Articles and <span className="g">insights</span>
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
          items={posts(t).map((post) => ({
            id: post.id,
            kind: unitLabel(t)[post.unit],
            card: <PostCard lang={lang} post={post} intro />,
            featured: <FeaturedPost lang={lang} post={post} />,
          }))}
        />
      </div>
    </Thai>
  );
}
