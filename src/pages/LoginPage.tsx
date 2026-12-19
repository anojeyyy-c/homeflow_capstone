import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { ArrowLeft, Eye, EyeOff, Info, Loader2 } from 'lucide-react';
import { CONTACT } from '../data/content';
import type { DemoSession, SignInIntent, UserRole } from '../types';
import { Logo } from '../components/Logo';

type LoginPageProps = {
  intent?: SignInIntent;
  onSuccess: (session: DemoSession, remember: boolean) => void;
};

type FieldErrors = {
  email?: string;
  password?: string;
};

type Notice = {
  tone: 'info' | 'help';
  before: string;
  linkHref?: string;
  linkLabel?: string;
  after?: string;
};

const ROLES: UserRole[] = ['resident', 'admin'];

const ROLE_LABELS: Record<UserRole, string> = {
  resident: 'Resident',
  admin: 'Admin',
};

const INTENT_COPY: Record<Exclude<SignInIntent, 'general'>, { label: string; note: string }> = {
  facilities: {
    label: 'Facility bookings',
    note: 'Sign in to view shared facilities, guidelines, and reservation details.',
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

function deriveName(email: string): string {
  const localPart = email.split('@')[0] ?? '';
  const token = localPart.split(/[._\-+]+/).filter(Boolean)[0] ?? 'Resident';
  return token.charAt(0).toUpperCase() + token.slice(1);
}

export function LoginPage({ intent = 'general', onSuccess }: LoginPageProps) {
  const [role, setRole] = useState<UserRole>('resident');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const intentCopy = intent !== 'general' ? INTENT_COPY[intent] : null;

  const selectRole = (nextRole: UserRole) => {
    if (nextRole === role) return;
    setRole(nextRole);
    setNotice(null);
  };

  const handleRoleKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, current: UserRole) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    let nextIndex = ROLES.indexOf(current);
    if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = ROLES.length - 1;
    } else {
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      nextIndex = (nextIndex + direction + ROLES.length) % ROLES.length;
    }

    const nextRole = ROLES[nextIndex];
    selectRole(nextRole);
    document.getElementById(`login-role-${nextRole}`)?.focus();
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
    setNotice(null);

    if (submitting || !validate()) return;

    const trimmedEmail = email.trim();
    setSubmitting(true);

    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      onSuccess(
        {
          email: trimmedEmail,
          name: deriveName(trimmedEmail),
          role,
        },
        true,
      );
    }, 650);
  };

  const handleForgotPassword = () => {
    setNotice({
      tone: 'help',
      before: 'Password recovery is not connected in this prototype yet. Email',
      linkHref: `mailto:${CONTACT.email}`,
      linkLabel: CONTACT.email,
      after: `or call the HOA office at ${CONTACT.phones[0].display} and we will help you regain access.`,
    });
  };

  const handleRegister = () => {
    setNotice({
      tone: 'info',
      before: 'Accounts are created by the SDHAI office after residency verification. Email',
      linkHref: `mailto:${CONTACT.email}`,
      linkLabel: CONTACT.email,
      after: `or visit during office hours (${CONTACT.officeHours.join(', ')}).`,
    });
  };

  return (
    <main className="login-page">
      <div className="login-page__stage">
        <section className="login-card" aria-labelledby="login-title">
          <div className="login-card__brand-row">
            <a href="#/" className="login-card__brand" aria-label="HomeFlow — back to homepage">
              <Logo size={44} wordmarkSize={28} />
            </a>
          </div>

          <div className="login-card__back">
            <a href="#/" className="login-back">
              <ArrowLeft aria-hidden="true" />
              Back to homepage
            </a>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <h1 id="login-title" className="login-title">
              Welcome home.
            </h1>

            <div className="login-lead">
              <p className="login-subtitle">Sign in to manage your community essentials.</p>
              {intentCopy && (
                <p className="login-intent" role="status">
                  <span className="login-intent__dot" aria-hidden="true" />
                  <span>
                    <strong>{intentCopy.label}</strong>
                    {intentCopy.note}
                  </span>
                </p>
              )}
            </div>

            <div className="login-role" role="tablist" aria-label="Sign in as">
              {ROLES.map((option, index) => (
                <span key={option} className="login-role__item">
                  {index === 1 && <span className="login-role__divider" aria-hidden="true" />}
                  <button
                    type="button"
                    id={`login-role-${option}`}
                    role="tab"
                    aria-selected={role === option}
                    tabIndex={role === option ? 0 : -1}
                    disabled={submitting}
                    className={`login-role__tab ${role === option ? 'is-active' : ''}`.trim()}
                    onClick={() => selectRole(option)}
                    onKeyDown={(event) => handleRoleKeyDown(event, option)}
                  >
                    {ROLE_LABELS[option]}
                  </button>
                </span>
              ))}
            </div>

            <div className="login-field">
              <label htmlFor="login-email" className="login-field__label">
                Email address
              </label>
              <div className={`login-input ${errors.email ? 'has-error' : ''}`.trim()}>
                <input
                  id="login-email"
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
                  aria-describedby={errors.email ? 'login-email-error' : undefined}
                />
              </div>
              {errors.email && (
                <p id="login-email-error" className="login-field__error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="login-password" className="login-field__label">
                Password
              </label>
              <div
                className={`login-input login-input--password ${errors.password ? 'has-error' : ''}`.trim()}
              >
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (errors.password) {
                      setErrors((previous) => ({ ...previous, password: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
                />
                <button
                  type="button"
                  className="login-eye"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </button>
              </div>
              {errors.password && (
                <p id="login-password-error" className="login-field__error" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            {notice && (
              <div className={`login-notice login-notice--${notice.tone}`} role="status">
                <Info aria-hidden="true" />
                <p>
                  {notice.before}
                  {notice.linkHref && (
                    <>
                      {' '}
                      <a href={notice.linkHref}>{notice.linkLabel}</a>
                    </>
                  )}
                  {notice.after ? ` ${notice.after}` : ''}
                </p>
              </div>
            )}

            <button type="button" className="login-forgot" onClick={handleForgotPassword}>
              Forgot your password?
            </button>

            <button type="submit" className="login-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="spin" aria-hidden="true" />
                  Signing in…
                </>
              ) : (
                'Sign in'
              )}
            </button>

            {role === 'resident' && (
              <p className="login-register">
                Don’t have an account?{' '}
                <button type="button" className="login-link login-link--bold" onClick={handleRegister}>
                  Register Here
                </button>
              </p>
            )}

            <div className="login-card__rule" aria-hidden="true" />

            <div className="login-card__footer">
              <button type="button" className="login-footer-link" onClick={handleRegister}>
                New to HomeFlow? Create an account →
              </button>
              <a href={`mailto:${CONTACT.email}`} className="login-footer-link">
                Need help? Contact the HOA office →
              </a>
            </div>
          </form>
        </section>

        <aside className="login-welcome" aria-labelledby="login-welcome-title">
          <figure className="login-welcome__photo">
            <img
              src="/assets/hero-community.jpg"
              alt="Aerial view of a green residential community with tree-lined streets and family homes."
              width={1024}
              height={768}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
          <h2 id="login-welcome-title" className="login-welcome__title">
            A community you
            <br />
            can come home to.
          </h2>
          <p className="login-welcome__caption">
            HomeFlow for Severina Diamond
            <br />
            Homeowners Association Inc.
          </p>
        </aside>
      </div>
    </main>
  );
}
