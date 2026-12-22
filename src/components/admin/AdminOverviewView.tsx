import {
  adStatusTone,
  formatGlanceDate,
  greetingForNow,
  isAdAwaitingReview,
  type AdSubmissionStatus,
  type AdminActivityItem,
  type AdminAdSubmission,
  type AdminNotification,
  type AdminView,
} from '../../data/admin';
import { StatusPill } from '../dashboard/ui';
import { AdminTable } from './AdminTable';

type AdminOverviewViewProps = {
  name: string;
  ads: AdminAdSubmission[];
  activity: AdminActivityItem[];
  verifiedResidents: number;
  openRequests: number;
  unreadNotifications: number;
  onReviewAd: (ad: AdminAdSubmission) => void;
  onReviewNext: () => void;
  onOpenAds: (filter: AdSubmissionStatus | 'all') => void;
  onOpenActivity: () => void;
  onNavigate: (view: AdminView) => void;
};

export function AdminOverviewView({
  name,
  ads,
  activity,
  verifiedResidents,
  openRequests,
  unreadNotifications,
  onReviewAd,
  onReviewNext,
  onOpenAds,
  onOpenActivity,
  onNavigate,
}: AdminOverviewViewProps) {
  const firstName = name.trim().split(/\s+/)[0] || 'Admin';
  const adsAwaiting = ads.filter(isAdAwaitingReview).length;

  return (
    <div className="dash-view adm-view">
      <header className="dash-greeting">
        <h1 className="dash-greeting__title">
          {greetingForNow()}, {firstName}.
        </h1>
        <p className="dash-greeting__sub">
          Here&rsquo;s what needs your attention across the community today.
        </p>
      </header>

      <section className="adm-stats" aria-label="Community summary">
        <article className="adm-stat adm-stat--primary">
          <p className="adm-stat__label">Ads awaiting review</p>
          <div className="adm-stat__group">
            <p className="adm-stat__value">{adsAwaiting}</p>
            <button type="button" className="dash-stat__cta" onClick={onReviewNext}>
              Review now
            </button>
          </div>
        </article>

        <article className="adm-stat">
          <p className="adm-stat__label">Verified residents</p>
          <div className="adm-stat__group">
            <p className="adm-stat__value">{verifiedResidents}</p>
            <button type="button" className="dash-stat__link" onClick={() => onNavigate('residents')}>
              View directory →
            </button>
          </div>
        </article>

        <article className="adm-stat">
          <p className="adm-stat__label">Open requests</p>
          <div className="adm-stat__group">
            <p className="adm-stat__value">{openRequests}</p>
            <button type="button" className="dash-stat__link" onClick={() => onNavigate('documents')}>
              View all →
            </button>
          </div>
        </article>

        <article className="adm-stat">
          <p className="adm-stat__label">Unread notifications</p>
          <div className="adm-stat__group">
            <p className="adm-stat__value">{unreadNotifications}</p>
            <button
              type="button"
              className="dash-stat__link"
              onClick={() => onNavigate('notifications')}
            >
              Read →
            </button>
          </div>
        </article>
      </section>

      <div className="adm-quick" role="group" aria-label="Quick actions">
        <button type="button" className="adm-quick__btn adm-quick__btn--primary" onClick={onReviewNext}>
          Review resident submissions
        </button>
        <button type="button" className="adm-quick__btn" onClick={() => onOpenAds('Published')}>
          Published advertisements
        </button>
        <button type="button" className="adm-quick__btn" onClick={() => onNavigate('residents')}>
          Resident directory
        </button>
        <button type="button" className="adm-quick__btn" onClick={() => onNavigate('documents')}>
          Document requests
        </button>
      </div>

      <section className="adm-section" aria-labelledby="adm-submissions-title">
        <div className="dash-section-head">
          <h2 id="adm-submissions-title" className="dash-section-head__title">
            Resident advertisement submissions
          </h2>
          <button type="button" className="dash-section-head__link" onClick={() => onOpenAds('all')}>
            View all →
          </button>
        </div>

        <AdminTable
          label="Resident advertisement submissions"
          columns={[
            { label: 'Business' },
            { label: 'Submitted by' },
            { label: 'Date submitted' },
            { label: 'Status' },
          ]}
          actionsWidth="48px"
          emptyText="No advertisement submissions yet."
          rows={ads.slice(0, 3).map((ad) => ({
            id: ad.id,
            cells: [
              ad.business,
              ad.owner,
              ad.submitted,
              <StatusPill key="status" tone={adStatusTone(ad.status)}>
                {ad.status}
              </StatusPill>,
            ],
            action: (
              <button
                type="button"
                className="dash-table__more"
                aria-label={`Review advertisement ${ad.reference} from ${ad.business}`}
                onClick={() => onReviewAd(ad)}
              >
                <span className="dash-table__dot" aria-hidden="true" />
                <span className="dash-table__dot" aria-hidden="true" />
                <span className="dash-table__dot" aria-hidden="true" />
              </button>
            ),
          }))}
        />
      </section>

      <section className="adm-section" aria-labelledby="adm-activity-title">
        <div className="dash-section-head">
          <h2 id="adm-activity-title" className="dash-section-head__title">
            Recent administrative activity
          </h2>
          <button type="button" className="dash-section-head__link" onClick={onOpenActivity}>
            View all →
          </button>
        </div>

        <AdminTable
          label="Recent administrative activity"
          columns={[
            { label: 'Activity', width: 'minmax(0, 2fr)' },
            { label: 'Reference', width: 'minmax(0, 0.8fr)' },
            { label: 'Updated', width: 'minmax(0, 0.8fr)' },
            { label: 'Status', width: 'minmax(0, 0.7fr)' },
          ]}
          actionsWidth="48px"
          emptyText="No administrative activity yet."
          rows={activity.slice(0, 3).map((item) => ({
            id: item.id,
            cells: [
              item.activity,
              item.reference,
              item.updated,
              <StatusPill key="status" tone={item.tone}>
                {item.status}
              </StatusPill>,
            ],
          }))}
        />
      </section>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Right rail — latest notifications, review promo, today at a glance
   -------------------------------------------------------------------------- */

type AdminRailProps = {
  notifications: AdminNotification[];
  adsAwaiting: number;
  pendingResidents: number;
  pendingReservations: number;
  openConcerns: number;
  today: Date;
  showLatest?: boolean;
  onOpenNotification: (notification: AdminNotification) => void;
  onViewAllNotifications: () => void;
  onReviewNext: () => void;
  onNavigate: (view: AdminView) => void;
};

export function AdminRail({
  notifications,
  adsAwaiting,
  pendingResidents,
  pendingReservations,
  openConcerns,
  today,
  showLatest = true,
  onOpenNotification,
  onViewAllNotifications,
  onReviewNext,
  onNavigate,
}: AdminRailProps) {
  const unread = notifications.filter((notification) => !notification.read).length;
  const latest = notifications.slice(0, 3);

  const highlight =
    adsAwaiting > 0
      ? `${adsAwaiting} ad${adsAwaiting === 1 ? '' : 's'} waiting for your review.`
      : 'No ads are waiting for review.';

  const breakdown = [
    `${pendingResidents} resident${pendingResidents === 1 ? '' : 's'} pending verification`,
    `${pendingReservations} reservation request${pendingReservations === 1 ? '' : 's'} awaiting a decision`,
    `${openConcerns} open concern${openConcerns === 1 ? '' : 's'}`,
  ].join(' · ');

  const promoText =
    adsAwaiting > 0
      ? `${adsAwaiting} resident ad${adsAwaiting === 1 ? '' : 's'} ${
          adsAwaiting === 1 ? 'is' : 'are'
        } waiting for your review before ${adsAwaiting === 1 ? 'it goes' : 'they go'} live.`
      : 'Every submitted advertisement has been reviewed. New submissions will show up here.';

  return (
    <>
      {showLatest && (
        <section className="adm-card adm-latest" aria-labelledby="adm-latest-title">
          <div className="adm-latest__head">
            <h2 id="adm-latest-title" className="adm-latest__title">
              Latest notifications
            </h2>
            <p className="adm-latest__count">
              {unread > 0 ? `${unread} unread` : 'All caught up'}
            </p>
          </div>

          <ul className="adm-latest__list">
            {latest.map((notification) => (
              <li key={notification.id} className="adm-note">
                <span className="adm-note__slot" aria-hidden="true">
                  {notification.read ? null : <span className="adm-note__dot" />}
                </span>
                <button
                  type="button"
                  className="adm-note__body"
                  onClick={() => onOpenNotification(notification)}
                >
                  <span className="adm-note__title">{notification.title}</span>
                  <span className="adm-note__meta">
                    {notification.category} · {notification.date}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <button type="button" className="adm-latest__link" onClick={onViewAllNotifications}>
            View all notifications →
          </button>
        </section>
      )}

      <section className="adm-promo" aria-labelledby="adm-promo-title">
        <h2 id="adm-promo-title" className="adm-promo__title">
          Advertisements awaiting review
        </h2>
        <p className="adm-promo__text">{promoText}</p>
        <button type="button" className="adm-promo__btn" onClick={onReviewNext}>
          Review submissions
        </button>
      </section>

      <section className="adm-card adm-glance" aria-labelledby="adm-glance-title">
        <h2 id="adm-glance-title" className="adm-glance__title">
          Today at a glance
        </h2>
        <p className="adm-glance__date">{formatGlanceDate(today)}</p>
        <p className="adm-glance__highlight">{highlight}</p>
        <p className="adm-glance__breakdown">{breakdown}.</p>
        <button type="button" className="adm-glance__btn" onClick={() => onNavigate('residents')}>
          Resident directory
        </button>
      </section>
    </>
  );
}
