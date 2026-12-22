import type { StatusTone } from './dashboard';

/* --------------------------------------------------------------------------
   Admin portal — navigation, seed data and helpers (M01 · Admin)
   -------------------------------------------------------------------------- */

export type AdminSection =
  | 'overview'
  | 'residents'
  | 'reservations'
  | 'payments'
  | 'documents'
  | 'concerns'
  | 'forum';

export type AdminView = AdminSection | 'notifications' | 'settings' | 'ads' | 'activity';

/* ------------------------------------------------------------- notifications */

export type AdminNotificationCategory =
  | 'Advertisements'
  | 'Residents'
  | 'Reservations'
  | 'Requests & concerns';

export const ADMIN_NOTIFICATION_CATEGORIES: AdminNotificationCategory[] = [
  'Advertisements',
  'Residents',
  'Reservations',
  'Requests & concerns',
];

export type AdminNotificationFilter = 'all' | AdminNotificationCategory;

export type AdminNotification = {
  id: string;
  title: string;
  description: string;
  category: AdminNotificationCategory;
  date: string;
  read: boolean;
  /** "Review" opens an advertisement; "Open" jumps to the related admin section. */
  actionLabel: 'Review' | 'Open';
  target: AdminView;
  adId?: string;
};

/* -------------------------------------------------- advertisement submissions */

export type AdSubmissionStatus =
  | 'Pending review'
  | 'Updated details received'
  | 'Published'
  | 'Changes requested';

export type AdminAdSubmission = {
  id: string;
  reference: string;
  business: string;
  owner: string;
  category: string;
  description: string;
  contact: string;
  address: string;
  submitted: string;
  status: AdSubmissionStatus;
  note: string;
};

export function adStatusTone(status: AdSubmissionStatus): StatusTone {
  switch (status) {
    case 'Published':
      return 'green';
    case 'Updated details received':
      return 'blue';
    case 'Changes requested':
      return 'red';
    default:
      return 'amber';
  }
}

export function isAdAwaitingReview(ad: AdminAdSubmission): boolean {
  return ad.status === 'Pending review' || ad.status === 'Updated details received';
}

/* --------------------------------------------------- administrative activity */

export type AdminActivityItem = {
  id: string;
  activity: string;
  reference: string;
  updated: string;
  status: string;
  tone: StatusTone;
};

/* -------------------------------------------------------------- directories */

export type ResidentVerificationStatus = 'Verified' | 'Pending verification';

export type AdminResident = {
  id: string;
  name: string;
  block: string;
  lot: string;
  email: string;
  joined: string;
  status: ResidentVerificationStatus;
};

export type AdminReservationStatus = 'Pending' | 'Approved' | 'Declined';

export type AdminReservationRequest = {
  id: string;
  reference: string;
  facility: string;
  resident: string;
  date: string;
  time: string;
  status: AdminReservationStatus;
};

export type AdminPaymentRecord = {
  id: string;
  reference: string;
  resident: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending';
};

export type AdminDocumentStatus = 'In review' | 'Ready for pickup' | 'Completed';

export type AdminDocumentRequest = {
  id: string;
  reference: string;
  resident: string;
  document: string;
  date: string;
  status: AdminDocumentStatus;
};

export type AdminConcernStatus = 'Open' | 'In progress' | 'Resolved';

export type AdminConcern = {
  id: string;
  reference: string;
  resident: string;
  subject: string;
  category: string;
  date: string;
  status: AdminConcernStatus;
};

export type AdminForumStatus = 'Published' | 'Flagged' | 'Hidden';

export type AdminForumPost = {
  id: string;
  title: string;
  author: string;
  category: string;
  date: string;
  replies: number;
  status: AdminForumStatus;
};

/* ---------------------------------------------------------------- seed data */

