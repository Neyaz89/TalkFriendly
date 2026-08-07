import type { Metadata } from "next";
import { EventsView } from "@/features/events/EventsView";

export const metadata: Metadata = { title: "Events | Heylo" };

export default function EventsPage() {
  return <EventsView />;
}
