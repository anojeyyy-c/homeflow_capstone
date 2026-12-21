import { useEffect, useId, useState, type FormEvent } from 'react';
import {
  CONCERN_CATEGORIES,
  DOCUMENT_TYPES,
  FACILITIES,
  TIME_SLOTS,
  facilityLabel,
  formatLongDate,
  formatPeso,
  getDayStatus,
  parseISODate,
  toISODate,
  type Concern,
  type DocumentRequest,
  type FacilityId,
  type PaymentRecord,
  type Reservation,
} from '../../data/dashboard';
import { StatusPill, ViewHeader } from './ui';

/* --------------------------------------------------------------------------
   Reservations
   -------------------------------------------------------------------------- */

type ReservationsViewProps = {
  reservations: Reservation[];
  today: Date;
  initialFacility: FacilityId;
  initialDate: string | null;
  onBook: (input: { facilityId: FacilityId; date: string; time: string; purpose: string }) => void;
  onCancel: (id: string) => void;
};

export function ReservationsView({
  reservations,
  today,
  initialFacility,
  initialDate,
  onBook,
  onCancel,
}: ReservationsViewProps) {
  const fieldId = useId();
  const [facilityId, setFacilityId] = useState<FacilityId>(initialFacility);
  const [date, setDate] = useState(initialDate ?? '');
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [purpose, setPurpose] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Keep the form in sync when a date is picked from the facility calendar.
  useEffect(() => {
    if (!initialDate) return;
    setFacilityId(initialFacility);
    setDate(initialDate);
    setError(null);
  }, [initialDate, initialFacility]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!date) {
      setError('Choose a date for your reservation.');
      return;
    }

    const parsed = parseISODate(date);
    const status = getDayStatus(facilityId, parsed, today);
    const label = facilityLabel(facilityId);
    const dateLabel = formatLongDate(parsed);

    if (status === 'booked') {
      setError(`The ${label} is fully booked on ${dateLabel}. Pick another open date.`);
      return;
    }
    if (status === 'unavailable') {
      setError(`The ${label} is closed or already past on ${dateLabel}. Pick another date.`);
      return;
    }

    onBook({ facilityId, date, time, purpose: purpose.trim() });
    setPurpose('');
    setDate('');
    setError(null);
  };

  return (
    <div className="dash-view">
      <ViewHeader
        title="Reservations"
        subtitle="Book shared facilities and keep track of every request in one place."
      />

      <section className="dash-card" aria-labelledby={`${fieldId}-book-title`}>
        <div className="dash-card__head">
          <h2 id={`${fieldId}-book-title`} className="dash-card__title">
            Book a facility
          </h2>
          <p className="dash-card__sub">
            Pick an open date from the facility calendar, then send your request to the HOA office.
          </p>
        </div>

        <form className="dash-form" onSubmit={handleSubmit} noValidate>
          <div className="dash-field">
            <label htmlFor={`${fieldId}-facility`} className="dash-field__label">
              Facility
            </label>
            <select
              id={`${fieldId}-facility`}
              className="dash-select"
              value={facilityId}
              onChange={(event) => {
                setFacilityId(event.target.value as FacilityId);
                setError(null);
              }}
            >
              {FACILITIES.map((facility) => (
                <option key={facility.id} value={facility.id}>
                  {facility.label}
                </option>
              ))}
            </select>
          </div>

          <div className={`dash-field ${error ? 'has-error' : ''}`.trim()}>
            <label htmlFor={`${fieldId}-date`} className="dash-field__label">
              Date
            </label>
            <input
              id={`${fieldId}-date`}
              className="dash-input"
              type="date"
              min={toISODate(today)}
              value={date}
              onChange={(event) => {
                setDate(event.target.value);
                setError(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${fieldId}-date-error` : `${fieldId}-date-hint`}
            />
            {error ? (
              <p id={`${fieldId}-date-error`} className="dash-field__error" role="alert">
                {error}
              </p>
            ) : (
              <p id={`${fieldId}-date-hint`} className="dash-field__hint">
                Sundays are closed. Saturdays are fully booked for the Clubhouse.
              </p>
            )}
          </div>

          <div className="dash-field">
            <label htmlFor={`${fieldId}-time`} className="dash-field__label">
              Time slot
            </label>
            <select
              id={`${fieldId}-time`}
              className="dash-select"
              value={time}
              onChange={(event) => setTime(event.target.value)}
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div className="dash-field">
            <label htmlFor={`${fieldId}-purpose`} className="dash-field__label">
              Purpose <span className="dash-field__optional">(optional)</span>
            </label>
            <input
              id={`${fieldId}-purpose`}
              className="dash-input"
              type="text"
              placeholder="e.g. Family celebration"
              value={purpose}
              onChange={(event) => setPurpose(event.target.value)}
            />
          </div>

          <div className="dash-form__actions">
            <button type="submit" className="dash-btn dash-btn--yellow dash-btn--sm">
              Request reservation
            </button>
          </div>
        </form>
      </section>

      <section className="dash-card" aria-labelledby={`${fieldId}-list-title`}>
        <div className="dash-card__head dash-card__head--row">
          <h2 id={`${fieldId}-list-title`} className="dash-card__title">
            Your reservations
          </h2>
          <span className="dash-card__count">{reservations.length} total</span>
        </div>

        {reservations.length === 0 ? (
          <p className="dash-empty">No reservations yet. Book a facility above to get started.</p>
        ) : (
          <ul className="dash-list">
            {reservations.map((reservation) => (
              <li key={reservation.id} className="dash-list__item">
                <div className="dash-list__main">
                  <span className="dash-list__title">
                    {reservation.facility} · {reservation.purpose}
                  </span>
                  <span className="dash-list__meta">
                    {reservation.dateLabel} · {reservation.time} · {reservation.reference}
                  </span>
                </div>
                <div className="dash-list__side">
                  <StatusPill tone={reservation.tone}>{reservation.status}</StatusPill>
                  {reservation.status !== 'Cancelled' && (
                    <button
                      type="button"
                      className="dash-textbtn"
                      onClick={() => onCancel(reservation.id)}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Payments & records
   -------------------------------------------------------------------------- */

type PaymentsViewProps = {
  balance: number;
  payments: PaymentRecord[];
  onPayNow: () => void;
};

export function PaymentsView({ balance, payments, onPayNow }: PaymentsViewProps) {
  return (
    <div className="dash-view">
      <ViewHeader
        title="Payments & records"
        subtitle="Review your dues, settle your balance, and keep your receipts in one place."
      />

      <section className="dash-card dash-pay-summary" aria-labelledby="dash-pay-summary-title">
        <div className="dash-pay-summary__copy">
          <p id="dash-pay-summary-title" className="dash-pay-summary__label">
            Outstanding balance
          </p>
          <p className="dash-pay-summary__value">{formatPeso(balance)}</p>
          <p className="dash-pay-summary__note">
            {balance > 0
              ? 'Monthly dues · December · Due before the end of the month'
              : 'Monthly dues · December · Settled for this billing period'}
          </p>
        </div>
        <div className="dash-pay-summary__action">
          {balance > 0 ? (
            <button type="button" className="dash-btn dash-btn--yellow dash-btn--sm" onClick={onPayNow}>
              Pay now
            </button>
          ) : (
            <StatusPill tone="green">Paid in full</StatusPill>
          )}
        </div>
      </section>

      <section className="dash-card" aria-labelledby="dash-pay-history-title">
        <div className="dash-card__head dash-card__head--row">
          <h2 id="dash-pay-history-title" className="dash-card__title">
            Payment history
          </h2>
          <span className="dash-card__count">{payments.length} records</span>
        </div>

        <ul className="dash-list">
          {payments.map((payment) => (
            <li key={payment.id} className="dash-list__item">
              <div className="dash-list__main">
                <span className="dash-list__title">{payment.description}</span>
                <span className="dash-list__meta">
                  {payment.date} · {payment.reference}
                </span>
              </div>
              <div className="dash-list__side">
                <span className="dash-list__amount">{formatPeso(payment.amount)}</span>
                <StatusPill tone={payment.tone}>{payment.status}</StatusPill>
              </div>
            </li>
          ))}
        </ul>

        <p className="dash-card__note">
          Prototype note: payments are simulated and no real transaction is processed.
        </p>
      </section>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Document requests
   -------------------------------------------------------------------------- */

type DocumentsViewProps = {
  requests: DocumentRequest[];
  onRequest: (document: string, purpose: string) => void;
};

export function DocumentsView({ requests, onRequest }: DocumentsViewProps) {
  const fieldId = useId();
  const [documentType, setDocumentType] = useState(DOCUMENT_TYPES[0]);
  const [purpose, setPurpose] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!purpose.trim()) {
      setError('Tell the HOA office what the document is for.');
      return;
    }
    onRequest(documentType, purpose.trim());
    setPurpose('');
    setError(null);
  };

  return (
    <div className="dash-view">
      <ViewHeader
        title="Document requests"
        subtitle="Request certificates and records from the HOA office without a trip to the desk."
      />

      <section className="dash-card" aria-labelledby={`${fieldId}-new-title`}>
        <div className="dash-card__head">
          <h2 id={`${fieldId}-new-title`} className="dash-card__title">
            New document request
          </h2>
          <p className="dash-card__sub">
            Most certificates are ready within three working days. We&rsquo;ll notify you when yours
            can be picked up.
          </p>
        </div>

        <form className="dash-form" onSubmit={handleSubmit} noValidate>
          <div className="dash-field">
            <label htmlFor={`${fieldId}-type`} className="dash-field__label">
              Document
            </label>
            <select
              id={`${fieldId}-type`}
              className="dash-select"
              value={documentType}
              onChange={(event) => setDocumentType(event.target.value)}
            >
              {DOCUMENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className={`dash-field ${error ? 'has-error' : ''}`.trim()}>
            <label htmlFor={`${fieldId}-purpose`} className="dash-field__label">
              Purpose
            </label>
            <input
              id={`${fieldId}-purpose`}
              className="dash-input"
              type="text"
              placeholder="e.g. For bank account opening"
              value={purpose}
              onChange={(event) => {
                setPurpose(event.target.value);
                if (error) setError(null);
              }}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${fieldId}-purpose-error` : undefined}
            />
            {error && (
              <p id={`${fieldId}-purpose-error`} className="dash-field__error" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="dash-form__actions">
            <button type="submit" className="dash-btn dash-btn--yellow dash-btn--sm">
              Request document
            </button>
          </div>
        </form>
      </section>

      <section className="dash-card" aria-labelledby={`${fieldId}-list-title`}>
        <div className="dash-card__head dash-card__head--row">
          <h2 id={`${fieldId}-list-title`} className="dash-card__title">
            Your requests
          </h2>
          <span className="dash-card__count">{requests.length} total</span>
        </div>

        {requests.length === 0 ? (
          <p className="dash-empty">You haven&rsquo;t requested any documents yet.</p>
        ) : (
          <ul className="dash-list">
            {requests.map((request) => (
              <li key={request.id} className="dash-list__item">
                <div className="dash-list__main">
                  <span className="dash-list__title">{request.document}</span>
                  <span className="dash-list__meta">
                    {request.purpose} · {request.reference} · {request.date}
                  </span>
                </div>
                <div className="dash-list__side">
                  <StatusPill tone={request.tone}>{request.status}</StatusPill>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Concerns
   -------------------------------------------------------------------------- */

type ConcernsViewProps = {
  concerns: Concern[];
  onReport: (category: string, subject: string, details: string) => void;
};

type ConcernErrors = {
  subject?: string;
  details?: string;
};

export function ConcernsView({ concerns, onReport }: ConcernsViewProps) {
  const fieldId = useId();
  const [category, setCategory] = useState(CONCERN_CATEGORIES[0]);
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<ConcernErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ConcernErrors = {};
    if (!subject.trim()) nextErrors.subject = 'Add a short subject for your concern.';
    if (details.trim().length < 10) {
      nextErrors.details = 'Describe the concern in at least 10 characters so the office can act on it.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onReport(category, subject.trim(), details.trim());
    setSubject('');
    setDetails('');
    setErrors({});
  };

  return (
    <div className="dash-view">
      <ViewHeader
        title="Concerns"
        subtitle="Report neighborhood issues and follow up on how the HOA office resolves them."
      />

      <section className="dash-card" aria-labelledby={`${fieldId}-new-title`}>
        <div className="dash-card__head">
          <h2 id={`${fieldId}-new-title`} className="dash-card__title">
            Report a concern
          </h2>
          <p className="dash-card__sub">
            Include enough detail so the office can locate and act on the issue quickly.
          </p>
        </div>

        <form className="dash-form" onSubmit={handleSubmit} noValidate>
          <div className="dash-field">
            <label htmlFor={`${fieldId}-category`} className="dash-field__label">
              Category
            </label>
            <select
              id={`${fieldId}-category`}
              className="dash-select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {CONCERN_CATEGORIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className={`dash-field ${errors.subject ? 'has-error' : ''}`.trim()}>
            <label htmlFor={`${fieldId}-subject`} className="dash-field__label">
              Subject
            </label>
            <input
              id={`${fieldId}-subject`}
              className="dash-input"
              type="text"
              placeholder="e.g. Streetlight not working along Diamond Avenue"
              value={subject}
              onChange={(event) => {
                setSubject(event.target.value);
                if (errors.subject) setErrors((previous) => ({ ...previous, subject: undefined }));
              }}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? `${fieldId}-subject-error` : undefined}
            />
            {errors.subject && (
              <p id={`${fieldId}-subject-error`} className="dash-field__error" role="alert">
                {errors.subject}
              </p>
            )}
          </div>

          <div className={`dash-field dash-field--full ${errors.details ? 'has-error' : ''}`.trim()}>
            <div className="dash-field__labelrow">
              <label htmlFor={`${fieldId}-details`} className="dash-field__label">
                Details
              </label>
              <span className="dash-field__count">{details.length}/500</span>
            </div>
            <textarea
              id={`${fieldId}-details`}
              className="dash-textarea"
              maxLength={500}
              placeholder="Where is it happening, when did you notice it, and what have you seen so far?"
              value={details}
              onChange={(event) => {
                setDetails(event.target.value);
                if (errors.details) setErrors((previous) => ({ ...previous, details: undefined }));
              }}
              aria-invalid={Boolean(errors.details)}
              aria-describedby={errors.details ? `${fieldId}-details-error` : undefined}
            />
            {errors.details && (
              <p id={`${fieldId}-details-error`} className="dash-field__error" role="alert">
                {errors.details}
              </p>
            )}
          </div>

          <div className="dash-form__actions">
            <button type="submit" className="dash-btn dash-btn--yellow dash-btn--sm">
              Submit concern
            </button>
          </div>
        </form>
      </section>

      <section className="dash-card" aria-labelledby={`${fieldId}-list-title`}>
        <div className="dash-card__head dash-card__head--row">
          <h2 id={`${fieldId}-list-title`} className="dash-card__title">
            Your reports
          </h2>
          <span className="dash-card__count">{concerns.length} total</span>
        </div>

        {concerns.length === 0 ? (
          <p className="dash-empty">No concerns reported. Thank you for helping keep the community safe.</p>
        ) : (
          <ul className="dash-list">
            {concerns.map((concern) => (
              <li key={concern.id} className="dash-list__item">
                <div className="dash-list__main">
                  <span className="dash-list__title">{concern.subject}</span>
                  <span className="dash-list__meta">
                    {concern.category} · {concern.reference} · {concern.date}
                  </span>
                  <span className="dash-list__detail">{concern.details}</span>
                </div>
                <div className="dash-list__side">
                  <StatusPill tone={concern.tone}>{concern.status}</StatusPill>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
