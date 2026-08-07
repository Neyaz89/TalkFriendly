import type { Metadata } from "next";
import { MoodsView } from "@/features/moods/MoodsView";

export const metadata: Metadata = { title: "Mood Analytics | Heylo" };

export default function MoodsPage() {
  return <MoodsView />;
}
