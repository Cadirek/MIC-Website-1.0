import { CareersPage, careersMeta } from "@/views/careers";

export const metadata = careersMeta("en");

export default function Page() {
  return <CareersPage lang="en" />;
}
