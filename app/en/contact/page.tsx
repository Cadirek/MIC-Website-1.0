import { ContactPage, contactMeta } from "@/views/contact";

export const metadata = contactMeta("en");

export default function Page() {
  return <ContactPage lang="en" />;
}
