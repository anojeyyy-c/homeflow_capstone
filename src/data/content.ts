import type { PageId, SignInIntent } from '../types';

export type SectionId = 'home' | 'services' | 'community' | 'properties' | 'sdhai' | 'faq';

export type NavLink = {
  id: PageId;
  label: string;
  href: `#${string}`;
  /** Compact links use a narrower hit area, matching the Figma SDHAI item. */
  compact?: boolean;
};

/** Primary navigation shared by every public page (Figma: Nav bar). */
export const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home', href: '#/' },
  { id: 'services', label: 'Our services', href: '#/services' },
  { id: 'business', label: 'Business & Facilities', href: '#/business' },
  { id: 'about', label: 'SDHAI', href: '#/about', compact: true },
  { id: 'terms', label: 'Help and FAQs', href: '#/terms' },
];

export const INFO_STRIP = [
  {
    heading: 'One community.\nMore possibilities.',
    lines: [] as string[],
    kind: 'heading' as const,
  },
  {
    heading: '',
    lines: ['Reserve shared spaces', 'Plan your next gathering'],
    kind: 'detail' as const,
  },
  {
    heading: '',
    lines: ['Stay informed', 'Access your records'],
    kind: 'detail' as const,
  },
  {
    heading: '',
    lines: ['Find your place', 'Explore community listings'],
    kind: 'detail' as const,
  },
];

export type Service = {
  id: string;
  title: string;
  description: string;
  tone: 'green' | 'yellow';
  ctaLabel: string;
  action:
    | { type: 'anchor'; href: `#${string}` }
    | { type: 'signin'; intent: SignInIntent };
};

export const SERVICES: Service[] = [
  {
    id: 'facility-bookings',
    title: 'Facility bookings',
    description: 'Discover shared spaces for your next community gathering.',
    tone: 'green',
    ctaLabel: 'Explore service',
    action: { type: 'anchor', href: '#community' },
  },
  {
    id: 'payments-records',
    title: 'Payments & records',
    description: 'Access dues, payment history, and outstanding balances.',
    tone: 'yellow',
    ctaLabel: 'Explore service',
    action: { type: 'signin', intent: 'payments' },
  },
  {
    id: 'documents-concerns',
    title: 'Documents & concerns',
    description: 'Request documents and track community concerns.',
    tone: 'green',
    ctaLabel: 'Explore service',
    action: { type: 'signin', intent: 'documents' },
  },
];

export const FACILITIES = [
  {
    name: 'Clubhouse',
    detail: 'Celebrations, meetings, and community gatherings',
  },
  {
    name: 'Basketball Court',
    detail: 'Casual games, leagues, and neighborhood events',
  },
];

export const SDHAI_PILLARS = [
  {
    icon: 'users' as const,
    title: 'Who we serve',
    body: 'Homeowners, lessees and tenants, board members, and the SDHAI administrative team.',
  },
  {
    icon: 'home' as const,
    title: 'What we handle',
    body: 'Dues and ledgers, document requests, facility reservations, concerns, and community updates.',
  },
  {
    icon: 'shield' as const,
    title: 'How we protect it',
    body: 'Role-based access, two-factor authentication, and privacy-minded handling of resident records.',
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I reserve the Clubhouse or Basketball Court?',
    answer:
      'Sign in, open Facility bookings, choose your preferred date and time slot, and submit your reservation. A slot is confirmed only after the HOA office verifies your payment.',
  },
  {
    question: 'How are my monthly dues and payments recorded?',
    answer:
      'Your dues are posted to your property ledger. For GCash or bank transfers, upload your receipt under Payments & records so the HOA office can verify and record it.',
  },
  {
    question: 'How does the 10% full-year prepayment discount work?',
    answer:
      'Homeowners who pay for all 12 months before April 1 receive an automatic 10% discount on their annual dues. The discount is reflected in your ledger once the payment is verified.',
  },
  {
    question: 'How do I report a concern or request a document?',
    answer:
      'Go to Documents & concerns, choose the request type, add the details or attachments, and submit. You can follow the ticket status from your account and request an in-person office meeting for complex cases.',
  },
  {
    question: 'Who can see my property and payment records?',
    answer:
      'Homeowners can view the ledgers for every property they own. Lessees see only tenancy-specific records covered by their lessor’s authorization. SDHAI administrators and designated board members handle verification and audits.',
  },
];

export const CONTACT = {
  association: 'Severina Diamond Homeowners Association, Inc.',
  address: 'Severina Diamond Subdivision, Parañaque City, Metro Manila',
  phones: [
    { label: 'HOA Office', display: '+63 2 8275-9002', href: 'tel:+63282759002' },
    { label: 'HOA Office', display: '+63 967-198-5953', href: 'tel:+639671985953' },
    { label: 'Security', display: '+63 2 8824-3409', href: 'tel:+63288243409' },
  ],
  email: 'severinahomeowners2018@gmail.com',
  officeHours: ['Monday – Friday', '8:00 AM – 5:00 PM'],
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Severina+Diamond+Subdivision+Para%C3%B1aque+City',
};

export type SocialLink = {
  id: 'facebook' | 'instagram' | 'x' | 'youtube' | 'linkedin';
  label: string;
  /** Add the official SDHAI page URL here when it is available. */
  href: string | null;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'facebook', label: 'SDHAI on Facebook', href: null },
  { id: 'instagram', label: 'SDHAI on Instagram', href: null },
  { id: 'x', label: 'SDHAI on X', href: null },
  { id: 'youtube', label: 'SDHAI on YouTube', href: null },
  { id: 'linkedin', label: 'SDHAI on LinkedIn', href: null },
];
