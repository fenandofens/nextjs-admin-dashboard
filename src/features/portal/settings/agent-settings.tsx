import { SettingsFieldInput } from "./settings-field";
import type { SettingsFieldsProps } from "./types";

export function AgentSettings({ value, onChange }: SettingsFieldsProps) {
  return (
    <section className="rounded-2xl border border-[var(--fyne-border)] p-4 sm:p-5" aria-labelledby="agent-settings-title">
      <h2 id="agent-settings-title" className="font-semibold">Assistant settings</h2>
      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Configure the customer-facing assistant’s name, tone, and booking guidance.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <SettingsFieldInput value={value} onChange={onChange} field="agentName" label="Assistant name" maxLength={80} />
        <label className="grid gap-1.5 text-sm font-medium">
          Tone
          <select value={value.agentTone} onChange={(event) => onChange("agentTone", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
            <option>Warm and professional</option>
            <option>Friendly and casual</option>
            <option>Formal and concise</option>
          </select>
        </label>
        <SettingsFieldInput value={value} onChange={onChange} field="bookingLeadTime" label="Booking lead time (hours)" type="number" min={0} />
        <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
          Knowledge notes
          <textarea value={value.knowledgeNotes} onChange={(event) => onChange("knowledgeNotes", event.target.value)} maxLength={2000} rows={4} className="min-w-0 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] p-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
      </div>
    </section>
  );
}
