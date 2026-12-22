import type { CSSProperties, ReactNode } from 'react';

export type AdminColumn = {
  label: string;
  /** CSS grid track for this column. Defaults to an even minmax(0, 1fr) track. */
  width?: string;
};

export type AdminRow = {
  id: string;
  cells: ReactNode[];
  action?: ReactNode;
  className?: string;
};

type AdminTableProps = {
  label: string;
  columns: AdminColumn[];
  rows: AdminRow[];
  emptyText?: string;
  /** Trailing actions column width, e.g. "48px" or "minmax(0, 2fr)". Omit to hide the column. */
  actionsWidth?: string;
  /** How the actions column aligns its content. Defaults to centered. */
  actionsAlign?: 'center' | 'start';
};

export function AdminTable({
  label,
  columns,
  rows,
  emptyText = 'Nothing to show here yet.',
  actionsWidth,
  actionsAlign = 'center',
}: AdminTableProps) {
  const tracks = columns.map((column) => column.width ?? 'minmax(0, 1fr)');
  if (actionsWidth) tracks.push(actionsWidth);
  const template = tracks.join(' ');
  const style = { '--adm-cols': template } as CSSProperties;

  return (
    <div
      className={`dash-table dash-table--adm ${
        actionsAlign === 'start' ? 'dash-table--adm-actions-start' : ''
      }`.trim()}
      role="table"
      aria-label={label}
    >
      <div className="dash-table__scroll">
        <div className="dash-table__inner">
          <div className="dash-table__head" role="row" style={style}>
            {columns.map((column, index) => (
              <span key={`${column.label}-${index}`} className="dash-table__th" role="columnheader">
                {column.label}
              </span>
            ))}
            {actionsWidth ? (
              <span className="dash-table__th dash-table__th--actions" role="columnheader">
                <span className="dash-sr-only">Actions</span>
              </span>
            ) : null}
          </div>

          {rows.length === 0 ? (
            <div className="dash-table__row dash-table__row--empty" role="row">
              <span className="dash-table__cell" role="cell">
                {emptyText}
              </span>
            </div>
          ) : (
            rows.map((row) => (
              <div
                key={row.id}
                className={`dash-table__row ${row.className ?? ''}`.trim()}
                role="row"
                style={style}
              >
                {row.cells.map((cell, index) => (
                  <span key={index} className="dash-table__cell" role="cell">
                    {cell}
                  </span>
                ))}
                {actionsWidth ? (
                  <span className="dash-table__cell dash-table__cell--actions" role="cell">
                    {row.action}
                  </span>
                ) : null}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
