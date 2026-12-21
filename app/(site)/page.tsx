import { pageMeta } from "@/lib/page-meta";
import { HomePage } from "@/views/home";

export const metadata = pageMeta("th", "/", {});

export default function Page() {
  return <HomePage lang="th" />;
}
