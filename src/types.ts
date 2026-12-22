export type UserRole = 'resident' | 'admin';

export type DemoSession = {
  email: string;
  name: string;
  role: UserRole;
};

export type SignInIntent = 'general' | 'payments' | 'documents' | 'facilities' | 'community';

export type Route =
  | { page: 'home'; anchor?: string }
  | { page: 'login'; intent?: SignInIntent }
  | { page: 'register' }
  | { page: 'register-details' }
  | { page: 'change-password' }
  | { page: 'verify' }
  | { page: 'dashboard' }
  | { page: 'admin' }
  | { page: 'services' }
  | { page: 'business' }
  | { page: 'properties' }
  | { page: 'property'; slug: string }
  | { page: 'terms' }
  | { page: 'about' };

export type PageId = 'home' | 'services' | 'business' | 'about' | 'terms';
