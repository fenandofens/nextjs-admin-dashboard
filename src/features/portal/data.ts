export interface PortalMetric {
  label: string;
  value: string;
  detail: string;
}

export interface EnquiryWeek {
  week: string;
  enquiries: number;
  bookings: number;
}

export interface Booking {
  id: string;
  customerId: string;
  customer: string;
  service: string;
  startsAt: string;
  startsAtIso: string;
  endsAtIso: string;
  status: "confirmed" | "pending_payment" | "completed" | "cancelled" | "no_show";
  amount: number;
  paymentReference: string;
  paymentStatus: "pending" | "paid" | "failed";
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  source: string;
  tags: string[];
  lastContact: string;
  lastContactAt: string;
}

export interface CustomerInteraction {
  id: string;
  type: "enquiry" | "booking" | "payment" | "message" | "call" | "note";
  summary: string;
  occurredAt: string;
  createdBy: string;
}

export interface CustomerFollowUp {
  id: string;
  dueAt: string;
  note: string;
  status: "open" | "done" | "snoozed";
}

export interface ConversationMessage {
  role: "customer" | "agent" | "staff";
  body: string;
  time: string;
}

export interface Conversation {
  id: string;
  customer: string;
  topic: string;
  status: "open" | "escalated";
  lastActivity: string;
  unread: number;
  messages: ConversationMessage[];
}

export const dashboardMetrics: PortalMetric[] = [
  { label: "Enquiries this week", value: "38", detail: "12 handled by your agent" },
  { label: "Bookings this week", value: "14", detail: "9 confirmed and paid" },
  { label: "Deposits this month", value: "UGX 1.8M", detail: "Across 24 bookings" },
  { label: "Agent-handled enquiries", value: "68%", detail: "Up 6% from last week" },
];

export const enquiryWeeks: EnquiryWeek[] = [
  { week: "Sep 23", enquiries: 18, bookings: 8 },
  { week: "Sep 30", enquiries: 22, bookings: 10 },
  { week: "Oct 7", enquiries: 16, bookings: 7 },
  { week: "Oct 14", enquiries: 27, bookings: 12 },
  { week: "Oct 21", enquiries: 24, bookings: 11 },
  { week: "Oct 28", enquiries: 31, bookings: 14 },
  { week: "Nov 4", enquiries: 26, bookings: 12 },
  { week: "Nov 11", enquiries: 35, bookings: 16 },
  { week: "Nov 18", enquiries: 29, bookings: 13 },
  { week: "Nov 25", enquiries: 40, bookings: 18 },
  { week: "Dec 2", enquiries: 34, bookings: 15 },
  { week: "Dec 9", enquiries: 38, bookings: 14 },
];

export const bookings: Booking[] = [
  {
    id: "BK-1048",
    customerId: "CUS-001",
    customer: "Amina N.",
    service: "Private dining for two",
    startsAt: "Today, 12:30 PM",
    startsAtIso: "2026-12-14T12:30:00+03:00",
    endsAtIso: "2026-12-14T14:30:00+03:00",
    status: "confirmed",
    amount: 150000,
    paymentReference: "MTN-841729",
    paymentStatus: "paid",
  },
  {
    id: "BK-1049",
    customerId: "CUS-002",
    customer: "David K.",
    service: "Chef's table experience",
    startsAt: "Today, 6:00 PM",
    startsAtIso: "2026-12-14T18:00:00+03:00",
    endsAtIso: "2026-12-14T20:00:00+03:00",
    status: "pending_payment",
    amount: 220000,
    paymentReference: "AIRTEL-628415",
    paymentStatus: "pending",
  },
  {
    id: "BK-1050",
    customerId: "CUS-003",
    customer: "Grace M.",
    service: "Celebration dinner",
    startsAt: "Tomorrow, 7:00 PM",
    startsAtIso: "2026-12-15T19:00:00+03:00",
    endsAtIso: "2026-12-15T22:00:00+03:00",
    status: "confirmed",
    amount: 480000,
    paymentReference: "CARD-1050",
    paymentStatus: "paid",
  },
  {
    id: "BK-1051",
    customerId: "CUS-004",
    customer: "Peter O.",
    service: "Cooking class",
    startsAt: "Fri, 10:00 AM",
    startsAtIso: "2026-12-18T10:00:00+03:00",
    endsAtIso: "2026-12-18T12:00:00+03:00",
    status: "confirmed",
    amount: 90000,
    paymentReference: "MTN-902317",
    paymentStatus: "paid",
  },
];

export const customers: Customer[] = [
  {
    id: "CUS-001",
    name: "Amina Nansubuga",
    phone: "+256 772 123 456",
    email: "amina@example.com",
    source: "Web",
    tags: ["Repeat", "VIP"],
    lastContact: "Today, 9:42 AM",
    lastContactAt: "2026-12-14T09:42:00+03:00",
  },
  {
    id: "CUS-002",
    name: "David Kato",
    phone: "+256 701 456 789",
    email: "david@example.com",
    source: "Referral",
    tags: ["New"],
    lastContact: "Today, 8:16 AM",
    lastContactAt: "2026-12-14T08:16:00+03:00",
  },
  {
    id: "CUS-003",
    name: "Grace Mbabazi",
    phone: "+256 752 987 654",
    email: "grace@example.com",
    source: "Walk-in",
    tags: ["Celebration"],
    lastContact: "Yesterday",
    lastContactAt: "2026-12-13T16:30:00+03:00",
  },
  {
    id: "CUS-004",
    name: "Peter Okello",
    phone: "+256 783 555 120",
    email: "peter@example.com",
    source: "Web",
    tags: ["Cooking class"],
    lastContact: "Dec 10, 2026",
    lastContactAt: "2026-12-10T14:10:00+03:00",
  },
];

