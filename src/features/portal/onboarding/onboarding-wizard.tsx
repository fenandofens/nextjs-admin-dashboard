"use client";

import { useState, type FormEvent } from "react";
import { PageHeading } from "../components/page-heading";
import { SurfaceCard } from "../components/surface-card";
import { BusinessStep } from "./business-step";
import { OperationsStep } from "./operations-step";
import { PartnershipStep } from "./partnership-step";
import { ServiceStep } from "./service-step";
import { initialOnboardingDraft, type OnboardingField } from "./types";

const stepTitles = ["Business", "Service", "Operations", "Partnership"];

export function OnboardingWizard() {
  const [draft, setDraft] = useState(initialOnboardingDraft);
  const [step, setStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  function updateField(field: OnboardingField, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function handleContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < stepTitles.length - 1) {
      setStep((current) => current + 1);
      return;
    }
    setIsComplete(true);
  }

  function startOver() {
    setDraft(initialOnboardingDraft);
    setStep(0);
    setIsComplete(false);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6 lg:p-8">
      <PageHeading title="Organisation onboarding" description="Set up a new client with reusable business, service, assistant, and partnership details." />
      {isComplete ? (
        <SurfaceCard className="p-6 sm:p-8">
          <div role="status">
            <h2 className="text-xl font-semibold">Setup preview complete</h2>
            <p className="mt-2 text-sm text-[var(--fyne-secondary-text)]">{draft.organisationName} is ready for review. No organisation or account has been created yet.</p>
            <button type="button" onClick={startOver} className="mt-5 min-h-11 rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">Start another setup</button>
          </div>
        </SurfaceCard>
      ) : (
        <SurfaceCard className="p-4 sm:p-6">
          <ol className="mb-6 grid grid-cols-4 gap-2" aria-label="Onboarding progress">
            {stepTitles.map((title, index) => (
              <li key={title} aria-current={index === step ? "step" : undefined} className={`min-w-0 border-b-2 pb-2 text-center text-xs font-semibold sm:text-sm ${index <= step ? "border-[var(--fyne-accent)]" : "border-[var(--fyne-border)]"} ${index === step ? "text-[var(--fyne-text)]" : "text-[var(--fyne-secondary-text)]"}`}>
                <span className="hidden sm:inline">{index + 1}. </span>{title}
              </li>
            ))}
          </ol>
          <form onSubmit={handleContinue}>
            {step === 0 && <BusinessStep draft={draft} onChange={updateField} />}
            {step === 1 && <ServiceStep draft={draft} onChange={updateField} />}
            {step === 2 && <OperationsStep draft={draft} onChange={updateField} />}
            {step === 3 && <PartnershipStep draft={draft} onChange={updateField} />}
            <div className="mt-7 flex flex-wrap justify-between gap-3 border-t border-[var(--fyne-border)] pt-5">
              <button type="button" disabled={step === 0} onClick={() => setStep((current) => current - 1)} className="min-h-11 rounded-xl border border-[var(--fyne-border)] px-4 text-sm font-semibold outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)] disabled:cursor-not-allowed disabled:opacity-50">Back</button>
              <button type="submit" className="min-h-11 rounded-xl bg-[var(--fyne-accent)] px-4 text-sm font-semibold text-[var(--fyne-button-text)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--fyne-accent)]">
                {step === stepTitles.length - 1 ? "Complete setup preview" : "Continue"}
              </button>
            </div>
          </form>
          <p className="mt-4 text-xs text-[var(--fyne-secondary-text)]">Preview only. Saving organisations and inviting owners will be enabled after authentication and Supabase setup.</p>
        </SurfaceCard>
      )}
    </div>
  );
}
