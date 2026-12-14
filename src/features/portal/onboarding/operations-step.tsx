import type { OnboardingStepProps } from "./types";

export function OperationsStep({ draft, onChange }: OnboardingStepProps) {
  return (
    <section aria-labelledby="operations-step-title">
      <h2 id="operations-step-title" className="text-lg font-semibold">Agent and availability</h2>
      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Set the assistant’s voice and the first booking schedule.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Assistant name
          <input required maxLength={80} value={draft.agentName} onChange={(event) => onChange("agentName", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Tone
          <select value={draft.tone} onChange={(event) => onChange("tone", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
            <option>Warm and professional</option>
            <option>Friendly and casual</option>
            <option>Formal and concise</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Consultation fee (UGX)
          <input required type="number" min="0" step="1000" inputMode="numeric" value={draft.consultationFee} onChange={(event) => onChange("consultationFee", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Booking lead time (hours)
          <input required type="number" min="0" max="720" value={draft.bookingLeadTime} onChange={(event) => onChange("bookingLeadTime", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          Opening hours
          <input required maxLength={160} value={draft.openingHours} onChange={(event) => onChange("openingHours", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
      </div>
    </section>
  );
}
