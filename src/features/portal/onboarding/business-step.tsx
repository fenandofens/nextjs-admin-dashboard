import type { OnboardingStepProps } from "./types";

export function BusinessStep({ draft, onChange }: OnboardingStepProps) {
  return (
    <section aria-labelledby="business-step-title">
      <h2 id="business-step-title" className="text-lg font-semibold">Business details</h2>
      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Create the organisation and assign its first owner.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Business name
          <input required maxLength={120} value={draft.organisationName} onChange={(event) => onChange("organisationName", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          URL slug
          <input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxLength={63} value={draft.organisationSlug} onChange={(event) => onChange("organisationSlug", event.target.value.toLowerCase())} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
          <span className="text-xs font-normal text-[var(--fyne-secondary-text)]">Lowercase letters, numbers, and hyphens.</span>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Owner email
          <input required type="email" maxLength={254} value={draft.ownerEmail} onChange={(event) => onChange("ownerEmail", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Timezone
          <select value={draft.timezone} onChange={(event) => onChange("timezone", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
            <option value="Africa/Kampala">Africa/Kampala (EAT)</option>
            <option value="Africa/Nairobi">Africa/Nairobi (EAT)</option>
            <option value="Africa/Dar_es_Salaam">Africa/Dar es Salaam (EAT)</option>
          </select>
        </label>
      </div>
    </section>
  );
}
