import type { SignInIntent } from '../types';

/* --------------------------------------------------------------------------
   P01.02 · Public • Services
   -------------------------------------------------------------------------- */

export type ResidentServiceCard = {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  intent: SignInIntent;
};

export type PublicServiceCard = {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  action: { type: 'signin'; intent: SignInIntent } | { type: 'link'; href: `#${string}` };
};

export const SERVICES_PAGE = {
  eyebrow: 'Our services',
  title: 'Community living, made easier.',
  subtitle: 'Explore what HomeFlow offers. Resident transactions require an approved account.',
  resident: [
    {
      id: 'facility-bookings',
      title: 'Facility bookings',
      description: 'View shared facilities, usage guidelines, and reservation information.',
      ctaLabel: 'Sign in to continue',
      intent: 'facilities',
    },
    {
      id: 'payment-information',
      title: 'Payment information',
      description: 'Learn how to access your dues, balances, and payment records.',
      ctaLabel: 'Sign in to continue',
      intent: 'payments',
    },
    {
      id: 'documents-concerns',
      title: 'Documents & concerns',
      description: 'Learn about document requests and how to report maintenance issues.',
      ctaLabel: 'Sign in to continue',
      intent: 'documents',
    },
  ] satisfies ResidentServiceCard[],
  accessNote: 'Resident access required',
  public: [
    {
      id: 'community-forum',
      title: 'Community forum',
      description: 'Connect with your neighbors through resident discussions.',
      ctaLabel: 'Explore',
      action: { type: 'signin', intent: 'community' },
    },
    {
      id: 'residents-businesses',
      title: 'Residents’ businesses',
      description: 'Browse advertisements from resident-owned businesses.',
      ctaLabel: 'Explore',
      action: { type: 'link', href: '#/business' },
    },
  ] satisfies PublicServiceCard[],
  note: 'Public visitors can browse service information and published properties. Payment records, resident details, requests, and discussions are private.',
};

/* --------------------------------------------------------------------------
   Business & Facilities · Residents Business Advertisement
   -------------------------------------------------------------------------- */

export type Business = {
  slug: string;
  owner: string;
  name: string;
  /** Headline shown on the green artwork panel. */
  headline: string;
  category: string;
  description: string;
  offers: string[];
  image: string;
  imageAlt: string;
};

const BUSINESS_PHOTO = '/assets/hero-community.jpg';

export const BUSINESS_PAGE = {
  eyebrow: 'Support your neighbors',
  title: 'Residents Business Advertisement',
  subtitle: 'Discover businesses owned by residents. Browse advertisements and learn how to get in touch.',
  note: 'Business advertisements are posted by resident-owned businesses for the HomeFlow demo. SDHAI does not endorse or guarantee their products or services.',
};

export const BUSINESSES: Business[] = [
  {
    slug: 'jhoannas-home-bakes',
    owner: 'Jhoanna',
    name: 'Jhoanna’s Home Bakes',
    headline: 'BAKED WITH CARE. SHARED WITH YOU.',
    category: 'Home bakery',
    description:
      'Small-batch breads, cookies, and celebration cakes baked to order from a home kitchen inside the subdivision.',
    offers: ['Pandesal and sourdough loaves', 'Cookies and brownie boxes', 'Custom birthday and occasion cakes'],
    image: BUSINESS_PHOTO,
    imageAlt: 'Illustrative photo of the community entrance',
  },
  {
    slug: 'mikhas-creative-studio',
    owner: 'Mikha',
    name: 'Mikha’s Creative Studio',
    headline: 'CREATE SOMETHING PERSONAL.',
    category: 'Arts & crafts studio',
    description:
      'Hand-painted gifts, custom invitations, and weekend craft workshops for kids and adults.',
    offers: ['Custom invitations and stationery', 'Hand-painted gift items', 'Weekend craft workshops'],
    image: BUSINESS_PHOTO,
    imageAlt: 'Illustrative photo of the community entrance',
  },
  {
    slug: 'aiahs-everyday-essentials',
    owner: 'Aiah',
    name: 'Aiah’s Everyday Essentials',
    headline: 'EVERYDAY FINDS. CLOSE TO HOME.',
    category: 'Home & everyday goods',
    description:
      'Refills, pantry staples, and household basics available for pickup or delivery within the village.',
    offers: ['Pantry and grocery bundles', 'Cleaning and laundry refills', 'Same-day pickup or village delivery'],
    image: BUSINESS_PHOTO,
    imageAlt: 'Illustrative photo of the community entrance',
  },
];

