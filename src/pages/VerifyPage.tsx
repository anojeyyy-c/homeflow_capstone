import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock3,
  Info,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { CONTACT } from '../data/content';
import { clearPendingAuth, readPendingAuth, type PendingAuth } from '../pendingAuth';
import type { DemoSession } from '../types';
import { AuthWelcome } from '../components/AuthWelcome';
import { Logo } from '../components/Logo';

type VerifyPageProps = {
  onSuccess: (session: DemoSession, remember: boolean, options?: { redirect?: boolean }) => void;
};

const CODE_LENGTH = 6;

function formatEmail(email: string): string {
  return email.trim();
}

function firstNameOf(name: string): string {
  return name.trim().split(/\s+/)[0] || 'neighbor';
}

export function VerifyPage({ onSuccess }: VerifyPageProps) {
  const [pending] = useState<PendingAuth | null>(() => readPendingAuth());
  const [digits, setDigits] = useState<string[]>(() => Array.from({ length: CODE_LENGTH }, () => ''));
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resendNote, setResendNote] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);

  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const submitTimerRef = useRef<number | null>(null);

  const mode = pending?.mode ?? 'signin';
  const isRegister = mode === 'register';
  const code = digits.join('');
  const isComplete = code.length === CODE_LENGTH;

  useEffect(() => {
    if (!verified && pending) {
      inputsRef.current[0]?.focus();
    }
  }, [pending, verified]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const focusAt = (index: number) => {
    const target = inputsRef.current[Math.max(0, Math.min(CODE_LENGTH - 1, index))];
    target?.focus();
    target?.select();
  };

  const setDigit = (index: number, value: string) => {
    setDigits((previous) => {
      const next = [...previous];
      next[index] = value;
      return next;
    });
    if (error) setError(null);
    if (resendNote) setResendNote(null);
  };

  const handleChange = (index: number, raw: string) => {
    if (submitting) return;
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      setDigit(index, '');
      return;
    }

    let incoming = clean;
    // Typing over a filled cell yields old digit + new digit.
    if (digits[index] && clean.length > 1 && clean.startsWith(digits[index])) {
      incoming = clean.slice(digits[index].length);
    }

    if (incoming.length > 1) {
      // Paste or autofill across several cells.
      const next = [...digits];
      let cursor = index;
      for (const character of incoming) {
        if (cursor >= CODE_LENGTH) break;
        next[cursor] = character;
        cursor += 1;
      }
      setDigits(next);
      if (error) setError(null);
      if (resendNote) setResendNote(null);
      focusAt(cursor);
      return;
    }

    setDigit(index, incoming);
    if (incoming && index < CODE_LENGTH - 1) focusAt(index + 1);
  };

  const handleKeyDown = (index: number, event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      event.preventDefault();
      if (digits[index]) {
        setDigit(index, '');
        return;
      }
      if (index > 0) {
        setDigit(index - 1, '');
        focusAt(index - 1);
      }
      return;
    }
    if (event.key === 'Delete') {
      event.preventDefault();
      setDigit(index, '');
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusAt(index - 1);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusAt(index + 1);
      return;
    }
    if (event.key === 'Home') {
      event.preventDefault();
      focusAt(0);
      return;
    }
    if (event.key === 'End') {
      event.preventDefault();
      focusAt(CODE_LENGTH - 1);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    if (submitting) return;
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '');
    if (!pasted) return;
    event.preventDefault();

    const next = [...digits];
    for (let cursor = 0; cursor < CODE_LENGTH; cursor += 1) {
      next[cursor] = pasted[cursor] ?? '';
    }
    setDigits(next);
    if (error) setError(null);
    if (resendNote) setResendNote(null);
    focusAt(Math.min(pasted.length, CODE_LENGTH - 1));
  };

  const handleResend = () => {
    if (!pending || submitting) return;
    setDigits(Array.from({ length: CODE_LENGTH }, () => ''));
    setError(null);
    setResendNote(`A new 6-digit code was sent to ${formatEmail(pending.email)}.`);
    focusAt(0);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!pending || submitting) return;

    if (!isComplete) {
      setError('Enter all six digits from the email we sent you.');
      focusAt(digits.findIndex((digit) => !digit));
      return;
    }

    setSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      const session: DemoSession = {
        email: pending.email,
        name: pending.name,
        role: pending.role,
      };
      clearPendingAuth();

      if (pending.mode === 'register') {
        onSuccess(session, true, { redirect: false });
        setVerified(true);
        setSubmitting(false);
      } else {
        onSuccess(session, true, { redirect: true });
      }
    }, 700);
  };

  // No in-progress attempt (direct visit or refresh after completing).
  if (!pending) {
    return (
      <main className="login-page">
        <div className="login-page__stage">
          <section className="login-card" aria-labelledby="verify-empty-title">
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
            <div className="login-lead">
              <h1 id="verify-empty-title" className="login-title">
                Nothing to verify yet.
              </h1>
              <p className="login-subtitle">
                Sign in or create an account and we will send you a six-digit verification code.
              </p>
            </div>
            <a href="#/login" className="login-submit auth-action">
              Go to sign in
            </a>
            <div className="login-card__rule" aria-hidden="true" />
            <div className="login-card__footer">
              <a href="#/register" className="login-footer-link">
                New to HomeFlow? Create an account →
              </a>
              <a href={`mailto:${CONTACT.email}`} className="login-footer-link">
                Need help? Contact the HOA office →
              </a>
            </div>
          </section>
          <AuthWelcome titleId="verify-empty-welcome-title" />
        </div>
      </main>
    );
  }

  // Registration complete — confirmation with verification update.
  if (verified) {
    const blockLabel = pending.block ? `Block ${pending.block.replace(/^block\s+/i, '')}` : 'Block —';
    const lotLabel = pending.lot ? `Lot ${pending.lot.replace(/^lot\s+/i, '')}` : 'Lot —';

    return (
      <main className="login-page">
        <div className="login-page__stage">
          <section className="login-card login-card--success" aria-labelledby="verify-success-title">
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

            <div className="auth-success">
              <span className="auth-success__icon" aria-hidden="true">
                <Check />
              </span>
              <h1 id="verify-success-title" className="login-title">
                You’re all set, {firstNameOf(pending.name)}.
              </h1>
              <p className="login-subtitle">
                Your email is verified and your HomeFlow account is ready. The SDHAI office will
                confirm your block and lot against association records.
              </p>
            </div>

            <div className="auth-success__actions auth-success__actions--dashboard">
              <a href="#/dashboard" className="login-submit auth-action">
                Go to your dashboard
              </a>
              <button
                type="button"
                className="login-submit auth-action"
                aria-expanded={statusOpen}
                aria-controls="verification-status"
                onClick={() => setStatusOpen((open) => !open)}
              >
                View verification update
              </button>
              <a href="#/" className="login-submit auth-action">
                Go back to Homepage
              </a>
            </div>

            {statusOpen && (
              <div id="verification-status" className="auth-status" role="status">
                <p className="auth-status__heading">Verification update</p>
                <ul className="auth-status__list">
                  <li className="auth-status__item is-done">
                    <CheckCircle2 aria-hidden="true" />
                    <span className="auth-status__text">
                      <strong>Account created</strong>
                      <span>{formatEmail(pending.email)}</span>
                    </span>
                    <span className="auth-status__badge">Done</span>
                  </li>
                  <li className="auth-status__item is-done">
                    <CheckCircle2 aria-hidden="true" />
                    <span className="auth-status__text">
                      <strong>Email verified</strong>
                      <span>Six-digit code confirmed</span>
                    </span>
                    <span className="auth-status__badge">Done</span>
                  </li>
                  <li className="auth-status__item is-pending">
                    <Clock3 aria-hidden="true" />
                    <span className="auth-status__text">
                      <strong>Residency details</strong>
                      <span>
                        {blockLabel} · {lotLabel}
                      </span>
                    </span>
                    <span className="auth-status__badge auth-status__badge--pending">In review</span>
                  </li>
                </ul>
                <p className="auth-status__note">
                  <Info aria-hidden="true" />
                  <span>
                    Payments and document requests unlock once the HOA office matches your block and
                    lot. Questions? Email{' '}
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
                  </span>
                </p>
              </div>
            )}

            <div className="login-card__rule" aria-hidden="true" />
            <div className="login-card__footer">
              <a href="#/services" className="login-footer-link">
                Explore resident services →
              </a>
              <a href={`mailto:${CONTACT.email}`} className="login-footer-link">
                Need help? Contact the HOA office →
              </a>
            </div>
          </section>

          <AuthWelcome titleId="verify-success-welcome-title" />
        </div>
      </main>
    );
  }

  // Six-digit code entry.
  const backHref = isRegister ? '#/register' : '#/login';
  const backLabel = isRegister ? 'Back to registration' : 'Back to sign in';

  return (
    <main className="login-page">
      <div className="login-page__stage">
        <section className="login-card login-card--verify" aria-labelledby="verify-title">
          <div className="login-card__brand-row">
            <a href="#/" className="login-card__brand" aria-label="HomeFlow — back to homepage">
              <Logo size={44} wordmarkSize={28} />
            </a>
          </div>

          <div className="login-card__back">
            <a href={backHref} className="login-back">
              <ArrowLeft aria-hidden="true" />
              {backLabel}
            </a>
          </div>

          <form className="login-form login-form--verify" onSubmit={handleSubmit} noValidate>
            <div className="login-lead">
              <h1 id="verify-title" className="login-title">
                {isRegister ? 'Check your inbox.' : 'Welcome home.'}
              </h1>
              <p className="login-subtitle">
                {isRegister
                  ? `We sent a 6-digit code to ${formatEmail(pending.email)} to verify your email.`
                  : 'Sign in to manage your community essentials.'}
              </p>
            </div>

            <p className="auth-code-label">
              {isRegister ? 'Enter your verification code' : 'Two-factor verification'}
            </p>

            <div
              className={`auth-code ${error ? 'has-error' : ''}`.trim()}
              role="group"
              aria-label="Six-digit verification code"
              onPaste={handlePaste}
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    inputsRef.current[index] = element;
                  }}
                  className="auth-code__input"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete={index === 0 ? 'one-time-code' : 'off'}
                  aria-label={`Digit ${index + 1} of ${CODE_LENGTH}`}
                  aria-invalid={Boolean(error)}
                  value={digit}
                  disabled={submitting}
                  onChange={(event) => handleChange(index, event.target.value)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  onFocus={(event) => event.target.select()}
                />
              ))}
            </div>

            {error && (
              <p className="login-field__error auth-code__error" role="alert">
                {error}
              </p>
            )}

            {resendNote && (
              <p className="auth-code__note" role="status">
                <Info aria-hidden="true" />
                <span>{resendNote}</span>
              </p>
            )}

            <p className="auth-code__hint">
              Prototype note: any six digits will verify — no email is sent.
            </p>

            <div className="auth-code__links">
              <button type="button" className="auth-text-link" onClick={handleResend} disabled={submitting}>
                <RotateCcw aria-hidden="true" />
                Resend code
              </button>
              <a href={backHref} className="auth-text-link">
                Use a different email
              </a>
            </div>

            <button type="submit" className="login-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="spin" aria-hidden="true" />
                  Verifying…
                </>
              ) : (
                'Verify and Sign in'
              )}
            </button>

            <div className="login-card__rule" aria-hidden="true" />

            <div className="login-card__footer">
              {isRegister ? (
                <a href="#/login" className="login-footer-link">
                  Already have an account? Sign in →
                </a>
              ) : (
                <a href="#/register" className="login-footer-link">
                  New to HomeFlow? Create an account →
                </a>
              )}
              <a href={`mailto:${CONTACT.email}`} className="login-footer-link">
                Need help? Contact the HOA office →
              </a>
            </div>
          </form>
        </section>

        <AuthWelcome titleId="verify-welcome-title" />
      </div>
    </main>
  );
}
