import { say, type Lang } from "@/lib/lang";
import { Link } from "@/components/link";
import type { Post } from "@/content/posts";
import { UNIT_CHIP, unitLabel } from "@/content/types";
import type { Work } from "@/content/works";
import { phrases, Thai } from "@/lib/thai";
import { Icon } from "./icon";
import { Scene, WorkPhoto } from "./media";

const CARD_SIZES = "(max-width: 600px) 84vw, (max-width: 1080px) 50vw, 33vw";

export function WorkCard({
  work,
  lang,
  heading: Heading = "h3",
  sizes = CARD_SIZES,
}: {
  work: Work;
  lang: Lang;
  heading?: "h2" | "h3" | "h4";
  sizes?: string;
}) {
  const t = say(lang);
  return (
    <Thai>
      <Link className="work glass lift" href={`/works/${work.id}`}>
        <div className="th">
          <WorkPhoto work={work} sizes={sizes} />
        </div>
        <div className="wt">
          <div className="mt">
            <span className="chip c-grad">{work.kind}</span>
            <span>{work.client || t("ชื่อลูกค้า", "Client name")}</span>
          </div>
          <Heading>{work.title}</Heading>
          <p className="loc">
            <Icon name="pin" />
            {work.place || t("สถานที่จัดงาน", "Event venue")}
          </p>
        </div>
      </Link>
    </Thai>
  );
}

export function PostCard({ post, lang, intro }: { post: Post; lang: Lang; intro?: boolean }) {
  const t = say(lang);
  return (
    <Thai>
      <Link className="post glass lift" href={`/insights/${post.id}`}>
        <div className="th">
          <Scene name={post.scene} />
        </div>
        <div className="wt">
          <span className={`chip ${UNIT_CHIP[post.unit]}`}>{unitLabel(t)[post.unit]}</span>
          <h3>{phrases(post.title)}</h3>
          {intro && <p>{phrases(post.intro)}</p>}
        </div>
      </Link>
    </Thai>
  );
}

/** The large card at the top of the articles page. */
export function FeaturedPost({ post, lang }: { post: Post; lang: Lang }) {
  const t = say(lang);
  return (
    <Thai>
      <Link className="feat glass lift" href={`/insights/${post.id}`}>
        <div className="th">
          <Scene name={post.scene} />
        </div>
        <div className="wt">
          <span className={`chip ${UNIT_CHIP[post.unit]}`}>{unitLabel(t)[post.unit]}</span>
          <h2>{phrases(post.title)}</h2>
          <p>{phrases(post.intro)}</p>
          <span className="go2">
            {t("อ่านบทความ", "Read the article")}
            <Icon name="arrow" />
          </span>
        </div>
      </Link>
    </Thai>
  );
}
