import type { Metadata } from "next";
import { CirclesView } from "@/features/circles/CirclesView";

export const metadata: Metadata = { title: "Listening Circles | Heylo" };

export default function CirclesPage() {
  return <CirclesView />;
}
