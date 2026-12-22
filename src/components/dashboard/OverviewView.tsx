import type { ActivityItem, DashboardView } from '../../data/dashboard';
import { formatPeso } from '../../data/dashboard';
import { ActivityTable } from './ui';

type OverviewViewProps = {
  name: string;
  balance: number;
  activeReservations: number;
  openRequests: number;
  unreadUpdates: number;
  activity: ActivityItem[];
  onPayNow: () => void;
  onNavigate: (view: DashboardView) => void;
};

function greetingForNow(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function OverviewView({
  name,
  balance,
  activeReservations,
  openRequests,
  unreadUpdates,
  activity,
  onPayNow,
  onNavigate,
}: OverviewViewProps) {
  const firstName = name.trim().split(/\s+/)[0] || 'neighbor';

  return (
    <div className="dash-view dash-view--overview">
      <header className="dash-greeting">
        <h1 className="dash-greeting__title">
          {greetingForNow()}, {firstName}.
        </h1>
        <p className="dash-greeting__sub">Here&rsquo;s what&rsquo;s happening in your community today.</p>
      </header>

      <section className="dash-stats" aria-label="Account summary">
        <article className="dash-stat dash-stat--balance">
          <p className="dash-stat__label">Outstanding balance</p>
          <p className="dash-stat__value">{formatPeso(balance)}</p>
          {balance > 0 ? (
            <button type="button" className="dash-stat__cta" onClick={onPayNow}>
              Pay now
            </button>
          ) : (
            <button type="button" className="dash-stat__cta" onClick={() => onNavigate('payments')}>
              View records
            </button>
          )}
        </article>

        <article className="dash-stat">
          <p className="dash-stat__label">Active reservations</p>
          <p className="dash-stat__value">{activeReservations}</p>
          <button type="button" className="dash-stat__link" onClick={() => onNavigate('reservations')}>
            View all →
          </button>
        </article>

        <article className="dash-stat">
          <p className="dash-stat__label">Open requests</p>
          <p className="dash-stat__value">{openRequests}</p>
          <button type="button" className="dash-stat__link" onClick={() => onNavigate('documents')}>
            View all →
          </button>
        </article>

        <article className="dash-stat">
          <p className="dash-stat__label">Unread updates</p>
          <p className="dash-stat__value">{unreadUpdates}</p>
          <button type="button" className="dash-stat__link" onClick={() => onNavigate('notifications')}>
            Read →
          </button>
        </article>
      </section>

      <div className="dash-actions-block">
        <div className="dash-quick" role="group" aria-label="Quick actions">
          <button type="button" className="dash-quick__btn" onClick={() => onNavigate('reservations')}>
            Reserve Facility
          </button>
          <button
            type="button"
            className="dash-quick__btn"
            onClick={() => (balance > 0 ? onPayNow() : onNavigate('payments'))}
          >
            Pay Dues
          </button>
          <button type="button" className="dash-quick__btn" onClick={() => onNavigate('documents')}>
            Request a Document
          </button>
          <button type="button" className="dash-quick__btn" onClick={() => onNavigate('concerns')}>
            Report a concern
          </button>
          <button type="button" className="dash-quick__btn" onClick={() => onNavigate('forum')}>
            Join the discussion
          </button>
        </div>

        <section className="dash-activity" aria-labelledby="dash-activity-title">
          <div className="dash-section-head">
            <h2 id="dash-activity-title" className="dash-section-head__title">
              Your recent activity
            </h2>
            <button type="button" className="dash-section-head__link" onClick={() => onNavigate('activity')}>
              View all →
            </button>
          </div>
          <ActivityTable items={activity.slice(0, 3)} label="Your recent activity" />
        </section>
      </div>
    </div>
  );
}
