"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { enquiryWeeks } from "../data";
import { SurfaceCard } from "./surface-card";

export function EnquiryChart() {
  return (
    <SurfaceCard className="p-4 sm:p-5">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-[var(--fyne-primary-text)]">Enquiries and bookings</h2>
        <p className="mt-1 text-sm text-[var(--fyne-secondary-text)]">Weekly activity over the last 12 weeks</p>
      </div>
      <div className="h-64 w-full" aria-label="Line chart of weekly enquiries and bookings">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={enquiryWeeks} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="var(--fyne-border)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: "var(--fyne-secondary-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "var(--fyne-secondary-text)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: "var(--fyne-surface)",
                border: "1px solid var(--fyne-border)",
                borderRadius: "12px",
                color: "var(--fyne-primary-text)",
              }}
            />
            <Legend wrapperStyle={{ color: "var(--fyne-secondary-text)", fontSize: 12 }} />
            <Line type="monotone" dataKey="enquiries" name="Enquiries" stroke="var(--fyne-accent)" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="bookings" name="Bookings" stroke="var(--fyne-secondary-text)" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </SurfaceCard>
  );
}
