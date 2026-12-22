import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bell, Menu } from 'lucide-react';
import { AdminAdDialog } from '../components/admin/AdminAdDialog';
import { AdminNotificationsView } from '../components/admin/AdminNotificationsView';
import { AdminOverviewView, AdminRail } from '../components/admin/AdminOverviewView';
import {
  AdminActivityView,
  AdminAdsView,
  AdminConcernsView,
  AdminDocumentsView,
  AdminForumView,
  AdminPaymentsView,
  AdminReservationsView,
  AdminResidentsView,
  type AdFilter,
  type AdminConcernFilter,
  type AdminDocumentFilter,
  type AdminForumFilter,
  type AdminReservationFilter,
  type ResidentFilter,
} from '../components/admin/AdminSections';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { SettingsView } from '../components/dashboard/CommunityViews';
import { initialsOf } from '../components/dashboard/ui';
import {
  INITIAL_ADMIN_ACTIVITY,
  INITIAL_ADMIN_CONCERNS,
  INITIAL_ADMIN_DOCUMENTS,
  INITIAL_ADMIN_FORUM_POSTS,
  INITIAL_ADMIN_NOTIFICATIONS,
  INITIAL_ADMIN_PAYMENTS,
  INITIAL_ADMIN_RESERVATIONS,
  INITIAL_ADMIN_RESIDENTS,
  INITIAL_AD_SUBMISSIONS,
  isAdAwaitingReview,
  type AdminActivityItem,
  type AdminAdSubmission,
  type AdminConcern,
  type AdminDocumentRequest,
  type AdminForumPost,
  type AdminNotification,
  type AdminNotificationFilter,
  type AdminReservationRequest,
  type AdminResident,
  type AdminView,
} from '../data/admin';
import { formatShortDate, startOfDay } from '../data/dashboard';
import type { DemoSession } from '../types';

type AdminDashboardPageProps = {
  session: DemoSession;
  onSignOut: () => void;
  onToast: (message: string) => void;
  onUpdateProfile: (session: DemoSession) => void;
};

