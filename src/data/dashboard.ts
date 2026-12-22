/* ==========================================================================
   HomeFlow — Resident portal (dashboard) data
   Sample content for the resident overview and its supporting sections.
   Dates are generated relative to the day the portal is opened so the
   calendar, reservations, and activity feed always stay in sync.
   ========================================================================== */

export type DashboardSection =
  | 'overview'
  | 'reservations'
  | 'payments'
  | 'documents'
  | 'concerns'
  | 'forum'
  | 'notifications'
  | 'help';

export type DashboardView =
  | DashboardSection
  | 'activity'
  | 'settings'
  | 'business'
  | 'reservations-calendar';

export type StatusTone = 'green' | 'amber' | 'blue' | 'slate' | 'red';

export type FacilityId = 'clubhouse' | 'pool' | 'covered-court' | 'multipurpose';

export type DayStatus = 'available' | 'booked' | 'unavailable';

export type ActivityItem = {
  id: string;
  title: string;
  reference: string;
  date: string;
  status: string;
  tone: StatusTone;
};

export type ReservationStatus =
  | 'Approved'
  | 'In review'
  | 'Rescheduled'
  | 'Completed'
  | 'Cancelled';

export type Reservation = {
  id: string;
  reference: string;
  facilityId: FacilityId;
  facility: string;
  purpose: string;
  date: string;
  dateLabel: string;
  time: string;
  guests: number;
  status: ReservationStatus;
  tone: StatusTone;
};

/** Pill tone used for each reservation status across the portal. */
export function reservationTone(status: ReservationStatus): StatusTone {
  switch (status) {
    case 'Approved':
    case 'Completed':
      return 'green';
    case 'In review':
      return 'amber';
    case 'Rescheduled':
      return 'blue';
    case 'Cancelled':
      return 'red';
  }
}

export type DocumentStatus = 'In review' | 'Ready for pickup' | 'Completed';

export type DocumentRequest = {
  id: string;
  document: string;
  purpose: string;
  reference: string;
  date: string;
  status: DocumentStatus;
  tone: StatusTone;
};

export type ConcernStatus = 'Open' | 'In progress' | 'Resolved';

export type Concern = {
  id: string;
  subject: string;
  category: string;
  details: string;
  reference: string;
  date: string;
  status: ConcernStatus;
  tone: StatusTone;
};

export type PaymentRecord = {
  id: string;
  reference: string;
  date: string;
  description: string;
  amount: number;
  status: 'Paid' | 'Pending';
  tone: StatusTone;
};

export type ForumPost = {
  id: string;
  author: string;
  initials: string;
  time: string;
  title: string;
  body: string;
  replies: number;
  likes: number;
  liked?: boolean;
  pinned?: boolean;
};

export type ResidentNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  category: string;
  read: boolean;
};

export type BusinessInput = {
  name: string;
  products: string;
  location: string;
  email: string;
  contactNumber: string;
  website: string;
  hours: string;
  imageName: string;
  authorized: boolean;
};

export type BusinessSubmission = BusinessInput & {
  submittedOn: string;
};

/** Prefilled advertisement details for the demo resident (matches the R01 export). */
export const BUSINESS_DEFAULTS = {
  name: "Jhoanna's Home Bakes",
  products: 'Made-to-order baked treats for everyday snacks and occasions.',
  location: 'Severina Diamond community',
  contactNumber: '',
  website: '',
  hours: 'By appointment · confirm with owner',
} as const;

export const FACILITIES: { id: FacilityId; label: string }[] = [
  { id: 'clubhouse', label: 'Clubhouse' },
  { id: 'pool', label: 'Swimming Pool' },
  { id: 'covered-court', label: 'Covered Court' },
  { id: 'multipurpose', label: 'Multi-purpose Court' },
];

export const TIME_SLOTS = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '1:00 PM – 3:00 PM',
  '3:00 PM – 5:00 PM',
  '5:00 PM – 7:00 PM',
];

export const DOCUMENT_TYPES = [
  'Residency certificate',
  'Statement of account',
  'Barangay clearance',
  'Certificate of good standing',
  'Construction / renovation permit',
];

export const CONCERN_CATEGORIES = ['Maintenance', 'Security', 'Sanitation', 'Noise', 'Other'];

export const UPDATE_CHANNELS = ['SMS only', 'E-mail only', 'E-mail and SMS'] as const;

