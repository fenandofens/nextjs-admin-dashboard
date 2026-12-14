import Link from "next/link";
import { bookings, formatUgx } from "../data";
import { SurfaceCard } from "./surface-card";

export function BookingPreview() {
  return (
    <SurfaceCard className="p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--fyne-primary-text)]">Upcoming bookings</h2>
          <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Today and the next 7 days</p>
        </div>
        <Link className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--fyne-primary-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" href="/bookings">
          View all
        </Link>
      </div>
      <ul className="divide-y divide-[var(--fyne-border)]">
        {bookings.slice(0, 3).map((booking) => (
          <li key={booking.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[var(--fyne-primary-text)]">{booking.customer}</p>
              <p className="mt-1 truncate text-xs text-[var(--fyne-secondary-text)]">{booking.service} · {booking.startsAt}</p>
            </div>
            <p className="text-sm font-medium text-[var(--fyne-primary-text)]">{formatUgx(booking.amount)}</p>
          </li>
        ))}
      </ul>
    </SurfaceCard>
  );
}
