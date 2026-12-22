import { useId, useState, type FormEvent } from 'react';
import {
  ChevronDown,
  Clock3,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Pin,
  ThumbsUp,
} from 'lucide-react';
import { CONTACT } from '../../data/content';
import {
  HELP_FAQS,
  UPDATE_CHANNELS,
  maskMobile,
  type ActivityItem,
  type ForumPost,
  type ResidentNotification,
  type UpdateChannel,
} from '../../data/dashboard';
import type { DemoSession } from '../../types';
import { ActivityTable, ViewHeader } from './ui';

/* --------------------------------------------------------------------------
   Community forum
   -------------------------------------------------------------------------- */

type ForumViewProps = {
  posts: ForumPost[];
  onAddPost: (title: string, body: string) => void;
  onToggleLike: (id: string) => void;
};

type PostErrors = {
  title?: string;
  body?: string;
};

export function ForumView({ posts, onAddPost, onToggleLike }: ForumViewProps) {
  const fieldId = useId();
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [errors, setErrors] = useState<PostErrors>({});

  const closeComposer = () => {
    setComposerOpen(false);
    setTitle('');
    setBody('');
    setErrors({});
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: PostErrors = {};
    if (!title.trim()) nextErrors.title = 'Give your discussion a short title.';
    if (body.trim().length < 10) nextErrors.body = 'Add a little more detail (at least 10 characters).';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onAddPost(title.trim(), body.trim());
    closeComposer();
  };

  return (
    <div className="dash-view">
      <ViewHeader
        title="Community forum"
        subtitle="Meet neighbors, share updates, and plan community activities together."
        action={
          <button
            type="button"
            className={`dash-btn dash-btn--sm ${composerOpen ? 'dash-btn--white' : 'dash-btn--yellow'}`.trim()}
            aria-expanded={composerOpen}
            aria-controls={`${fieldId}-composer`}
            onClick={() => (composerOpen ? closeComposer() : setComposerOpen(true))}
          >
            {composerOpen ? 'Close composer' : 'Start a discussion'}
          </button>
        }
      />

      {composerOpen && (
        <section id={`${fieldId}-composer`} className="dash-card" aria-labelledby={`${fieldId}-composer-title`}>
          <div className="dash-card__head">
            <h2 id={`${fieldId}-composer-title`} className="dash-card__title">
              Start a discussion
            </h2>
            <p className="dash-card__sub">
              Posts are visible to verified residents. Keep them friendly and relevant to the
              community.
            </p>
          </div>

          <form className="dash-form" onSubmit={handleSubmit} noValidate>
            <div className={`dash-field dash-field--full ${errors.title ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`${fieldId}-post-title`} className="dash-field__label">
                Title
              </label>
              <input
                id={`${fieldId}-post-title`}
                className="dash-input"
                type="text"
                maxLength={90}
                placeholder="e.g. Carpool to Makati on weekday mornings"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  if (errors.title) setErrors((previous) => ({ ...previous, title: undefined }));
                }}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? `${fieldId}-post-title-error` : undefined}
              />
              {errors.title && (
                <p id={`${fieldId}-post-title-error`} className="dash-field__error" role="alert">
                  {errors.title}
                </p>
              )}
            </div>

            <div className={`dash-field dash-field--full ${errors.body ? 'has-error' : ''}`.trim()}>
              <div className="dash-field__labelrow">
                <label htmlFor={`${fieldId}-post-body`} className="dash-field__label">
                  Message
                </label>
                <span className="dash-field__count">{body.length}/500</span>
              </div>
              <textarea
                id={`${fieldId}-post-body`}
                className="dash-textarea"
                maxLength={500}
                placeholder="Share the details with your neighbors."
                value={body}
                onChange={(event) => {
                  setBody(event.target.value);
                  if (errors.body) setErrors((previous) => ({ ...previous, body: undefined }));
                }}
                aria-invalid={Boolean(errors.body)}
                aria-describedby={errors.body ? `${fieldId}-post-body-error` : undefined}
              />
              {errors.body && (
                <p id={`${fieldId}-post-body-error`} className="dash-field__error" role="alert">
                  {errors.body}
                </p>
              )}
            </div>

            <div className="dash-form__actions">
              <button type="button" className="dash-btn dash-btn--white dash-btn--sm" onClick={closeComposer}>
                Cancel
              </button>
              <button type="submit" className="dash-btn dash-btn--yellow dash-btn--sm">
                Post discussion
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="dash-card" aria-label="Community discussions">
        <ul className="dash-post-list">
          {posts.map((post) => (
            <li key={post.id} className="dash-post">
              <div className="dash-post__head">
                <span className="dash-post__avatar" aria-hidden="true">
                  {post.initials}
                </span>
                <div className="dash-post__byline">
                  <span className="dash-post__author">{post.author}</span>
                  <span className="dash-post__time">{post.time}</span>
                </div>
                {post.pinned && (
                  <span className="dash-post__pin">
                    <Pin size={12} aria-hidden="true" />
                    Pinned
                  </span>
                )}
              </div>
              <h2 className="dash-post__title">{post.title}</h2>
              <p className="dash-post__body">{post.body}</p>
              <div className="dash-post__actions">
                <button
                  type="button"
                  className={`dash-chipbtn ${post.liked ? 'is-active' : ''}`.trim()}
                  aria-pressed={Boolean(post.liked)}
                  aria-label={`${post.liked ? 'Unlike' : 'Like'} ${post.title}`}
                  onClick={() => onToggleLike(post.id)}
                >
                  <ThumbsUp size={14} aria-hidden="true" />
                  {post.likes}
                </button>
                <span className="dash-chipbtn dash-chipbtn--static">
                  <MessageSquare size={14} aria-hidden="true" />
                  {post.replies} {post.replies === 1 ? 'reply' : 'replies'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Notifications
   -------------------------------------------------------------------------- */

type NotificationsViewProps = {
  notifications: ResidentNotification[];
  onToggleRead: (id: string) => void;
  onMarkAllRead: () => void;
};

export function NotificationsView({
  notifications,
  onToggleRead,
  onMarkAllRead,
}: NotificationsViewProps) {
  const unread = notifications.filter((notification) => !notification.read).length;

  return (
    <div className="dash-view">
      <ViewHeader
        title="Notifications"
        subtitle="Community advisories, billing reminders, and updates on your requests."
        action={
          <button
            type="button"
            className="dash-btn dash-btn--white dash-btn--sm"
            disabled={unread === 0}
            onClick={onMarkAllRead}
          >
            Mark all as read
          </button>
        }
      />

      <section className="dash-card" aria-label="Updates">
        <div className="dash-card__head dash-card__head--row">
          <h2 className="dash-card__title">Your updates</h2>
          <span className="dash-card__count">
            {unread > 0 ? `${unread} unread` : 'All caught up'}
          </span>
        </div>

        <ul className="dash-notice-list">
          {notifications.map((notification) => (
            <li key={notification.id}>
              <button
                type="button"
                className={`dash-notice ${notification.read ? 'is-read' : 'is-unread'}`.trim()}
                disabled={notification.read}
                onClick={() => onToggleRead(notification.id)}
              >
                <span className="dash-notice__dot" aria-hidden="true" />
                <span className="dash-notice__content">
                  <span className="dash-notice__top">
                    <span className="dash-notice__title">
                      <span className="dash-sr-only">
                        {notification.read ? 'Read: ' : 'Unread: '}
                      </span>
                      {notification.title}
                    </span>
                    <span className="dash-notice__time">{notification.time}</span>
                  </span>
                  <span className="dash-notice__body">{notification.body}</span>
                  <span className="dash-notice__category">{notification.category}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {unread > 0 && (
          <p className="dash-card__note">Select an unread update to mark it as read.</p>
        )}
      </section>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Help & FAQs
   -------------------------------------------------------------------------- */

export function HelpView() {
  return (
    <div className="dash-view">
      <ViewHeader
        title="Help & FAQs"
        subtitle="Answers to common questions about living in Severina Diamond Homes."
      />

      <div className="dash-help-grid">
        <section className="dash-card" aria-labelledby="dash-faq-title">
          <h2 id="dash-faq-title" className="dash-card__title">
            Frequently asked questions
          </h2>
          <div className="dash-faq-list">
            {HELP_FAQS.map((faq) => (
              <details key={faq.question} className="dash-faq">
                <summary>
                  <span>{faq.question}</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="dash-card dash-contact" aria-labelledby="dash-contact-title">
          <h2 id="dash-contact-title" className="dash-card__title">
            Contact the HOA office
          </h2>
          <p className="dash-card__sub">
            Our team can help with dues, documents, reservations, and resident concerns.
          </p>

          <ul className="dash-contact__list">
            <li>
              <Phone size={18} aria-hidden="true" />
              <div>
                <span className="dash-contact__label">Phone</span>
                {CONTACT.phones.map((phone) => (
                  <a key={phone.href + phone.display} href={phone.href} className="dash-contact__link">
                    {phone.label === 'Security' ? 'Security' : 'HOA Office'} · {phone.display}
                  </a>
                ))}
              </div>
            </li>
            <li>
              <Mail size={18} aria-hidden="true" />
              <div>
                <span className="dash-contact__label">Email</span>
                <a href={`mailto:${CONTACT.email}`} className="dash-contact__link">
                  {CONTACT.email}
                </a>
              </div>
            </li>
            <li>
              <MapPin size={18} aria-hidden="true" />
              <div>
                <span className="dash-contact__label">Office</span>
                <p className="dash-contact__text">{CONTACT.address}</p>
              </div>
            </li>
            <li>
              <Clock3 size={18} aria-hidden="true" />
              <div>
                <span className="dash-contact__label">Office hours</span>
                <p className="dash-contact__text">{CONTACT.officeHours.join(' · ')}</p>
              </div>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   General settings — Account Details, Change Password, Manage E-mail and SMS
   -------------------------------------------------------------------------- */

type SettingsViewProps = {
  session: DemoSession;
  onUpdateProfile: (session: DemoSession) => void;
  onToast: (message: string) => void;
};

type SettingsPanel = 'details' | 'password' | 'contact';

type ProfileErrors = {
  name?: string;
  email?: string;
};

type PasswordErrors = {
  current?: string;
  next?: string;
  confirm?: string;
};

type ContactErrors = {
  email?: string;
  mobile?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SettingsView({ session, onUpdateProfile, onToast }: SettingsViewProps) {
  const fieldId = useId();
  const [panel, setPanel] = useState<SettingsPanel>('details');

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(session.name);
  const [email, setEmail] = useState(session.email);
  const [mobile, setMobile] = useState('+63 917 555 0134');
  const [twoFactor, setTwoFactor] = useState(true);
  const [profileErrors, setProfileErrors] = useState<ProfileErrors>({});

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordErrors, setPasswordErrors] = useState<PasswordErrors>({});

  const [contactEmail, setContactEmail] = useState(session.email);
  const [contactMobile, setContactMobile] = useState('+63 917 555 0134');
  const [channel, setChannel] = useState<UpdateChannel>('SMS only');
  const [contactErrors, setContactErrors] = useState<ContactErrors>({});

  const startEditing = () => {
    setName(session.name);
    setEmail(session.email);
    setProfileErrors({});
    setEditing(true);
  };

  const cancelEditing = () => {
    setName(session.name);
    setEmail(session.email);
    setProfileErrors({});
    setEditing(false);
  };

  const handleSaveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ProfileErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) nextErrors.name = 'Enter your full name.';
    if (!trimmedEmail) {
      nextErrors.email = 'Enter your email address.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address, like name@example.com.';
    }

    setProfileErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onUpdateProfile({ ...session, name: trimmedName, email: trimmedEmail });
    setName(trimmedName);
    setEmail(trimmedEmail);
    setEditing(false);
    onToast('Profile updated for this preview.');
  };

  const handleToggleTwoFactor = () => {
    const next = !twoFactor;
    setTwoFactor(next);
    onToast(
      next
        ? 'Two-factor authentication enabled for this preview.'
        : 'Two-factor authentication disabled for this preview.',
    );
  };

  const openPasswordPanel = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordErrors({});
    setPanel('password');
  };

  const openContactPanel = () => {
    setContactEmail(email);
    setContactMobile(mobile);
    setContactErrors({});
    setPanel('contact');
  };

  const closePanel = () => {
    setPasswordErrors({});
    setContactErrors({});
    setPanel('details');
  };

  const handleSavePassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: PasswordErrors = {};

    if (!currentPassword) {
      nextErrors.current = 'Enter your current password.';
    }
    if (!newPassword) {
      nextErrors.next = 'Enter a new password.';
    } else if (newPassword.length < 8 || !/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
      nextErrors.next = 'Use at least 8 characters with a letter and a number.';
    } else if (newPassword === currentPassword) {
      nextErrors.next = 'Choose a password different from your current one.';
    }
    if (!confirmPassword) {
      nextErrors.confirm = 'Re-enter your new password.';
    } else if (confirmPassword !== newPassword) {
      nextErrors.confirm = 'Passwords do not match.';
    }

    setPasswordErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPanel('details');
    onToast('Password updated for this preview.');
  };

  const handleSaveContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};
    const trimmedEmail = contactEmail.trim();

    if (!trimmedEmail) {
      nextErrors.email = 'Enter your e-mail address.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid e-mail address, like name@example.com.';
    }
    if (contactMobile.replace(/\D/g, '').length < 10) {
      nextErrors.mobile = 'Enter a complete mobile number, like +63 917 555 0134.';
    }

    setContactErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setEmail(trimmedEmail);
    setMobile(contactMobile.trim());
    onUpdateProfile({ ...session, email: trimmedEmail });
    setPanel('details');
    onToast('E-mail and SMS preferences saved for this preview.');
  };

  return (
    <div className="dash-view">
      <header className="dash-settings__head">
        <h1 className="dash-settings__title">General Settings</h1>
      </header>

      {panel === 'details' ? (
        <form
          className={`dash-settings__card ${editing ? 'is-editing' : ''}`.trim()}
          onSubmit={handleSaveProfile}
          noValidate
        >
          <h2 className="dash-settings__card-title">Account Details</h2>

          <div className="dash-settings__fields">
            <div className={`dash-field dash-settings__field ${profileErrors.name ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`${fieldId}-name`} className="dash-settings__label">
                Name
              </label>
              <input
                id={`${fieldId}-name`}
                className="dash-settings__input"
                type="text"
                autoComplete="name"
                value={name}
                readOnly={!editing}
                onChange={(event) => {
                  setName(event.target.value);
                  if (profileErrors.name) {
                    setProfileErrors((previous) => ({ ...previous, name: undefined }));
                  }
                }}
                aria-invalid={Boolean(profileErrors.name)}
                aria-describedby={profileErrors.name ? `${fieldId}-name-error` : undefined}
              />
              {profileErrors.name && (
                <p id={`${fieldId}-name-error`} className="dash-field__error" role="alert">
                  {profileErrors.name}
                </p>
              )}
            </div>

            <div className={`dash-field dash-settings__field ${profileErrors.email ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`${fieldId}-email`} className="dash-settings__label">
                Email
              </label>
              <input
                id={`${fieldId}-email`}
                className="dash-settings__input"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                readOnly={!editing}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (profileErrors.email) {
                    setProfileErrors((previous) => ({ ...previous, email: undefined }));
                  }
                }}
                aria-invalid={Boolean(profileErrors.email)}
                aria-describedby={profileErrors.email ? `${fieldId}-email-error` : undefined}
              />
              {profileErrors.email && (
                <p id={`${fieldId}-email-error`} className="dash-field__error" role="alert">
                  {profileErrors.email}
                </p>
              )}
            </div>

            <div className="dash-field dash-settings__field">
              <label htmlFor={`${fieldId}-mobile`} className="dash-settings__label">
                Mobile Number
              </label>
              <input
                id={`${fieldId}-mobile`}
                className="dash-settings__input"
                type="text"
                readOnly
                value={maskMobile(mobile)}
              />
            </div>

            <div className="dash-settings__field">
              <span id={`${fieldId}-twofa-label`} className="dash-settings__label">
                Two-Factor Authentication
              </span>
              <div
                className="dash-settings__twofa"
                role="group"
                aria-labelledby={`${fieldId}-twofa-label`}
              >
                <span className="dash-settings__input dash-settings__input--status" aria-live="polite">
                  {twoFactor ? 'Enabled' : 'Disabled'}
                </span>
                <button
                  type="button"
                  className="dash-settings__twofa-btn"
                  onClick={handleToggleTwoFactor}
                >
                  {twoFactor ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>

            <div className={`dash-settings__actions ${editing ? 'dash-settings__actions--two' : ''}`.trim()}>
              {editing ? (
                <>
                  <button type="submit" className="dash-settings__action dash-settings__action--primary">
                    Save changes
                  </button>
                  <button type="button" className="dash-settings__action" onClick={cancelEditing}>
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="dash-settings__action dash-settings__action--primary"
                    onClick={startEditing}
                  >
                    Edit profile
                  </button>
                  <button type="button" className="dash-settings__action" onClick={openPasswordPanel}>
                    Change Password
                  </button>
                  <button type="button" className="dash-settings__action" onClick={openContactPanel}>
                    Manage E-mail and SMS
                  </button>
                </>
              )}
            </div>
          </div>
        </form>
      ) : panel === 'password' ? (
        <form
          className="dash-settings__card dash-settings__card--panel"
          onSubmit={handleSavePassword}
          noValidate
        >
          <h2 className="dash-settings__card-title">Change Password</h2>

          <div className="dash-settings__fields">
            <div className={`dash-field dash-settings__field ${passwordErrors.current ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`${fieldId}-current`} className="dash-settings__label">
                Current password
              </label>
              <input
                id={`${fieldId}-current`}
                className="dash-settings__input"
                type="password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(event) => {
                  setCurrentPassword(event.target.value);
                  if (passwordErrors.current) {
                    setPasswordErrors((previous) => ({ ...previous, current: undefined }));
                  }
                }}
                aria-invalid={Boolean(passwordErrors.current)}
                aria-describedby={passwordErrors.current ? `${fieldId}-current-error` : undefined}
              />
              {passwordErrors.current && (
                <p id={`${fieldId}-current-error`} className="dash-field__error" role="alert">
                  {passwordErrors.current}
                </p>
              )}
            </div>

            <div className={`dash-field dash-settings__field ${passwordErrors.next ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`${fieldId}-new`} className="dash-settings__label">
                New password
              </label>
              <input
                id={`${fieldId}-new`}
                className="dash-settings__input"
                type="password"
                autoComplete="new-password"
                value={newPassword}
                onChange={(event) => {
                  setNewPassword(event.target.value);
                  if (passwordErrors.next) {
                    setPasswordErrors((previous) => ({ ...previous, next: undefined }));
                  }
                }}
                aria-invalid={Boolean(passwordErrors.next)}
                aria-describedby={passwordErrors.next ? `${fieldId}-new-error` : undefined}
              />
              {passwordErrors.next && (
                <p id={`${fieldId}-new-error`} className="dash-field__error" role="alert">
                  {passwordErrors.next}
                </p>
              )}
            </div>

            <div className={`dash-field dash-settings__field ${passwordErrors.confirm ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`${fieldId}-confirm`} className="dash-settings__label">
                Confirm new password
              </label>
              <input
                id={`${fieldId}-confirm`}
                className="dash-settings__input"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(event.target.value);
                  if (passwordErrors.confirm) {
                    setPasswordErrors((previous) => ({ ...previous, confirm: undefined }));
                  }
                }}
                aria-invalid={Boolean(passwordErrors.confirm)}
                aria-describedby={passwordErrors.confirm ? `${fieldId}-confirm-error` : undefined}
              />
              {passwordErrors.confirm && (
                <p id={`${fieldId}-confirm-error`} className="dash-field__error" role="alert">
                  {passwordErrors.confirm}
                </p>
              )}
            </div>

            <div className="dash-settings__actions dash-settings__actions--two">
              <button type="submit" className="dash-settings__action dash-settings__action--primary">
                Save password
              </button>
              <button type="button" className="dash-settings__action" onClick={closePanel}>
                Cancel
              </button>
            </div>
          </div>
        </form>
      ) : (
        <form
          className="dash-settings__card dash-settings__card--panel"
          onSubmit={handleSaveContact}
          noValidate
        >
          <h2 className="dash-settings__card-title">Manage E-mail and SMS</h2>

          <div className="dash-settings__fields">
            <div className={`dash-field dash-settings__field ${contactErrors.email ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`${fieldId}-contact-email`} className="dash-settings__label">
                E-mail address
              </label>
              <input
                id={`${fieldId}-contact-email`}
                className="dash-settings__input"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={contactEmail}
                onChange={(event) => {
                  setContactEmail(event.target.value);
                  if (contactErrors.email) {
                    setContactErrors((previous) => ({ ...previous, email: undefined }));
                  }
                }}
                aria-invalid={Boolean(contactErrors.email)}
                aria-describedby={contactErrors.email ? `${fieldId}-contact-email-error` : undefined}
              />
              {contactErrors.email && (
                <p id={`${fieldId}-contact-email-error`} className="dash-field__error" role="alert">
                  {contactErrors.email}
                </p>
              )}
            </div>

            <div className={`dash-field dash-settings__field ${contactErrors.mobile ? 'has-error' : ''}`.trim()}>
              <label htmlFor={`${fieldId}-contact-mobile`} className="dash-settings__label">
                Mobile number
              </label>
              <input
                id={`${fieldId}-contact-mobile`}
                className="dash-settings__input"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={contactMobile}
                onChange={(event) => {
                  setContactMobile(event.target.value);
                  if (contactErrors.mobile) {
                    setContactErrors((previous) => ({ ...previous, mobile: undefined }));
                  }
                }}
                aria-invalid={Boolean(contactErrors.mobile)}
                aria-describedby={contactErrors.mobile ? `${fieldId}-contact-mobile-error` : undefined}
              />
              {contactErrors.mobile && (
                <p id={`${fieldId}-contact-mobile-error`} className="dash-field__error" role="alert">
                  {contactErrors.mobile}
                </p>
              )}
            </div>

            <div className="dash-field dash-settings__field">
              <label htmlFor={`${fieldId}-channel`} className="dash-settings__label">
                Receive updates by
              </label>
              <select
                id={`${fieldId}-channel`}
                className="dash-settings__input dash-settings__select"
                value={channel}
                onChange={(event) => setChannel(event.target.value as UpdateChannel)}
              >
                {UPDATE_CHANNELS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="dash-settings__actions dash-settings__actions--two">
              <button type="submit" className="dash-settings__action dash-settings__action--primary">
                Save preferences
              </button>
              <button type="button" className="dash-settings__action" onClick={closePanel}>
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
   All recent activity
   -------------------------------------------------------------------------- */

type ActivityViewProps = {
  items: ActivityItem[];
  onBack: () => void;
};

export function ActivityView({ items, onBack }: ActivityViewProps) {
  return (
    <div className="dash-view">
      <ViewHeader
        title="Recent activity"
        subtitle="Every payment, request, and reservation tied to your account."
        action={
          <button type="button" className="dash-section-head__link" onClick={onBack}>
            ← Back to overview
          </button>
        }
      />

      <section className="dash-card dash-card--flush" aria-label="All recent activity">
        <ActivityTable items={items} label="All recent activity" />
      </section>
    </div>
  );
}
