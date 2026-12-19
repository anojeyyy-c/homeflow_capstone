import { useState } from 'react';
import { BusinessModal } from '../components/BusinessModal';
import { PageStage } from '../components/PageStage';
import { BUSINESSES, BUSINESS_PAGE, type Business } from '../data/pages';

export function BusinessPage() {
  const [activeBusiness, setActiveBusiness] = useState<Business | null>(null);

  return (
    <PageStage labelledBy="business-page-title" className="page-stage--business">
      <div className="page-panel properties-panel business-panel">
        <header className="page-heading page-heading--center">
          <p className="eyebrow">{BUSINESS_PAGE.eyebrow}</p>
          <h1 id="business-page-title" className="section-title">
            {BUSINESS_PAGE.title}
          </h1>
          <p className="section-subtitle">{BUSINESS_PAGE.subtitle}</p>
        </header>

        <div className="listing-grid">
          {BUSINESSES.map((business) => (
            <article key={business.slug} className="listing-card business-card">
              <div className="listing-card__media">
                <img
                  className="listing-card__photo"
                  src={business.image}
                  alt={business.imageAlt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  decoding="async"
                />
                <span className="listing-card__headline">{business.headline}</span>
                <span className="listing-card__brand">Resident-owned · SDHAI</span>
              </div>

              <p className="business-card__owner">Owner · {business.owner}</p>
              <h2 className="business-card__name">{business.name}</h2>
              <p className="business-card__category">{business.category}</p>
              <p className="business-card__desc">{business.description}</p>

              <button
                type="button"
                className="btn btn--white btn--md listing-card__btn"
                onClick={() => setActiveBusiness(business)}
              >
                View business
              </button>
            </article>
          ))}
        </div>

        <p className="page-note">{BUSINESS_PAGE.note}</p>
      </div>

      <BusinessModal business={activeBusiness} onClose={() => setActiveBusiness(null)} />
    </PageStage>
  );
}
