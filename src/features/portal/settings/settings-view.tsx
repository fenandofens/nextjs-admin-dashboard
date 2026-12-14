"use client";

import { useState } from "react";
import { PageHeading } from "../components/page-heading";
import { SurfaceCard } from "../components/surface-card";
import { AgentSettings } from "./agent-settings";
import { OrganisationSettings } from "./organisation-settings";
import { PartnershipSettings } from "./partnership-settings";
import { ServiceSettings } from "./service-settings";
import { initialPortalSettings, type SettingsField } from "./types";

export function SettingsView() {
  const [settings, setSettings] = useState(initialPortalSettings);
  const [notice, setNotice] = useState("");

  function updateField(field: SettingsField, value: string) {
    setSettings((current) => ({ ...current, [field]: value }));
    setNotice("");
  }

  function savePreview() {
    setNotice("Settings updated in this preview. Changes are not stored on a server.");
  }

  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading title="Organisation settings" description="Manage business details, services, assistant behaviour, availability, and partnership terms." />
      <SurfaceCard className="space-y-5 p-4 sm:p-6">
        <OrganisationSettings value={settings} onChange={updateField} />
        <ServiceSettings value={settings} onChange={updateField} />
        <AgentSettings value={settings} onChange={updateField} />
        <PartnershipSettings value={settings} onChange={updateField} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--fyne-border)] pt-5">
          <p aria-live="polite" className="text-sm text-[var(--fyne-secondary-text)]">{notice}</p>
          <button type="button" onClick={savePreview} className="min-h-11 rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Save settings</button>
        </div>
      </SurfaceCard>
    </div>
  );
}