export function getBusiness(slug: string): Business | undefined {
  return BUSINESSES.find((business) => business.slug === slug);
}

/* --------------------------------------------------------------------------
   P01.03 · Public • Properties
   -------------------------------------------------------------------------- */

export type Property = {
  slug: string;
  name: string;
  price: string;
  status: 'For sale' | 'For rent';
  beds: number;
  baths: number;
  area: number;
  /** Headline shown on the green artwork panel. */
  headline: string;
  tagline: string;
  description: string[];
  features: string[];
  image: string;
  imageAlt: string;
};

const COMMUNITY_PHOTO = '/assets/hero-community.jpg';

export const PROPERTIES: Property[] = [
  {
    slug: 'the-garden-residence',
    name: 'The Garden Residence',
    price: '₱6,500,000',
    status: 'For sale',
    beds: 3,
    baths: 2,
    area: 150,
    headline: 'ROOM TO GROW. SPACE TO BREATHE.',
    tagline: 'Garden-facing corner home with a wide lanai and a mature mango tree.',
    description: [
      'A quiet corner home set along the tree-lined interior streets of Severina Diamond. The ground floor opens to a covered lanai and a fenced garden, while the upper floor keeps all three bedrooms on one level.',
      'The property is resident-owned and has been maintained by the same family since turnover. Furniture is excluded from the sale; the kitchen cabinets, garden shed, and two covered parking slots are included.',
    ],
    features: [
      'Corner lot with a fenced garden and covered lanai',
      'Three bedrooms with built-in closets and two full bathrooms',
      'Two covered parking slots and a utility area',
      'Resident-owned · updated association dues ledger',
    ],
    image: COMMUNITY_PHOTO,
    imageAlt: 'Illustrative photo of a leafy residential street inside the community',
  },
  {
    slug: 'the-orchard-villa',
    name: 'The Orchard Villa',
    price: '₱8,200,000',
    status: 'For sale',
    beds: 4,
    baths: 3,
    area: 210,
    headline: 'A QUIET CORNER OF HOME.',
    tagline: 'Two-storey family villa beside the community orchard walk.',
    description: [
      'Spacious two-storey villa facing the orchard walk, one of the quieter stretches of the subdivision. A central stairwell separates the formal living room from the family den, giving each area its own feel.',
      'The master suite opens to a small balcony, and the ground-floor room can serve as a guest bedroom or home office. Ownership documents are available for review at the HOA office.',
    ],
    features: [
      'Four bedrooms, three bathrooms, and a family den',
      'Balcony off the master suite and a covered carport for two',
      'Direct frontage on the orchard walk',
      'Resident-owned · clean title for verification',
    ],
    image: COMMUNITY_PHOTO,
    imageAlt: 'Illustrative photo of a residential neighborhood with mature trees',
  },
  {
    slug: 'the-courtyard-home',
    name: 'The Courtyard Home',
    price: '₱38,000 / month',
    status: 'For rent',
    beds: 2,
    baths: 2,
    area: 110,
    headline: 'EVERYDAY COMFORT. CLOSE TO HOME.',
    tagline: 'Single-storey courtyard home a short walk from the clubhouse.',
    description: [
      'Compact single-storey home arranged around a private courtyard. Living, dining, and kitchen share one open space, with both bedrooms tucked along the quieter side of the house.',
      'Available for long-term lease to verified residents and tenants. Association dues for the leased period are shouldered by the lessor as stated in the tenancy terms.',
    ],
    features: [
      'Two bedrooms, two bathrooms, and a private courtyard',
      'Open living, dining, and kitchen area',
      'One covered parking slot',
      'Five minutes on foot to the clubhouse and basketball court',
    ],
    image: COMMUNITY_PHOTO,
    imageAlt: 'Illustrative photo of a quiet residential street lined with trees',
  },
];

export function getProperty(slug: string): Property | undefined {
  return PROPERTIES.find((property) => property.slug === slug);
}

export function propertyMeta(property: Property): string {
  const bedLabel = property.beds === 1 ? 'bedroom' : 'bedrooms';
  const bathLabel = property.baths === 1 ? 'bathroom' : 'bathrooms';
  return `${property.beds} ${bedLabel} • ${property.baths} ${bathLabel} • ${property.area} m²`;
}

