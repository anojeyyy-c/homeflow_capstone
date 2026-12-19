import type { UserRole } from './types';

/**
 * Details captured on the sign-in or registration screen and carried to the
 * six-digit verification step. Kept in sessionStorage so a page refresh on
 * `#/verify` does not lose the in-progress attempt.
 */
export type PendingAuth = {
  mode: 'signin' | 'register';
  email: string;
  name: string;
  role: UserRole;
  block?: string;
  lot?: string;
};

const PENDING_KEY = 'homeflow-demo-pending';

export function savePendingAuth(pending: PendingAuth): void {
  try {
    window.sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
  } catch {
    // Storage can be unavailable in private browsing; verification still works in-memory.
  }
}

export function readPendingAuth(): PendingAuth | null {
  try {
    const raw = window.sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingAuth>;
    if (
      (parsed.mode === 'signin' || parsed.mode === 'register') &&
      typeof parsed.email === 'string' &&
      typeof parsed.name === 'string' &&
      (parsed.role === 'resident' || parsed.role === 'admin')
    ) {
      return {
        mode: parsed.mode,
        email: parsed.email,
        name: parsed.name,
        role: parsed.role,
        block: typeof parsed.block === 'string' ? parsed.block : undefined,
        lot: typeof parsed.lot === 'string' ? parsed.lot : undefined,
      };
    }
  } catch {
    // Ignore malformed storage values.
  }
  return null;
}

export function clearPendingAuth(): void {
  try {
    window.sessionStorage.removeItem(PENDING_KEY);
  } catch {
    // Nothing to clear when storage is unavailable.
  }
}
