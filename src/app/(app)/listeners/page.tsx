import type { Metadata } from "next";
import { ListenersView } from "@/features/listeners/ListenersView";

export const metadata: Metadata = { title: "Find a Listener | Heylo" };

export default function ListenersPage() {
  return <ListenersView />;
}
