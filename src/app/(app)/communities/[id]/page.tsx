import type { Metadata } from "next";
import { CommunityDetailView } from "@/features/communities/CommunityDetailView";

export const metadata: Metadata = { title: "Community | Heylo" };

export default function CommunityPage({ params }: { params: { id: string } }) {
  return <CommunityDetailView communityId={params.id} />;
}
