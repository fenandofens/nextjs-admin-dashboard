import { SettingsFieldInput } from "./settings-field";
import type { SettingsFieldsProps } from "./types";

export function ServiceSettings({ value, onChange }: SettingsFieldsProps) {
  return (
    <section className="rounded-2xl border border-[var(--fyne-border)] p-4 sm:p-5" aria-labelledby="service-settings-title">
      <h2 id="service-settings-title" className="font-semibold">Services and availability</h2>
      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">The active service and weekly booking window for this preview organisation.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <SettingsFieldInput value={value} onChange={onChange} field="serviceName" label="Service name" maxLength={120} />
        <SettingsFieldInput value={value} onChange={onChange} field="servicePrice" label="Price (UGX)" type="number" min={0} />
        <SettingsFieldInput value={value} onChange={onChange} field="serviceDuration" label="Duration (minutes)" type="number" min={15} />
        <SettingsFieldInput value={value} onChange={onChange} field="availableDays" label="Available days" maxLength={100} />
        <SettingsFieldInput value={value} onChange={onChange} field="opensAt" label="Opens at" type="time" />
        <SettingsFieldInput value={value} onChange={onChange} field="closesAt" label="Closes at" type="time" />
      </div>
    </section>
  );
}
