"use client";

import { useMemo, useState } from "react";
import { PageHeading } from "./components/page-heading";
import { BookingFilters } from "./components/booking-filters";
import { BookingList } from "./components/booking-list";
import { SurfaceCard } from "./components/surface-card";
import { bookings as initialBookings, type Booking } from "./data";

export function BookingView() {
  const [bookings, setBookings] = useState(initialBookings);
  const [status, setStatus] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const filtered = useMemo(
    () => bookings
      .filter((booking) => {
        const date = booking.startsAtIso.slice(0, 10);
        return (
          (status === "all" || booking.status === status) &&
          (!startDate || date >= startDate) &&
          (!endDate || date <= endDate)
        );
      })
      .sort((left, right) => Date.parse(left.startsAtIso) - Date.parse(right.startsAtIso)),
    [bookings, endDate, startDate, status],
  );

  function updateStatus(bookingId: string, nextStatus: Booking["status"]) {
    setBookings((current) => current.map((booking) =>
      booking.id === bookingId ? { ...booking, status: nextStatus } : booking,
    ));
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading title="Bookings" description="Review reservations, payment references, and booking status." />
      <SurfaceCard className="p-4 sm:p-5">
        <BookingFilters
          status={status}
          startDate={startDate}
          endDate={endDate}
          onStatusChange={setStatus}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
        <p className="mt-3 text-sm text-[var(--fyne-secondary-text)]" aria-live="polite">
          Showing {filtered.length} booking{filtered.length === 1 ? "" : "s"}
        </p>
      </SurfaceCard>
      <BookingList bookings={filtered} onStatusChange={updateStatus} />
      <p className="text-xs text-[var(--fyne-secondary-text)]">Preview data only. Status changes are held in this browser session.</p>
    </div>
  );
}
