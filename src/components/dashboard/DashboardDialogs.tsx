import { useEffect, useId, useRef, useState, type RefObject } from 'react';
import { Info, X } from 'lucide-react';
import {
  PAYMENT_METHODS,
  formatPeso,
  type BusinessSubmission,
} from '../../data/dashboard';
import { StatusPill } from './ui';

/* --------------------------------------------------------------------------
   Shared dialog behavior: focus hand-off, scroll lock, Escape, tab loop
   -------------------------------------------------------------------------- */

export function useDialogBehavior<T extends HTMLElement>(
  dialogRef: RefObject<T | null>,
  initialFocusRef: RefObject<HTMLElement | null>,
  onClose: () => void,
) {
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    initialFocusRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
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

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [dialogRef, initialFocusRef, onClose]);
}

/* --------------------------------------------------------------------------
   Payment dialog
   -------------------------------------------------------------------------- */

type PaymentDialogProps = {
  balance: number;
  onClose: () => void;
  onConfirm: (method: string) => void;
};

export function PaymentDialog({ balance, onClose, onConfirm }: PaymentDialogProps) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const [method, setMethod] = useState(PAYMENT_METHODS[0]);

  useDialogBehavior(dialogRef, closeRef, onClose);

  return (
    <div
      className="dash-dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="dash-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <button
          ref={closeRef}
          type="button"
          className="dash-dialog__close"
          aria-label="Close payment dialog"
          onClick={onClose}
        >
          <X size={19} aria-hidden="true" />
        </button>

        <p className="dash-dialog__eyebrow">Payments &amp; records</p>
        <h2 id={titleId} className="dash-dialog__title">
          Pay outstanding balance
        </h2>

        <div className="dash-dialog__summary">
          <span className="dash-dialog__summary-label">Amount due</span>
          <strong className="dash-dialog__summary-value">{formatPeso(balance)}</strong>
          <span className="dash-dialog__summary-note">Monthly dues · December</span>
        </div>

        <fieldset className="dash-dialog__fieldset">
          <legend className="dash-dialog__legend">Payment method</legend>
          <div className="dash-paymethods">
            {PAYMENT_METHODS.map((option) => (
              <label
                key={option}
                className={`dash-paymethod ${method === option ? 'is-active' : ''}`.trim()}
              >
                <input
                  type="radio"
                  name="dash-payment-method"
                  value={option}
                  checked={method === option}
                  onChange={() => setMethod(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <p id={descId} className="dash-dialog__note">
          <Info size={15} aria-hidden="true" />
          <span>Prototype only — no real payment is processed.</span>
        </p>

        <div className="dash-dialog__actions">
          <button type="button" className="dash-btn dash-btn--white dash-btn--sm" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="dash-btn dash-btn--yellow dash-btn--sm"
            onClick={() => onConfirm(method)}
          >
            Confirm payment
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Business advertisement status dialog
   -------------------------------------------------------------------------- */

type BusinessDialogProps = {
  submission: BusinessSubmission | null;
  onClose: () => void;
  onEdit: () => void;
};

export function BusinessDialog({ submission, onClose, onEdit }: BusinessDialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useDialogBehavior(dialogRef, closeRef, onClose);

  return (
    <div
      className="dash-dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="dash-dialog dash-dialog--business"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className="dash-dialog__close"
          aria-label="Close business listing dialog"
          onClick={onClose}
        >
          <X size={19} aria-hidden="true" />
        </button>

        {submission ? (
          <>
            <p className="dash-dialog__eyebrow">Resident business directory</p>
            <h2 id={titleId} className="dash-dialog__title">
              {submission.name}
            </h2>
            <div className="dash-dialog__statusrow">
              <StatusPill tone="amber">In review</StatusPill>
              <span>Submitted {submission.submittedOn}</span>
            </div>

            <dl className="dash-dialog__details">
              <div>
                <dt>Products / services</dt>
                <dd>{submission.products}</dd>
              </div>
              <div>
                <dt>Location / service area</dt>
                <dd>{submission.location}</dd>
              </div>
              <div>
                <dt>Public contact email</dt>
                <dd>{submission.email}</dd>
              </div>
              {submission.contactNumber && (
                <div>
                  <dt>Public contact number</dt>
                  <dd>{submission.contactNumber}</dd>
                </div>
              )}
              {submission.website && (
                <div>
                  <dt>Website / social page</dt>
                  <dd>{submission.website}</dd>
                </div>
              )}
              {submission.hours && (
                <div>
                  <dt>Business hours</dt>
                  <dd>{submission.hours}</dd>
                </div>
              )}
              {submission.imageName && (
                <div>
                  <dt>Advertisement image</dt>
                  <dd>{submission.imageName}</dd>
                </div>
              )}
            </dl>

            <p className="dash-dialog__note">
              <Info size={15} aria-hidden="true" />
              <span>
                The HOA office reviews every listing. Once approved, your business appears on the
                Residents&rsquo; Business Advertisement page with these contact details.
              </span>
            </p>

            <div className="dash-dialog__actions">
              <button type="button" className="dash-btn dash-btn--white dash-btn--sm" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className="dash-btn dash-btn--yellow dash-btn--sm"
                onClick={onEdit}
              >
                Edit details
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="dash-dialog__eyebrow">Resident business directory</p>
            <h2 id={titleId} className="dash-dialog__title">
              No listing yet
            </h2>
            <p className="dash-dialog__text">
              You haven&rsquo;t submitted a business listing. Share your business details and the
              HOA office will review them for the resident business directory.
            </p>
            <div className="dash-dialog__actions">
              <button type="button" className="dash-btn dash-btn--white dash-btn--sm" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className="dash-btn dash-btn--yellow dash-btn--sm"
                onClick={onEdit}
              >
                Start submission
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