export const INITIAL_AD_SUBMISSIONS: AdminAdSubmission[] = [
  {
    id: 'adv-0104',
    reference: 'ADV-0104',
    business: 'Jhoanna’s Home Bakes',
    owner: 'Jhoanna Reyes',
    category: 'Home bakery',
    description:
      'Small-batch breads, cookies, and celebration cakes baked to order from a home kitchen inside the subdivision.',
    contact: 'jhoanna@example.com · +63 917 555 0134',
    address: 'Block 4, Lot 12 · Sampaguita Street',
    submitted: '22 Oct 2026',
    status: 'Pending review',
    note: 'New submission for the Residents’ Business Advertisement page.',
  },
  {
    id: 'adv-0103',
    reference: 'ADV-0103',
    business: 'Mikha’s Creative Studio',
    owner: 'Mikha Santos',
    category: 'Arts & crafts studio',
    description:
      'Hand-painted gifts, custom invitations, and weekend craft workshops for kids and adults.',
    contact: 'mikha@example.com · +63 918 555 0177',
    address: 'Block 2, Lot 8 · Ilang-Ilang Street',
    submitted: '21 Oct 2026',
    status: 'Updated details received',
    note: 'Owner sent updated contact details and a new list of offers after the last review.',
  },
  {
    id: 'adv-0102',
    reference: 'ADV-0102',
    business: 'Aiah’s Everyday Essentials',
    owner: 'Aiah Dela Cruz',
    category: 'Home & everyday goods',
    description:
      'Refills, pantry staples, and household basics available for pickup or delivery within the village.',
    contact: 'aiah@example.com · +63 920 555 0121',
    address: 'Block 5, Lot 3 · Acacia Street',
    submitted: '20 Oct 2026',
    status: 'Pending review',
    note: 'New submission for the Residents’ Business Advertisement page.',
  },
  {
    id: 'adv-0101',
    reference: 'ADV-0101',
    business: 'Ramon’s Bike Repair',
    owner: 'Ramon Castillo',
    category: 'Repair & services',
    description:
      'Tune-ups, flat fixes, and home-service bike repairs for the whole village.',
    contact: 'ramon@example.com · +63 921 555 0166',
    address: 'Block 6, Lot 2 · Narra Street',
    submitted: '14 Oct 2026',
    status: 'Published',
    note: 'Published on the Residents’ Business Advertisement page.',
  },
];

export const INITIAL_ADMIN_NOTIFICATIONS: AdminNotification[] = [
  {
    id: 'ntf-01',
    title: 'New advertisement submitted',
    description: 'Jhoanna’s Home Bakes sent a new advertisement for review.',
    category: 'Advertisements',
    date: '22 Oct 2026',
    read: false,
    actionLabel: 'Review',
    target: 'ads',
    adId: 'adv-0104',
  },
  {
    id: 'ntf-02',
    title: 'Advertisement details updated',
    description: 'Mikha’s Creative Studio updated its contact details and offers.',
    category: 'Advertisements',
    date: '21 Oct 2026',
    read: false,
    actionLabel: 'Review',
    target: 'ads',
    adId: 'adv-0103',
  },
  {
    id: 'ntf-03',
    title: 'New resident awaiting verification',
    description: 'Elena Ramos submitted her block and lot for verification.',
    category: 'Residents',
    date: '21 Oct 2026',
    read: false,
    actionLabel: 'Open',
    target: 'residents',
  },
  {
    id: 'ntf-04',
    title: 'Advertisement published',
    description: 'Ramon’s Bike Repair is now live on the business advertisement page.',
    category: 'Advertisements',
    date: '19 Oct 2026',
    read: true,
    actionLabel: 'Review',
    target: 'ads',
  },
  {
    id: 'ntf-05',
    title: 'New reservation request',
    description: 'Clubhouse booking for 12 December is waiting for approval.',
    category: 'Reservations',
    date: '18 Oct 2026',
    read: true,
    actionLabel: 'Open',
    target: 'reservations',
  },
  {
    id: 'ntf-06',
    title: 'Document request assigned',
    description: 'Certificate of residency for Block 4, Lot 12 was assigned to the HOA office.',
    category: 'Requests & concerns',
    date: '18 Oct 2026',
    read: true,
    actionLabel: 'Open',
    target: 'documents',
  },
  {
    id: 'ntf-07',
    title: 'Reservation approved',
    description: 'Covered Court booking for 17 October was approved.',
    category: 'Reservations',
    date: '17 Oct 2026',
    read: true,
    actionLabel: 'Open',
    target: 'reservations',
  },
  {
    id: 'ntf-08',
    title: 'Concern assigned',
    description: 'Streetlight repair along Sampaguita Street was assigned to maintenance.',
    category: 'Requests & concerns',
    date: '16 Oct 2026',
    read: true,
    actionLabel: 'Open',
    target: 'concerns',
  },
  {
    id: 'ntf-09',
    title: 'Resident verified',
    description: 'Marco Villanueva’s block and lot matched association records.',
    category: 'Residents',
    date: '16 Oct 2026',
    read: true,
    actionLabel: 'Open',
    target: 'residents',
  },
  {
    id: 'ntf-10',
    title: 'Advertisement published',
    description: 'Mikha’s Creative Studio passed review and is now live.',
    category: 'Advertisements',
    date: '15 Oct 2026',
    read: true,
    actionLabel: 'Review',
    target: 'ads',
  },
  {
    id: 'ntf-11',
    title: 'Document ready for pickup',
    description: 'Certificate of good standing for Block 2, Lot 8 is ready at the office.',
    category: 'Requests & concerns',
    date: '14 Oct 2026',
    read: true,
    actionLabel: 'Open',
    target: 'documents',
  },
  {
    id: 'ntf-12',
    title: 'New resident registered',
    description: 'Patricia Gomez created a HomeFlow account.',
    category: 'Residents',
    date: '14 Oct 2026',
    read: true,
    actionLabel: 'Open',
    target: 'residents',
  },
];

