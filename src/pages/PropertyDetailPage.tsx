import { ArrowLeft, Mail, MapPin } from 'lucide-react';
import { PageStage } from '../components/PageStage';
import { CONTACT } from '../data/content';
import { getProperty, propertyMeta } from '../data/pages';

type PropertyDetailPageProps = {
  slug: string;
};

export function PropertyDetailPage({ slug }: PropertyDetailPageProps) {
  const property = getProperty(slug);

  if (!property) {
    return (
      <PageStage labelledBy="property-missing-title" className="page-stage--properties">
        <div className="page-panel detail-panel">
          <div className="detail-missing">
            <p className="eyebrow">Properties</p>
            <h1 id="property-missing-title" className="section-title">
              We couldn’t find that listing.
            </h1>
            <p className="section-subtitle section-subtitle--left">
              The listing may have been sold, leased, or removed. Browse the current sample homes in the community.
            </p>
            <a href="#/properties" className="btn btn--yellow btn--bold btn--md">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to properties
            </a>
          </div>
        </div>
      </PageStage>
    );
  }

  const inquiryHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Property inquiry — ${property.name}`,
  )}`;

  return (
    <PageStage labelledBy="property-title" className="page-stage--properties">
      <div className="page-panel detail-panel">
        <div className="detail-feature">
          <figure className="detail-art">
            <img
              className="detail-art__photo"
              src={property.image}
              alt={property.imageAlt}
              width={1024}
              height={768}
              decoding="async"
            />
            <figcaption className="detail-art__caption">
              <span className="detail-art__headline">{property.headline}</span>
              <span className="detail-art__brand">Resident-owned · SDHAI</span>
            </figcaption>
          </figure>

          <article className="detail-card">
            <p className="detail-chip">
              <MapPin size={14} aria-hidden="true" />
              {property.status} · Resident-owned
            </p>

            <h1 id="property-title" className="detail-card__title">
              {property.name}
            </h1>

            <p className="detail-card__price">{property.price}</p>
            <p className="detail-card__meta">{propertyMeta(property)}</p>

            {property.description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="detail-card__body">
                {paragraph}
              </p>
            ))}

            <ul className="detail-features">
              {property.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <div className="detail-card__actions">
              <a href={inquiryHref} className="btn btn--yellow btn--bold btn--md">
                <Mail size={16} aria-hidden="true" />
                Inquire about this property
              </a>
              <a href="#/properties" className="btn btn--white btn--md">
                <ArrowLeft size={16} aria-hidden="true" />
                Back to properties
              </a>
            </div>

            <p className="fine-print">
              Illustrative house image. Sample listing for the demo — confirm availability and terms with the HOA
              office.
            </p>
          </article>
        </div>
      </div>
    </PageStage>
  );
}
