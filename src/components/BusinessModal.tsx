import { useEffect, useId, useRef } from 'react';
import { Mail, X } from 'lucide-react';
import { CONTACT } from '../data/content';
import type { Business } from '../data/pages';

type BusinessModalProps = {
  business: Business | null;
  onClose: () => void;
};

export function BusinessModal({ business, onClose }: BusinessModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!business) return undefined;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [business, onClose]);

  if (!business) return null;

  const inquiryHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Business inquiry — ${business.name}`,
  )}`;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="biz-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button
          ref={closeRef}
          type="button"
          className="biz-modal__close"
          aria-label="Close business details"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <p className="biz-modal__eyebrow">Resident-owned business · {business.category}</p>
        <h2 id={titleId} className="biz-modal__title">
          {business.name}
        </h2>
        <p className="biz-modal__owner">Owner · {business.owner}</p>
        <p className="biz-modal__desc">{business.description}</p>

        <h3 className="biz-modal__subtitle">What they offer</h3>
        <ul className="biz-modal__offers">
          {business.offers.map((offer) => (
            <li key={offer}>{offer}</li>
          ))}
        </ul>

        <div className="biz-modal__actions">
          <a href={inquiryHref} className="btn btn--yellow btn--bold btn--md">
            <Mail size={16} aria-hidden="true" />
            Inquire through the HOA office
          </a>
          <button type="button" className="btn btn--white btn--md" onClick={onClose}>
            Close
          </button>
        </div>

        <p className="fine-print">
          HomeFlow connects residents through the HOA office. Contact details are shared only with the owner’s
          consent.
        </p>
      </div>
    </div>
  );
}
