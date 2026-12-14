import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/tailgrids/core/badge";
import { PageHeading } from "./components/page-heading";
import { SurfaceCard } from "./components/surface-card";
import { formatUgx } from "./data";
import { staffOrganisations } from "./staff-data";

const statusColor = {
  active: "success",
  pending: "warning",
  paused: "gray",
} as const;

export function StaffOrganisationView({ organisationId }: { organisationId: string }) {
  const organisation = staffOrganisations.find((item) => item.id === organisationId);
  if (!organisation) notFound();

  const recoveryProgress = organisation.recoveryTarget > 0
    ? Math.min(100, Math.round((organisation.recoveryApplied / organisation.recoveryTarget) * 100))
    : 0;

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading
        title={organisation.name}
        description={`Organisation ${organisation.id} · ${organisation.slug}`}
        action={<Link href="/staff" className="inline-flex min-h-11 items-center rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">All organisations</Link>}
      />
      <div className="rounded-xl border border-[var(--fyne-border)] px-4 py-3 text-sm text-[var(--fyne-secondary-text)]">
        Staff preview only. This detail route is not yet protected by authentication or backed by audited server actions.
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <SurfaceCard className="p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold">Organisation overview</h2>
            <Badge color={statusColor[organisation.status]}>{organisation.status}</Badge>
          </div>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <DetailItem label="Owner" value={organisation.owner} />
            <DetailItem label="Customers" value={String(organisation.customers)} />
            <DetailItem label="Enquiries this month" value={String(organisation.enquiriesThisMonth)} />
            <DetailItem label="Bookings this month" value={String(organisation.bookingsThisMonth)} />
            <DetailItem label="Last activity" value={organisation.lastActivity} />
          </dl>
        </SurfaceCard>
        <SurfaceCard className="p-5">
          <h2 className="font-semibold">Partnership recovery</h2>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
            <p className="text-sm">{formatUgx(organisation.recoveryApplied)} of {formatUgx(organisation.recoveryTarget)}</p>
            <p className="text-sm font-semibold">{recoveryProgress}%</p>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-[var(--fyne-surface)] shadow-[var(--fyne-inset-shadow)]" role="progressbar" aria-label="Organisation recovery progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={recoveryProgress}>
            <div className="h-full rounded-full bg-[var(--fyne-accent)]" style={{ width: `${recoveryProgress}%` }} />
          </div>
          <p className="mt-2 text-xs text-[var(--fyne-secondary-text)]">{formatUgx(Math.max(0, organisation.recoveryTarget - organisation.recoveryApplied))} remaining</p>
        </SurfaceCard>
      </div>
      <SurfaceCard className="p-5">
        <h2 className="font-semibold">Configured services</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {organisation.services.map((service) => <li key={service} className="rounded-xl border border-[var(--fyne-border)] px-4 py-3 text-sm">{service}</li>)}
        </ul>
      </SurfaceCard>
      <SurfaceCard className="p-5">
        <h2 className="font-semibold">Recent activity</h2>
        <ol className="mt-3 space-y-3 text-sm">
          <li className="border-l-2 border-[var(--fyne-border)] pl-3">Organisation activity · {organisation.lastActivity}</li>
          <li className="border-l-2 border-[var(--fyne-border)] pl-3">Staff audit events will appear here after the audited operations service is implemented.</li>
        </ol>
      </SurfaceCard>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[var(--fyne-secondary-text)]">{label}</dt>
      <dd className="mt-1 break-words font-medium">{value}</dd>
    </div>
  );
}
