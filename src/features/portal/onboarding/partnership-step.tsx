import { formatUgx } from "../data";
import type { OnboardingStepProps } from "./types";

export function PartnershipStep({ draft, onChange }: OnboardingStepProps) {
  return (
    <section aria-labelledby="partnership-step-title">
      <h2 id="partnership-step-title" className="text-lg font-semibold">Partnership terms</h2>
      <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Configure the agreed setup and recovery figures, then review the onboarding summary.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <MoneyField label="Setup fee" field="setupFee" value={draft.setupFee} onChange={onChange} />
        <MoneyField label="Signing payment" field="signingPayment" value={draft.signingPayment} onChange={onChange} />
        <MoneyField label="Credit per booking" field="bookingCredit" value={draft.bookingCredit} onChange={onChange} />
        <MoneyField label="Recovery target" field="recoveryTarget" value={draft.recoveryTarget} onChange={onChange} />
        <MoneyField label="Monthly fee" field="monthlyFee" value={draft.monthlyFee} onChange={onChange} />
      </div>
      <div className="mt-6 rounded-xl border border-[var(--fyne-border)] p-4">
        <h3 className="font-semibold">Review organisation setup</h3>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <ReviewItem label="Business" value={draft.organisationName} />
          <ReviewItem label="Owner" value={draft.ownerEmail} />
          <ReviewItem label="First service" value={`${draft.serviceName} · ${formatUgx(Number(draft.servicePrice) || 0)} · ${draft.serviceDuration} min`} />
          <ReviewItem label="Assistant" value={`${draft.agentName} · ${draft.tone}`} />
          <ReviewItem label="Availability" value={draft.openingHours} />
          <ReviewItem label="Credit per booking" value={formatUgx(Number(draft.bookingCredit) || 0)} />
        </dl>
      </div>
    </section>
  );
}

function MoneyField({
  label,
  field,
  value,
  onChange,
}: {
  label: string;
  field: "setupFee" | "signingPayment" | "bookingCredit" | "recoveryTarget" | "monthlyFee";
  value: string;
  onChange: OnboardingStepProps["onChange"];
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium">
      {label} (UGX)
      <input required type="number" min="0" step="1000" inputMode="numeric" value={value} onChange={(event) => onChange(field, event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
    </label>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[var(--fyne-secondary-text)]">{label}</dt>
      <dd className="mt-1 break-words font-medium">{value}</dd>
    </div>
  );
}
