import { useId } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  FACILITIES,
  addMonths,
  facilityLabel,
  formatMonthYear,
  getDayStatus,
  toISODate,
  type DayStatus,
  type FacilityId,
} from '../../data/dashboard';

type FacilityCalendarProps = {
  facility: FacilityId;
  onFacilityChange: (facility: FacilityId) => void;
  month: Date;
  onMonthChange: (month: Date) => void;
  selectedDate: string | null;
  onSelectDate: (iso: string | null) => void;
  today: Date;
};

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const STATUS_LABEL: Record<DayStatus, string> = {
  available: 'available',
  booked: 'fully booked',
  unavailable: 'unavailable',
};

const LEGEND: { status: DayStatus; label: string }[] = [
  { status: 'available', label: 'Available' },
  { status: 'booked', label: 'Fully booked' },
  { status: 'unavailable', label: 'Unavailable' },
];

export function FacilityCalendar({
  facility,
  onFacilityChange,
  month,
  onMonthChange,
  selectedDate,
  onSelectDate,
  today,
}: FacilityCalendarProps) {
  const titleId = useId();
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const leadingBlanks = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const totalCells = Math.ceil((leadingBlanks + daysInMonth) / 7) * 7;
  const todayIso = toISODate(today);

  return (
    <section className="dash-cal" aria-labelledby={titleId}>
      <div className="dash-cal__intro">
        <h2 id={titleId} className="dash-cal__title">
          Facility availability
        </h2>
        <p className="dash-cal__desc">Check a date before you reserve.</p>
      </div>

      <div className="dash-cal__choices" role="group" aria-label="Choose a facility">
        {FACILITIES.map((item) => {
          const active = item.id === facility;
          return (
            <button
              key={item.id}
              type="button"
              className={`dash-cal__choice ${active ? 'is-active' : ''}`.trim()}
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

      <div className="dash-cal__month">
        <div className="dash-cal__nav">
          <button
            type="button"
            className="dash-cal__navbtn"
            aria-label="Previous month"
            onClick={() => onMonthChange(addMonths(month, -1))}
          >
            <ChevronLeft size={14} strokeWidth={2} aria-hidden="true" />
          </button>
          <p className="dash-cal__monthlabel" aria-live="polite">
            {formatMonthYear(month)}
          </p>
          <button
            type="button"
            className="dash-cal__navbtn"
            aria-label="Next month"
            onClick={() => onMonthChange(addMonths(month, 1))}
          >
            <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="dash-cal__weekdays" aria-hidden="true">
          {WEEKDAYS.map((day, index) => (
            <span key={`${day}-${index}`} className="dash-cal__weekday">
              {day}
            </span>
          ))}
        </div>

        <div className="dash-cal__grid" role="group" aria-label={`${formatMonthYear(month)} availability for ${facilityLabel(facility)}`}>
          {Array.from({ length: totalCells }, (_, index) => {
            const dayNumber = index - leadingBlanks + 1;
            if (dayNumber < 1 || dayNumber > daysInMonth) {
              return <span key={`blank-${index}`} className="dash-cal__cell dash-cal__cell--outside" aria-hidden="true" />;
            }

            const date = new Date(year, monthIndex, dayNumber);
            const iso = toISODate(date);
            const status = getDayStatus(facility, date, today);
            const selected = selectedDate === iso;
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
                  'dash-cal__cell',
                  `dash-cal__cell--${status}`,
                  selected ? 'is-selected' : '',
                  isToday ? 'is-today' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                disabled={status !== 'available'}
                aria-pressed={status === 'available' ? selected : undefined}
                aria-label={`${longLabel} — ${STATUS_LABEL[status]}`}
                onClick={() => onSelectDate(selected ? null : iso)}
              >
                {dayNumber}
              </button>
            );
          })}
        </div>
      </div>

      <div className="dash-cal__divider" aria-hidden="true" />

      <ul className="dash-cal__legend" aria-label="Availability key">
        {LEGEND.map((entry) => (
          <li key={entry.status} className="dash-cal__key">
            <span className={`dash-cal__swatch dash-cal__swatch--${entry.status}`} aria-hidden="true" />
            {entry.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
