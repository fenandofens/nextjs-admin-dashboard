import Link from "next/link";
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

export function StaffView() {
  const activeCount = staffOrganisations.filter((organisation) => organisation.status === "active").length;
  const totalBookings = staffOrganisations.reduce((total, organisation) => total + organisation.bookingsThisMonth, 0);
  const totalEnquiries = staffOrganisations.reduce((total, organisation) => total + organisation.enquiriesThisMonth, 0);

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading
        title="Fyne staff operations"
        description="Cross-organisation activity and client setup overview."
        action={<Link href="/onboarding" className="inline-flex min-h-11 items-center rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Onboard organisation</Link>}
      />
      <div className="rounded-xl border border-[var(--fyne-border)] px-4 py-3 text-sm text-[var(--fyne-secondary-text)]">
        Staff preview only. Role checks, tenant data access, and audited staff actions are not enabled yet; do not use with real client data.
      </div>
      <dl className="grid gap-4 sm:grid-cols-3">
        <SummaryCard label="Organisations" value={String(staffOrganisations.length)} detail={`${activeCount} active`} />
        <SummaryCard label="Enquiries this month" value={String(totalEnquiries)} detail="Across preview organisations" />
        <SummaryCard label="Bookings this month" value={String(totalBookings)} detail="Across preview organisations" />
      </dl>
      <SurfaceCard className="overflow-hidden p-0">
        <div className="border-b border-[var(--fyne-border)] p-4 sm:p-5">
          <h2 className="font-semibold">Client organisations</h2>
        </div>
        <ul className="divide-y divide-[var(--fyne-border)]">
          {staffOrganisations.map((organisation) => (
            <li key={organisation.id} className="grid gap-3 p-4 sm:grid-cols-[minmax(160px,1fr)_130px_120px_140px] sm:items-center sm:px-5">
              <div className="min-w-0">
                <Link href={`/staff/organisations/${organisation.id}`} className="font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">{organisation.name}</Link>
                <p className="mt-1 truncate text-sm text-[var(--fyne-secondary-text)]">{organisation.slug} · Owner {organisation.owner}</p>
              </div>
              <Badge color={statusColor[organisation.status]}>{organisation.status}</Badge>
              <p className="text-sm">{organisation.customers} customers</p>
              <div className="sm:text-right">
                <p className="text-sm font-semibold">{formatUgx(organisation.recoveryApplied)}</p>
                <p className="text-xs text-[var(--fyne-secondary-text)]">recovery applied</p>
              </div>
            </li>
          ))}
        </ul>
      </SurfaceCard>
    </div>
  );
}

function SummaryCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <SurfaceCard className="p-4 sm:p-5">
      <dt className="text-sm text-[var(--fyne-secondary-text)]">{label}</dt>
      <dd className="mt-2 text-2xl font-semibold">{value}</dd>
      <p className="mt-1 text-xs text-[var(--fyne-secondary-text)]">{detail}</p>
    </SurfaceCard>
  );
}
