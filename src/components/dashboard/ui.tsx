import type { ReactNode } from 'react';
import type { ActivityItem, StatusTone } from '../../data/dashboard';

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'RS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function StatusPill({ tone, children }: { tone: StatusTone; children: ReactNode }) {
  return <span className={`dash-pill dash-pill--${tone}`}>{children}</span>;
}

type ViewHeaderProps = {
  title: string;
  subtitle: string;
  action?: ReactNode;
};

export function ViewHeader({ title, subtitle, action }: ViewHeaderProps) {
  return (
    <header className="dash-page__head">
      <div className="dash-page__heading">
        <h1 className="dash-page__title">{title}</h1>
        <p className="dash-page__sub">{subtitle}</p>
      </div>
      {action ? <div className="dash-page__action">{action}</div> : null}
    </header>
  );
}

type ActivityTableProps = {
  items: ActivityItem[];
  label?: string;
};

export function ActivityTable({ items, label = 'Recent activity' }: ActivityTableProps) {
  return (
    <div className="dash-table" role="table" aria-label={label}>
      <div className="dash-table__scroll">
        <div className="dash-table__inner">
          <div className="dash-table__head" role="row">
            <span className="dash-table__th" role="columnheader">
              Activity
            </span>
            <span className="dash-table__th" role="columnheader">
              Reference
            </span>
            <span className="dash-table__th" role="columnheader">
              Updated
            </span>
            <span className="dash-table__th" role="columnheader">
              Status
            </span>
            <span className="dash-table__th dash-table__th--actions" role="columnheader">
              <span className="dash-sr-only">Actions</span>
            </span>
          </div>

          {items.length === 0 ? (
            <div className="dash-table__row dash-table__row--empty" role="row">
              <span className="dash-table__cell" role="cell">
                No activity yet.
              </span>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="dash-table__row" role="row">
                <span className="dash-table__cell" role="cell">
                  {item.title}
                </span>
                <span className="dash-table__cell" role="cell">
                  {item.reference}
                </span>
                <span className="dash-table__cell" role="cell">
                  {item.date}
                </span>
                <span className="dash-table__cell" role="cell">
                  <StatusPill tone={item.tone}>{item.status}</StatusPill>
                </span>
                <span className="dash-table__cell dash-table__cell--actions" role="cell" aria-hidden="true" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
