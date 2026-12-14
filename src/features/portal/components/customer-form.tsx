"use client";

import type { FormEvent } from "react";
import type { Customer } from "../data";
import { SurfaceCard } from "./surface-card";

export type NewCustomer = Pick<Customer, "name" | "phone" | "email" | "source" | "tags">;

interface CustomerFormProps {
  onSave: (customer: NewCustomer) => void;
  onCancel: () => void;
}

export function CustomerForm({ onSave, onCancel }: CustomerFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSave({
      name: String(formData.get("name")).trim(),
      phone: String(formData.get("phone")).trim(),
      email: String(formData.get("email")).trim(),
      source: String(formData.get("source")),
      tags: String(formData.get("tags"))
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    });
  }

  return (
    <SurfaceCard className="p-4 sm:p-5">
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        <label className="grid gap-1.5 text-sm font-medium">
          Full name
          <input name="name" required maxLength={120} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Phone
          <input name="phone" type="tel" required maxLength={32} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" maxLength={254} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Source
          <select name="source" className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
            <option>Web</option>
            <option>SMS</option>
            <option>Walk-in</option>
            <option>Referral</option>
            <option>Other</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          Tags <span className="font-normal text-[var(--fyne-secondary-text)]">(separate with commas)</span>
          <input name="tags" maxLength={240} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <div className="flex flex-wrap justify-end gap-2 sm:col-span-2">
          <button type="button" onClick={onCancel} className="min-h-11 rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Cancel</button>
          <button type="submit" className="min-h-11 rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Add customer</button>
        </div>
      </form>
    </SurfaceCard>
  );
}
