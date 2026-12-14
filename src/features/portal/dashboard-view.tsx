import Link from "next/link";
import { BookingPreview } from "./components/booking-preview";
import { EnquiryChart } from "./components/enquiry-chart";
import { MetricCard } from "./components/metric-card";
import { PageHeading } from "./components/page-heading";
import { RecoveryCard } from "./components/recovery-card";
import { SurfaceCard } from "./components/surface-card";
import { dashboardMetrics } from "./data";

export function DashboardView() {
  return (
    <div className="space-y-6 p-4 text-[var(--fyne-primary-text)] sm:p-6 lg:p-8">
      <PageHeading
        title="Good morning, Chef James"
        description="Here is the latest activity across your bookings and customer conversations."
        action={
          <Link
            href="/bookings"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--fyne-accent)] px-4 py-2 text-sm font-semibold text-[var(--fyne-button-text)] shadow-[var(--fyne-raised-shadow)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
          >
            View bookings
          </Link>
        }
      />
      <section aria-label="Weekly and monthly summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {dashboardMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </section>
      <RecoveryCard />
      <section className="grid grid-cols-1 gap-4 2xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)]">
        <EnquiryChart />
        <BookingPreview />
      </section>
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SurfaceCard className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold">Follow-ups due today</h2>
              <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">3 customers need a check-in</p>
            </div>
            <Link href="/crm" className="rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Open CRM</Link>
          </div>
          <p className="mt-4 text-sm leading-6 text-[var(--fyne-secondary-text)]">Confirm the menu with Amina · Follow up on deposit with Michael · Share class dates with Nadia</p>
        </SurfaceCard>
        <SurfaceCard className="flex items-center justify-between gap-4 p-4 sm:p-5">
          <div>
            <h2 className="text-base font-semibold">Escalated conversations</h2>
            <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">A customer is waiting for your reply</p>
          </div>
          <Link href="/inbox" className="flex size-12 shrink-0 items-center justify-center rounded-full text-lg font-semibold text-[var(--fyne-primary-text)]" style={{ boxShadow: "var(--fyne-inset-shadow)" }}>2</Link>
        </SurfaceCard>
      </section>
    </div>
  );
}
