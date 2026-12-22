import { useId } from 'react';
import {
  formatDayMonth,
  parseISODate,
  type FacilityId,
  type Reservation,
  type ReservationStatus,
} from '../../data/dashboard';
import { FacilityCalendar } from './FacilityCalendar';
import { StatusPill } from './ui';

export type ReservationFilter = 'all' | 'history' | ReservationStatus;

/* --------------------------------------------------------------------------
   Reservations · Overview
   -------------------------------------------------------------------------- */

type ReservationsViewProps = {
  reservations: Reservation[];
  today: Date;
  filter: ReservationFilter;
  onFilterChange: (filter: ReservationFilter) => void;
  onReserve: () => void;
  onViewAvailability: () => void;
  onOpenDetails: (reservation: Reservation) => void;
  onPayNow: () => void;
};

const HISTORY_STATUSES: ReservationStatus[] = ['Completed', 'Cancelled', 'Rescheduled'];

export function ReservationsView({
  reservations,
  filter,
  onFilterChange,
  onReserve,
  onViewAvailability,
  onOpenDetails,
  onPayNow,
}: ReservationsViewProps) {
  const tableId = useId();

  const countOf = (status: ReservationStatus) =>
    reservations.filter((reservation) => reservation.status === status).length;

  const visibleReservations =
    filter === 'all'
      ? reservations.slice(0, 5)
      : filter === 'history'
        ? reservations.filter((reservation) => HISTORY_STATUSES.includes(reservation.status))
        : reservations.filter((reservation) => reservation.status === filter);

  const approvedCount = countOf('Approved');

  return (
    <div className="dash-view dash-res">
      <header className="dash-res__head">
        <h1 className="dash-res__title">Your Reservations</h1>
        <p className="dash-res__sub">Plan gatherings and keep track of your bookings.</p>
      </header>

      <section className="dash-res__stats" aria-label="Reservation summary">
        <article className="dash-res__stat dash-res__stat--primary">
          <p className="dash-res__stat-label">Approved</p>
          <p className="dash-res__stat-value">{String(approvedCount).padStart(2, '0')}</p>
          <button type="button" className="dash-stat__cta" onClick={onPayNow}>
            Pay now
          </button>
        </article>

        <article className="dash-res__stat">
          <p className="dash-res__stat-label">In Review</p>
          <p className="dash-res__stat-value">{countOf('In review')}</p>
          <button
            type="button"
            className="dash-stat__link"
            aria-pressed={filter === 'In review'}
            onClick={() => onFilterChange(filter === 'In review' ? 'all' : 'In review')}
          >
            View all →
          </button>
        </article>

        <article className="dash-res__stat">
          <p className="dash-res__stat-label">Completed</p>
          <p className="dash-res__stat-value">{countOf('Completed')}</p>
          <button
            type="button"
            className="dash-stat__link"
            aria-pressed={filter === 'Completed'}
            onClick={() => onFilterChange(filter === 'Completed' ? 'all' : 'Completed')}
          >
            View all →
          </button>
        </article>

        <article className="dash-res__stat">
          <p className="dash-res__stat-label">Cancelled</p>
          <p className="dash-res__stat-value">{countOf('Cancelled')}</p>
          <button
            type="button"
            className="dash-stat__link"
            aria-pressed={filter === 'Cancelled'}
            onClick={() => onFilterChange(filter === 'Cancelled' ? 'all' : 'Cancelled')}
          >
            Read →
          </button>
        </article>
      </section>

      <div className="dash-res__block">
        <div className="dash-res__actions" role="group" aria-label="Reservation actions">
          <button type="button" className="dash-res__btn dash-res__btn--primary" onClick={onReserve}>
            Reserve a Facility
          </button>
          <button type="button" className="dash-res__btn" onClick={onViewAvailability}>
            View Availability
          </button>
          <button
            type="button"
            className="dash-res__btn"
            aria-pressed={filter === 'history'}
            onClick={() => onFilterChange(filter === 'history' ? 'all' : 'history')}
          >
            History
          </button>
        </div>

        <section className="dash-res__section" aria-labelledby={`${tableId}-title`}>
          <div className="dash-section-head">
            <h2 id={`${tableId}-title`} className="dash-section-head__title">
              {filter === 'history' ? 'Reservation history' : 'Reservations'}
            </h2>
            <button
              type="button"
              className="dash-section-head__link"
              onClick={() => onFilterChange('all')}
            >
              View all →
            </button>
          </div>

          <div
            className="dash-table dash-table--reservations"
            role="table"
            aria-label={filter === 'history' ? 'Reservation history' : 'Reservations'}
          >
            <div className="dash-table__scroll">
              <div className="dash-table__inner">
                <div className="dash-table__head" role="row">
                  <span className="dash-table__th" role="columnheader">
                    Facility
                  </span>
                  <span className="dash-table__th" role="columnheader">
                    Date
                  </span>
                  <span className="dash-table__th" role="columnheader">
                    Time
                  </span>
                  <span className="dash-table__th" role="columnheader">
                    Purpose
                  </span>
                  <span className="dash-table__th" role="columnheader">
                    Status
                  </span>
                  <span className="dash-table__th dash-table__th--actions" role="columnheader">
                    <span className="dash-sr-only">Actions</span>
                  </span>
                </div>

                {visibleReservations.length === 0 ? (
                  <div className="dash-table__row dash-table__row--empty" role="row">
                    <span className="dash-table__cell" role="cell">
                      No reservations match this view yet.
                    </span>
                  </div>
                ) : (
                  visibleReservations.map((reservation) => (
                    <div key={reservation.id} className="dash-table__row" role="row">
                      <span className="dash-table__cell" role="cell">
                        {reservation.facility}
                      </span>
                      <span className="dash-table__cell" role="cell">
                        {reservation.dateLabel}
                      </span>
                      <span className="dash-table__cell" role="cell">
                        {reservation.time}
                      </span>
                      <span className="dash-table__cell" role="cell">
                        {reservation.purpose}
                      </span>
                      <span className="dash-table__cell" role="cell">
                        <StatusPill tone={reservation.tone}>{reservation.status}</StatusPill>
                      </span>
                      <span className="dash-table__cell dash-table__cell--actions" role="cell">
                        <button
                          type="button"
                          className="dash-table__more"
                          aria-label={`View reservation ${reservation.reference}`}
                          onClick={() => onOpenDetails(reservation)}
                        >
                          <span className="dash-table__dot" aria-hidden="true" />
                          <span className="dash-table__dot" aria-hidden="true" />
                          <span className="dash-table__dot" aria-hidden="true" />
                        </button>
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Reservations · Right rail (promo, next reservation, mini calendar)
   -------------------------------------------------------------------------- */

type ReservationsRailProps = {
  nextReservation: Reservation | null;
  today: Date;
  onReschedule: (reservation: Reservation) => void;
  onCancel: (reservation: Reservation) => void;
  onReserve: () => void;
  facility: FacilityId;
  onFacilityChange: (facility: FacilityId) => void;
  month: Date;
  onMonthChange: (month: Date) => void;
  selectedDate: string | null;
  onSelectDate: (iso: string | null) => void;
};

export function ReservationsRail({
  nextReservation,
  today,
  onReschedule,
  onCancel,
  onReserve,
  facility,
  onFacilityChange,
  month,
  onMonthChange,
  selectedDate,
  onSelectDate,
}: ReservationsRailProps) {
  const promoId = useId();
  const nextId = useId();

  return (
    <>
      <section className="dash-res-promo" aria-labelledby={promoId}>
        <h2 id={promoId} className="dash-res-promo__title">
          Less paperwork. More time for what matters.
        </h2>
        <p className="dash-res-promo__text">
          Your requests, records, and community updates in one place.
        </p>
      </section>

      <section className="dash-next" aria-labelledby={nextId}>
        {nextReservation ? (
          <>
            <div className="dash-next__head">
              <h2 id={nextId} className="dash-next__title">
                {nextReservation.facility}
              </h2>
              <p className="dash-next__date">
                {formatDayMonth(parseISODate(nextReservation.date))}
              </p>
            </div>
            <div className="dash-next__meta">
              <span>Reservation {nextReservation.reference}</span>
              <span>{nextReservation.purpose}</span>
              <span>{nextReservation.guests} guests</span>
            </div>
            <button
              type="button"
              className="dash-next__btn"
              onClick={() => onReschedule(nextReservation)}
            >
              Request Reschedule
            </button>
            <button
              type="button"
              className="dash-next__btn"
              onClick={() => onCancel(nextReservation)}
            >
              Request Cancellation
            </button>
          </>
        ) : (
          <>
            <h2 id={nextId} className="dash-next__title">
              No upcoming reservation
            </h2>
            <p className="dash-next__empty">
              Reserve a facility and your next booking will show up here.
            </p>
            <button type="button" className="dash-next__btn" onClick={onReserve}>
              Reserve a Facility
            </button>
          </>
        )}
      </section>

      <FacilityCalendar
        facility={facility}
        onFacilityChange={onFacilityChange}
        month={month}
        onMonthChange={onMonthChange}
        selectedDate={selectedDate}
        onSelectDate={onSelectDate}
        today={today}
      />
    </>
  );
}
