import Link from "next/link";
import { Badge } from "@/components/tailgrids/core/badge";
import type { Booking } from "../data";
import { formatUgx } from "../data";
import { SurfaceCard } from "./surface-card";

const statusColors = {
  confirmed: "success",
  pending_payment: "warning",
  completed: "gray",
  cancelled: "error",
  no_show: "error",
} as const;

interface BookingListProps {
  bookings: Booking[];
  onStatusChange: (bookingId: string, status: Booking["status"]) => void;
}

const bookingStatuses: Booking["status"][] = [
  "confirmed",
  "pending_payment",
  "completed",
  "cancelled",
  "no_show",
];

function isBookingStatus(value: string): value is Booking["status"] {
  return bookingStatuses.some((status) => status === value);
}

export function BookingList({ bookings, onStatusChange }: BookingListProps) {
  return (
    <SurfaceCard className="overflow-hidden p-0">
      {bookings.length === 0 ? (
        <div className="px-5 py-12 text-center">
          <h2 className="font-semibold">No bookings found</h2>
          <p className="mt-2 text-sm text-[var(--fyne-secondary-text)]">Adjust the status or date range to see more results.</p>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--fyne-border)]">
          {bookings.map((booking) => (
            <li key={booking.id} className="grid gap-3 px-4 py-4 sm:grid-cols-[minmax(160px,1fr)_minmax(150px,1fr)_130px_150px] sm:items-center">
              <div className="min-w-0">
                <Link href={`/bookings/${booking.id}`} className="font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">{booking.customer}</Link>
                <p className="mt-1 truncate text-sm text-[var(--fyne-secondary-text)]">{booking.service}</p>
              </div>
              <div>
                <p className="text-sm">{booking.startsAt}</p>
                <p className="mt-1 text-xs text-[var(--fyne-secondary-text)]">{booking.paymentReference}</p>
              </div>
              <Badge color={statusColors[booking.status]}>{booking.status.replace("_", " ")}</Badge>
              <div className="flex items-center justify-between gap-2 sm:justify-end">
                <p className="text-sm font-semibold">{formatUgx(booking.amount)}</p>
                <label className="sr-only" htmlFor={`booking-status-${booking.id}`}>Update status for {booking.id}</label>
                <select
                  id={`booking-status-${booking.id}`}
                  value={booking.status}
                  onChange={(event) => {
                    if (isBookingStatus(event.target.value)) {
                      onStatusChange(booking.id, event.target.value);
                    }
                  }}
                  className="h-9 max-w-32 rounded-lg border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-2 text-xs outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
                >
                  <option value="confirmed">Confirmed</option>
                  <option value="pending_payment">Pending payment</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="no_show">No-show</option>
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}
    </SurfaceCard>
  );
}
