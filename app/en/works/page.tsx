import { WorksIndex, worksMeta } from "@/views/works";

export const metadata = worksMeta("en");

export default function Page() {
  return <WorksIndex lang="en" />;
}
