import type { Metadata } from "next";
import { ListenerProfileView } from "@/features/listeners/ListenerProfileView";

export const metadata: Metadata = { title: "Listener Profile | Heylo" };

export default function ListenerProfilePage({ params }: { params: { id: string } }) {
  return <ListenerProfileView listenerId={params.id} />;
}
