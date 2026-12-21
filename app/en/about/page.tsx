import { AboutPage, aboutMeta } from "@/views/about";

export const metadata = aboutMeta("en");

export default function Page() {
  return <AboutPage lang="en" />;
}
