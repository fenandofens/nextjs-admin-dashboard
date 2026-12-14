import type { SettingsField, SettingsFieldsProps } from "./types";

interface SettingsFieldProps extends SettingsFieldsProps {
  field: SettingsField;
  label: string;
  type?: "text" | "number" | "time";
  min?: number;
  maxLength?: number;
  helper?: string;
}

export function SettingsFieldInput({
  value,
  onChange,
  field,
  label,
  type = "text",
  min,
  maxLength,
  helper,
}: SettingsFieldProps) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      {label}
      <input
        type={type}
        min={min}
        maxLength={maxLength}
        value={value[field]}
        onChange={(event) => onChange(field, event.target.value)}
        className="h-11 min-w-0 rounded-xl border border-[var(--fyne-border)] bg-[var(--fyne-surface)] px-3 font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]"
      />
      {helper && <span className="text-xs font-normal text-[var(--fyne-secondary-text)]">{helper}</span>}
    </label>
  );
}
