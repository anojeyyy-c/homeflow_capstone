export type UserRole = 'resident' | 'admin';

export type DemoSession = {
  email: string;
  name: string;
  role: UserRole;
};

export type SignInIntent = 'general' | 'payments' | 'documents';
