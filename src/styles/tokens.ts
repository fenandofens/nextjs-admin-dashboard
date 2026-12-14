import type { CSSProperties } from "react";

type FyneThemeStyle = CSSProperties & Record<`--${string}`, string>;

const shared = {
  accent: "#2E3036",
  buttonText: "#FFFFFF",
  primaryText: "#1C1D21",
  secondaryText: "#4A4D55",
  border: "rgba(28, 29, 33, 0.08)",
  raisedShadow: "8px 8px 18px #c5c6c9, -8px -8px 18px #ffffff",
  insetShadow: "inset 4px 4px 9px #c5c6c9, inset -4px -4px 9px #ffffff",
  radius: "14px",
};

export const fyneTokens = {
  light: {
    ...shared,
    background: "#E4E5E8",
    surface: "#E4E5E8",
    muted: "#777A82",
    raisedShadow: "8px 8px 18px #c5c6c9, -8px -8px 18px #ffffff",
    insetShadow: "inset 4px 4px 9px #c5c6c9, inset -4px -4px 9px #ffffff",
  },
  dark: {
    ...shared,
    background: "#25262A",
    surface: "#2E3036",
    primaryText: "#F0F0F2",
    secondaryText: "#C2C3C8",
    muted: "#A3A5AC",
    border: "rgba(240, 240, 242, 0.08)",
    raisedShadow: "8px 8px 18px #1d1e21, -8px -8px 18px #33353b",
    insetShadow: "inset 4px 4px 9px #1d1e21, inset -4px -4px 9px #33353b",
  },
} as const;

export type FyneThemeName = keyof typeof fyneTokens;

export function getFyneThemeStyle(theme: FyneThemeName): FyneThemeStyle {
  const tokens = fyneTokens[theme];

  return {
    "--fyne-background": tokens.background,
    "--fyne-surface": tokens.surface,
    "--fyne-accent": tokens.accent,
    "--fyne-button-text": tokens.buttonText,
    "--fyne-primary-text": tokens.primaryText,
    "--fyne-secondary-text": tokens.secondaryText,
    "--fyne-muted": tokens.muted,
    "--fyne-border": tokens.border,
    "--fyne-raised-shadow": tokens.raisedShadow,
    "--fyne-inset-shadow": tokens.insetShadow,
    "--fyne-radius": tokens.radius,
    "--background-gray-secondary_alt_2": tokens.background,
    "--background-gray-secondary_alt": tokens.background,
    "--background-gray-secondary": tokens.background,
    "--background-gray-primary": tokens.surface,
    "--background-gray-tertiary": tokens.surface,
    "--background-white-primary": tokens.surface,
    "--background-white-secondary": tokens.surface,
    "--card-surface-area": tokens.background,
    "--card-background": tokens.surface,
    "--card-border": tokens.border,
    "--card-surface-border": tokens.border,
    "--text-primary": tokens.primaryText,
    "--text-secondary": tokens.secondaryText,
    "--text-tertiary": tokens.secondaryText,
    "--logo-text": tokens.primaryText,
    "--icon-primary": tokens.primaryText,
    "--icon-secondary": tokens.secondaryText,
    "--icon-tertiary": tokens.secondaryText,
    "--button-primary-background": tokens.accent,
    "--button-primary-hover-background": tokens.primaryText,
    "--button-primary-outline-text": tokens.primaryText,
    "--brand-500": tokens.accent,
    "--brand-600": tokens.primaryText,
    "--primary-500": tokens.accent,
    "--sidebar-navigation-nav-item-nav-hover-background": tokens.border,
    "--sidebar-nav-active-text": tokens.primaryText,
  };
}
