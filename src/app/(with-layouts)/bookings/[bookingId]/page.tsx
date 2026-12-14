import { notFound } from "next/navigation";
import { BookingDetailView } from "@/features/portal/booking-detail-view";
import { bookings } from "@/features/portal/data";

export default async function BookingPage({ params }: { params: Promise<{ bookingId: string }> }) {
  const { bookingId } = await params;
  const booking = bookings.find((item) => item.id === bookingId);
  if (!booking) notFound();
  return <BookingDetailView booking={booking} />;
}
