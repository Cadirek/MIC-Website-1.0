import { EventsPage, eventsMeta } from "@/views/events";

export const metadata = eventsMeta("en");

export default function Page() {
  return <EventsPage lang="en" />;
}
