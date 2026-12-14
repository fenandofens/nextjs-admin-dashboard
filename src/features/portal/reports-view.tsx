"use client";

import { useState } from "react";
import { Badge } from "@/components/tailgrids/core/badge";
import { PageHeading } from "./components/page-heading";
import { SurfaceCard } from "./components/surface-card";
import { formatUgx, monthlyReports } from "./data";

export function ReportsView() {
  const [selectedMonth, setSelectedMonth] = useState(monthlyReports[0]?.month ?? "");
  const report = monthlyReports.find((item) => item.month === selectedMonth);

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading title="Monthly reports" description="Review booking activity, agent performance, and partnership recovery." />
      <div className="grid gap-4 lg:grid-cols-[minmax(240px,0.75fr)_minmax(0,1.5fr)]">
        <SurfaceCard className="p-4 sm:p-5">
          <h2 className="font-semibold">Report periods</h2>
          <ul className="mt-3 space-y-2">
            {monthlyReports.map((item) => (
              <li key={item.month}>
                <button
                  type="button"
                  aria-pressed={selectedMonth === item.month}
                  onClick={() => setSelectedMonth(item.month)}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] ${selectedMonth === item.month ? "border-[var(--fyne-accent)] bg-[var(--fyne-surface)]" : "border-[var(--fyne-border)] hover:bg-[var(--fyne-surface)]"}`}
                >
                  {item.month}
                </button>
              </li>
            ))}
          </ul>
        </SurfaceCard>
        {report ? (
          <SurfaceCard className="p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{report.month}</h2>
                <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Performance summary for Chef James</p>
              </div>
              <Badge color="gray">Generated preview</Badge>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <ReportMetric label="Enquiries" value={report.enquiries.toLocaleString("en-UG")} />
              <ReportMetric label="Bookings" value={report.bookings.toLocaleString("en-UG")} />
              <ReportMetric label="Deposits collected" value={formatUgx(report.deposits)} />
              <ReportMetric label="Credits applied" value={formatUgx(report.credit)} />
              <ReportMetric label="Agent-handled share" value={report.handled} />
              <ReportMetric label="Average first response" value={`${report.firstResponseMinutes} min`} />
            </dl>
            <div className="mt-6 rounded-xl border border-[var(--fyne-border)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold">Recovery progress</h3>
                  <p className="mt-1 text-xs text-[var(--fyne-secondary-text)]">{formatUgx(report.credit)} applied of {formatUgx(report.recoveryTarget)}</p>
                </div>
                <p className="text-sm font-semibold">{report.recoveryProgress}%</p>
              </div>
              <div
                className="mt-3 h-3 overflow-hidden rounded-full bg-[var(--fyne-surface)] shadow-[var(--fyne-inset-shadow)]"
                role="progressbar"
                aria-label="Partnership recovery progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={report.recoveryProgress}
              >
                <div className="h-full rounded-full bg-[var(--fyne-accent)]" style={{ width: `${report.recoveryProgress}%` }} />
              </div>
              <p className="mt-2 text-xs text-[var(--fyne-secondary-text)]">{formatUgx(report.recoveryRemaining)} remaining to the recovery target.</p>
            </div>
          </SurfaceCard>
        ) : (
          <SurfaceCard className="flex min-h-64 items-center justify-center p-6 text-center text-sm text-[var(--fyne-secondary-text)]">No report data is available for this period.</SurfaceCard>
        )}
      </div>
      <p className="text-xs text-[var(--fyne-secondary-text)]">Preview data only. Monthly reports are not yet generated or stored by the server.</p>
    </div>
  );
}

function ReportMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-[var(--fyne-border)] p-3 sm:p-4">
      <dt className="text-xs leading-5 text-[var(--fyne-secondary-text)] sm:text-sm">{label}</dt>
      <dd className="mt-2 break-words text-base font-semibold sm:text-lg">{value}</dd>
    </div>
  );
}
