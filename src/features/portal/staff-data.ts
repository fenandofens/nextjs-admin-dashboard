export interface StaffOrganisation {
  id: string;
  name: string;
  slug: string;
  owner: string;
  status: "active" | "pending" | "paused";
  customers: number;
  bookingsThisMonth: number;
  enquiriesThisMonth: number;
  recoveryApplied: number;
  recoveryTarget: number;
  services: string[];
  lastActivity: string;
}

export const staffOrganisations: StaffOrganisation[] = [
  {
    id: "ORG-CHEF-JAMES",
    name: "Chef James Dining",
    slug: "chef-james",
    owner: "James K.",
    status: "active",
    customers: 284,
    bookingsThisMonth: 58,
    enquiriesThisMonth: 146,
    recoveryApplied: 960000,
    recoveryTarget: 2400000,
    services: ["Chef's table experience", "Private dining for two", "Cooking class"],
    lastActivity: "Today, 10:16 AM",
  },
  {
    id: "ORG-MOUNTAIN-LODGE",
    name: "Mountain View Lodge",
    slug: "mountain-view-lodge",
    owner: "Sarah N.",
    status: "pending",
    customers: 0,
    bookingsThisMonth: 0,
    enquiriesThisMonth: 0,
    recoveryApplied: 0,
    recoveryTarget: 1800000,
    services: ["Lake-view room", "Guided nature walk"],
    lastActivity: "Setup in progress",
  },
];
