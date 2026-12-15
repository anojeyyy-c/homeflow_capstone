import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
  X,
} from 'lucide-react';
import { CONTACT } from '../data/content';
import type { DemoSession, SignInIntent, UserRole } from '../types';
import { Logo } from './Logo';

type SignInModalProps = {
  open: boolean;
  intent: SignInIntent;
  onClose: () => void;
  onSuccess: (session: DemoSession, remember: boolean) => void;
};

type FieldErrors = {
  email?: string;
  password?: string;
};

const INTENT_COPY: Record<Exclude<SignInIntent, 'general'>, { label: string; note: string }> = {
  facilities: {
    label: 'Facility bookings',
    note: 'Sign in to view shared facilities, usage guidelines, and reservation details.',
  },
  payments: {
    label: 'Payments & records',
    note: 'Sign in to view your dues, payment history, and outstanding balances.',
  },
  documents: {
    label: 'Documents & concerns',
    note: 'Sign in to request documents and follow up on community concerns.',
  },
  community: {
    label: 'Community forum',
    note: 'Sign in to join resident discussions and connect with your neighbors.',
  },
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function deriveName(email: string): string {
  const localPart = email.split('@')[0] ?? '';
  const token = localPart.split(/[._\-+]+/).filter(Boolean)[0] ?? 'Resident';
  return token.charAt(0).toUpperCase() + token.slice(1);
}

export function SignInModal({ open, intent, onClose, onSuccess }: SignInModalProps) {
  const [role, setRole] = useState<UserRole>('resident');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle');
  const [info, setInfo] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const submitTimerRef = useRef<number | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const errorId = useId();

  // Reset the form each time the dialog opens, lock page scroll, and restore focus on close.
  useEffect(() => {
    if (!open) return;

    setRole('resident');
    setEmail('');
    setPassword('');
    setShowPassword(false);
    setRemember(true);
    setErrors({});
    setStatus('idle');
    setInfo(null);

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => emailRef.current?.focus(), 80);

    return () => {
      window.clearTimeout(focusTimer);
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
        submitTimerRef.current = null;
      }
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const handleBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && status !== 'submitting') {
      onClose();
    }
  };

  const handleDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      if (status !== 'submitting') onClose();
      return;
    }

    if (event.key !== 'Tab') return;

    const root = dialogRef.current;
    if (!root) return;

    const focusable = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (element) => element.offsetParent !== null,
    );

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your registered email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address, like name@example.com.';
    }

    if (!password) {
      nextErrors.password = 'Enter your password.';
    } else if (password.length < 6) {
      nextErrors.password = 'Use at least 6 characters for this demo.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setInfo(null);

    if (!validate()) return;

    setStatus('submitting');
    const trimmedEmail = email.trim();

    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      onSuccess(
        {
          email: trimmedEmail,
          name: deriveName(trimmedEmail),
          role,
        },
        remember,
      );
    }, 650);
  };

  const handleForgotPassword = () => {
    setInfo(
      `Password recovery is not connected in this prototype yet. Email ${CONTACT.email} or call the HOA office and we will help you regain access.`,
    );
  };

  const modal = (
    <div className="modal-backdrop" role="presentation" onMouseDown={handleBackdropClick}>
      <div
        ref={dialogRef}
        className="signin-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onKeyDown={handleDialogKeyDown}
      >
        <button
          type="button"
          className="signin-modal__close"
          onClick={onClose}
          aria-label="Close sign in dialog"
          disabled={status === 'submitting'}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <aside className="signin-modal__aside">
          <Logo size={44} wordmarkSize={26} />

          <div className="signin-modal__pitch">
            <p className="eyebrow eyebrow--yellow">HomeFlow access</p>
            <p className="signin-modal__headline">Your community, one sign-in away.</p>
            <p className="signin-modal__copy">
              Check your dues, reserve shared spaces, and follow up on requests without leaving home.
            </p>
          </div>

          <ul className="signin-perks">
            <li>
              <CheckCircle2 size={17} aria-hidden="true" />
              View your property ledger and payment history
            </li>
            <li>
              <CheckCircle2 size={17} aria-hidden="true" />
              Book the Clubhouse or Basketball Court
            </li>
            <li>
              <CheckCircle2 size={17} aria-hidden="true" />
              Request documents and track concerns
            </li>
          </ul>

          <p className="signin-aside__note">
            Accounts are issued by the SDHAI office after residency verification.
          </p>
        </aside>

        <div className="signin-modal__main">
          <p className="eyebrow">Resident sign in</p>
          <h2 id={titleId} className="signin-title">
            Sign in to HomeFlow
          </h2>
          <p id={descriptionId} className="signin-sub">
            Use the email address registered with the HOA office.
          </p>

          {intent !== 'general' && (
            <div className="signin-intent">
              <span className="signin-intent__dot" aria-hidden="true" />
              <p>
                <strong>{INTENT_COPY[intent].label}</strong>
                {INTENT_COPY[intent].note}
              </p>
            </div>
          )}

          <form className="signin-form" onSubmit={handleSubmit} noValidate>
            <fieldset className="role-fieldset">
              <legend>Sign in as</legend>
              <div className="segmented">
                <label className={`segmented__option ${role === 'resident' ? 'is-active' : ''}`.trim()}>
                  <input
                    type="radio"
                    name="role"
                    value="resident"
                    checked={role === 'resident'}
                    onChange={() => setRole('resident')}
                  />
                  <span>
                    <UserRound size={16} aria-hidden="true" />
                    Resident
                  </span>
                </label>
                <label className={`segmented__option ${role === 'admin' ? 'is-active' : ''}`.trim()}>
                  <input
                    type="radio"
                    name="role"
                    value="admin"
                    checked={role === 'admin'}
                    onChange={() => setRole('admin')}
                  />
                  <span>
                    <ShieldCheck size={16} aria-hidden="true" />
                    Board / Admin
                  </span>
                </label>
              </div>
            </fieldset>

            <div className="field">
              <label htmlFor="signin-email">Email address</label>
              <div className={`input-wrap ${errors.email ? 'has-error' : ''}`.trim()}>
                <Mail size={18} className="input-wrap__icon" aria-hidden="true" />
                <input
                  ref={emailRef}
                  id="signin-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((previous) => ({ ...previous, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${errorId}-email` : undefined}
                />
              </div>
              {errors.email && (
                <p className="field__error" id={`${errorId}-email`} role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="field">
              <div className="field__label-row">
                <label htmlFor="signin-password">Password</label>
                <button type="button" className="link-btn" onClick={handleForgotPassword}>
                  Forgot password?
                </button>
              </div>
              <div className={`input-wrap ${errors.password ? 'has-error' : ''}`.trim()}>
                <LockKeyhole size={18} className="input-wrap__icon" aria-hidden="true" />
                <input
                  id="signin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (errors.password) setErrors((previous) => ({ ...previous, password: undefined }));
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? `${errorId}-password` : undefined}
                />
                <button
                  type="button"
                  className="input-wrap__toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              {errors.password && (
                <p className="field__error" id={`${errorId}-password`} role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            {info && (
              <div className="signin-info" role="status">
                <p>{info}</p>
              </div>
            )}

            <label className="checkbox">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              <span>Remember me on this device</span>
            </label>

            <button
              type="submit"
              className="btn btn--yellow btn--lg btn--bold signin-submit"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 size={18} className="spin" aria-hidden="true" />
                  Signing in…
                </>
              ) : (
                'Sign in'
              )}
            </button>

            <p className="signin-demo-note">
              <strong>Prototype sign-in.</strong> No data leaves this device. Use any valid email and a
              password of 6+ characters to preview the resident experience.
            </p>
          </form>

          <p className="signin-help">
            New to HomeFlow? Accounts are issued by the SDHAI office.{' '}
            <a href={`mailto:${CONTACT.email}`}>Contact the HOA office</a>.
          </p>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
