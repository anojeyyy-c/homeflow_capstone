import { useId } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  FACILITIES,
  addMonths,
  facilityLabel,
  formatMonthYear,
  getDayStatus,
  parseISODate,
  toISODate,
  type DayStatus,
  type FacilityId,
  type StatusTone,
} from '../../data/dashboard';
import { StatusPill } from './ui';

type ReservationsCalendarViewProps = {
  facility: FacilityId;
  onFacilityChange: (facility: FacilityId) => void;
  month: Date;
  onMonthChange: (month: Date) => void;
  selectedDate: string | null;
  onSelectDate: (iso: string | null) => void;
  today: Date;
  onBack: () => void;
  onReserve: (iso: string) => void;
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const STATUS_TEXT: Record<DayStatus, string> = {
  available: 'Available',
  booked: 'Fully booked',
  unavailable: 'Unavailable',
};

const STATUS_TONE: Record<DayStatus, StatusTone> = {
  available: 'green',
  booked: 'amber',
  unavailable: 'slate',
};

const LEGEND: { status: DayStatus; label: string }[] = [
  { status: 'available', label: 'Available' },
  { status: 'booked', label: 'Fully booked' },
  { status: 'unavailable', label: 'Unavailable' },
];

/**
 * 02 · Reservations · Facility availability calendar
 * Full-width month calendar opened from "View Availability".
 */
export function ReservationsCalendarView({
  facility,
  onFacilityChange,
  month,
  onMonthChange,
  selectedDate,
  onSelectDate,
  today,
  onBack,
  onReserve,
}: ReservationsCalendarViewProps) {
  const titleId = useId();
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const leadingBlanks = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const totalCells = Math.ceil((leadingBlanks + daysInMonth) / 7) * 7;
  const todayIso = toISODate(today);

  const selected = selectedDate ? parseISODate(selectedDate) : null;
  const selectedStatus = selected ? getDayStatus(facility, selected, today) : null;
  const selectedLabel = selected
    ? selected.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null;

  return (
    <section className="dash-rescal" aria-labelledby={titleId}>
      <button type="button" className="dash-rescal__back" onClick={onBack}>
        <span aria-hidden="true">←</span> Back to homepage
      </button>

      <header className="dash-rescal__head">
        <h1 id={titleId} className="dash-rescal__title">
          Facility availability calendar
        </h1>
        <p className="dash-rescal__sub">
          Choose a facility, check which dates are open, and send a reservation request to the HOA
          office.
        </p>
      </header>

      <div className="dash-rescal__body">
        <div className="dash-rescal__main">
          <div className="dash-rescal__tabs" role="group" aria-label="Choose a facility">
            {FACILITIES.map((item) => {
              const active = item.id === facility;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`dash-rescal__tab ${active ? 'is-active' : ''}`.trim()}
                  aria-pressed={active}
                  onClick={() => {
                    if (active) return;
                    onFacilityChange(item.id);
                    onSelectDate(null);
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="dash-rescal__nav">
            <button
              type="button"
              className="dash-rescal__navbtn"
              aria-label="Previous month"
              onClick={() => onMonthChange(addMonths(month, -1))}
            >
              <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
            </button>
            <p className="dash-rescal__month" aria-live="polite">
              {formatMonthYear(month)}
            </p>
            <button
              type="button"
              className="dash-rescal__navbtn"
              aria-label="Next month"
              onClick={() => onMonthChange(addMonths(month, 1))}
            >
              <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="dash-rescal__weekdays" aria-hidden="true">
            {WEEKDAYS.map((day) => (
              <span key={day} className="dash-rescal__weekday">
                {day}
              </span>
            ))}
          </div>

          <div
            className="dash-rescal__grid"
            role="group"
            aria-label={`${formatMonthYear(month)} availability for ${facilityLabel(facility)}`}
          >
            {Array.from({ length: totalCells }, (_, index) => {
              const dayNumber = index - leadingBlanks + 1;
              if (dayNumber < 1 || dayNumber > daysInMonth) {
                return (
                  <span
                    key={`blank-${index}`}
                    className="dash-rescal__cell dash-rescal__cell--outside"
                    aria-hidden="true"
                  />
                );
              }

              const date = new Date(year, monthIndex, dayNumber);
              const iso = toISODate(date);
              const status = getDayStatus(facility, date, today);
              const isSelected = selectedDate === iso;
              const isToday = iso === todayIso;
              const longLabel = date.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              });

              return (
                <button
                  key={iso}
                  type="button"
                  className={[
                    'dash-rescal__cell',
                    `dash-rescal__cell--${status}`,
                    isSelected ? 'is-selected' : '',
                    isToday ? 'is-today' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  disabled={status !== 'available'}
                  aria-pressed={status === 'available' ? isSelected : undefined}
                  aria-label={`${longLabel} — ${STATUS_TEXT[status].toLowerCase()}`}
                  onClick={() => onSelectDate(isSelected ? null : iso)}
                >
                  <span className="dash-rescal__day">{dayNumber}</span>
                  <span className="dash-rescal__state">{STATUS_TEXT[status]}</span>
                </button>
              );
            })}
          </div>

          <div className="dash-rescal__divider" aria-hidden="true" />

          <ul className="dash-rescal__legend" aria-label="Availability key">
            {LEGEND.map((entry) => (
              <li key={entry.status} className="dash-rescal__key">
                <span
                  className={`dash-rescal__swatch dash-rescal__swatch--${entry.status}`}
                  aria-hidden="true"
                />
                {entry.label}
              </li>
            ))}
          </ul>
        </div>

        <aside className="dash-rescal__panel" aria-label="Selected date">
          <p className="dash-rescal__panel-label">Selected date</p>
          <p className="dash-rescal__panel-date">
            {selectedLabel ?? 'No date selected yet'}
          </p>
          <p className="dash-rescal__panel-facility">{facilityLabel(facility)}</p>

          {selectedStatus ? (
            <div className="dash-rescal__panel-status">
              <StatusPill tone={STATUS_TONE[selectedStatus]}>
                {STATUS_TEXT[selectedStatus]}
              </StatusPill>
            </div>
          ) : null}

          <button
            type="button"
            className="dash-btn dash-btn--yellow dash-btn--sm dash-rescal__cta"
            disabled={!selectedDate || selectedStatus !== 'available'}
            onClick={() => {
              if (selectedDate && selectedStatus === 'available') onReserve(selectedDate);
            }}
          >
            Reserve this date
          </button>

          <p className="dash-rescal__panel-hint">
            Sundays are closed. Each facility also has its own fully booked days — pick a date marked
            Available to continue.
          </p>
        </aside>
      </div>
    </section>
  );
}
