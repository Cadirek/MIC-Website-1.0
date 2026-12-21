import { pageMeta } from "@/lib/page-meta";
import { HomePage } from "@/views/home";

export const metadata = pageMeta("en", "/", {});

export default function Page() {
  return <HomePage lang="en" />;
}
