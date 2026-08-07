import type { Metadata } from "next";
import { JournalListView } from "@/features/journal/JournalListView";

export const metadata: Metadata = { title: "Journal | Heylo" };

export default function JournalPage() {
  return <JournalListView />;
}
