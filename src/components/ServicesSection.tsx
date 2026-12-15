import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/content';
import type { SignInIntent } from '../types';
import { Reveal } from './Reveal';

type ServicesSectionProps = {
  onSignIn: (intent: SignInIntent) => void;
};

export function ServicesSection({ onSignIn }: ServicesSectionProps) {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="panel panel--services">
        <Reveal>
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Life, made simpler</p>
            <h2 id="services-title" className="section-title">
              Everything you need, closer to home.
            </h2>
            <p className="section-subtitle">
              Explore community services. Sign in to make requests and manage your home.
            </p>
          </div>
        </Reveal>

        <div className="services-grid">
          {SERVICES.map((service, index) => {
            const action = service.action;
            return (
              <Reveal key={service.id} delay={index * 90} className="services-grid__item">
                <article className={`service-card service-card--${service.tone}`}>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__description">{service.description}</p>

                  {action.type === 'anchor' ? (
                    <a href={action.href} className="btn btn--service">
                      {service.ctaLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <button type="button" className="btn btn--service" onClick={() => onSignIn(action.intent)}>
                      {service.ctaLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
