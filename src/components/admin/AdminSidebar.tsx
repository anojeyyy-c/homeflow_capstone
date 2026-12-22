import { useEffect } from 'react';
import {
  CalendarCheck,
  CreditCard,
  FileText,
  House,
  LogOut,
  MessagesSquare,
  Settings,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';
import type { AdminSection, AdminView } from '../../data/admin';
import type { DemoSession } from '../../types';
import { Logo } from '../Logo';
import { initialsOf } from '../dashboard/ui';

type AdminSidebarProps = {
  session: DemoSession;
  activeView: AdminView;
  mobileOpen: boolean;
  onNavigate: (view: AdminView) => void;
  onSignOut: () => void;
  onCloseMobile: () => void;
};

const NAV_ITEMS: { id: AdminSection; label: string; icon: LucideIcon }[] = [
  { id: 'overview', label: 'Overview', icon: House },
  { id: 'residents', label: 'Residents', icon: Users },
  { id: 'reservations', label: 'Reservations', icon: CalendarCheck },
  { id: 'payments', label: 'Payment records', icon: CreditCard },
  { id: 'documents', label: 'Document requests', icon: FileText },
  { id: 'concerns', label: 'Concerns', icon: Wrench },
  { id: 'forum', label: 'Community forum', icon: MessagesSquare },
];

export function AdminSidebar({
  session,
  activeView,
  mobileOpen,
  onNavigate,
  onSignOut,
  onCloseMobile,
}: AdminSidebarProps) {
  // Lock page scroll and support Escape while the mobile drawer is open.
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  // Ads and the activity log are sub-pages of Overview, so Overview stays highlighted.
  const highlighted: AdminSection | null =
    activeView === 'ads' || activeView === 'activity'
      ? 'overview'
      : activeView === 'notifications' || activeView === 'settings'
        ? null
        : activeView;

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="dash-sidebar__backdrop"
          aria-label="Close navigation menu"
          onClick={onCloseMobile}
        />
      )}

      <aside
        id="admin-sidebar"
        className={`dash-sidebar ${mobileOpen ? 'is-open' : ''}`.trim()}
        aria-label="Admin portal"
      >
        <div className="dash-sidebar__brand-row">
          <a
            href="#/admin"
            className="dash-sidebar__brand"
            aria-label="HomeFlow admin portal — overview"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('overview');
            }}
          >
            <span className="dash-sidebar__logo">
              <Logo size={40} withWordmark={false} />
            </span>
            <span className="dash-sidebar__identity">
              <span className="dash-sidebar__name">HomeFlow</span>
              <span className="dash-sidebar__role">ADMIN PORTAL</span>
            </span>
          </a>

          <button
            type="button"
            className="dash-sidebar__close"
            aria-label="Close navigation menu"
            onClick={onCloseMobile}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="dash-nav dash-nav--admin" aria-label="Admin portal sections">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = highlighted === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`dash-nav__item ${active ? 'is-active' : ''}`.trim()}
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="dash-account">
          <div className="dash-account__divider" aria-hidden="true" />

          <div className="dash-account__user">
            <span className="dash-account__avatar" aria-hidden="true">
              {initialsOf(session.name)}
            </span>
            <span className="dash-account__meta">
              <span className="dash-account__name">{session.name}</span>
              <span className="dash-account__role">
                {session.role === 'admin' ? 'Administrator account' : 'Resident account'}
              </span>
            </span>
          </div>

          <button
            type="button"
            className={`dash-account__link ${activeView === 'settings' ? 'is-active' : ''}`.trim()}
            aria-current={activeView === 'settings' ? 'page' : undefined}
            onClick={() => onNavigate('settings')}
          >
            <Settings size={18} strokeWidth={1.6} aria-hidden="true" />
            <span>General Settings</span>
          </button>

          <button type="button" className="dash-account__link" onClick={onSignOut}>
            <LogOut size={18} strokeWidth={1.6} aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
