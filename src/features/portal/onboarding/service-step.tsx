import type { OnboardingStepProps } from "./types";

export function ServiceStep({ draft, onChange }: OnboardingStepProps) {
  return (
    <section aria-labelledby="service-step-title">
      <h2 id="service-step-title" className="text-lg font-semibold">First service</h2>
      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Add an initial bookable service. You can manage more services in settings later.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          Service name
          <input required maxLength={120} value={draft.serviceName} onChange={(event) => onChange("serviceName", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Price (UGX)
          <input required type="number" min="0" step="1000" inputMode="numeric" value={draft.servicePrice} onChange={(event) => onChange("servicePrice", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Duration (minutes)
          <input required type="number" min="15" step="15" inputMode="numeric" value={draft.serviceDuration} onChange={(event) => onChange("serviceDuration", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
      </div>
    </section>
  );
}
