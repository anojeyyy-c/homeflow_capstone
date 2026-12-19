import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, Check, Eye, EyeOff, Loader2 } from 'lucide-react';
import { CONTACT } from '../data/content';
import { AuthWelcome } from '../components/AuthWelcome';
import { Logo } from '../components/Logo';

type FieldErrors = {
  password?: string;
  confirm?: string;
};

export function ChangePasswordPage() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [changed, setChanged] = useState(false);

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

    if (!password) {
      nextErrors.password = 'Enter a new password.';
    } else if (password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.';
    } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
      nextErrors.password = 'Include at least one letter and one number.';
    }

    if (!confirm) {
      nextErrors.confirm = 'Re-enter your new password to confirm it.';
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
      setSubmitting(false);
      setChanged(true);
    }, 650);
  };

  if (changed) {
    return (
      <main className="login-page">
        <div className="login-page__stage">
          <section className="login-card login-card--success" aria-labelledby="password-changed-title">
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
              <h1 id="password-changed-title" className="login-title">
                Password changed.
              </h1>
              <p className="login-subtitle auth-success__lead">
                Your HomeFlow password has been updated. Sign in with your new password to continue.
              </p>
            </div>

            <a href="#/login" className="login-submit auth-action">
              Go back to Sign In
            </a>
          </section>

          <AuthWelcome titleId="password-changed-welcome-title" />
        </div>
      </main>
    );
  }

  return (
    <main className="login-page">
      <div className="login-page__stage">
        <section className="login-card login-card--verify" aria-labelledby="change-password-title">
          <div className="login-card__brand-row">
            <a href="#/" className="login-card__brand" aria-label="HomeFlow — back to homepage">
              <Logo size={44} wordmarkSize={28} />
            </a>
          </div>

          <div className="login-card__back">
            <a href="#/login" className="login-back">
              <ArrowLeft aria-hidden="true" />
              Back to sign in
            </a>
          </div>

          <form className="login-form login-form--verify" onSubmit={handleSubmit} noValidate>
            <div className="login-lead">
              <h1 id="change-password-title" className="login-title">
                Change your password.
              </h1>
              <p className="login-subtitle">Choose a new password for your HomeFlow account.</p>
            </div>

            <div className="login-field">
              <label htmlFor="change-password-new" className="login-field__label">
                New Password
              </label>
              <div className={`login-input ${errors.password ? 'has-error' : ''}`.trim()}>
                <input
                  id="change-password-new"
                  name="new-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    clearError('password');
                    if (errors.confirm) clearError('confirm');
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'change-password-new-error' : 'change-password-new-hint'}
                />
              </div>
              {errors.password ? (
                <p id="change-password-new-error" className="login-field__error" role="alert">
                  {errors.password}
                </p>
              ) : (
                <p id="change-password-new-hint" className="login-field__hint">
                  Use at least 8 characters with a letter and a number.
                </p>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="change-password-confirm" className="login-field__label">
                Confirm Password
              </label>
              <div
                className={`login-input login-input--password ${errors.confirm ? 'has-error' : ''}`.trim()}
              >
                <input
                  id="change-password-confirm"
                  name="confirm-password"
                  type={showConfirm ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Re-enter your new password"
                  value={confirm}
                  onChange={(event) => {
                    setConfirm(event.target.value);
                    clearError('confirm');
                  }}
                  aria-invalid={Boolean(errors.confirm)}
                  aria-describedby={errors.confirm ? 'change-password-confirm-error' : undefined}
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
                <p id="change-password-confirm-error" className="login-field__error" role="alert">
                  {errors.confirm}
                </p>
              )}
            </div>

            <button type="submit" className="login-submit" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="spin" aria-hidden="true" />
                  Updating password…
                </>
              ) : (
                'Change password'
              )}
            </button>

            <div className="login-card__rule" aria-hidden="true" />

            <div className="login-card__footer">
              <a href="#/login" className="login-footer-link">
                Remembered your password? Back to sign in →
              </a>
              <a href={`mailto:${CONTACT.email}`} className="login-footer-link">
                Need help? Contact the HOA office →
              </a>
            </div>
          </form>
        </section>

        <AuthWelcome titleId="change-password-welcome-title" />
      </div>
    </main>
  );
}
