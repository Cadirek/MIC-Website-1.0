import { POST_IDS } from "@/content/posts";
import { ArticlePage, postMeta } from "@/views/article";

/* These pages are built in advance, so opening one is quick without a placeholder. */
export const instant = false;

export const generateStaticParams = () => POST_IDS.map((id) => ({ id }));

export const generateMetadata = async ({ params }: PageProps<"/en/insights/[id]">) => postMeta("en", (await params).id);

export default async function Page({ params }: PageProps<"/en/insights/[id]">) {
  return <ArticlePage lang="en" id={(await params).id} />;
}
