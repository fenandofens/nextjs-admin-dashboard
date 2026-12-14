"use client";

import { getFyneThemeStyle } from "@/styles/tokens";
import { useTheme } from "next-themes";
import type { ReactNode } from "react";

export function PortalThemeScope({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";

  return (
    <div
      className="h-full bg-[var(--fyne-background)] text-[var(--fyne-primary-text)]"
      style={getFyneThemeStyle(theme)}
    >
      {children}
    </div>
  );
}
