import type { Booking } from "../data";

interface BookingFiltersProps {
  status: string;
  startDate: string;
  endDate: string;
  onStatusChange: (status: string) => void;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
}

const statuses: Array<Booking["status"] | "all"> = [
  "all",
  "confirmed",
  "pending_payment",
  "completed",
  "cancelled",
  "no_show",
];

export function BookingFilters({
  status,
  startDate,
  endDate,
  onStatusChange,
  onStartDateChange,
  onEndDateChange,
}: BookingFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter bookings by status">
        {statuses.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onStatusChange(option)}
            aria-pressed={status === option}
            className={`min-h-10 shrink-0 rounded-lg px-3 text-sm font-medium outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] ${status === option ? "bg-[var(--fyne-accent)] text-[var(--fyne-button-text)]" : "hover:bg-[var(--fyne-surface)]"}`}
          >
            {option === "all" ? "All" : option.replace("_", " ")}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          From
          <input type="date" value={startDate} onChange={(event) => onStartDateChange(event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          To
          <input type="date" value={endDate} onChange={(event) => onEndDateChange(event.target.value)} className="h-11 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]" />
        </label>
      </div>
    </div>
  );
}
