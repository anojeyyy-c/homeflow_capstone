import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bell, Menu } from 'lucide-react';
import { BusinessDialog, PaymentDialog } from '../components/dashboard/DashboardDialogs';
import { BusinessView } from '../components/dashboard/BusinessView';
import { DashboardSidebar } from '../components/dashboard/DashboardSidebar';
import { FacilityCalendar } from '../components/dashboard/FacilityCalendar';
import { OverviewView } from '../components/dashboard/OverviewView';
import {
  ConcernsView,
  DocumentsView,
  PaymentsView,
} from '../components/dashboard/ServiceViews';
import {
  ReservationDrawer,
  type ReservationDrawerMode,
  type ReservationInput,
} from '../components/dashboard/ReservationDrawer';
import {
  ReservationsRail,
  ReservationsView,
  type ReservationFilter,
} from '../components/dashboard/ReservationsView';
import { ReservationsCalendarView } from '../components/dashboard/ReservationsCalendarView';
import {
  ActivityView,
  ForumView,
  HelpView,
  NotificationsView,
  SettingsView,
} from '../components/dashboard/CommunityViews';
import { initialsOf } from '../components/dashboard/ui';
import {
  INITIAL_ACTIVITY,
  INITIAL_BALANCE,
  INITIAL_CONCERNS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYMENTS,
  INITIAL_POSTS,
  INITIAL_REQUESTS,
  INITIAL_RESERVATIONS,
  facilityLabel,
  formatLongDate,
  formatShortDate,
  nextReference,
  parseISODate,
  startOfDay,
  startOfMonth,
  type ActivityItem,
  type BusinessInput,
  type BusinessSubmission,
  type Concern,
  type DashboardView,
  type DocumentRequest,
  type FacilityId,
  type ForumPost,
  type PaymentRecord,
  type Reservation,
} from '../data/dashboard';
import type { DemoSession } from '../types';

type DashboardPageProps = {
  session: DemoSession;
  onSignOut: () => void;
  onToast: (message: string) => void;
  onUpdateProfile: (session: DemoSession) => void;
};

type DialogKind = 'payment' | 'business-status' | null;

type BusinessMode = 'submit' | 'update';

type ReservationDrawerState = {
  mode: ReservationDrawerMode;
  reservationId?: string;
  facilityId?: FacilityId;
  date?: string | null;
};

