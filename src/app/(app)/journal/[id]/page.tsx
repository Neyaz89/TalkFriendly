import type { Metadata } from "next";
import { JournalEntryView } from "@/features/journal/JournalEntryView";

export const metadata: Metadata = { title: "Journal Entry | Heylo" };

export default async function JournalEntryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <JournalEntryView entryId={id} />;
}
