import { useId } from 'react';
import {
  ADMIN_NOTIFICATION_CATEGORIES,
  countNotificationsByCategory,
  type AdminNotification,
  type AdminNotificationFilter,
} from '../../data/admin';
import { StatusPill } from '../dashboard/ui';
import { AdminTable } from './AdminTable';

type AdminNotificationsViewProps = {
  notifications: AdminNotification[];
  filter: AdminNotificationFilter;
  onFilterChange: (filter: AdminNotificationFilter) => void;
  onMarkAllRead: () => void;
  onOpen: (notification: AdminNotification) => void;
};

const FILTERS: { id: AdminNotificationFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  ...ADMIN_NOTIFICATION_CATEGORIES.map((category) => ({ id: category, label: category })),
];

export function AdminNotificationsView({
  notifications,
  filter,
  onFilterChange,
  onMarkAllRead,
  onOpen,
}: AdminNotificationsViewProps) {
  const titleId = useId();
  const counts = countNotificationsByCategory(notifications);
  const visible =
    filter === 'all'
      ? notifications
      : notifications.filter((notification) => notification.category === filter);

  return (
    <div className="dash-view adm-view adm-notif">
      <header className="adm-pagehead">
        <div className="adm-pagehead__text">
          <h1 id={titleId} className="adm-pagehead__title">
            Notifications
          </h1>
          <p className="adm-pagehead__sub">
            Review advertisements, resident updates, and requests that need your attention.
          </p>
        </div>
        <button type="button" className="adm-pagehead__btn" onClick={onMarkAllRead}>
          Mark all as read
        </button>
      </header>

      <div className="adm-chips" role="group" aria-label="Filter notifications by category">
        {FILTERS.map((option) => {
          const active = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              className={`adm-chip ${active ? 'is-active' : ''}`.trim()}
              aria-pressed={active}
              onClick={() => onFilterChange(option.id)}
            >
              {option.label} · {counts[option.id]}
            </button>
          );
        })}
      </div>

      <AdminTable
        label="Notifications"
        columns={[
          { label: 'Notification', width: 'minmax(0, 6fr)' },
          { label: 'Category', width: 'minmax(0, 3fr)' },
          { label: 'Date', width: 'minmax(0, 3fr)' },
          { label: 'Status', width: 'minmax(0, 2fr)' },
        ]}
        actionsWidth="minmax(0, 2fr)"
        actionsAlign="start"
        emptyText="No notifications in this category yet."
        rows={visible.map((notification) => ({
          id: notification.id,
          className: notification.read ? undefined : 'adm-notifrow--unread',
          cells: [
            <span key="note" className="adm-notifcell">
              <span className="adm-notifcell__slot" aria-hidden="true">
                {notification.read ? null : <span className="adm-notifcell__dot" />}
              </span>
              <span className="adm-notifcell__text">
                <span className="adm-notifcell__title">{notification.title}</span>
                <span className="adm-notifcell__desc">{notification.description}</span>
              </span>
            </span>,
            <span key="category" className="adm-catpill">
              {notification.category}
            </span>,
            notification.date,
            <StatusPill key="status" tone={notification.read ? 'slate' : 'green'}>
              {notification.read ? 'Read' : 'Unread'}
            </StatusPill>,
          ],
          action: (
            <button
              type="button"
              className="adm-rowbtn"
              onClick={() => onOpen(notification)}
              aria-label={`${notification.actionLabel}: ${notification.title}`}
            >
              {notification.actionLabel}
            </button>
          ),
        }))}
      />
    </div>
  );
}
