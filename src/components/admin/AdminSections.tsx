import type { ReactNode } from 'react';
import {
  adStatusTone,
  type AdSubmissionStatus,
  type AdminActivityItem,
  type AdminAdSubmission,
  type AdminConcern,
  type AdminConcernStatus,
  type AdminDocumentRequest,
  type AdminDocumentStatus,
  type AdminForumPost,
  type AdminForumStatus,
  type AdminPaymentRecord,
  type AdminReservationRequest,
  type AdminReservationStatus,
  type AdminResident,
  type ResidentVerificationStatus,
} from '../../data/admin';
import { formatPeso, type StatusTone } from '../../data/dashboard';
import { StatusPill } from '../dashboard/ui';
import { AdminTable, type AdminColumn } from './AdminTable';

/* --------------------------------------------------------------------------
   Shared bits
   -------------------------------------------------------------------------- */

function AdminPageHead({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <header className="adm-pagehead">
      <div className="adm-pagehead__text">
        <h1 className="adm-pagehead__title">{title}</h1>
        <p className="adm-pagehead__sub">{subtitle}</p>
      </div>
      {action ? <div className="adm-pagehead__action">{action}</div> : null}
    </header>
  );
}

type ChipOption<T extends string> = { id: T; label: string; count: number };

function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: ChipOption<T>[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="adm-chips" role="group" aria-label={label}>
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            className={`adm-chip ${active ? 'is-active' : ''}`.trim()}
            aria-pressed={active}
            onClick={() => onChange(option.id)}
          >
            {option.label} · {option.count}
          </button>
        );
      })}
    </div>
  );
}

function countBy<T, K extends string>(items: T[], pick: (item: T) => K, keys: K[]): Record<K, number> {
  const counts = Object.fromEntries(keys.map((key) => [key, 0])) as Record<K, number>;
  items.forEach((item) => {
    counts[pick(item)] += 1;
  });
  return counts;
}

/* --------------------------------------------------------------------------
   Advertisements (sub-page of Overview)
   -------------------------------------------------------------------------- */

export type AdFilter = 'all' | AdSubmissionStatus;

const AD_STATUSES: AdSubmissionStatus[] = [
  'Pending review',
  'Updated details received',
  'Published',
  'Changes requested',
];

type AdminAdsViewProps = {
  ads: AdminAdSubmission[];
  filter: AdFilter;
  onFilterChange: (filter: AdFilter) => void;
  onBack: () => void;
  onReview: (ad: AdminAdSubmission) => void;
};

