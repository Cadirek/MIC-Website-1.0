import { say, type Lang } from "@/lib/lang";
import { Link } from "@/components/link";
import type { Post } from "@/content/posts";
import { UNIT_CHIP, unitLabel } from "@/content/types";
import type { Work } from "@/content/works";
import { phrases, Thai } from "@/lib/thai";
import { Icon } from "./icon";
import { Photo, WorkPhoto } from "./media";

const CARD_SIZES = "(max-width: 600px) 84vw, (max-width: 1080px) 50vw, 33vw";

export function WorkCard({
  work,
  lang,
  heading: Heading = "h3",
  sizes = CARD_SIZES,
  first,
}: {
  work: Work;
  lang: Lang;
  heading?: "h2" | "h3" | "h4";
  sizes?: string;
  /** For the first card of a page. */
  first?: boolean;
}) {
  const t = say(lang);
  return (
    <Thai>
      <Link className="work glass lift" href={`/works/${work.id}`}>
        <div className="th">
          <WorkPhoto work={work} sizes={sizes} first={first} />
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

/** "full" is for the articles page: a page-level heading and a "read more" line. */
export function PostCard({ post, lang, full, first }: { post: Post; lang: Lang; full?: boolean; first?: boolean }) {
  const t = say(lang);
  const Heading = full ? "h2" : "h3";
  return (
    <Thai>
      <Link className="post glass lift" href={`/insights/${post.id}`}>
        <div className="th">
          <Photo {...post.photo} alt="" sizes={CARD_SIZES} first={first} />
        </div>
        <div className="wt">
          <span className={`chip ${UNIT_CHIP[post.unit]}`}>{unitLabel(t)[post.unit]}</span>
          <Heading>{phrases(post.title)}</Heading>
          {full && (
            <span className="more">
              {t("อ่านเพิ่มเติม", "Read more")}
              <Icon name="arrow" />
            </span>
          )}
        </div>
      </Link>
    </Thai>
  );
}
