import { SettingsFieldInput } from "./settings-field";
import type { SettingsFieldsProps } from "./types";

export function PartnershipSettings({ value, onChange }: SettingsFieldsProps) {
  return (
    <section className="rounded-2xl border border-[var(--fyne-border)] p-4 sm:p-5" aria-labelledby="partnership-settings-title">
      <h2 id="partnership-settings-title" className="font-semibold">Partnership terms</h2>
      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Preview of the agreed fees and booking-credit recovery arrangement.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <SettingsFieldInput value={value} onChange={onChange} field="setupFee" label="Setup fee (UGX)" type="number" min={0} />
        <SettingsFieldInput value={value} onChange={onChange} field="signingPayment" label="Signing payment (UGX)" type="number" min={0} />
        <SettingsFieldInput value={value} onChange={onChange} field="bookingCredit" label="Credit per booking (UGX)" type="number" min={0} />
        <SettingsFieldInput value={value} onChange={onChange} field="recoveryTarget" label="Recovery target (UGX)" type="number" min={0} />
        <SettingsFieldInput value={value} onChange={onChange} field="monthlyFee" label="Monthly fee (UGX)" type="number" min={0} />
        <label className="grid gap-1.5 text-sm font-medium">
          Agreement status
          <select value={value.partnershipStatus} onChange={(event) => onChange("partnershipStatus", event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
            <option value="ended">Ended</option>
          </select>
          <span className="text-xs font-normal text-[var(--fyne-secondary-text)]">Status changes will be restricted to the trusted staff workflow.</span>
        </label>
      </div>
    </section>
  );
}
