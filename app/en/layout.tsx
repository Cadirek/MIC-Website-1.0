import type { ReactNode } from "react";
import { SiteLayout, siteMeta } from "../site-layout";

export const metadata = siteMeta("en");

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
