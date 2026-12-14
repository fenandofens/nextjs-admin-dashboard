export interface PortalSettings {
  organisationName: string;
  timezone: string;
  merchantName: string;
  merchantNumber: string;
  serviceName: string;
  servicePrice: string;
  serviceDuration: string;
  availableDays: string;
  opensAt: string;
  closesAt: string;
  agentName: string;
  agentTone: string;
  bookingLeadTime: string;
  knowledgeNotes: string;
  setupFee: string;
  signingPayment: string;
  bookingCredit: string;
  recoveryTarget: string;
  monthlyFee: string;
  partnershipStatus: string;
}

export type SettingsField = keyof PortalSettings;

export interface SettingsFieldsProps {
  value: PortalSettings;
  onChange: (field: SettingsField, value: string) => void;
}

export const initialPortalSettings: PortalSettings = {
  organisationName: "Chef James Dining",
  timezone: "Africa/Kampala",
  merchantName: "Chef James Dining",
  merchantNumber: "+256 700 000 000",
  serviceName: "Chef's table experience",
  servicePrice: "220000",
  serviceDuration: "120",
  availableDays: "Monday to Saturday",
  opensAt: "09:00",
  closesAt: "18:00",
  agentName: "Chef James Assistant",
  agentTone: "Warm and professional",
  bookingLeadTime: "24",
  knowledgeNotes: "Ask about dietary requirements before confirming the booking.",
  setupFee: "1200000",
  signingPayment: "600000",
  bookingCredit: "40000",
  recoveryTarget: "2400000",
  monthlyFee: "150000",
  partnershipStatus: "active",
};
