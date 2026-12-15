import { Home, Mail, ShieldCheck, Users } from 'lucide-react';
import { CONTACT, SDHAI_PILLARS } from '../data/content';
import { Reveal } from './Reveal';

const PILLAR_ICONS = {
  users: Users,
  home: Home,
  shield: ShieldCheck,
} as const;

export function SdhaiSection() {
  return (
    <section id="sdhai" className="section" aria-labelledby="sdhai-title">
      <div className="panel panel--sdhai">
        <Reveal>
          <div className="sdhai-grid">
            <div className="sdhai-copy">
              <p className="eyebrow eyebrow--yellow">About SDHAI</p>
              <h2 id="sdhai-title" className="sdhai-title">
                Built for residents.
                <br />
                <span>Connected through community.</span>
              </h2>
              <p className="sdhai-body">
                HomeFlow brings the everyday work of the Severina Diamond Homeowners Association into
                one secure, easy-to-use platform — so every request, record, and reservation has a
                clear place to go.
              </p>
              <a href={`mailto:${CONTACT.email}`} className="btn btn--yellow btn--md btn--bold">
                Contact the HOA office
                <Mail size={16} aria-hidden="true" />
              </a>
            </div>

            <ul className="sdhai-pillars">
              {SDHAI_PILLARS.map((pillar, index) => {
                const Icon = PILLAR_ICONS[pillar.icon];
                return (
                  <li key={pillar.title} className="pillar" style={{ animationDelay: `${index * 80}ms` }}>
                    <span className="pillar__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="pillar__title">{pillar.title}</h3>
                      <p className="pillar__body">{pillar.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