export const customerInteractions: Record<string, CustomerInteraction[]> = {
  "CUS-001": [
    { id: "INT-001", type: "enquiry", summary: "Asked about a private dinner menu.", occurredAt: "2026-12-14T09:42:00+03:00", createdBy: "Agent" },
    { id: "INT-002", type: "booking", summary: "Booked private dining for two.", occurredAt: "2026-12-12T11:15:00+03:00", createdBy: "Owner" },
    { id: "INT-003", type: "payment", summary: "Mobile money deposit received.", occurredAt: "2026-12-12T11:30:00+03:00", createdBy: "Agent" },
  ],
  "CUS-002": [
    { id: "INT-004", type: "enquiry", summary: "Asked about the Chef's table experience.", occurredAt: "2026-12-14T08:16:00+03:00", createdBy: "Agent" },
    { id: "INT-005", type: "payment", summary: "Payment reference submitted for verification.", occurredAt: "2026-12-14T08:40:00+03:00", createdBy: "Owner" },
  ],
  "CUS-003": [
    { id: "INT-006", type: "booking", summary: "Booked a celebration dinner.", occurredAt: "2026-12-13T16:30:00+03:00", createdBy: "Owner" },
    { id: "INT-007", type: "note", summary: "Requested a vegetarian menu.", occurredAt: "2026-12-13T16:35:00+03:00", createdBy: "Owner" },
  ],
  "CUS-004": [
    { id: "INT-008", type: "booking", summary: "Enrolled in the cooking class.", occurredAt: "2026-12-10T14:10:00+03:00", createdBy: "Owner" },
  ],
};

export const customerFollowUps: Record<string, CustomerFollowUp[]> = {
  "CUS-001": [{ id: "FU-001", dueAt: "2026-12-15", note: "Confirm the dinner menu.", status: "open" }],
  "CUS-002": [{ id: "FU-002", dueAt: "2026-12-14", note: "Confirm the deposit reference.", status: "open" }],
  "CUS-003": [],
  "CUS-004": [{ id: "FU-003", dueAt: "2026-12-17", note: "Share the class preparation notes.", status: "open" }],
};

export const conversations: Conversation[] = [
  {
    id: "CON-021",
    customer: "Sarah A.",
    topic: "Private dinner for 8",
    status: "escalated",
    lastActivity: "2 min ago",
    unread: 2,
    messages: [
      { role: "customer", body: "Can Chef James cater for a dinner of eight this Saturday?", time: "10:14 AM" },
      { role: "agent", body: "We can help with that. Do you have a preferred location and time?", time: "10:14 AM" },
      { role: "customer", body: "At home in Kololo around 7pm. I would like to discuss the menu.", time: "10:16 AM" },
    ],
  },
  {
    id: "CON-020",
    customer: "Michael R.",
    topic: "Booking deposit",
    status: "open",
    lastActivity: "18 min ago",
    unread: 0,
    messages: [
      { role: "customer", body: "I sent the deposit by mobile money. Can you confirm it came through?", time: "9:58 AM" },
      { role: "agent", body: "Thanks, Michael. I have passed the payment reference to the team to verify.", time: "10:00 AM" },
    ],
  },
  {
    id: "CON-019",
    customer: "Nadia S.",
    topic: "Cooking class availability",
    status: "open",
    lastActivity: "1 hour ago",
    unread: 1,
    messages: [
      { role: "customer", body: "Do you have any weekend cooking classes this month?", time: "9:02 AM" },
      { role: "agent", body: "There are two Saturday sessions available. Would you like the dates?", time: "9:03 AM" },
    ],
  },
];

const reportSummaries = [
  { month: "November 2026", enquiries: 146, bookings: 58, deposits: 6420000, credit: 960000, handled: "71%", firstResponseMinutes: 6, recoveryTarget: 2400000 },
  { month: "October 2026", enquiries: 129, bookings: 51, deposits: 5880000, credit: 840000, handled: "68%", firstResponseMinutes: 8, recoveryTarget: 2400000 },
  { month: "September 2026", enquiries: 118, bookings: 46, deposits: 5210000, credit: 720000, handled: "64%", firstResponseMinutes: 9, recoveryTarget: 2400000 },
];

export const monthlyReports = reportSummaries.map((report) => ({
  ...report,
    recoveryProgress: Math.min(100, Math.round((report.credit / report.recoveryTarget) * 100)),
    recoveryRemaining: Math.max(0, report.recoveryTarget - report.credit),
}));

export function formatUgx(amount: number): string {
  return `UGX ${new Intl.NumberFormat("en-UG").format(amount)}`;
}

export function maskedPhone(phone: string): string {
  return `${phone.slice(0, 7)} ••• •••`;
}
