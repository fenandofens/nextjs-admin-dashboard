import { SurfaceCard } from "./surface-card";

interface MetricCardProps {
  label: string;
  value: string;
  detail: string;
}

export function MetricCard({ label, value, detail }: MetricCardProps) {
  return (
    <SurfaceCard className="p-4 sm:p-5">
      <p className="text-sm font-medium text-[var(--fyne-secondary-text)]">{label}</p>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--fyne-primary-text)]">
        {value}
      </p>
      <p className="mt-2 text-xs leading-5 text-[var(--fyne-secondary-text)]">{detail}</p>
    </SurfaceCard>
  );
}
