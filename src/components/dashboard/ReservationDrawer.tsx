import { useId, useRef, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import {
  TIME_SLOTS,
  facilityLabel,
  formatLongDate,
  getDayStatus,
  parseISODate,
  startOfMonth,
  type FacilityId,
  type Reservation,
} from '../../data/dashboard';
import { useDialogBehavior } from './DashboardDialogs';
import { FacilityCalendar } from './FacilityCalendar';
import { StatusPill } from './ui';

export type ReservationDrawerMode = 'book' | 'details' | 'reschedule' | 'cancel';

export type ReservationInput = {
  facilityId: FacilityId;
  date: string;
  time: string;
  guests: number;
  purpose: string;
};

type ReservationDrawerProps = {
  mode: ReservationDrawerMode;
  reservation: Reservation | null;
  initialFacility: FacilityId;
  initialDate: string | null;
  today: Date;
  onClose: () => void;
  onBook: (input: ReservationInput) => void;
  onReschedule: (id: string, input: ReservationInput) => void;
  onCancel: (id: string) => void;
  onSwitchMode: (mode: ReservationDrawerMode) => void;
};

const ACTIVE_STATUSES = ['Approved', 'In review', 'Rescheduled'];

const TITLES: Record<ReservationDrawerMode, string> = {
  book: 'Reserve a facility',
  details: 'Reservation details',
  reschedule: 'Request reschedule',
  cancel: 'Request cancellation',
};

/**
 * Right-side drawer used by the Reservations screens: the booking calendar
 * drawer, the reference details panel, and the reschedule / cancellation steps.
 */
export function ReservationDrawer({
  mode,
  reservation,
  initialFacility,
  initialDate,
  today,
  onClose,
  onBook,
  onReschedule,
  onCancel,
  onSwitchMode,
}: ReservationDrawerProps) {
  const titleId = useId();
  const formId = useId();
  const timeId = useId();
  const guestsId = useId();
  const purposeId = useId();
  const drawerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useDialogBehavior(drawerRef, closeRef, onClose);

  const isForm = mode === 'book' || mode === 'reschedule';
  const formSeed = mode === 'reschedule' && reservation ? reservation : null;

  const [facilityId, setFacilityId] = useState<FacilityId>(
    formSeed ? formSeed.facilityId : initialFacility,
  );
  const [date, setDate] = useState(formSeed ? formSeed.date : (initialDate ?? ''));
  const [time, setTime] = useState(formSeed ? formSeed.time : TIME_SLOTS[0]);
  const [guests, setGuests] = useState(formSeed ? String(formSeed.guests) : '');
  const [purpose, setPurpose] = useState(formSeed ? formSeed.purpose : '');
  const [month, setMonth] = useState(() => {
    const seed = formSeed ? formSeed.date : initialDate;
    return startOfMonth(seed ? parseISODate(seed) : today);
  });
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!date) {
      setError('Choose an available date from the calendar.');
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

    const guestCount = Number(guests);
    if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 200) {
      setError('Enter how many guests will attend (1–200).');
      return;
    }

    const input: ReservationInput = {
      facilityId,
      date,
      time,
      guests: Math.round(guestCount),
      purpose: purpose.trim() || formSeed?.purpose || 'Facility booking',
    };

    if (mode === 'reschedule' && reservation) {
      onReschedule(reservation.id, input);
    } else {
      onBook(input);
    }
  };

  const showActiveActions =
    mode === 'details' && reservation && ACTIVE_STATUSES.includes(reservation.status);

  return (
    <div
      className="dash-drawer-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        ref={drawerRef}
        className="dash-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="dash-drawer__head">
          <div className="dash-drawer__heading">
            <p className="dash-dialog__eyebrow">Reservations</p>
            <h2 id={titleId} className="dash-drawer__title">
              {mode === 'details' && reservation ? reservation.reference : TITLES[mode]}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="dash-dialog__close dash-drawer__close"
            aria-label="Close reservations panel"
            onClick={onClose}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        <div className="dash-drawer__body">
          {mode === 'details' && reservation && (
            <>
              <div className="dash-drawer__statusrow">
                <StatusPill tone={reservation.tone}>{reservation.status}</StatusPill>
                <span>Reservation {reservation.reference}</span>
              </div>

              <dl className="dash-dialog__details dash-drawer__details">
                <div>
                  <dt>Facility</dt>
                  <dd>{reservation.facility}</dd>
                </div>
                <div>
                  <dt>Date</dt>
                  <dd>{reservation.dateLabel}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{reservation.time}</dd>
                </div>
                <div>
                  <dt>Guests</dt>
                  <dd>{reservation.guests}</dd>
                </div>
                <div>
                  <dt>Purpose</dt>
                  <dd>{reservation.purpose}</dd>
                </div>
              </dl>

              <p className="dash-drawer__hint">
                Keep this reference handy when following up with the HOA office about this booking.
              </p>
            </>
          )}

          {mode === 'cancel' && reservation && (
            <>
              <p className="dash-drawer__lead">
                Request cancellation for this reservation? The slot will be released back to the
                community once the HOA office processes it.
              </p>

              <dl className="dash-dialog__details dash-drawer__details">
                <div>
                  <dt>Reference</dt>
                  <dd>{reservation.reference}</dd>
                </div>
                <div>
                  <dt>Facility</dt>
                  <dd>{reservation.facility}</dd>
                </div>
                <div>
                  <dt>Schedule</dt>
                  <dd>
                    {reservation.dateLabel} · {reservation.time}
                  </dd>
                </div>
                <div>
                  <dt>Purpose</dt>
                  <dd>{reservation.purpose}</dd>
                </div>
              </dl>
            </>
          )}

          {isForm && (
            <form id={formId} className="dash-drawer__form" onSubmit={handleSubmit} noValidate>
              {formSeed && (
                <p className="dash-drawer__current">
                  Current booking: {formSeed.facility} · {formSeed.dateLabel} · {formSeed.time}
                </p>
              )}

              <FacilityCalendar
                facility={facilityId}
                onFacilityChange={(next) => {
                  setFacilityId(next);
                  setDate('');
                  setError(null);
                }}
                month={month}
                onMonthChange={(next) => {
                  setMonth(next);
                  setError(null);
                }}
                selectedDate={date || null}
                onSelectDate={(iso) => {
                  setDate(iso ?? '');
                  setError(null);
                }}
                today={today}
              />

              <div className="dash-drawer__row">
                <div className="dash-field">
                  <label htmlFor={timeId} className="dash-field__label">
                    Time slot
                  </label>
                  <select
                    id={timeId}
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
                  <label htmlFor={guestsId} className="dash-field__label">
                    Guests
                  </label>
                  <input
                    id={guestsId}
                    className="dash-input"
                    type="number"
                    min={1}
                    max={200}
                    inputMode="numeric"
                    placeholder="e.g. 20"
                    value={guests}
                    onChange={(event) => {
                      setGuests(event.target.value);
                      if (error) setError(null);
                    }}
                  />
                </div>
              </div>

              <div className="dash-field">
                <label htmlFor={purposeId} className="dash-field__label">
                  Purpose <span className="dash-field__optional">(optional)</span>
                </label>
                <input
                  id={purposeId}
                  className="dash-input"
                  type="text"
                  placeholder="e.g. Family gathering"
                  value={purpose}
                  onChange={(event) => setPurpose(event.target.value)}
                />
              </div>

              {error && (
                <p className="dash-field__error" role="alert">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>

        <div className="dash-drawer__foot">
          {mode === 'details' && reservation &&
            (showActiveActions ? (
              <>
                <button
                  type="button"
                  className="dash-btn dash-btn--white dash-btn--sm"
                  onClick={() => onSwitchMode('reschedule')}
                >
                  Request reschedule
                </button>
                <button
                  type="button"
                  className="dash-btn dash-btn--white dash-btn--sm"
                  onClick={() => onSwitchMode('cancel')}
                >
                  Request cancellation
                </button>
              </>
            ) : (
              <button type="button" className="dash-btn dash-btn--white dash-btn--sm" onClick={onClose}>
                Close
              </button>
            ))}

          {mode === 'cancel' && reservation && (
            <>
              <button type="button" className="dash-btn dash-btn--white dash-btn--sm" onClick={onClose}>
                Keep reservation
              </button>
              <button
                type="button"
                className="dash-btn dash-btn--danger dash-btn--sm"
                onClick={() => onCancel(reservation.id)}
              >
                Request cancellation
              </button>
            </>
          )}

          {isForm && (
            <>
              <button
                type="button"
                className="dash-btn dash-btn--white dash-btn--sm"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="submit"
                form={formId}
                className="dash-btn dash-btn--yellow dash-btn--sm"
              >
                {mode === 'reschedule' ? 'Send reschedule request' : 'Send reservation request'}
              </button>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
