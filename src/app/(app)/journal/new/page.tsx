import type { Metadata } from "next";
import { JournalEditor } from "@/features/journal/JournalEditor";

export const metadata: Metadata = { title: "New Entry | Journal | Heylo" };

export default function NewJournalPage() {
  return <JournalEditor />;
}