export function AdminDashboardPage({
  session,
  onSignOut,
  onToast,
  onUpdateProfile,
}: AdminDashboardPageProps) {
  const [today] = useState(() => startOfDay(new Date()));
  const todayShort = formatShortDate(today);

  const [view, setView] = useState<AdminView>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [notifications, setNotifications] = useState<AdminNotification[]>(
    INITIAL_ADMIN_NOTIFICATIONS,
  );
  const [ads, setAds] = useState<AdminAdSubmission[]>(INITIAL_AD_SUBMISSIONS);
  const [activity, setActivity] = useState<AdminActivityItem[]>(INITIAL_ADMIN_ACTIVITY);
  const [residents, setResidents] = useState<AdminResident[]>(INITIAL_ADMIN_RESIDENTS);
  const [reservations, setReservations] =
    useState<AdminReservationRequest[]>(INITIAL_ADMIN_RESERVATIONS);
  const [payments] = useState(INITIAL_ADMIN_PAYMENTS);
  const [documents, setDocuments] = useState<AdminDocumentRequest[]>(INITIAL_ADMIN_DOCUMENTS);
  const [concerns, setConcerns] = useState<AdminConcern[]>(INITIAL_ADMIN_CONCERNS);
  const [posts, setPosts] = useState<AdminForumPost[]>(INITIAL_ADMIN_FORUM_POSTS);

  const [notificationFilter, setNotificationFilter] = useState<AdminNotificationFilter>('all');
  const [adsFilter, setAdsFilter] = useState<AdFilter>('all');
  const [residentFilter, setResidentFilter] = useState<ResidentFilter>('all');
  const [reservationFilter, setReservationFilter] = useState<AdminReservationFilter>('all');
  const [documentFilter, setDocumentFilter] = useState<AdminDocumentFilter>('all');
  const [concernFilter, setConcernFilter] = useState<AdminConcernFilter>('all');
  const [forumFilter, setForumFilter] = useState<AdminForumFilter>('all');
  const [reviewAdId, setReviewAdId] = useState<string | null>(null);

  const leftRef = useRef<HTMLDivElement | null>(null);
  const activityIdRef = useRef(100);
  const notificationIdRef = useRef(100);

  /* ------------------------------------------------------------------ derived */

  const unreadNotifications = useMemo(
    () => notifications.filter((notification) => !notification.read).length,
    [notifications],
  );
  const adsAwaiting = useMemo(() => ads.filter(isAdAwaitingReview).length, [ads]);
  const verifiedResidents = useMemo(
    () => residents.filter((resident) => resident.status === 'Verified').length,
    [residents],
  );
  const pendingResidents = useMemo(
    () => residents.filter((resident) => resident.status === 'Pending verification').length,
    [residents],
  );
  const pendingReservations = useMemo(
    () => reservations.filter((reservation) => reservation.status === 'Pending').length,
    [reservations],
  );
  const openRequests = useMemo(
    () => documents.filter((document) => document.status !== 'Completed').length,
    [documents],
  );
  const openConcerns = useMemo(
    () => concerns.filter((concern) => concern.status !== 'Resolved').length,
    [concerns],
  );

  const reviewAd = useMemo(
    () => (reviewAdId ? (ads.find((ad) => ad.id === reviewAdId) ?? null) : null),
    [ads, reviewAdId],
  );

  /* ------------------------------------------------------------------ effects */

  // Close the mobile drawer when the viewport grows into the desktop shell.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1101px)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  // Start each section from the top of its scroll container.
  useEffect(() => {
    leftRef.current?.scrollTo({ top: 0 });
    if (window.matchMedia('(max-width: 1100px)').matches) {
      window.scrollTo({ top: 0 });
    }
  }, [view]);

  /* ------------------------------------------------------------------ helpers */

  const pushActivity = useCallback((item: Omit<AdminActivityItem, 'id'>) => {
    activityIdRef.current += 1;
    const entry: AdminActivityItem = { ...item, id: `aact-${activityIdRef.current}` };
    setActivity((previous) => [entry, ...previous]);
  }, []);

  const pushNotification = useCallback(
    (item: Omit<AdminNotification, 'id' | 'read' | 'actionLabel'>) => {
      notificationIdRef.current += 1;
      const entry: AdminNotification = {
        ...item,
        id: `ntf-${notificationIdRef.current}`,
        read: true,
        actionLabel: 'Review',
      };
      setNotifications((previous) => [entry, ...previous]);
    },
    [],
  );

  /* ------------------------------------------------------------------ navigation */

  const goTo = useCallback((next: AdminView) => {
    setView(next);
    setMobileOpen(false);
    if (next === 'notifications') setNotificationFilter('all');
  }, []);

  const openAds = useCallback((filter: AdFilter) => {
    setAdsFilter(filter);
    setView('ads');
    setMobileOpen(false);
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeAdDialog = useCallback(() => setReviewAdId(null), []);

  /* ------------------------------------------------------------------ notifications */

  const handleOpenNotification = useCallback(
    (notification: AdminNotification) => {
      setNotifications((previous) =>
        previous.map((item) => (item.id === notification.id ? { ...item, read: true } : item)),
      );
      if (notification.adId) {
        const ad = ads.find((item) => item.id === notification.adId);
        if (ad) {
          setReviewAdId(ad.id);
          return;
        }
      }
      if (notification.target === 'ads') {
        openAds('all');
        return;
      }
      goTo(notification.target);
    },
    [ads, goTo, openAds],
  );

  const handleMarkAllRead = useCallback(() => {
    if (unreadNotifications === 0) {
      onToast('All notifications are already read.');
      return;
    }
    setNotifications((previous) => previous.map((item) => ({ ...item, read: true })));
    onToast('All notifications marked as read.');
  }, [unreadNotifications, onToast]);

  /* ------------------------------------------------------------------ ads */

  const handleReviewNext = useCallback(() => {
    const next = ads.find(isAdAwaitingReview);
    if (!next) {
      onToast('All caught up — no advertisements are waiting for review.');
      return;
    }
    setReviewAdId(next.id);
  }, [ads, onToast]);

  const handlePublishAd = useCallback(
    (ad: AdminAdSubmission) => {
      setAds((previous) =>
        previous.map((item) =>
          item.id === ad.id
            ? {
                ...item,
                status: 'Published',
                note: 'Published on the Residents’ Business Advertisement page.',
              }
            : item,
        ),
      );
      setNotifications((previous) =>
        previous.map((item) => (item.adId === ad.id ? { ...item, read: true } : item)),
      );
      pushActivity({
        activity: `Advertisement published · ${ad.business}`,
        reference: ad.reference,
        updated: todayShort,
        status: 'Published',
        tone: 'green',
      });
      pushNotification({
        title: 'Advertisement published',
        description: `${ad.business} is now live on the business advertisement page.`,
        category: 'Advertisements',
        date: todayShort,
        target: 'ads',
      });
      setReviewAdId(null);
      onToast(`${ad.business} is now live on the Residents’ Business Advertisement page.`);
    },
    [pushActivity, pushNotification, todayShort, onToast],
  );

  const handleRequestChanges = useCallback(
    (ad: AdminAdSubmission) => {
      setAds((previous) =>
        previous.map((item) =>
          item.id === ad.id
            ? {
                ...item,
                status: 'Changes requested',
                note: 'The owner was asked to update the advertisement details before publishing.',
              }
            : item,
        ),
      );
      pushActivity({
        activity: `Changes requested · ${ad.business}`,
        reference: ad.reference,
        updated: todayShort,
        status: 'Changes requested',
        tone: 'red',
      });
      setReviewAdId(null);
      onToast(`Changes requested for ${ad.business}. The owner will be notified.`);
    },
    [pushActivity, todayShort, onToast],
  );

  /* ------------------------------------------------------------------ residents */

  const handleVerifyResident = useCallback(
    (resident: AdminResident) => {
      setResidents((previous) =>
        previous.map((item) =>
          item.id === resident.id ? { ...item, status: 'Verified' } : item,
        ),
      );
      pushActivity({
        activity: `Resident verified · ${resident.name}`,
        reference: `RES-${resident.id.replace('res-', '')}`,
        updated: todayShort,
        status: 'Verified',
        tone: 'green',
      });
      onToast(`${resident.name} is now a verified resident.`);
    },
    [pushActivity, todayShort, onToast],
  );

  /* ------------------------------------------------------------------ reservations */

  const handleReservationDecision = useCallback(
    (reservation: AdminReservationRequest, decision: 'Approved' | 'Declined') => {
      setReservations((previous) =>
        previous.map((item) =>
          item.id === reservation.id ? { ...item, status: decision } : item,
        ),
      );
      pushActivity({
        activity: `Reservation ${decision.toLowerCase()} · ${reservation.facility}`,
        reference: reservation.reference,
        updated: todayShort,
        status: decision,
        tone: decision === 'Approved' ? 'green' : 'red',
      });
      onToast(`Reservation ${reservation.reference} ${decision.toLowerCase()}.`);
    },
    [pushActivity, todayShort, onToast],
  );

  /* ------------------------------------------------------------------ documents */

  const handleAdvanceDocument = useCallback(
    (document: AdminDocumentRequest) => {
      const nextStatus = document.status === 'In review' ? 'Ready for pickup' : 'Completed';
      setDocuments((previous) =>
        previous.map((item) =>
          item.id === document.id ? { ...item, status: nextStatus } : item,
        ),
      );
      pushActivity({
        activity:
          nextStatus === 'Ready for pickup'
            ? `Document ready for pickup · ${document.document}`
            : `Document completed · ${document.document}`,
        reference: document.reference,
        updated: todayShort,
        status: nextStatus,
        tone: nextStatus === 'Ready for pickup' ? 'blue' : 'green',
      });
      onToast(
        nextStatus === 'Ready for pickup'
          ? `${document.document} for ${document.resident} is ready for pickup.`
          : `${document.document} for ${document.resident} marked as completed.`,
      );
    },
    [pushActivity, todayShort, onToast],
  );

  /* ------------------------------------------------------------------ concerns */

  const handleAdvanceConcern = useCallback(
    (concern: AdminConcern) => {
      const nextStatus = concern.status === 'Open' ? 'In progress' : 'Resolved';
      setConcerns((previous) =>
        previous.map((item) => (item.id === concern.id ? { ...item, status: nextStatus } : item)),
      );
      pushActivity({
        activity:
          nextStatus === 'In progress'
            ? `Concern assigned · ${concern.category}`
            : `Concern resolved · ${concern.category}`,
        reference: concern.reference,
        updated: todayShort,
        status: nextStatus === 'In progress' ? 'Assigned' : 'Resolved',
        tone: nextStatus === 'In progress' ? 'blue' : 'green',
      });
      onToast(
        nextStatus === 'In progress'
          ? `Concern ${concern.reference} assigned to the maintenance team.`
          : `Concern ${concern.reference} marked as resolved.`,
      );
    },
    [pushActivity, todayShort, onToast],
  );

  /* ------------------------------------------------------------------ forum */

  const handleTogglePost = useCallback(
    (post: AdminForumPost) => {
      const nextStatus = post.status === 'Hidden' ? 'Published' : 'Hidden';
      setPosts((previous) =>
        previous.map((item) => (item.id === post.id ? { ...item, status: nextStatus } : item)),
      );
      pushActivity({
        activity:
          nextStatus === 'Hidden'
            ? `Discussion hidden · ${post.title}`
            : `Discussion restored · ${post.title}`,
        reference: `FRM-${post.id.replace('afrm-', '')}`,
        updated: todayShort,
        status: nextStatus === 'Hidden' ? 'Hidden' : 'Published',
        tone: nextStatus === 'Hidden' ? 'red' : 'green',
      });
      onToast(
        nextStatus === 'Hidden'
          ? `“${post.title}” is now hidden from the community forum.`
          : `“${post.title}” is visible on the community forum again.`,
      );
    },
    [pushActivity, todayShort, onToast],
  );

  /* ------------------------------------------------------------------ render */

  const showRail = view === 'overview' || view === 'notifications';
  const isSingleColumn = !showRail;

  return (
    <div className="dash dash--admin">
      <AdminSidebar
        session={session}
        activeView={view}
        mobileOpen={mobileOpen}
        onNavigate={goTo}
        onSignOut={onSignOut}
        onCloseMobile={closeMobile}
      />

      <main
        className={`dash__main ${view === 'settings' ? 'dash__main--settings' : ''}`.trim()}
        id="admin-main"
      >
        <header className="dash__topbar">
          <div className="dash-mobilebar">
            <button
              type="button"
              className="dash-iconbtn"
              aria-label="Open navigation menu"
              aria-controls="admin-sidebar"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
            <span className="dash-mobilebar__brand">HomeFlow</span>
            <span className="adm-mobilebar__actions">
              <button
                type="button"
                className="dash-iconbtn adm-bell"
                aria-label={
                  unreadNotifications > 0
                    ? `Open notifications (${unreadNotifications} unread)`
                    : 'Open notifications'
                }
                onClick={() => goTo('notifications')}
              >
                <Bell size={20} strokeWidth={1.6} aria-hidden="true" />
                {unreadNotifications > 0 && (
                  <span className="adm-bell__badge" aria-hidden="true">
                    {unreadNotifications}
                  </span>
                )}
              </button>
              <span className="dash-mobilebar__avatar" aria-hidden="true">
                {initialsOf(session.name)}
              </span>
            </span>
          </div>

          <div className="dash-topbar">
            <p className="dash-topbar__label">MY COMMUNITY / RESIDENT</p>
            <button
              type="button"
              className="dash-topbar__bell adm-bell"
              aria-label={
                unreadNotifications > 0
                  ? `Open notifications (${unreadNotifications} unread)`
                  : 'Open notifications'
              }
              onClick={() => goTo('notifications')}
            >
              <Bell size={20} strokeWidth={1.6} aria-hidden="true" />
              {unreadNotifications > 0 && (
                <span className="adm-bell__badge" aria-hidden="true">
                  {unreadNotifications}
                </span>
              )}
            </button>
          </div>
        </header>

        <div className={`dash__content ${isSingleColumn ? 'dash__content--single' : ''}`.trim()}>
          <div ref={leftRef} className="dash__left" key={view}>
            {view === 'overview' ? (
              <AdminOverviewView
                name={session.name}
                ads={ads}
                activity={activity}
                verifiedResidents={verifiedResidents}
                openRequests={openRequests}
                unreadNotifications={unreadNotifications}
                onReviewAd={(ad) => setReviewAdId(ad.id)}
                onReviewNext={handleReviewNext}
                onOpenAds={openAds}
                onOpenActivity={() => goTo('activity')}
                onNavigate={goTo}
              />
            ) : view === 'notifications' ? (
              <AdminNotificationsView
                notifications={notifications}
                filter={notificationFilter}
                onFilterChange={setNotificationFilter}
                onMarkAllRead={handleMarkAllRead}
                onOpen={handleOpenNotification}
              />
            ) : view === 'ads' ? (
              <AdminAdsView
                ads={ads}
                filter={adsFilter}
                onFilterChange={setAdsFilter}
                onBack={() => goTo('overview')}
                onReview={(ad) => setReviewAdId(ad.id)}
              />
            ) : view === 'activity' ? (
              <AdminActivityView items={activity} onBack={() => goTo('overview')} />
            ) : view === 'residents' ? (
              <AdminResidentsView
                residents={residents}
                filter={residentFilter}
                onFilterChange={setResidentFilter}
                onVerify={handleVerifyResident}
              />
            ) : view === 'reservations' ? (
              <AdminReservationsView
                reservations={reservations}
                filter={reservationFilter}
                onFilterChange={setReservationFilter}
                onDecide={handleReservationDecision}
              />
            ) : view === 'payments' ? (
              <AdminPaymentsView payments={payments} />
            ) : view === 'documents' ? (
              <AdminDocumentsView
                documents={documents}
                filter={documentFilter}
                onFilterChange={setDocumentFilter}
                onAdvance={handleAdvanceDocument}
              />
            ) : view === 'concerns' ? (
              <AdminConcernsView
                concerns={concerns}
                filter={concernFilter}
                onFilterChange={setConcernFilter}
                onAdvance={handleAdvanceConcern}
              />
            ) : view === 'forum' ? (
              <AdminForumView
                posts={posts}
                filter={forumFilter}
                onFilterChange={setForumFilter}
                onToggle={handleTogglePost}
              />
            ) : (
              <SettingsView
                session={session}
                onUpdateProfile={onUpdateProfile}
                onToast={onToast}
              />
            )}
          </div>

          {showRail && (
            <aside className="dash__rail" aria-label="Latest notifications and today at a glance">
              <AdminRail
                notifications={notifications}
                adsAwaiting={adsAwaiting}
                pendingResidents={pendingResidents}
                pendingReservations={pendingReservations}
                openConcerns={openConcerns}
                today={today}
                showLatest={view === 'overview'}
                onOpenNotification={handleOpenNotification}
                onViewAllNotifications={() => goTo('notifications')}
                onReviewNext={handleReviewNext}
                onNavigate={goTo}
              />
            </aside>
          )}
        </div>
      </main>

      {reviewAd && (
        <AdminAdDialog
          key={reviewAd.id}
          ad={reviewAd}
          onClose={closeAdDialog}
          onPublish={handlePublishAd}
          onRequestChanges={handleRequestChanges}
        />
      )}
    </div>
  );
}
