import { useEffect, useState } from 'react';
import type { Route } from '../types';

const PAGE_TITLES: Record<Route['page'], string> = {
  home: 'HomeFlow — SDHAI Community Services',
  login: 'Sign in — HomeFlow',
  register: 'Create account — HomeFlow',
  'register-details': 'Additional information — HomeFlow',
  'change-password': 'Change password — HomeFlow',
  verify: 'Verify your code — HomeFlow',
  dashboard: 'Resident dashboard — HomeFlow',
  admin: 'Admin dashboard — HomeFlow',
  services: 'Our Services — HomeFlow',
  business: 'Residents’ Business Advertisement — HomeFlow',
  properties: 'Properties — HomeFlow',
  property: 'Property — HomeFlow',
  terms: 'Account Terms — HomeFlow',
  about: 'About SDHAI — HomeFlow',
};

/**
 * Hash routes used by the public pages:
 *   #/            → P01.01 Home
 *   #/login       → Sign in (optional ?intent=payments|documents|facilities|community)
 *   #/register    → Create account (step 1)
 *   #/register/details → Registration step 2 — additional information + document upload
 *   #/change-password  → Choose a new password (from "Forgot your password?")
 *   #/verify      → Six-digit code verification (sign-in 2FA or new-account email check)
 *   #/dashboard   → Resident portal (residents only)
 *   #/admin       → Admin portal (administrators only)
 *   #/services    → P01.02 Services
 *   #/business    → Residents' Business Advertisement
 *   #/properties  → P01.03 Properties
 *   #/properties/:slug → property detail
 *   #/terms       → Account Terms
 *   #/about       → About SDHAI
 * A bare anchor such as #faq resolves to the home page section of that id.
 */
export function parseRoute(hash: string): Route {
  const raw = hash.replace(/^#/, '');
  if (!raw || raw === '/') return { page: 'home' };

  if (!raw.startsWith('/')) {
    return { page: 'home', anchor: raw };
  }

  const [pathPart, queryPart = ''] = raw.split('?');
  const [head, tail] = pathPart.split('/').filter(Boolean);
  switch (head) {
    case 'login': {
      const intent = new URLSearchParams(queryPart).get('intent');
      const validIntent =
        intent === 'payments' || intent === 'documents' || intent === 'facilities' || intent === 'community'
          ? intent
          : undefined;
      return { page: 'login', intent: validIntent };
    }
    case 'register':
      return tail === 'details' ? { page: 'register-details' } : { page: 'register' };
    case 'change-password':
      return { page: 'change-password' };
    case 'verify':
      return { page: 'verify' };
    case 'dashboard':
      return { page: 'dashboard' };
    case 'admin':
      return { page: 'admin' };
    case 'services':
      return { page: 'services' };
    case 'business':
      return { page: 'business' };
    case 'properties':
      return tail ? { page: 'property', slug: decodeURIComponent(tail) } : { page: 'properties' };
    case 'terms':
      return { page: 'terms' };
    case 'about':
      return { page: 'about' };
    default:
      return { page: 'home' };
  }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash));

  useEffect(() => {
    const handleHashChange = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[route.page];
  }, [route.page]);

  return route;
}