export const PROPERTIES_PAGE = {
  eyebrow: 'Find your place',
  title: 'Homes for your next chapter.',
  subtitle: 'Explore sample homes in the community. Contact the association to arrange a viewing.',
  note: 'Sample listings and illustrative photography for the demo. Contact the HOA office to confirm availability.',
};

/* --------------------------------------------------------------------------
   P01.03 · Public • Account Terms
   -------------------------------------------------------------------------- */

export type TermsSection = {
  title: string;
  body: string;
};

export const TERMS_PAGE = {
  title: 'HomeFlow Account Terms',
  subtitle: 'Draft for SDHAI approval · Read together with the Privacy Notice',
  sections: [
    {
      title: 'Account eligibility',
      body: 'Resident access depends on association verification. Provide accurate details, keep credentials private, and use only your own authorized account. Administrator accounts are restricted to authorized staff.',
    },
    {
      title: 'Requests and bookings',
      body: 'Submitting a request does not mean it is approved. Follow the published facility rules, capacity limits and schedules. Rescheduling and cancellation remain subject to association review.',
    },
    {
      title: 'Dues and payments',
      body: 'Review the charge, amount and any disclosed fee before authorizing payment. Keep the transaction reference. Submitted receipts remain pending until verified; disputes should be raised with the association.',
    },
    {
      title: 'Community participation',
      body: 'Keep posts respectful and relevant. Do not publish another person’s private information, impersonate others, or submit abusive or misleading content. Report content for moderator review.',
    },
    {
      title: 'Housing information',
      body: 'Listings and responses provide information about available properties. Sending an inquiry does not reserve a property or complete a sale or rental agreement. Confirm details with the authorized contact.',
    },
    {
      title: 'Account decisions and updates',
      body: 'SDHAI may request clarification or restrict access following a documented review. Residents can contact the office for correction or reconsideration. Approved changes to these terms should be communicated before taking effect.',
    },
  ] satisfies TermsSection[],
  backLabel: 'Back to registration',
};

/* --------------------------------------------------------------------------
   P01.11 · Public • About SDHAI
   -------------------------------------------------------------------------- */

export const ABOUT_PAGE = {
  eyebrow: 'About SDHAI',
  title: 'Welcome to Severina Diamond',
  paragraphs: [
    'Welcome to the official website of the Severina Diamond Homeowners Association, your gateway to all things related to our vibrant community. Here, you can discover our foundational Mission, Vision, and Values that guide the development and harmony of our village. Meet the dedicated officers and employees who work tirelessly to ensure that Severina Diamond remains a safe, welcoming, and well-managed neighborhood for all residents.',
    'This site is designed to keep you connected and informed. Stay updated with announcements, news, and a calendar of upcoming events that celebrate the spirit of our community. Whether you are interested in village activities or important notices, you will find everything you need to stay engaged right at your fingertips. Visit our pages to access important HOA policies and download necessary forms to facilitate your requirements smoothly and efficiently.',
    'For your convenience, you can also book reservations online for our wide range of sports and leisure venues within the village. Whether you want to enjoy a game, organize a gathering, or host an activity, our site makes it easy to reserve the facilities you need. We invite you to explore the website and take full advantage of the services and resources designed to enhance your Severina Diamond experience.',
    'We also have a gallery page. Here, you will find cherished glimpses of our community’s past alongside vibrant moments from today. Each photo and video tells a story of togetherness, growth, and pride, celebrating the spirit that makes Severina Diamond our beloved home. Relive the memories that shaped us while embracing the bright future we continue to build, together.',
  ],
  pillars: [
    {
      id: 'mission',
      title: 'Mission',
      body: 'To manage, maintain, and improve the shared spaces and services of Severina Diamond through transparent, accountable, and resident-centered governance.',
    },
    {
      id: 'vision',
      title: 'Vision',
      body: 'A safe, welcoming, and well-managed community where every homeowner, lessee, and tenant feels at home and informed.',
    },
    {
      id: 'values',
      title: 'Values',
      body: 'Stewardship of shared spaces and funds. Transparency in records and decisions. Respect for every neighbor. Service delivered with care and consistency.',
    },
  ],
  visit: {
    title: 'Visit the HOA office',
    body: 'Association records, residency verification, and facility concerns are handled at the HOA office inside the subdivision. Message or call ahead so the staff can prepare the forms you need.',
  },
};
