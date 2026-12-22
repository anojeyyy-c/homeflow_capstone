import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { BUSINESS_DEFAULTS, type BusinessInput } from '../../data/dashboard';
import type { DemoSession } from '../../types';

type BusinessMode = 'submit' | 'update';

type BusinessViewProps = {
  mode: BusinessMode;
  session: DemoSession;
  submission: BusinessInput | null;
  onSubmit: (input: BusinessInput) => void;
  onCancel: () => void;
};

type BusinessErrors = {
  name?: string;
  products?: string;
  location?: string;
  email?: string;
  authorized?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function BusinessView({ mode, session, submission, onSubmit, onCancel }: BusinessViewProps) {
  const fieldId = useId();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState(submission?.name ?? BUSINESS_DEFAULTS.name);
  const [products, setProducts] = useState(submission?.products ?? BUSINESS_DEFAULTS.products);
  const [location, setLocation] = useState(submission?.location ?? BUSINESS_DEFAULTS.location);
  const [email, setEmail] = useState(submission?.email ?? session.email);
  const [contactNumber, setContactNumber] = useState(
    submission?.contactNumber ?? BUSINESS_DEFAULTS.contactNumber,
  );
  const [website, setWebsite] = useState(submission?.website ?? BUSINESS_DEFAULTS.website);
  const [hours, setHours] = useState(submission?.hours ?? BUSINESS_DEFAULTS.hours);
  const [imageName, setImageName] = useState(submission?.imageName ?? '');
  const [authorized, setAuthorized] = useState(submission?.authorized ?? false);
  const [errors, setErrors] = useState<BusinessErrors>({});
  const [imageNote, setImageNote] = useState<string | null>(null);

  const isUpdate = mode === 'update';

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const isAllowed = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isAllowed) {
      setImageNote('Choose a JPG or PNG image.');
      if (fileRef.current) fileRef.current.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setImageNote('Choose an image smaller than 5 MB.');
      if (fileRef.current) fileRef.current.value = '';
      return;
    }

    setImageNote(null);
    setImageName(file.name);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: BusinessErrors = {};
    const trimmedName = name.trim();
    const trimmedProducts = products.trim();
    const trimmedLocation = location.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) nextErrors.name = 'Enter your business name.';
    if (!trimmedProducts) nextErrors.products = 'Describe the products or services you offer.';
    if (!trimmedLocation) nextErrors.location = 'Enter the business location or service area.';
    if (!trimmedEmail) {
      nextErrors.email = 'Enter a public contact email.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid e-mail address, like name@example.com.';
    }
    if (!authorized) {
      nextErrors.authorized = 'Please authorize SDHAI to publish your business details.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      name: trimmedName,
      products: trimmedProducts,
      location: trimmedLocation,
      email: trimmedEmail,
      contactNumber: contactNumber.trim(),
      website: website.trim(),
      hours: hours.trim(),
      imageName,
      authorized,
    });
  };

  return (
    <div className="dash-view">
      <header className="dash-biz__head">
        <p className="dash-biz__crumb">RESIDENT OVERVIEW / BUSINESS ADVERTISEMENT</p>
        <h1 className="dash-biz__title">
          {isUpdate ? 'Update advertisement details' : 'Submit business advertisement'}
        </h1>
        <p className="dash-biz__sub">
          Your business details are sent only to the association administrator for advertisement
          review.
        </p>
      </header>

      <form className="dash-biz__card" onSubmit={handleSubmit} noValidate>
        <div className="dash-biz__grid">
          <div className={`dash-field ${errors.name ? 'has-error' : ''}`.trim()}>
            <label htmlFor={`${fieldId}-name`} className="dash-biz__label">
              Business name *
            </label>
            <input
              id={`${fieldId}-name`}
              className="dash-biz__input"
              type="text"
              autoComplete="organization"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) setErrors((previous) => ({ ...previous, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${fieldId}-name-error` : undefined}
            />
            {errors.name && (
              <p id={`${fieldId}-name-error`} className="dash-field__error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="dash-field">
            <label htmlFor={`${fieldId}-owner`} className="dash-biz__label">
              Resident owner
            </label>
            <input
              id={`${fieldId}-owner`}
              className="dash-biz__input dash-biz__input--locked"
              type="text"
              value={`${session.name} · verified resident`}
              readOnly
            />
          </div>

          <div className={`dash-field ${errors.products ? 'has-error' : ''}`.trim()}>
            <label htmlFor={`${fieldId}-products`} className="dash-biz__label">
              Products / services *
            </label>
            <input
              id={`${fieldId}-products`}
              className="dash-biz__input"
              type="text"
              value={products}
              onChange={(event) => {
                setProducts(event.target.value);
                if (errors.products) {
                  setErrors((previous) => ({ ...previous, products: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.products)}
              aria-describedby={errors.products ? `${fieldId}-products-error` : undefined}
            />
            {errors.products && (
              <p id={`${fieldId}-products-error`} className="dash-field__error" role="alert">
                {errors.products}
              </p>
            )}
          </div>

          <div className={`dash-field ${errors.location ? 'has-error' : ''}`.trim()}>
            <label htmlFor={`${fieldId}-location`} className="dash-biz__label">
              Business location / service area *
            </label>
            <input
              id={`${fieldId}-location`}
              className="dash-biz__input"
              type="text"
              value={location}
              onChange={(event) => {
                setLocation(event.target.value);
                if (errors.location) {
                  setErrors((previous) => ({ ...previous, location: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? `${fieldId}-location-error` : undefined}
            />
            {errors.location && (
              <p id={`${fieldId}-location-error`} className="dash-field__error" role="alert">
                {errors.location}
              </p>
            )}
          </div>

          <div className={`dash-field ${errors.email ? 'has-error' : ''}`.trim()}>
            <label htmlFor={`${fieldId}-email`} className="dash-biz__label">
              Public contact email *
            </label>
            <input
              id={`${fieldId}-email`}
              className="dash-biz__input"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setErrors((previous) => ({ ...previous, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${fieldId}-email-error` : undefined}
            />
            {errors.email && (
              <p id={`${fieldId}-email-error`} className="dash-field__error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="dash-field">
            <label htmlFor={`${fieldId}-contact`} className="dash-biz__label">
              Public contact number
            </label>
            <input
              id={`${fieldId}-contact`}
              className="dash-biz__input"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Enter the phone number you want shown in your advertisement"
              value={contactNumber}
              onChange={(event) => setContactNumber(event.target.value)}
            />
          </div>

          <div className="dash-field">
            <label htmlFor={`${fieldId}-website`} className="dash-biz__label">
              Website / social page
            </label>
            <input
              id={`${fieldId}-website`}
              className="dash-biz__input"
              type="text"
              placeholder="Add your business page link (optional)"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <div className="dash-field">
            <label htmlFor={`${fieldId}-hours`} className="dash-biz__label">
              Business hours
            </label>
            <input
              id={`${fieldId}-hours`}
              className="dash-biz__input"
              type="text"
              value={hours}
              onChange={(event) => setHours(event.target.value)}
            />
          </div>

          <div className="dash-field">
            <span id={`${fieldId}-image-label`} className="dash-biz__label">
              Advertisement image
            </span>
            <label className="dash-biz__upload">
              <input
                ref={fileRef}
                id={`${fieldId}-image`}
                type="file"
                className="dash-biz__file"
                accept="image/jpeg,image/png"
                aria-labelledby={`${fieldId}-image-label`}
                onChange={handleFile}
              />
              <span className={`dash-biz__upload-text ${imageName ? 'has-file' : ''}`.trim()}>
                {imageName || 'Upload JPG or PNG · choose a business image'}
              </span>
            </label>
            {imageNote && (
              <p className="dash-field__error" role="alert">
                {imageNote}
              </p>
            )}
          </div>

          <div className={`dash-biz__consent ${errors.authorized ? 'has-error' : ''}`.trim()}>
            <label className="dash-biz__check">
              <input
                type="checkbox"
                checked={authorized}
                onChange={(event) => {
                  setAuthorized(event.target.checked);
                  if (errors.authorized) {
                    setErrors((previous) => ({ ...previous, authorized: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.authorized)}
                aria-describedby={errors.authorized ? `${fieldId}-authorized-error` : undefined}
              />
              <span>
                I authorize SDHAI to publish my submitted business information, image, and contact
                details after approval.
              </span>
            </label>
            {errors.authorized && (
              <p id={`${fieldId}-authorized-error`} className="dash-field__error" role="alert">
                {errors.authorized}
              </p>
            )}
          </div>

          <div className="dash-biz__actions">
            <button type="submit" className="dash-biz__btn dash-biz__btn--primary">
              {isUpdate ? 'Send updated details' : 'Submit to administrator'}
            </button>
            <button type="button" className="dash-biz__btn" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
