import type { ReactNode } from "react";
import { SiteLayout, siteMeta } from "../site-layout";

export const metadata = siteMeta("th");

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout lang="th">{children}</SiteLayout>;
}
