import type { Metadata } from "next";
import { BookingFlow } from "@/features/listeners/BookingFlow";

export const metadata: Metadata = { title: "Book Session | Heylo" };

export default function BookingPage({ params }: { params: { id: string } }) {
  return <BookingFlow listenerId={params.id} />;
}
