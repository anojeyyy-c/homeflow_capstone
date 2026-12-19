import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, Eye, EyeOff, Info, Loader2 } from 'lucide-react';
import { CONTACT } from '../data/content';
import { savePendingAuth } from '../pendingAuth';
import { useHideScrollbar } from '../hooks/useHideScrollbar';
import { AuthWelcome } from '../components/AuthWelcome';
import { Logo } from '../components/Logo';

type FieldErrors = {
  fullName?: string;
  block?: string;
  lot?: string;
  email?: string;
  password?: string;
  confirm?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BLOCK_LOT_PATTERN = /^[A-Za-z0-9][A-Za-z0-9 -]{0,11}$/;

export function RegisterPage() {
  useHideScrollbar();
  const [fullName, setFullName] = useState('');
  const [block, setBlock] = useState('');
  const [lot, setLot] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const clearError = (field: keyof FieldErrors) => {
    setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous));
  };

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    const trimmedName = fullName.trim();
    const trimmedBlock = block.trim();
    const trimmedLot = lot.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Enter your full name as it appears on association records.';
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = 'Enter at least 2 characters.';
    }

    if (!trimmedBlock) {
      nextErrors.block = 'Enter your block number.';
    } else if (!BLOCK_LOT_PATTERN.test(trimmedBlock)) {
      nextErrors.block = 'Use letters and numbers only, like 2 or Block 2.';
    }

    if (!trimmedLot) {
      nextErrors.lot = 'Enter your lot number.';
    } else if (!BLOCK_LOT_PATTERN.test(trimmedLot)) {
      nextErrors.lot = 'Use letters and numbers only, like 3 or Lot 3.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your email address.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address, like name@example.com.';
    }

    if (!password) {
      nextErrors.password = 'Create a password.';
    } else if (password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.';
    } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      nextErrors.password = 'Include at least one letter and one number.';
    }

    if (!confirm) {
      nextErrors.confirm = 'Re-enter your password to confirm it.';
    } else if (confirm !== password) {
      nextErrors.confirm = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      savePendingAuth({
        mode: 'register',
        email: email.trim(),
        name: fullName.trim(),
        role: 'resident',
        block: block.trim(),
        lot: lot.trim(),
      });
      window.location.hash = '#/register/details';
    }, 650);
  };

  return (
    <main className="login-page">
      <div className="login-page__stage">
        <section className="login-card login-card--register" aria-labelledby="register-title">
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

          <form className="login-form login-form--register" onSubmit={handleSubmit} noValidate>
            <div className="login-lead">
              <h1 id="register-title" className="login-title">
                Create your account.
              </h1>
              <p className="login-subtitle">Register to manage your community essentials.</p>
            </div>

            <div className="login-field">
              <label htmlFor="register-name" className="login-field__label">
                Full name
              </label>
              <div className={`login-input ${errors.fullName ? 'has-error' : ''}`.trim()}>
                <input
                  id="register-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Juan dela Cruz"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    clearError('fullName');
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'register-name-error' : undefined}
                />
              </div>
              {errors.fullName && (
                <p id="register-name-error" className="login-field__error" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="auth-row">
              <div className="login-field">
                <label htmlFor="register-block" className="login-field__label">
                  Block
                </label>
                <div className={`login-input ${errors.block ? 'has-error' : ''}`.trim()}>
                  <input
                    id="register-block"
                    name="block"
                    type="text"
                    autoComplete="off"
                    placeholder="Block 2"
                    value={block}
                    onChange={(event) => {
                      setBlock(event.target.value);
                      clearError('block');
                    }}
                    aria-invalid={Boolean(errors.block)}
                    aria-describedby={errors.block ? 'register-block-error' : undefined}
                  />
                </div>
                {errors.block && (
                  <p id="register-block-error" className="login-field__error" role="alert">
                    {errors.block}
                  </p>
                )}
              </div>

              <div className="login-field">
                <label htmlFor="register-lot" className="login-field__label">
                  Lot
                </label>
                <div className={`login-input ${errors.lot ? 'has-error' : ''}`.trim()}>
                  <input
                    id="register-lot"
                    name="lot"
                    type="text"
                    autoComplete="off"
                    placeholder="Lot 3"
                    value={lot}
                    onChange={(event) => {
                      setLot(event.target.value);
                      clearError('lot');
                    }}
                    aria-invalid={Boolean(errors.lot)}
                    aria-describedby={errors.lot ? 'register-lot-error' : undefined}
                  />
                </div>
                {errors.lot && (
                  <p id="register-lot-error" className="login-field__error" role="alert">
                    {errors.lot}
                  </p>
                )}
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="register-email" className="login-field__label">
                Email address
              </label>
              <div className={`login-input ${errors.email ? 'has-error' : ''}`.trim()}>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="juan@email.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearError('email');
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'register-email-error' : undefined}
                />
              </div>
              {errors.email && (
                <p id="register-email-error" className="login-field__error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="register-password" className="login-field__label">
                Password
              </label>
              <div
                className={`login-input login-input--password ${errors.password ? 'has-error' : ''}`.trim()}
              >
                <input
                  id="register-password"
                  name="new-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    clearError('password');
                    if (errors.confirm) clearError('confirm');
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'register-password-error' : 'register-password-hint'}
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
              {errors.password ? (
                <p id="register-password-error" className="login-field__error" role="alert">
                  {errors.password}
                </p>
              ) : (
                <p id="register-password-hint" className="login-field__hint">
                  Use at least 8 characters with a letter and a number.
                </p>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="register-confirm" className="login-field__label">
                Confirm password
              </label>
              <div
                className={`login-input login-input--password ${errors.confirm ? 'has-error' : ''}`.trim()}
              >
                <input
                  id="register-confirm"
                  name="confirm-password"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={confirm}
                  onChange={(event) => {
                    setConfirm(event.target.value);
                    clearError('confirm');
                  }}
                  aria-invalid={Boolean(errors.confirm)}
                  aria-describedby={errors.confirm ? 'register-confirm-error' : undefined}
                />
                <button
                  type="button"
                  className="login-eye"
                  onClick={() => setShowConfirm((visible) => !visible)}
                  aria-label={showConfirm ? 'Hide password' : 'Show password'}
                  aria-pressed={showConfirm}
                  title={showConfirm ? 'Hide password' : 'Show password'}
                >
                  {showConfirm ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                </button>
              </div>
              {errors.confirm && (
                <p id="register-confirm-error" className="login-field__error" role="alert">
                  {errors.confirm}
                </p>
              )}
            </div>

            <p className="login-terms">
              <Info aria-hidden="true" />
              <span>
                By continuing you agree to the HomeFlow{' '}
                <a href="#/terms">Account Terms</a>. Please confirm your block and lot against
                association records.
              </span>
            </p>

            <button type="submit" className="login-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="spin" aria-hidden="true" />
                  Creating account…
                </>
              ) : (
                'Next'
              )}
            </button>

            <div className="login-card__rule" aria-hidden="true" />

            <div className="login-card__footer">
              <a href="#/login" className="login-footer-link">
                Already have an account? Sign in →
              </a>
              <a href={`mailto:${CONTACT.email}`} className="login-footer-link">
                Need help? Contact the HOA office →
              </a>
            </div>
          </form>
        </section>

        <AuthWelcome titleId="register-welcome-title" />
      </div>
    </main>
  );
}
