import { SurfaceCard } from "./surface-card";

const applied = 1_560_000;
const target = 2_400_000;
const progress = Math.round((applied / target) * 100);

export function RecoveryCard() {
  return (
    <SurfaceCard className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--fyne-primary-text)]">Recovery progress</h2>
          <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Booking credits applied against your target</p>
        </div>
        <span className="rounded-full border border-[var(--fyne-border)] px-3 py-1 text-sm font-semibold text-[var(--fyne-primary-text)]">{progress}%</span>
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-[var(--fyne-background)]" style={{ boxShadow: "var(--fyne-inset-shadow)" }}>
        <div className="h-full rounded-full bg-[var(--fyne-accent)]" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
        <p className="font-medium text-[var(--fyne-primary-text)]">UGX 1,560,000 applied</p>
        <p className="text-[var(--fyne-secondary-text)]">UGX 840,000 remaining</p>
      </div>
    </SurfaceCard>
  );
}
