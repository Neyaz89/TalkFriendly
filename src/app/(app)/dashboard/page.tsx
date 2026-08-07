import type { Metadata } from "next";
import { DashboardView } from "@/features/dashboard/DashboardView";

export const metadata: Metadata = { title: "Dashboard | TalkFriendly" };

export default function DashboardPage() {
  return <DashboardView />;
}
