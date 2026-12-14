"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/tailgrids/core/badge";
import type { Booking } from "./data";
import { formatUgx } from "./data";
import { PageHeading } from "./components/page-heading";
import { SurfaceCard } from "./components/surface-card";

interface BookingDetailViewProps {
  booking: Booking;
}

function toIcsDate(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

function downloadCalendarInvite(booking: Booking) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Fyne Portal//Booking//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${escapeIcsText(booking.id)}@fyne-portal`,
    `DTSTAMP:${toIcsDate(new Date().toISOString())}`,
    `DTSTART:${toIcsDate(booking.startsAtIso)}`,
    `DTEND:${toIcsDate(booking.endsAtIso)}`,
    `SUMMARY:${escapeIcsText(`${booking.service} - ${booking.customer}`)}`,
    `DESCRIPTION:${escapeIcsText(`Booking reference ${booking.id}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${booking.id}.ics`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

const statusColor = {
  confirmed: "success",
  pending_payment: "warning",
  completed: "gray",
  cancelled: "error",
  no_show: "error",
} as const;

export function BookingDetailView({ booking }: BookingDetailViewProps) {
  const [status, setStatus] = useState(booking.status);
  const [paymentStatus, setPaymentStatus] = useState(booking.paymentStatus);
  const [referenceVerified, setReferenceVerified] = useState(false);

  function verifyPaymentReference() {
    setReferenceVerified(true);
    setPaymentStatus("paid");
    setStatus((current) => current === "pending_payment" ? "confirmed" : current);
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading
        title={`Booking ${booking.id}`}
        description={booking.startsAt}
        action={<Link href="/bookings" className="inline-flex min-h-11 items-center rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Back to bookings</Link>}
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <SurfaceCard className="p-5">
          <h2 className="font-semibold">Reservation</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-[var(--fyne-secondary-text)]">Customer</dt>
              <dd className="mt-1"><Link href={`/crm/${booking.customerId}`} className="font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">{booking.customer}</Link></dd>
            </div>
            <div><dt className="text-[var(--fyne-secondary-text)]">Service</dt><dd className="mt-1">{booking.service}</dd></div>
            <div><dt className="text-[var(--fyne-secondary-text)]">Starts</dt><dd className="mt-1">{new Intl.DateTimeFormat("en-UG", { dateStyle: "full", timeStyle: "short", timeZone: "Africa/Kampala" }).format(new Date(booking.startsAtIso))}</dd></div>
            <div><dt className="text-[var(--fyne-secondary-text)]">Fee</dt><dd className="mt-1">{formatUgx(booking.amount)}</dd></div>
          </dl>
          <button type="button" onClick={() => downloadCalendarInvite(booking)} className="mt-5 min-h-11 rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
            Download calendar invite
          </button>
        </SurfaceCard>
        <SurfaceCard className="p-5">
          <h2 className="font-semibold">Booking status</h2>
          <Badge className="mt-4" color={statusColor[status]}>{status.replace("_", " ")}</Badge>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => setStatus("completed")} disabled={status === "completed" || status === "cancelled"} className="min-h-11 rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] disabled:cursor-not-allowed disabled:opacity-50">Mark completed</button>
            <button type="button" onClick={() => setStatus("cancelled")} disabled={status === "completed" || status === "cancelled"} className="min-h-11 rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] disabled:cursor-not-allowed disabled:opacity-50">Cancel booking</button>
            <button type="button" onClick={() => setStatus("no_show")} disabled={status === "completed" || status === "cancelled" || status === "no_show"} className="min-h-11 rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] disabled:cursor-not-allowed disabled:opacity-50">Mark no-show</button>
          </div>
        </SurfaceCard>
      </div>
      <SurfaceCard className="p-5">
        <h2 className="font-semibold">Payment reference</h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
          <div><dt className="text-[var(--fyne-secondary-text)]">Reference</dt><dd className="mt-1 font-medium">{booking.paymentReference}</dd></div>
          <div><dt className="text-[var(--fyne-secondary-text)]">Amount</dt><dd className="mt-1">{formatUgx(booking.amount)}</dd></div>
          <div><dt className="text-[var(--fyne-secondary-text)]">Payment status</dt><dd className="mt-1 capitalize">{paymentStatus}</dd></div>
        </dl>
        {paymentStatus !== "paid" && (
          <div className="mt-5 rounded-xl border border-[var(--fyne-border)] p-4">
            <p className="text-sm font-medium">Staff verification preview</p>
            <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Production verification will be restricted to authenticated Fyne staff and confirmed on the server.</p>
            <button type="button" onClick={verifyPaymentReference} disabled={referenceVerified} className="mt-3 min-h-11 rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] disabled:cursor-not-allowed disabled:opacity-50">
              {referenceVerified ? "Marked verified in preview" : "Mark reference verified (preview)"}
            </button>
          </div>
        )}
      </SurfaceCard>
      <p className="text-xs text-[var(--fyne-secondary-text)]">Preview data only. Booking updates and payment verification are not persisted to a server.</p>
    </div>
  );
}
