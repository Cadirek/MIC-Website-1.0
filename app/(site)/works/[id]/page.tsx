import { WORK_IDS } from "@/content/works";
import { WorkDetail, workMeta } from "@/views/work-detail";

/* These pages are built in advance, so opening one is quick without a placeholder. */
export const instant = false;

export const generateStaticParams = () => WORK_IDS.map((id) => ({ id }));

export const generateMetadata = async ({ params }: PageProps<"/works/[id]">) => workMeta("th", (await params).id);

export default async function Page({ params }: PageProps<"/works/[id]">) {
  return <WorkDetail lang="th" id={(await params).id} />;
}