export type UpdateChannel = (typeof UPDATE_CHANNELS)[number];

export const PAYMENT_METHODS = ['GCash', 'Bank transfer', 'Cash at HOA office'];

/* --------------------------------------------------------------------------
   Date helpers
   -------------------------------------------------------------------------- */

export function startOfDay(date: Date): Date {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1);
}

/** Local-date ISO string (YYYY-MM-DD) without UTC shifting. */
export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseISODate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatMonthYear(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

export function formatWeekdayDate(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function formatPeso(amount: number): string {
  return `₱${amount.toLocaleString('en-PH')}`;
}

/** Day-month-year label used by the activity table, e.g. "20 Oct 2026". */
export function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Day + month label used by the next-reservation card, e.g. "24 October". */
export function formatDayMonth(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
}

/** Hides the middle digits of a mobile number, e.g. "+63 9•• ••• ••34". */
export function maskMobile(value: string): string {
  const digits = value.replace(/\D/g, '');
  const lastTwo = digits.slice(-2).padStart(2, '•');
  return `+63 9•• ••• ••${lastTwo}`;
}

/* --------------------------------------------------------------------------
   Facility availability
   -------------------------------------------------------------------------- */

export function facilityLabel(facilityId: FacilityId): string {
  return FACILITIES.find((facility) => facility.id === facilityId)?.label ?? 'Facility';
}

/**
 * Deterministic availability rules used by the mini facility calendar:
 * past dates and Sundays are closed; each facility has its own booked days.
 */
export function getDayStatus(facilityId: FacilityId, date: Date, today: Date): DayStatus {
  const day = startOfDay(date);
  if (day.getTime() < startOfDay(today).getTime()) return 'unavailable';

  const weekday = day.getDay();
  if (weekday === 0) return 'unavailable';

  switch (facilityId) {
    case 'clubhouse':
      return weekday === 6 ? 'booked' : 'available';
    case 'covered-court':
      return weekday === 3 || weekday === 6 ? 'booked' : 'available';
    case 'pool':
      return weekday === 1 ? 'booked' : 'available';
    case 'multipurpose':
      return weekday === 5 || weekday === 6 ? 'booked' : 'available';
    default:
      return 'available';
  }
}

/* --------------------------------------------------------------------------
   Reference numbers
   -------------------------------------------------------------------------- */

const referenceCounters: Record<string, number> = {
  RSV: 241,
  PAY: 1187,
  DOC: 108,
  CON: 82,
};

export function nextReference(prefix: 'RSV' | 'PAY' | 'DOC' | 'CON'): string {
  referenceCounters[prefix] = (referenceCounters[prefix] ?? 0) + 1;
  return `${prefix}-${String(referenceCounters[prefix]).padStart(4, '0')}`;
}

/* --------------------------------------------------------------------------
   Initial portal content
   -------------------------------------------------------------------------- */

const TODAY = startOfDay(new Date());

export const INITIAL_BALANCE = 1500;

function seedReservation(input: Omit<Reservation, 'dateLabel' | 'tone'>): Reservation {
  return {
    ...input,
    dateLabel: formatLongDate(parseISODate(input.date)),
    tone: reservationTone(input.status),
  };
}

/**
 * Seed reservations from the Reservations export: one Approved, two In review,
 * three Completed, three Cancelled, plus one Rescheduled booking. The first
 * five rows feed the overview table in the same order as the design.
 */
export const INITIAL_RESERVATIONS: Reservation[] = [
  seedReservation({
    id: 'res-1',
    reference: 'RSV-0241',
    facilityId: 'clubhouse',
    facility: 'Clubhouse',
    purpose: 'Family gathering',
    date: '2026-10-24',
    time: '2:00 PM – 6:00 PM',
    guests: 30,
    status: 'Approved',
  }),
  seedReservation({
    id: 'res-2',
    reference: 'RSV-0240',
    facilityId: 'pool',
    facility: 'Swimming Pool',
    purpose: 'Birthday celebration',
    date: '2026-10-31',
    time: '8:00 AM – 10:00 AM',
    guests: 18,
    status: 'In review',
  }),
  seedReservation({
    id: 'res-3',
    reference: 'RSV-0238',
    facilityId: 'covered-court',
    facility: 'Covered Court',
    purpose: 'Weekend pickup game',
    date: '2026-10-17',
    time: '6:00 PM – 8:00 PM',
    guests: 12,
    status: 'Rescheduled',
  }),
  seedReservation({
    id: 'res-4',
    reference: 'RSV-0236',
    facilityId: 'multipurpose',
    facility: 'Multi-purpose Court',
    purpose: 'Barangay assembly',
    date: '2026-10-10',
    time: '1:00 PM – 3:00 PM',
    guests: 40,
    status: 'Completed',
  }),
  seedReservation({
    id: 'res-5',
    reference: 'RSV-0231',
    facilityId: 'clubhouse',
    facility: 'Clubhouse',
    purpose: 'Wedding reception',
    date: '2026-09-26',
    time: '5:00 PM – 9:00 PM',
    guests: 60,
    status: 'Cancelled',
  }),
  seedReservation({
    id: 'res-6',
    reference: 'RSV-0239',
    facilityId: 'covered-court',
    facility: 'Covered Court',
    purpose: 'Inter-block basketball',
    date: '2026-11-07',
    time: '3:00 PM – 5:00 PM',
    guests: 15,
    status: 'In review',
  }),
  seedReservation({
    id: 'res-7',
    reference: 'RSV-0229',
    facilityId: 'pool',
    facility: 'Swimming Pool',
    purpose: 'Family reunion',
    date: '2026-09-19',
    time: '8:00 AM – 12:00 PM',
    guests: 25,
    status: 'Completed',
  }),
  seedReservation({
    id: 'res-8',
    reference: 'RSV-0222',
    facilityId: 'clubhouse',
    facility: 'Clubhouse',
    purpose: 'Baptism reception',
    date: '2026-09-05',
    time: '11:00 AM – 3:00 PM',
    guests: 35,
    status: 'Completed',
  }),
  seedReservation({
    id: 'res-9',
    reference: 'RSV-0227',
    facilityId: 'covered-court',
    facility: 'Covered Court',
    purpose: 'Inter-block league',
    date: '2026-09-12',
    time: '8:00 AM – 12:00 PM',
    guests: 20,
    status: 'Cancelled',
  }),
  seedReservation({
    id: 'res-10',
    reference: 'RSV-0219',
    facilityId: 'multipurpose',
    facility: 'Multi-purpose Court',
    purpose: 'Zumba session',
    date: '2026-08-29',
    time: '6:00 PM – 8:00 PM',
    guests: 22,
    status: 'Cancelled',
  }),
];

export const INITIAL_REQUESTS: DocumentRequest[] = [
  {
    id: 'doc-1',
    document: 'Residency certificate',
    purpose: 'For bank account opening',
    reference: 'DOC-0108',
    date: '19 Oct 2026',
    status: 'In review',
    tone: 'amber',
  },
  {
    id: 'doc-2',
    document: 'Statement of account',
    purpose: 'For employment requirements',
    reference: 'DOC-0107',
    date: '12 Oct 2026',
    status: 'In review',
    tone: 'amber',
  },
  {
    id: 'doc-3',
    document: 'Barangay clearance',
    purpose: 'For school enrollment',
    reference: 'DOC-0106',
    date: '6 Oct 2026',
    status: 'Ready for pickup',
    tone: 'blue',
  },
];

export const INITIAL_CONCERNS: Concern[] = [
  {
    id: 'con-1',
    subject: 'Streetlight repair',
    category: 'Maintenance',
    details: 'The second streetlight from the corner of Ruby Street has been flickering for three nights.',
    reference: 'CON-0082',
    date: '18 Oct 2026',
    status: 'In progress',
    tone: 'blue',
  },
  {
    id: 'con-2',
    subject: 'Stray dogs near the Phase 2 playground',
    category: 'Security',
    details: 'Reported to the barangay for vaccination and rehoming.',
    reference: 'CON-0079',
    date: '28 Sep 2026',
    status: 'Resolved',
    tone: 'green',
  },
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-1',
    reference: 'PAY-1187',
    date: formatLongDate(addDays(TODAY, -6)),
    description: 'Monthly dues · December',
    amount: 1500,
    status: 'Pending',
    tone: 'amber',
  },
  {
    id: 'pay-2',
    reference: 'PAY-1124',
    date: formatLongDate(addDays(TODAY, -36)),
    description: 'Monthly dues · November',
    amount: 1500,
    status: 'Paid',
    tone: 'green',
  },
  {
    id: 'pay-3',
    reference: 'PAY-1096',
    date: formatLongDate(addDays(TODAY, -66)),
    description: 'Monthly dues · October',
    amount: 1500,
    status: 'Paid',
    tone: 'green',
  },
];

export const INITIAL_ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    title: 'Clubhouse reservation',
    reference: 'RSV-0241',
    date: '20 Oct 2026',
    status: 'Approved',
    tone: 'green',
  },
  {
    id: 'act-2',
    title: 'Residency certificate',
    reference: 'DOC-0108',
    date: '19 Oct 2026',
    status: 'In review',
    tone: 'amber',
  },
  {
    id: 'act-3',
    title: 'Streetlight repair',
    reference: 'CON-0082',
    date: '18 Oct 2026',
    status: 'In progress',
    tone: 'blue',
  },
];

