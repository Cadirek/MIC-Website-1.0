import { InsightsIndex, insightsMeta } from "@/views/insights";

export const metadata = insightsMeta("en");

export default function Page() {
  return <InsightsIndex lang="en" />;
}
