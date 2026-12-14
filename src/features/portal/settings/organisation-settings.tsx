import { SettingsFieldInput } from "./settings-field";
import type { SettingsFieldsProps } from "./types";

export function OrganisationSettings({ value, onChange }: SettingsFieldsProps) {
  return (
    <section className="rounded-2xl border border-[var(--fyne-border)] p-4 sm:p-5" aria-labelledby="organisation-settings-title">
      <h2 id="organisation-settings-title" className="font-semibold">Organisation and payments</h2>
      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Business identity, timezone, and payment instructions shown to customers.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <SettingsFieldInput value={value} onChange={onChange} field="organisationName" label="Business name" maxLength={120} />
        <label className="grid gap-1.5 text-sm font-medium">
          Timezone
          <select value={value.timezone} onChange={(event) => onChange("timezone", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
            <option value="Africa/Kampala">Africa/Kampala</option>
            <option value="Africa/Nairobi">Africa/Nairobi</option>
            <option value="Africa/Dar_es_Salaam">Africa/Dar es Salaam</option>
          </select>
        </label>
        <SettingsFieldInput value={value} onChange={onChange} field="merchantName" label="Merchant name" maxLength={120} />
        <SettingsFieldInput value={value} onChange={onChange} field="merchantNumber" label="Merchant number" maxLength={32} helper="Displayed as payment instructions; verify changes before publishing." />
      </div>
    </section>
  );
}