export const INITIAL_NOTIFICATIONS: ResidentNotification[] = [
  {
    id: 'note-1',
    title: 'Scheduled water interruption',
    body: 'Water service will be paused on Wednesday from 9:00 AM to 2:00 PM for line maintenance. Please store water in advance.',
    time: '2 hours ago',
    category: 'Utilities',
    read: false,
  },
  {
    id: 'note-2',
    title: 'Your reservation is confirmed',
    body: 'The HOA office confirmed your Clubhouse booking. Present your resident ID at the guardhouse on the day of your event.',
    time: 'Yesterday',
    category: 'Reservations',
    read: false,
  },
  {
    id: 'note-3',
    title: 'December dues are now due',
    body: 'Settle your outstanding balance of ₱1,500 before the end of the month to avoid late payment fees.',
    time: '2 days ago',
    category: 'Billing',
    read: false,
  },
  {
    id: 'note-4',
    title: 'Community assembly minutes available',
    body: 'Minutes from the November general assembly are ready. Request a copy through Document requests.',
    time: 'Last week',
    category: 'Community',
    read: true,
  },
];

export const INITIAL_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    author: 'SDHAI Board',
    initials: 'SB',
    time: '3 days ago',
    title: 'Welcome to the HomeFlow community forum',
    body: 'Use this space to meet neighbors, share updates, and plan community activities. Keep posts kind and relevant to Severina Diamond Homes.',
    replies: 12,
    likes: 34,
    pinned: true,
  },
  {
    id: 'post-2',
    author: 'Marco Reyes',
    initials: 'MR',
    time: '4 hours ago',
    title: 'Weekend basketball pickup game',
    body: 'Looking for four more players this Saturday at 8:00 AM at the covered court. All skill levels are welcome — just bring your own water.',
    replies: 5,
    likes: 11,
  },
  {
    id: 'post-3',
    author: 'Aiah Santos',
    initials: 'AS',
    time: 'Yesterday',
    title: 'Christmas lanterns along Diamond Avenue',
    body: 'Sharing a few photos of the lanterns the kids made for the plaza. Feel free to add yours this weekend!',
    replies: 8,
    likes: 27,
  },
  {
    id: 'post-4',
    author: 'Liza Cruz',
    initials: 'LC',
    time: '2 days ago',
    title: 'Looking for a trusted electrician',
    body: 'Can anyone recommend an electrician available this week? Our kitchen outlet keeps tripping. Thank you!',
    replies: 3,
    likes: 4,
  },
];

export const HELP_FAQS: { question: string; answer: string }[] = [
  {
    question: 'How do I pay my monthly dues?',
    answer: 'Open Payments & records and select Pay now on your outstanding balance. In this prototype the payment is simulated; once the backend is connected you will be able to pay through GCash or bank transfer.',
  },
  {
    question: 'How do I reserve a shared facility?',
    answer: 'Use the facility calendar on the right to check open dates, then open Reservations and send a booking request. The HOA office reviews requests and confirms them in your activity feed.',
  },
  {
    question: 'When will my document request be ready?',
    answer: 'Most certificates are processed within three working days. Track each request under Document requests — the status moves from In review to Ready for pickup and then Completed.',
  },
  {
    question: 'How do I report a neighborhood concern?',
    answer: 'Open Concerns and submit the category, subject, and details. You can follow the status of every report you send to the HOA office in the same section.',
  },
  {
    question: 'How do I promote my resident-owned business?',
    answer: 'Select Submit on the Promote your business card, complete your business details, and send them for administrator review. Approved listings appear on the public Residents’ Business Advertisement page.',
  },
];