export function DashboardPage({
  session,
  onSignOut,
  onToast,
  onUpdateProfile,
}: DashboardPageProps) {
  const [today] = useState(() => startOfDay(new Date()));
  const [view, setView] = useState<DashboardView>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dialog, setDialog] = useState<DialogKind>(null);
  const [businessMode, setBusinessMode] = useState<BusinessMode>('submit');

  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);
  const [requests, setRequests] = useState<DocumentRequest[]>(INITIAL_REQUESTS);
  const [concerns, setConcerns] = useState<Concern[]>(INITIAL_CONCERNS);
  const [payments, setPayments] = useState<PaymentRecord[]>(INITIAL_PAYMENTS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [activity, setActivity] = useState<ActivityItem[]>(INITIAL_ACTIVITY);
  const [posts, setPosts] = useState<ForumPost[]>(INITIAL_POSTS);
  const [business, setBusiness] = useState<BusinessSubmission | null>(null);

  const [calendarFacility, setCalendarFacility] = useState<FacilityId>('clubhouse');
  const [calendarMonth, setCalendarMonth] = useState(() => startOfMonth(new Date()));
  const [calendarDate, setCalendarDate] = useState<string | null>(null);

  const [reservationFilter, setReservationFilter] = useState<ReservationFilter>('all');
  const [resDrawer, setResDrawer] = useState<ReservationDrawerState | null>(null);

  const leftRef = useRef<HTMLDivElement | null>(null);
  const activityIdRef = useRef(100);

  const todayLabel = formatLongDate(today);
  const todayShort = formatShortDate(today);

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

  const goTo = useCallback((next: DashboardView) => {
    setView(next);
    setMobileOpen(false);
    if (next !== 'reservations' && next !== 'reservations-calendar') {
      setReservationFilter('all');
    }
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeDialog = useCallback(() => setDialog(null), []);
  const closeDrawer = useCallback(() => setResDrawer(null), []);

  const pushActivity = useCallback((item: Omit<ActivityItem, 'id'>) => {
    activityIdRef.current += 1;
    const entry: ActivityItem = { ...item, id: `act-${activityIdRef.current}` };
    setActivity((previous) => [entry, ...previous]);
  }, []);

  const activeReservations = useMemo(
    () =>
      reservations.filter(
        (reservation) =>
          reservation.status === 'Approved' ||
          reservation.status === 'In review' ||
          reservation.status === 'Rescheduled',
      ).length,
    [reservations],
  );

  /** The next approved booking (or the nearest active one) for the rail card. */
  const nextReservation = useMemo(
    () =>
      reservations.find((reservation) => reservation.status === 'Approved') ??
      reservations.find(
        (reservation) =>
          reservation.status === 'In review' || reservation.status === 'Rescheduled',
      ) ??
      null,
    [reservations],
  );
  const openRequests = useMemo(
    () => requests.filter((request) => request.status !== 'Completed').length,
    [requests],
  );
  const unreadUpdates = useMemo(
    () => notifications.filter((notification) => !notification.read).length,
    [notifications],
  );

  /* ---------------------------------------------------------------- actions */

  const handlePayNow = useCallback(() => {
    if (balance <= 0) {
      onToast('Your account is settled — there is no outstanding balance.');
      return;
    }
    setDialog('payment');
  }, [balance, onToast]);

  const handlePaymentConfirm = useCallback(
    (method: string) => {
      setBalance(0);
      setPayments((previous) =>
        previous.map((payment): PaymentRecord => {
          if (payment.reference !== 'PAY-1187') return payment;
          return { ...payment, status: 'Paid', tone: 'green', date: todayLabel };
        }),
      );
      pushActivity({
        title: 'Monthly dues · December',
        reference: 'PAY-1187',
        date: todayShort,
        status: 'Paid',
        tone: 'green',
      });
      setDialog(null);
      onToast(`Payment received via ${method}. Your December dues are settled.`);
    },
    [todayLabel, todayShort, pushActivity, onToast],
  );

  const openBookDrawer = useCallback(
    (options?: { facilityId?: FacilityId; date?: string | null }) => {
      setResDrawer({
        mode: 'book',
        facilityId: options?.facilityId ?? calendarFacility,
        date: options?.date ?? calendarDate,
      });
    },
    [calendarFacility, calendarDate],
  );

  const handleBook = useCallback(
    (input: ReservationInput) => {
      const facility = facilityLabel(input.facilityId);
      const dateLabel = formatLongDate(parseISODate(input.date));
      const reference = nextReference('RSV');
      const reservation: Reservation = {
        id: `res-${Date.now()}`,
        reference,
        facilityId: input.facilityId,
        facility,
        purpose: input.purpose,
        date: input.date,
        dateLabel,
        time: input.time,
        guests: input.guests,
        status: 'In review',
        tone: 'amber',
      };
      setReservations((previous) => [reservation, ...previous]);
      pushActivity({
        title: `${facility} reservation`,
        reference,
        date: todayShort,
        status: 'In review',
        tone: 'amber',
      });
      setResDrawer(null);
      // Bookings made from the calendar page land back on the overview table.
      setView((current) => (current === 'reservations-calendar' ? 'reservations' : current));
      onToast(
        `Reservation request ${reference} for the ${facility} on ${dateLabel} sent. The HOA office will confirm shortly.`,
      );
    },
    [pushActivity, todayShort, onToast],
  );

  const handleRescheduleReservation = useCallback(
    (id: string, input: ReservationInput) => {
      const target = reservations.find((reservation) => reservation.id === id);
      if (!target) return;
      const facility = facilityLabel(input.facilityId);
      const dateLabel = formatLongDate(parseISODate(input.date));
      setReservations((previous) =>
        previous.map((reservation): Reservation => {
          if (reservation.id !== id) return reservation;
          return {
            ...reservation,
            facilityId: input.facilityId,
            facility,
            date: input.date,
            dateLabel,
            time: input.time,
            guests: input.guests,
            purpose: input.purpose,
            status: 'Rescheduled',
            tone: 'blue',
          };
        }),
      );
      pushActivity({
        title: `${facility} reservation · reschedule`,
        reference: target.reference,
        date: todayShort,
        status: 'Rescheduled',
        tone: 'blue',
      });
      setResDrawer(null);
      onToast(`Reschedule request for ${target.reference} sent to the HOA office.`);
    },
    [reservations, pushActivity, todayShort, onToast],
  );

  const handleCancelReservation = useCallback(
    (id: string) => {
      const target = reservations.find((reservation) => reservation.id === id);
      if (!target) return;
      setReservations((previous) =>
        previous.map((reservation): Reservation => {
          if (reservation.id !== id) return reservation;
          return { ...reservation, status: 'Cancelled', tone: 'red' };
        }),
      );
      setActivity((previous) =>
        previous.map((item): ActivityItem => {
          if (item.reference !== target.reference) return item;
          return { ...item, status: 'Cancelled', tone: 'red' };
        }),
      );
      setResDrawer(null);
      onToast(`Reservation ${target.reference} cancelled.`);
    },
    [reservations, onToast],
  );

  const handleRequestDocument = useCallback(
    (document: string, purpose: string) => {
      const reference = nextReference('DOC');
      const request: DocumentRequest = {
        id: `doc-${Date.now()}`,
        document,
        purpose,
        reference,
        date: todayShort,
        status: 'In review',
        tone: 'amber',
      };
      setRequests((previous) => [request, ...previous]);
      pushActivity({
        title: document,
        reference,
        date: todayShort,
        status: 'In review',
        tone: 'amber',
      });
      onToast(`${document} requested. We’ll notify you when it’s ready for pickup.`);
    },
    [pushActivity, todayShort, onToast],
  );

  const handleReportConcern = useCallback(
    (category: string, subject: string, details: string) => {
      const reference = nextReference('CON');
      const concern: Concern = {
        id: `con-${Date.now()}`,
        subject,
        category,
        details,
        reference,
        date: todayShort,
        status: 'Open',
        tone: 'blue',
      };
      setConcerns((previous) => [concern, ...previous]);
      pushActivity({
        title: `Concern · ${subject}`,
        reference,
        date: todayShort,
        status: 'Open',
        tone: 'blue',
      });
      onToast('Concern reported. The HOA office will review it shortly.');
    },
    [pushActivity, todayShort, onToast],
  );

  const handleToggleRead = useCallback((id: string) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    );
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((previous) => previous.map((notification) => ({ ...notification, read: true })));
    onToast('All updates marked as read.');
  }, [onToast]);

  const handleAddPost = useCallback(
    (title: string, body: string) => {
      const post: ForumPost = {
        id: `post-${Date.now()}`,
        author: session.name,
        initials: initialsOf(session.name),
        time: 'Just now',
        title,
        body,
        replies: 0,
        likes: 0,
      };
      setPosts((previous) => [post, ...previous]);
      onToast('Discussion posted to the community forum.');
    },
    [session.name, onToast],
  );

  const handleToggleLike = useCallback((id: string) => {
    setPosts((previous) =>
      previous.map((post) => {
        if (post.id !== id) return post;
        const liked = !post.liked;
        return { ...post, liked, likes: post.likes + (liked ? 1 : -1) };
      }),
    );
  }, []);

  const handleBusinessSubmit = useCallback(
    (input: BusinessInput, mode: BusinessMode) => {
      const submission: BusinessSubmission = { ...input, submittedOn: todayShort };
      setBusiness(submission);
      setDialog(null);
      setView('overview');
      setMobileOpen(false);
      onToast(
        mode === 'update'
          ? 'Advertisement details updated for administrator review.'
          : 'Business details submitted for administrator review.',
      );
    },
    [todayShort, onToast],
  );

  const openBusiness = useCallback((mode: BusinessMode) => {
    setBusinessMode(mode);
    setView('business');
    setMobileOpen(false);
  }, []);

  /* ----------------------------------------------------------------- render */

  const isSingleColumn =
    view === 'settings' || view === 'business' || view === 'reservations-calendar';
  const sidebarView: DashboardView =
    view === 'business' ? 'overview' : view === 'reservations-calendar' ? 'reservations' : view;

  return (
    <div className="dash">
      <DashboardSidebar
        session={session}
        activeView={sidebarView}
        mobileOpen={mobileOpen}
        onNavigate={goTo}
        onSignOut={onSignOut}
        onCloseMobile={closeMobile}
      />

      <main
        className={`dash__main ${isSingleColumn ? 'dash__main--settings' : ''}`.trim()}
        id="dashboard-main"
      >
        <header className="dash__topbar">
          <div className="dash-mobilebar">
            <button
              type="button"
              className="dash-iconbtn"
              aria-label="Open navigation menu"
              aria-controls="dashboard-sidebar"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
            <span className="dash-mobilebar__brand">HomeFlow</span>
            <span className="dash-mobilebar__avatar" aria-hidden="true">
              {initialsOf(session.name)}
            </span>
          </div>

          <div className="dash-topbar">
            <p className="dash-topbar__label">MY COMMUNITY / RESIDENT</p>
            <button
              type="button"
              className="dash-topbar__bell"
              aria-label="Open notifications"
              onClick={() => goTo('notifications')}
            >
              <Bell size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className={`dash__content ${isSingleColumn ? 'dash__content--single' : ''}`.trim()}>
          <div ref={leftRef} className="dash__left" key={view}>
            {view === 'overview' ? (
              <OverviewView
                name={session.name}
                balance={balance}
                activeReservations={activeReservations}
                openRequests={openRequests}
                unreadUpdates={unreadUpdates}
                activity={activity}
                onPayNow={handlePayNow}
                onNavigate={goTo}
              />
            ) : view === 'reservations' ? (
              <ReservationsView
                reservations={reservations}
                today={today}
                filter={reservationFilter}
                onFilterChange={setReservationFilter}
                onReserve={() => openBookDrawer()}
                onViewAvailability={() => goTo('reservations-calendar')}
                onOpenDetails={(reservation) =>
                  setResDrawer({ mode: 'details', reservationId: reservation.id })
                }
                onPayNow={handlePayNow}
              />
            ) : view === 'reservations-calendar' ? (
              <ReservationsCalendarView
                facility={calendarFacility}
                onFacilityChange={(next) => {
                  setCalendarFacility(next);
                  setCalendarDate(null);
                }}
                month={calendarMonth}
                onMonthChange={setCalendarMonth}
                selectedDate={calendarDate}
                onSelectDate={setCalendarDate}
                today={today}
                onBack={() => goTo('reservations')}
                onReserve={(iso) => openBookDrawer({ facilityId: calendarFacility, date: iso })}
              />
            ) : view === 'payments' ? (
              <PaymentsView balance={balance} payments={payments} onPayNow={handlePayNow} />
            ) : view === 'documents' ? (
              <DocumentsView requests={requests} onRequest={handleRequestDocument} />
            ) : view === 'concerns' ? (
              <ConcernsView concerns={concerns} onReport={handleReportConcern} />
            ) : view === 'forum' ? (
              <ForumView posts={posts} onAddPost={handleAddPost} onToggleLike={handleToggleLike} />
            ) : view === 'notifications' ? (
              <NotificationsView
                notifications={notifications}
                onToggleRead={handleToggleRead}
                onMarkAllRead={handleMarkAllRead}
              />
            ) : view === 'help' ? (
              <HelpView />
            ) : view === 'settings' ? (
              <SettingsView
                session={session}
                onUpdateProfile={onUpdateProfile}
                onToast={onToast}
              />
            ) : view === 'business' ? (
              <BusinessView
                key={businessMode}
                mode={businessMode}
                session={session}
                submission={business}
                onSubmit={(input) => handleBusinessSubmit(input, businessMode)}
                onCancel={() => goTo('overview')}
              />
            ) : (
              <ActivityView items={activity} onBack={() => goTo('overview')} />
            )}
          </div>

          {!isSingleColumn &&
            (view === 'reservations' ? (
              <aside className="dash__rail" aria-label="Next reservation and facility calendar">
                <ReservationsRail
                  nextReservation={nextReservation}
                  today={today}
                  onReschedule={(reservation) =>
                    setResDrawer({ mode: 'reschedule', reservationId: reservation.id })
                  }
                  onCancel={(reservation) =>
                    setResDrawer({ mode: 'cancel', reservationId: reservation.id })
                  }
                  onReserve={() => openBookDrawer()}
                  facility={calendarFacility}
                  onFacilityChange={(next) => {
                    setCalendarFacility(next);
                    setCalendarDate(null);
                  }}
                  month={calendarMonth}
                  onMonthChange={setCalendarMonth}
                  selectedDate={calendarDate}
                  onSelectDate={setCalendarDate}
                />
              </aside>
            ) : (
              <aside className="dash__rail" aria-label="Facility calendar and community">
                <FacilityCalendar
                  facility={calendarFacility}
                  onFacilityChange={setCalendarFacility}
                  month={calendarMonth}
                  onMonthChange={setCalendarMonth}
                  selectedDate={calendarDate}
                  onSelectDate={setCalendarDate}
                  today={today}
                />

                <section className="dash-promo" aria-labelledby="dash-promo-title">
                  <h2 id="dash-promo-title" className="dash-promo__title">
                    Less paperwork. More time for what matters.
                  </h2>
                  <p className="dash-promo__text">
                    Your requests, records, and community updates in one place.
                  </p>
                  <button
                    type="button"
                    className="dash-btn dash-btn--white dash-promo__btn"
                    onClick={() => goTo('reservations')}
                  >
                    Reserve a facility
                  </button>
                </section>

                <section className="dash-business" aria-labelledby="dash-business-title">
                  <h2 id="dash-business-title" className="dash-business__title">
                    Promote your business
                  </h2>
                  <p className="dash-business__text">
                    Submit your business details for administrator review. Approved ads show your
                    contact details so neighbors can find you directly.
                  </p>
                  <button
                    type="button"
                    className="dash-btn dash-btn--yellow dash-business__btn"
                    onClick={() => openBusiness('submit')}
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    className="dash-btn dash-btn--white dash-business__btn"
                    onClick={() => setDialog('business-status')}
                  >
                    {business ? 'Status · In review' : 'Status'}
                  </button>
                </section>
              </aside>
            ))}
        </div>
      </main>

      {dialog === 'payment' && (
        <PaymentDialog balance={balance} onClose={closeDialog} onConfirm={handlePaymentConfirm} />
      )}

      {dialog === 'business-status' && (
        <BusinessDialog
          submission={business}
          onClose={closeDialog}
          onEdit={() => {
            setDialog(null);
            openBusiness(business ? 'update' : 'submit');
          }}
        />
      )}

      {resDrawer && (
        <ReservationDrawer
          key={`${resDrawer.mode}-${resDrawer.reservationId ?? 'new'}-${resDrawer.date ?? ''}-${resDrawer.facilityId ?? ''}`}
          mode={resDrawer.mode}
          reservation={
            resDrawer.reservationId
              ? (reservations.find((reservation) => reservation.id === resDrawer.reservationId) ??
                null)
              : null
          }
          initialFacility={resDrawer.facilityId ?? calendarFacility}
          initialDate={resDrawer.date ?? null}
          today={today}
          onClose={closeDrawer}
          onBook={handleBook}
          onReschedule={handleRescheduleReservation}
          onCancel={handleCancelReservation}
          onSwitchMode={(mode) =>
            setResDrawer((previous) => (previous ? { ...previous, mode } : previous))
          }
        />
      )}
    </div>
  );
}
