import { ArrowRight, MapPin } from 'lucide-react';
import { CONTACT } from '../data/content';
import { Reveal } from './Reveal';

export function PropertySection() {
  return (
    <section id="properties" className="section" aria-labelledby="properties-title">
      <div className="panel panel--property">
        <Reveal>
          <div className="property-grid">
            <figure className="property-visual">
              <img
                src="/assets/hero-community.jpg"
                alt="Aerial view of a leafy residential neighborhood with family homes, green spaces, and tree-lined streets"
                width={1024}
                height={768}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="property-chip">
                <span className="property-chip__pin" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <span>
                  <strong>Severina Diamond Subdivision</strong>
                  <small>Parañaque City, Metro Manila</small>
                </span>
              </figcaption>
            </figure>

            <div className="property-card">
              <p className="eyebrow">A place to belong</p>
              <h2 id="properties-title" className="property-card__title">
                Find your next chapter.
              </h2>
              <p className="property-card__body">
                Browse properties for sale or rent within the community.
              </p>
              <p className="property-card__body">
                Thinking of selling, leasing, or listing a unit? Sign in to submit your listing for
                verification by the SDHAI office.
              </p>

              <div className="property-card__actions">
                <a href="#/properties" className="btn btn--yellow btn--md btn--bold">
                  Browse properties
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--white btn--md"
                >
                  Open in Google Maps
                  <MapPin size={16} aria-hidden="true" />
                </a>
              </div>

              <p className="fine-print">Illustrative community image. Sample listings for prototype.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
