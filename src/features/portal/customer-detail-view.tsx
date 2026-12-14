"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Badge } from "@/components/tailgrids/core/badge";
import { bookings, customerFollowUps, customerInteractions, formatUgx, type Customer } from "./data";
import { PageHeading } from "./components/page-heading";
import { SurfaceCard } from "./components/surface-card";
import { maskedPhone } from "./data";

interface CustomerDetailViewProps {
  customer: Customer;
}

export function CustomerDetailView({ customer }: CustomerDetailViewProps) {
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [interactions, setInteractions] = useState(customerInteractions[customer.id] ?? []);
  const [followUps, setFollowUps] = useState(customerFollowUps[customer.id] ?? []);
  const customerBookings = bookings.filter((booking) => booking.customerId === customer.id);

  function addNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const note = String(formData.get("note")).trim();
    if (!note) return;

    setInteractions((current) => [{
      id: `INT-${Date.now()}`,
      type: "note",
      summary: note,
      occurredAt: new Date().toISOString(),
      createdBy: "Owner",
    }, ...current]);
    form.reset();
  }

  function addFollowUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const note = String(formData.get("followUpNote")).trim();
    const dueAt = String(formData.get("dueAt"));
    if (!note || !dueAt) return;

    setFollowUps((current) => [{
      id: `FU-${Date.now()}`,
      dueAt,
      note,
      status: "open",
    }, ...current]);
    form.reset();
  }

  function revealPhone() {
    if (!phoneRevealed) {
      setInteractions((current) => [{
        id: `INT-${Date.now()}`,
        type: "note",
        summary: "Phone number revealed by owner.",
        occurredAt: new Date().toISOString(),
        createdBy: "Owner",
      }, ...current]);
    }
    setPhoneRevealed((revealed) => !revealed);
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading
        title={customer.name}
        description={`Customer record ${customer.id} · Last contact ${customer.lastContact}`}
        action={<Link href="/crm" className="inline-flex min-h-11 items-center rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Back to CRM</Link>}
      />

      <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
        <SurfaceCard className="p-5">
          <h2 className="font-semibold">Contact details</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-[var(--fyne-secondary-text)]">Phone</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-2">
                <span>{phoneRevealed ? customer.phone : maskedPhone(customer.phone)}</span>
                <button type="button" onClick={revealPhone} aria-pressed={phoneRevealed} className="min-h-9 rounded-lg border border-[var(--fyne-border)] px-3 text-xs font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
                  {phoneRevealed ? "Mask" : "Reveal"}
                </button>
              </dd>
            </div>
            <div><dt className="text-[var(--fyne-secondary-text)]">Email</dt><dd className="mt-1 break-all">{customer.email || "No email provided"}</dd></div>
            <div><dt className="text-[var(--fyne-secondary-text)]">Source</dt><dd className="mt-1">{customer.source}</dd></div>
          </dl>
          <div className="mt-5 flex flex-wrap gap-2">
            {customer.tags.map((tag) => <Badge key={tag} color="gray">{tag}</Badge>)}
          </div>
          <p className="mt-4 text-xs leading-5 text-[var(--fyne-secondary-text)]">Phone reveal is recorded in this preview timeline. Server audit logging will be connected with the CRM data layer.</p>
        </SurfaceCard>

        <div className="space-y-4">
          <SurfaceCard className="p-5">
            <h2 className="font-semibold">Bookings and payments</h2>
            {customerBookings.length ? (
              <ul className="mt-4 divide-y divide-[var(--fyne-border)]">
                {customerBookings.map((booking) => (
                  <li key={booking.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <Link href={`/bookings/${booking.id}`} className="font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">{booking.service}</Link>
                      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">{booking.startsAt} · {booking.paymentReference}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{formatUgx(booking.amount)}</p>
                      <p className="mt-1 text-xs capitalize text-[var(--fyne-secondary-text)]">{booking.paymentStatus.replace("_", " ")}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-3 text-sm text-[var(--fyne-secondary-text)]">No bookings yet.</p>}
          </SurfaceCard>

          <SurfaceCard className="p-5">
            <h2 className="font-semibold">Follow-ups</h2>
            <form className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_180px_auto]" onSubmit={addFollowUp}>
              <label className="grid gap-1.5 text-sm font-medium">
                Follow-up note
                <input name="followUpNote" required maxLength={240} className="h-11 min-w-0 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Due date
                <input name="dueAt" type="date" required className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
              </label>
              <button type="submit" className="min-h-11 self-end rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Add</button>
            </form>
            <ul className="mt-4 divide-y divide-[var(--fyne-border)]">
              {followUps.map((followUp) => (
                <li key={followUp.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-sm font-medium">{followUp.note}</p>
                    <p className="mt-1 text-xs text-[var(--fyne-secondary-text)]">Due {followUp.dueAt} · {followUp.status}</p>
                  </div>
                  {followUp.status !== "done" && (
                    <button type="button" onClick={() => setFollowUps((current) => current.map((item) => item.id === followUp.id ? { ...item, status: "done" } : item))} className="min-h-9 rounded-lg border border-[var(--fyne-border)] px-3 text-xs font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Mark done</button>
                  )}
                </li>
              ))}
              {followUps.length === 0 && <li className="py-3 text-sm text-[var(--fyne-secondary-text)]">No follow-ups scheduled.</li>}
            </ul>
          </SurfaceCard>
        </div>
      </div>

      <SurfaceCard className="p-5">
        <h2 className="font-semibold">Interaction timeline and notes</h2>
        <form className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]" onSubmit={addNote}>
          <label className="grid gap-1.5 text-sm font-medium">
            Add a note
            <textarea name="note" required maxLength={1000} rows={3} className="min-w-0 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] p-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
          </label>
          <button type="submit" className="min-h-11 self-end rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Add note</button>
        </form>
        <ol className="mt-5 space-y-4">
          {interactions.map((interaction) => (
            <li key={interaction.id} className="border-l-2 border-[var(--fyne-border)] pl-4">
              <p className="text-sm font-medium">{interaction.summary}</p>
              <p className="mt-1 text-xs capitalize text-[var(--fyne-secondary-text)]">{interaction.type} · {interaction.createdBy} · {new Intl.DateTimeFormat("en-UG", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Kampala" }).format(new Date(interaction.occurredAt))}</p>
            </li>
          ))}
        </ol>
      </SurfaceCard>
      <p className="text-xs text-[var(--fyne-secondary-text)]">Preview data only. Notes, follow-ups, and phone reveal events are held in this browser session.</p>
    </div>
  );
}