export const INITIAL_ADMIN_ACTIVITY: AdminActivityItem[] = [
  {
    id: 'aact-01',
    activity: 'Advertisement submitted · Jhoanna’s Home Bakes',
    reference: 'ADV-0104',
    updated: '22 Oct 2026',
    status: 'Pending',
    tone: 'amber',
  },
  {
    id: 'aact-02',
    activity: 'Advertisement updated · Mikha’s Creative Studio',
    reference: 'ADV-0103',
    updated: '21 Oct 2026',
    status: 'In review',
    tone: 'amber',
  },
  {
    id: 'aact-03',
    activity: 'Concern assigned · Streetlight repair',
    reference: 'CON-0082',
    updated: '20 Oct 2026',
    status: 'Assigned',
    tone: 'blue',
  },
];

export const INITIAL_ADMIN_RESIDENTS: AdminResident[] = [
  { id: 'res-01', name: 'Jhoanna Reyes', block: 'Block 4', lot: 'Lot 12', email: 'jhoanna@example.com', joined: '12 Mar 2024', status: 'Verified' },
  { id: 'res-02', name: 'Mikha Santos', block: 'Block 2', lot: 'Lot 8', email: 'mikha@example.com', joined: '04 May 2024', status: 'Verified' },
  { id: 'res-03', name: 'Aiah Dela Cruz', block: 'Block 5', lot: 'Lot 3', email: 'aiah@example.com', joined: '19 Jun 2024', status: 'Verified' },
  { id: 'res-04', name: 'Marco Villanueva', block: 'Block 1', lot: 'Lot 17', email: 'marco@example.com', joined: '27 Aug 2024', status: 'Verified' },
  { id: 'res-05', name: 'Patricia Gomez', block: 'Block 3', lot: 'Lot 9', email: 'patricia@example.com', joined: '11 Jan 2025', status: 'Verified' },
  { id: 'res-06', name: 'Ramon Castillo', block: 'Block 6', lot: 'Lot 2', email: 'ramon@example.com', joined: '03 Feb 2025', status: 'Verified' },
  { id: 'res-07', name: 'Elena Ramos', block: 'Block 4', lot: 'Lot 21', email: 'elena@example.com', joined: '21 Oct 2026', status: 'Pending verification' },
  { id: 'res-08', name: 'Noel Bautista', block: 'Block 2', lot: 'Lot 14', email: 'noel@example.com', joined: '20 Oct 2026', status: 'Pending verification' },
];

