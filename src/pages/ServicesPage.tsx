import { ArrowRight } from 'lucide-react';
import { PageStage } from '../components/PageStage';
import { SERVICES_PAGE } from '../data/pages';
import type { SignInIntent } from '../types';

type ServicesPageProps = {
  onSignIn: (intent: SignInIntent) => void;
};

export function ServicesPage({ onSignIn }: ServicesPageProps) {
  return (
    <PageStage labelledBy="services-page-title" className="page-stage--services">
      <div className="page-panel services-panel">
        <div className="services-panel__content">
          <header className="page-heading">
            <p className="eyebrow">{SERVICES_PAGE.eyebrow}</p>
            <h1 id="services-page-title" className="section-title">
              {SERVICES_PAGE.title}
            </h1>
            <p className="section-subtitle section-subtitle--left">{SERVICES_PAGE.subtitle}</p>
          </header>

          <div className="svc-grid">
            {SERVICES_PAGE.resident.map((card) => (
              <article key={card.id} className="access-card">
                <h2 className="access-card__title">{card.title}</h2>
                <p className="access-card__desc">{card.description}</p>
                <p className="access-card__note">{SERVICES_PAGE.accessNote}</p>
                <button
                  type="button"
                  className="btn btn--yellow btn--bold access-card__btn"
                  onClick={() => onSignIn(card.intent)}
                >
                  {card.ctaLabel}
                </button>
              </article>
            ))}
          </div>

          <div className="svc-grid svc-grid--public">
            {SERVICES_PAGE.public.map((card) => {
              const action = card.action;
              return (
                <article key={card.id} className="public-card">
                  <h2 className="public-card__title">{card.title}</h2>
                  <p className="public-card__desc">{card.description}</p>
                  {action.type === 'link' ? (
                    <a href={action.href} className="btn btn--yellow btn--bold public-card__btn">
                      {card.ctaLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--yellow btn--bold public-card__btn"
                      onClick={() => onSignIn(action.intent)}
                    >
                      {card.ctaLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  )}
                </article>
              );
            })}
          </div>

          <p className="page-note">{SERVICES_PAGE.note}</p>
        </div>
      </div>
    </PageStage>
  );
}
