import { ArrowRight, CalendarDays, Store } from 'lucide-react';
import { FACILITIES } from '../data/content';
import { Reveal } from './Reveal';

export function CommunitySection() {
  return (
    <section id="community" className="section" aria-labelledby="community-title">
      <div className="panel panel--community">
        <Reveal>
          <div className="community-grid">
            <article className="local-art">
              <div className="local-art__copy">
                <p className="eyebrow eyebrow--yellow">Resident-owned · SDHAI</p>
                <h2 id="community-title" className="local-art__title">
                  Small businesses.
                  <br />
                  <span>Local connections.</span>
                </h2>
                <p className="local-art__body">
                  Discover resident-owned shops and services, and book the shared spaces that bring the
                  neighborhood together.
                </p>
              </div>

              <div className="local-art__tiles" aria-hidden="true">
                <div className="art-tile art-tile--photo">
                  <img
                    src="/assets/hero-community.jpg"
                    alt=""
                    width={1024}
                    height={768}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="art-tile__tag">
                    <Store size={14} />
                    SDHAI Marketplace
                  </span>
                </div>

                <div className="art-tile art-tile--yellow">
                  <span className="art-tile__icon">
                    <CalendarDays size={20} />
                  </span>
                  <p className="art-tile__name">Clubhouse &amp; Court</p>
                  <p className="art-tile__hint">Reserve a shared space</p>
                  <div className="art-tile__slots">
                    <span>AM</span>
                    <span>PM</span>
                    <span>EVE</span>
                  </div>
                </div>
              </div>
            </article>

            <div className="community-card">
              <p className="eyebrow">A place to belong</p>
              <h3 className="community-card__title">More than a neighborhood.</h3>
              <p className="community-card__body">
                Browse properties for sale or rent within the community, support resident-owned
                businesses, and reserve shared facilities for your next gathering.
              </p>

              <ul className="facility-list">
                {FACILITIES.map((facility) => (
                  <li key={facility.name} className="facility-list__item">
                    <span className="facility-list__dot" aria-hidden="true" />
                    <div>
                      <strong>{facility.name}</strong>
                      <span>{facility.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <a href="#/properties" className="btn btn--yellow btn--md btn--bold">
                Explore community listings
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
