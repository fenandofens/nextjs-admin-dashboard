export interface OnboardingDraft {
  organisationName: string;
  organisationSlug: string;
  ownerEmail: string;
  timezone: string;
  serviceName: string;
  servicePrice: string;
  serviceDuration: string;
  agentName: string;
  consultationFee: string;
  bookingLeadTime: string;
  tone: string;
  openingHours: string;
  setupFee: string;
  signingPayment: string;
  bookingCredit: string;
  recoveryTarget: string;
  monthlyFee: string;
}

export type OnboardingField = keyof OnboardingDraft;

export interface OnboardingStepProps {
  draft: OnboardingDraft;
  onChange: (field: OnboardingField, value: string) => void;
}

export const initialOnboardingDraft: OnboardingDraft = {
  organisationName: "Chef James Dining",
  organisationSlug: "chef-james",
  ownerEmail: "",
  timezone: "Africa/Kampala",
  serviceName: "Chef's table experience",
  servicePrice: "220000",
  serviceDuration: "120",
  agentName: "Chef James Assistant",
  consultationFee: "0",
  bookingLeadTime: "24",
  tone: "Warm and professional",
  openingHours: "Monday to Saturday, 9:00 AM to 6:00 PM",
  setupFee: "1200000",
  signingPayment: "600000",
  bookingCredit: "40000",
  recoveryTarget: "2400000",
  monthlyFee: "150000",
};