export function AdminAdsView({ ads, filter, onFilterChange, onBack, onReview }: AdminAdsViewProps) {
  const counts = countBy(ads, (ad) => ad.status, AD_STATUSES);
  const visible = filter === 'all' ? ads : ads.filter((ad) => ad.status === filter);

  return (
    <div className="dash-view adm-view">
      <button type="button" className="adm-back" onClick={onBack}>
        ← Back to overview
      </button>

      <AdminPageHead
        title="Resident advertisements"
        subtitle="Review submissions, updated details, and published advertisements from residents."
      />

      <FilterChips
        label="Filter advertisements by status"
        value={filter}
        onChange={onFilterChange}
        options={[
          { id: 'all', label: 'All', count: ads.length },
          ...AD_STATUSES.map((status) => ({ id: status, label: status, count: counts[status] })),
        ]}
      />

      <AdminTable
        label="Resident advertisements"
        columns={[
          { label: 'Business' },
          { label: 'Submitted by' },
          { label: 'Date submitted' },
          { label: 'Status' },
        ]}
        actionsWidth="48px"
        emptyText="No advertisements match this view yet."
        rows={visible.map((ad) => ({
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
              onClick={() => onReview(ad)}
            >
              <span className="dash-table__dot" aria-hidden="true" />
              <span className="dash-table__dot" aria-hidden="true" />
              <span className="dash-table__dot" aria-hidden="true" />
            </button>
          ),
        }))}
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Administrative activity (sub-page of Overview)
   -------------------------------------------------------------------------- */

type AdminActivityViewProps = {
  items: AdminActivityItem[];
  onBack: () => void;
};

export function AdminActivityView({ items, onBack }: AdminActivityViewProps) {
  return (
    <div className="dash-view adm-view">
      <button type="button" className="adm-back" onClick={onBack}>
        ← Back to overview
      </button>

      <AdminPageHead
        title="Administrative activity"
        subtitle="Every review, assignment, and decision recorded by the HOA office."
      />

      <AdminTable
        label="Administrative activity"
        columns={[
          { label: 'Activity' },
          { label: 'Reference' },
          { label: 'Updated' },
          { label: 'Status' },
        ]}
        actionsWidth="48px"
        emptyText="No administrative activity yet."
        rows={items.map((item) => ({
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
    </div>
  );
}

/* --------------------------------------------------------------------------
   Residents
   -------------------------------------------------------------------------- */

export type ResidentFilter = 'all' | ResidentVerificationStatus;

const RESIDENT_STATUSES: ResidentVerificationStatus[] = ['Verified', 'Pending verification'];

type AdminResidentsViewProps = {
  residents: AdminResident[];
  filter: ResidentFilter;
  onFilterChange: (filter: ResidentFilter) => void;
  onVerify: (resident: AdminResident) => void;
};

export function AdminResidentsView({
  residents,
  filter,
  onFilterChange,
  onVerify,
}: AdminResidentsViewProps) {
  const counts = countBy(residents, (resident) => resident.status, RESIDENT_STATUSES);
  const visible =
    filter === 'all' ? residents : residents.filter((resident) => resident.status === filter);

  return (
    <div className="dash-view adm-view">
      <AdminPageHead
        title="Residents"
        subtitle="Verify new residents and keep the community directory up to date."
      />

      <FilterChips
        label="Filter residents by verification status"
        value={filter}
        onChange={onFilterChange}
        options={[
          { id: 'all', label: 'All', count: residents.length },
          ...RESIDENT_STATUSES.map((status) => ({ id: status, label: status, count: counts[status] })),
        ]}
      />

      <AdminTable
        label="Resident directory"
        columns={[
          { label: 'Resident', width: 'minmax(0, 1.2fr)' },
          { label: 'Block & lot' },
          { label: 'Email', width: 'minmax(0, 1.3fr)' },
          { label: 'Status', width: 'minmax(0, 1.1fr)' },
        ]}
        actionsWidth="120px"
        actionsAlign="start"
        emptyText="No residents match this view yet."
        rows={visible.map((resident) => ({
          id: resident.id,
          cells: [
            resident.name,
            `${resident.block} · ${resident.lot}`,
            resident.email,
            <StatusPill key="status" tone={resident.status === 'Verified' ? 'green' : 'amber'}>
              {resident.status}
            </StatusPill>,
          ],
          action:
            resident.status === 'Pending verification' ? (
              <button
                type="button"
                className="adm-rowbtn"
                aria-label={`Verify ${resident.name}`}
                onClick={() => onVerify(resident)}
              >
                Verify
              </button>
            ) : undefined,
        }))}
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Reservations
   -------------------------------------------------------------------------- */

export type AdminReservationFilter = 'all' | AdminReservationStatus;

const RESERVATION_STATUSES: AdminReservationStatus[] = ['Pending', 'Approved', 'Declined'];

export function adminReservationTone(status: AdminReservationStatus): StatusTone {
  if (status === 'Approved') return 'green';
  if (status === 'Declined') return 'red';
  return 'amber';
}

type AdminReservationsViewProps = {
  reservations: AdminReservationRequest[];
  filter: AdminReservationFilter;
  onFilterChange: (filter: AdminReservationFilter) => void;
  onDecide: (reservation: AdminReservationRequest, decision: 'Approved' | 'Declined') => void;
};

export function AdminReservationsView({
  reservations,
  filter,
  onFilterChange,
  onDecide,
}: AdminReservationsViewProps) {
  const counts = countBy(reservations, (reservation) => reservation.status, RESERVATION_STATUSES);
  const visible =
    filter === 'all'
      ? reservations
      : reservations.filter((reservation) => reservation.status === filter);

  return (
    <div className="dash-view adm-view">
      <AdminPageHead
        title="Reservations"
        subtitle="Approve or decline facility booking requests from residents."
      />

      <FilterChips
        label="Filter reservations by status"
        value={filter}
        onChange={onFilterChange}
        options={[
          { id: 'all', label: 'All', count: reservations.length },
          ...RESERVATION_STATUSES.map((status) => ({
            id: status,
            label: status,
            count: counts[status],
          })),
        ]}
      />

      <AdminTable
        label="Facility reservations"
        columns={[
          { label: 'Facility', width: 'minmax(0, 1.1fr)' },
          { label: 'Resident', width: 'minmax(0, 1.1fr)' },
          { label: 'Date & time', width: 'minmax(0, 1.6fr)' },
          { label: 'Status', width: 'minmax(0, 0.9fr)' },
        ]}
        actionsWidth="176px"
        actionsAlign="start"
        emptyText="No reservations match this view yet."
        rows={visible.map((reservation) => ({
          id: reservation.id,
          cells: [
            reservation.facility,
            reservation.resident,
            `${reservation.date} · ${reservation.time}`,
            <StatusPill key="status" tone={adminReservationTone(reservation.status)}>
              {reservation.status}
            </StatusPill>,
          ],
          action:
            reservation.status === 'Pending' ? (
              <span className="adm-rowbtns">
                <button
                  type="button"
                  className="adm-rowbtn"
                  aria-label={`Approve reservation ${reservation.reference}`}
                  onClick={() => onDecide(reservation, 'Approved')}
                >
                  Approve
                </button>
                <button
                  type="button"
                  className="adm-rowbtn adm-rowbtn--danger"
                  aria-label={`Decline reservation ${reservation.reference}`}
                  onClick={() => onDecide(reservation, 'Declined')}
                >
                  Decline
                </button>
              </span>
            ) : undefined,
        }))}
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Payment records
   -------------------------------------------------------------------------- */

type AdminPaymentsViewProps = {
  payments: AdminPaymentRecord[];
};

export function AdminPaymentsView({ payments }: AdminPaymentsViewProps) {
  const columns: AdminColumn[] = [
    { label: 'Reference', width: 'minmax(0, 1fr)' },
    { label: 'Resident', width: 'minmax(0, 1.3fr)' },
    { label: 'Amount', width: 'minmax(0, 1fr)' },
    { label: 'Date', width: 'minmax(0, 1fr)' },
    { label: 'Status', width: 'minmax(0, 0.8fr)' },
  ];

  return (
    <div className="dash-view adm-view">
      <AdminPageHead
        title="Payment records"
        subtitle="Track dues and payments posted by residents."
      />

      <AdminTable
        label="Payment records"
        columns={columns}
        emptyText="No payments have been recorded yet."
        rows={payments.map((payment) => ({
          id: payment.id,
          cells: [
            payment.reference,
            payment.resident,
            formatPeso(payment.amount),
            payment.date,
            <StatusPill key="status" tone={payment.status === 'Paid' ? 'green' : 'amber'}>
              {payment.status}
            </StatusPill>,
          ],
        }))}
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Document requests
   -------------------------------------------------------------------------- */

export type AdminDocumentFilter = 'all' | AdminDocumentStatus;

const DOCUMENT_STATUSES: AdminDocumentStatus[] = ['In review', 'Ready for pickup', 'Completed'];

function documentTone(status: AdminDocumentStatus): StatusTone {
  if (status === 'Completed') return 'green';
  if (status === 'Ready for pickup') return 'blue';
  return 'amber';
}

type AdminDocumentsViewProps = {
  documents: AdminDocumentRequest[];
  filter: AdminDocumentFilter;
  onFilterChange: (filter: AdminDocumentFilter) => void;
  onAdvance: (document: AdminDocumentRequest) => void;
};

export function AdminDocumentsView({
  documents,
  filter,
  onFilterChange,
  onAdvance,
}: AdminDocumentsViewProps) {
  const counts = countBy(documents, (document) => document.status, DOCUMENT_STATUSES);
  const visible =
    filter === 'all' ? documents : documents.filter((document) => document.status === filter);

  return (
    <div className="dash-view adm-view">
      <AdminPageHead
        title="Document requests"
        subtitle="Process certificate and record requests from residents."
      />

      <FilterChips
        label="Filter document requests by status"
        value={filter}
        onChange={onFilterChange}
        options={[
          { id: 'all', label: 'All', count: documents.length },
          ...DOCUMENT_STATUSES.map((status) => ({
            id: status,
            label: status,
            count: counts[status],
          })),
        ]}
      />

      <AdminTable
        label="Document requests"
        columns={[
          { label: 'Document', width: 'minmax(0, 1.5fr)' },
          { label: 'Resident', width: 'minmax(0, 1.2fr)' },
          { label: 'Requested', width: 'minmax(0, 1fr)' },
          { label: 'Status', width: 'minmax(0, 1.1fr)' },
        ]}
        actionsWidth="164px"
        actionsAlign="start"
        emptyText="No document requests match this view yet."
        rows={visible.map((document) => ({
          id: document.id,
          cells: [
            document.document,
            document.resident,
            document.date,
            <StatusPill key="status" tone={documentTone(document.status)}>
              {document.status}
            </StatusPill>,
          ],
          action:
            document.status === 'In review' ? (
              <button
                type="button"
                className="adm-rowbtn"
                aria-label={`Mark ${document.document} for ${document.resident} ready for pickup`}
                onClick={() => onAdvance(document)}
              >
                Mark ready
              </button>
            ) : document.status === 'Ready for pickup' ? (
              <button
                type="button"
                className="adm-rowbtn"
                aria-label={`Mark ${document.document} for ${document.resident} completed`}
                onClick={() => onAdvance(document)}
              >
                Mark completed
              </button>
            ) : undefined,
        }))}
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Concerns
   -------------------------------------------------------------------------- */

export type AdminConcernFilter = 'all' | AdminConcernStatus;

const CONCERN_STATUSES: AdminConcernStatus[] = ['Open', 'In progress', 'Resolved'];

function concernTone(status: AdminConcernStatus): StatusTone {
  if (status === 'Resolved') return 'green';
  if (status === 'In progress') return 'amber';
  return 'blue';
}

type AdminConcernsViewProps = {
  concerns: AdminConcern[];
  filter: AdminConcernFilter;
  onFilterChange: (filter: AdminConcernFilter) => void;
  onAdvance: (concern: AdminConcern) => void;
};

export function AdminConcernsView({
  concerns,
  filter,
  onFilterChange,
  onAdvance,
}: AdminConcernsViewProps) {
  const counts = countBy(concerns, (concern) => concern.status, CONCERN_STATUSES);
  const visible =
    filter === 'all' ? concerns : concerns.filter((concern) => concern.status === filter);

  return (
    <div className="dash-view adm-view">
      <AdminPageHead
        title="Concerns"
        subtitle="Assign and resolve community concerns reported by residents."
      />

      <FilterChips
        label="Filter concerns by status"
        value={filter}
        onChange={onFilterChange}
        options={[
          { id: 'all', label: 'All', count: concerns.length },
          ...CONCERN_STATUSES.map((status) => ({
            id: status,
            label: status,
            count: counts[status],
          })),
        ]}
      />

      <AdminTable
        label="Community concerns"
        columns={[
          { label: 'Concern', width: 'minmax(0, 2.1fr)' },
          { label: 'Resident', width: 'minmax(0, 1.2fr)' },
          { label: 'Logged', width: 'minmax(0, 1fr)' },
          { label: 'Status', width: 'minmax(0, 1fr)' },
        ]}
        actionsWidth="112px"
        actionsAlign="start"
        emptyText="No concerns match this view yet."
        rows={visible.map((concern) => ({
          id: concern.id,
          cells: [
            `${concern.subject} · ${concern.category}`,
            concern.resident,
            concern.date,
            <StatusPill key="status" tone={concernTone(concern.status)}>
              {concern.status}
            </StatusPill>,
          ],
          action:
            concern.status === 'Open' ? (
              <button
                type="button"
                className="adm-rowbtn"
                aria-label={`Assign concern ${concern.reference}`}
                onClick={() => onAdvance(concern)}
              >
                Assign
              </button>
            ) : concern.status === 'In progress' ? (
              <button
                type="button"
                className="adm-rowbtn"
                aria-label={`Resolve concern ${concern.reference}`}
                onClick={() => onAdvance(concern)}
              >
                Resolve
              </button>
            ) : undefined,
        }))}
      />
    </div>
  );
}

/* --------------------------------------------------------------------------
   Community forum
   -------------------------------------------------------------------------- */

export type AdminForumFilter = 'all' | AdminForumStatus;

const FORUM_STATUSES: AdminForumStatus[] = ['Published', 'Flagged', 'Hidden'];

function forumTone(status: AdminForumStatus): StatusTone {
  if (status === 'Published') return 'green';
  if (status === 'Hidden') return 'red';
  return 'amber';
}

type AdminForumViewProps = {
  posts: AdminForumPost[];
  filter: AdminForumFilter;
  onFilterChange: (filter: AdminForumFilter) => void;
  onToggle: (post: AdminForumPost) => void;
};

export function AdminForumView({ posts, filter, onFilterChange, onToggle }: AdminForumViewProps) {
  const counts = countBy(posts, (post) => post.status, FORUM_STATUSES);
  const visible = filter === 'all' ? posts : posts.filter((post) => post.status === filter);

  return (
    <div className="dash-view adm-view">
      <AdminPageHead
        title="Community forum"
        subtitle="Keep an eye on resident discussions and hide posts that break community rules."
      />

      <FilterChips
        label="Filter discussions by status"
        value={filter}
        onChange={onFilterChange}
        options={[
          { id: 'all', label: 'All', count: posts.length },
          ...FORUM_STATUSES.map((status) => ({
            id: status,
            label: status,
            count: counts[status],
          })),
        ]}
      />

      <AdminTable
        label="Community forum discussions"
        columns={[
          { label: 'Discussion', width: 'minmax(0, 2fr)' },
          { label: 'Author', width: 'minmax(0, 1.1fr)' },
          { label: 'Replies', width: 'minmax(0, 0.6fr)' },
          { label: 'Posted', width: 'minmax(0, 1fr)' },
          { label: 'Status', width: 'minmax(0, 0.9fr)' },
        ]}
        actionsWidth="96px"
        actionsAlign="start"
        emptyText="No discussions match this view yet."
        rows={visible.map((post) => ({
          id: post.id,
          cells: [
            post.title,
            post.author,
            post.replies,
            post.date,
            <StatusPill key="status" tone={forumTone(post.status)}>
              {post.status}
            </StatusPill>,
          ],
          action: (
            <button
              type="button"
              className={`adm-rowbtn ${post.status === 'Hidden' ? '' : 'adm-rowbtn--danger'}`.trim()}
              aria-label={`${post.status === 'Hidden' ? 'Restore' : 'Hide'} discussion ${post.title}`}
              onClick={() => onToggle(post)}
            >
              {post.status === 'Hidden' ? 'Restore' : 'Hide'}
            </button>
          ),
        }))}
      />
    </div>
  );
}
