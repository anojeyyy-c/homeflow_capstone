import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageStage } from '../components/PageStage';
import { CONTACT } from '../data/content';
import { ABOUT_PAGE } from '../data/pages';

export function AboutPage() {
  return (
    <PageStage labelledBy="about-title" className="page-stage--about">
      <div className="page-panel about-panel">
        <div className="about-intro">
          <header className="page-heading">
            <p className="eyebrow">{ABOUT_PAGE.eyebrow}</p>
            <h1 id="about-title" className="section-title">
              {ABOUT_PAGE.title}
            </h1>
          </header>

          <div className="about-grid">
            <div className="about-copy">
              {ABOUT_PAGE.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            <aside className="about-contact" aria-labelledby="about-contact-title">
              <h2 id="about-contact-title" className="about-contact__title">
                SDHAI contact information
              </h2>

              <dl className="about-contact__list">
                <div className="about-contact__row">
                  <dt>
                    <MapPin size={16} aria-hidden="true" />
                    Address
                  </dt>
                  <dd>{CONTACT.address}</dd>
                </div>
                <div className="about-contact__row">
                  <dt>
                    <Phone size={16} aria-hidden="true" />
                    Phone
                  </dt>
                  <dd>
                    <ul className="about-contact__phones">
                      {CONTACT.phones.map((phone) => (
                        <li key={phone.display}>
                          <a href={phone.href}>
                            {phone.label}: {phone.display}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="about-contact__row">
                  <dt>
                    <Mail size={16} aria-hidden="true" />
                    Email
                  </dt>
                  <dd>
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </dd>
                </div>
                <div className="about-contact__row">
                  <dt>
                    <Clock size={16} aria-hidden="true" />
                    Office hours
                  </dt>
                  <dd>{CONTACT.officeHours.join(' · ')}</dd>
                </div>
              </dl>

              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--yellow btn--bold btn--md about-contact__btn"
              >
                <MapPin size={16} aria-hidden="true" />
                Open in Google Maps
              </a>
            </aside>
          </div>
        </div>

        <div className="about-pillars" aria-label="Mission, vision, and values">
          {ABOUT_PAGE.pillars.map((pillar) => (
            <article key={pillar.id} className="about-pillar">
              <h2 className="about-pillar__title">{pillar.title}</h2>
              <p className="about-pillar__body">{pillar.body}</p>
            </article>
          ))}
        </div>

        <div className="about-visit">
          <div className="about-visit__copy">
            <h2 className="about-visit__title">{ABOUT_PAGE.visit.title}</h2>
            <p className="about-visit__body">{ABOUT_PAGE.visit.body}</p>
          </div>
          <a href={`mailto:${CONTACT.email}`} className="btn btn--yellow btn--bold btn--md about-visit__btn">
            <Mail size={16} aria-hidden="true" />
            Email the HOA office
          </a>
        </div>
      </div>
    </PageStage>
  );
}
