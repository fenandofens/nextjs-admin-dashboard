import type { CSSProperties, ReactNode } from "react";

interface SurfaceCardProps {
  children: ReactNode;
  className?: string;
  inset?: boolean;
}

export function SurfaceCard({ children, className = "", inset = false }: SurfaceCardProps) {
  const shadow: CSSProperties = {
    boxShadow: inset ? "var(--fyne-inset-shadow)" : "var(--fyne-raised-shadow)",
  };

  return (
    <section
      className={`rounded-[var(--fyne-radius)] border border-[var(--fyne-border)] bg-[var(--fyne-surface)] ${className}`}
      style={shadow}
    >
      {children}
    </section>
  );
}