export const INITIAL_ADMIN_RESERVATIONS: AdminReservationRequest[] = [
  { id: 'ares-01', reference: 'RSV-0246', facility: 'Clubhouse', resident: 'Jhoanna Reyes', date: '12 Dec 2026', time: '2:00 PM – 6:00 PM', status: 'Pending' },
  { id: 'ares-02', reference: 'RSV-0245', facility: 'Covered Court', resident: 'Marco Villanueva', date: '29 Nov 2026', time: '6:00 PM – 8:00 PM', status: 'Pending' },
  { id: 'ares-03', reference: 'RSV-0244', facility: 'Swimming Pool', resident: 'Aiah Dela Cruz', date: '22 Nov 2026', time: '8:00 AM – 10:00 AM', status: 'Approved' },
  { id: 'ares-04', reference: 'RSV-0243', facility: 'Multi-purpose Court', resident: 'Patricia Gomez', date: '15 Nov 2026', time: '1:00 PM – 3:00 PM', status: 'Declined' },
];

export const INITIAL_ADMIN_PAYMENTS: AdminPaymentRecord[] = [
  { id: 'apay-01', reference: 'PAY-1187', resident: 'Jhoanna Reyes', amount: 1500, date: '20 Oct 2026', status: 'Pending' },
  { id: 'apay-02', reference: 'PAY-1186', resident: 'Marco Villanueva', amount: 1500, date: '19 Oct 2026', status: 'Paid' },
  { id: 'apay-03', reference: 'PAY-1185', resident: 'Aiah Dela Cruz', amount: 2300, date: '18 Oct 2026', status: 'Paid' },
  { id: 'apay-04', reference: 'PAY-1184', resident: 'Mikha Santos', amount: 1500, date: '17 Oct 2026', status: 'Paid' },
];

export const INITIAL_ADMIN_DOCUMENTS: AdminDocumentRequest[] = [
  { id: 'adoc-01', reference: 'DOC-0112', resident: 'Jhoanna Reyes', document: 'Certificate of Residency', date: '21 Oct 2026', status: 'In review' },
  { id: 'adoc-02', reference: 'DOC-0111', resident: 'Marco Villanueva', document: 'Certificate of Good Standing', date: '20 Oct 2026', status: 'In review' },
  { id: 'adoc-03', reference: 'DOC-0110', resident: 'Aiah Dela Cruz', document: 'Statement of Account', date: '19 Oct 2026', status: 'Ready for pickup' },
  { id: 'adoc-04', reference: 'DOC-0109', resident: 'Patricia Gomez', document: 'Certificate of Residency', date: '17 Oct 2026', status: 'Completed' },
];

export const INITIAL_ADMIN_CONCERNS: AdminConcern[] = [
  { id: 'acon-01', reference: 'CON-0082', resident: 'Ramon Castillo', subject: 'Streetlight repair along Sampaguita Street', category: 'Maintenance', date: '20 Oct 2026', status: 'Open' },
  { id: 'acon-02', reference: 'CON-0081', resident: 'Mikha Santos', subject: 'Stray animals near the community park', category: 'Sanitation', date: '19 Oct 2026', status: 'In progress' },
  { id: 'acon-03', reference: 'CON-0080', resident: 'Elena Ramos', subject: 'Noise from weekend renovations', category: 'Noise', date: '18 Oct 2026', status: 'Resolved' },
];

export const INITIAL_ADMIN_FORUM_POSTS: AdminForumPost[] = [
  { id: 'afrm-01', title: 'Weekend basketball clinic for kids', author: 'Marco Villanueva', category: 'Sports', date: '21 Oct 2026', replies: 12, status: 'Published' },
  { id: 'afrm-02', title: 'Lost cat near Block 3', author: 'Patricia Gomez', category: 'General', date: '20 Oct 2026', replies: 8, status: 'Flagged' },
  { id: 'afrm-03', title: 'Garage sale this Saturday', author: 'Aiah Dela Cruz', category: 'Events', date: '19 Oct 2026', replies: 5, status: 'Published' },
];

/* ------------------------------------------------------------------ helpers */

/** Long date used by the "Today at a glance" card, e.g. "23 December 2026". */
export function formatGlanceDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function greetingForNow(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function countNotificationsByCategory(
  notifications: AdminNotification[],
): Record<AdminNotificationFilter, number> {
  const counts: Record<AdminNotificationFilter, number> = {
    all: notifications.length,
    Advertisements: 0,
    Residents: 0,
    Reservations: 0,
    'Requests & concerns': 0,
  };
  notifications.forEach((notification) => {
    counts[notification.category] += 1;
  });
  return counts;
}
