import { useId, useRef } from 'react';
import { X } from 'lucide-react';
import {
  adStatusTone,
  isAdAwaitingReview,
  type AdminAdSubmission,
} from '../../data/admin';
import { useDialogBehavior } from '../dashboard/DashboardDialogs';
import { StatusPill } from '../dashboard/ui';

type AdminAdDialogProps = {
  ad: AdminAdSubmission;
  onClose: () => void;
  onPublish: (ad: AdminAdSubmission) => void;
  onRequestChanges: (ad: AdminAdSubmission) => void;
};

export function AdminAdDialog({ ad, onClose, onPublish, onRequestChanges }: AdminAdDialogProps) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useDialogBehavior(dialogRef, closeRef, onClose);

  const awaiting = isAdAwaitingReview(ad);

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
        className="dash-dialog dash-dialog--business adm-ad-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <button
          ref={closeRef}
          type="button"
          className="dash-dialog__close"
          aria-label="Close advertisement review"
          onClick={onClose}
        >
          <X size={19} aria-hidden="true" />
        </button>

        <p className="dash-dialog__eyebrow">Resident advertisement · {ad.reference}</p>
        <h2 id={titleId} className="dash-dialog__title">
          {ad.business}
        </h2>

        <p className="dash-dialog__statusrow">
          <StatusPill tone={adStatusTone(ad.status)}>{ad.status}</StatusPill>
          <span>
            Submitted by {ad.owner} · {ad.submitted}
          </span>
        </p>

        <p id={descId} className="dash-dialog__text">
          {ad.note}
        </p>

        <dl className="dash-dialog__details">
          <div>
            <dt>Business category</dt>
            <dd>{ad.category}</dd>
          </div>
          <div>
            <dt>Description</dt>
            <dd>{ad.description}</dd>
          </div>
          <div>
            <dt>Contact details</dt>
            <dd>{ad.contact}</dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>{ad.address}</dd>
          </div>
        </dl>

        <div className="dash-dialog__actions">
          <button type="button" className="dash-btn dash-btn--white dash-btn--sm" onClick={onClose}>
            Close
          </button>
          {awaiting ? (
            <>
              <button
                type="button"
                className="dash-btn dash-btn--white dash-btn--sm"
                onClick={() => onRequestChanges(ad)}
              >
                Request changes
              </button>
              <button
                type="button"
                className="dash-btn dash-btn--yellow dash-btn--sm"
                onClick={() => onPublish(ad)}
              >
                Publish advertisement
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
