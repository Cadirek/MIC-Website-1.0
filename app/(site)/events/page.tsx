import { EventsPage, eventsMeta } from "@/views/events";

export const metadata = eventsMeta("th");

export default function Page() {
  return <EventsPage lang="th" />;
}
