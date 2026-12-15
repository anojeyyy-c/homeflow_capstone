import { Facebook, Instagram, Linkedin, Twitter, Youtube, type LucideIcon } from 'lucide-react';
import { CONTACT, SOCIAL_LINKS, type SocialLink } from '../data/content';
import { Logo } from './Logo';

type SiteFooterProps = {
  onToast: (message: string) => void;
};

const SOCIAL_ICONS: Record<SocialLink['id'], LucideIcon> = {
  facebook: Facebook,
  instagram: Instagram,
  x: Twitter,
  youtube: Youtube,
  linkedin: Linkedin,
};

export function SiteFooter({ onToast }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="footer-brand">
          <a href="#home" className="footer-brand__link" aria-label="HomeFlow — back to top">
            <Logo size={40} wordmarkSize={28} />
          </a>
          <p className="footer-brand__tagline">Community services, made simpler.</p>
        </div>

        <div className="footer-social">
          <p className="footer-label">Connect with SDHAI</p>
          <ul className="social-list" aria-label="SDHAI social channels">
            {SOCIAL_LINKS.map((social) => {
              const Icon = SOCIAL_ICONS[social.id];
              return (
                <li key={social.id}>
                  {social.href ? (
                    <a
                      className="social-link"
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="social-link"
                      aria-label={`${social.label} — link coming soon`}
                      title={`${social.label} — official page link coming soon`}
                      onClick={() => onToast(`${social.label}: official page link coming soon.`)}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <address className="footer-contact">
          <p className="footer-contact__name">{CONTACT.association}</p>
          <p className="footer-contact__address">{CONTACT.address}</p>
          <ul className="footer-phones">
            {CONTACT.phones.map((phone) => (
              <li key={phone.display}>
                <a href={phone.href}>
                  {phone.label}: {phone.display}
                </a>
              </li>
            ))}
          </ul>
          <a className="footer-contact__email" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
        </address>

        <div className="footer-hours">
          <p className="footer-label">Office hours</p>
          <p className="footer-hours__lines">
            {CONTACT.officeHours.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <p className="footer-hours__note">HOA Office, Severina Diamond Subdivision</p>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>
          © {year} HomeFlow · {CONTACT.association}
        </p>
        <p>Capstone prototype · Front-end demo</p>
      </div>
    </footer>
  );
}
