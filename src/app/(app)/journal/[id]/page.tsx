import type { Metadata } from "next";
import { JournalEntryView } from "@/features/journal/JournalEntryView";

export const metadata: Metadata = { title: "Journal Entry | Heylo" };

export default function JournalEntryPage({ params }: { params: { id: string } }) {
  return <JournalEntryView entryId={params.id} />;
}
