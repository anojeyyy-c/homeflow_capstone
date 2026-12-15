import { useState } from 'react';
import { ChevronDown, Mail, Phone } from 'lucide-react';
import { CONTACT, FAQ_ITEMS } from '../data/content';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="panel panel--faq">
        <Reveal>
          <div className="faq-grid">
            <div className="faq-intro">
              <p className="eyebrow">Help and FAQs</p>
              <h2 id="faq-title" className="section-title section-title--left">
                Questions, answered.
              </h2>
              <p className="section-subtitle section-subtitle--left">
                Quick answers about dues, bookings, documents, and your records. For anything else,
                the HOA office is one message away.
              </p>

              <div className="faq-contact">
                <a href={`mailto:${CONTACT.email}`} className="faq-contact__link">
                  <span className="faq-contact__icon" aria-hidden="true">
                    <Mail size={17} />
                  </span>
                  <span>{CONTACT.email}</span>
                </a>
                <a href="tel:+63282759002" className="faq-contact__link">
                  <span className="faq-contact__icon" aria-hidden="true">
                    <Phone size={17} />
                  </span>
                  <span>+63 2 8275-9002</span>
                </a>
              </div>
            </div>

            <div className="accordion">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`.trim()}>
                    <h3 className="faq-item__heading">
                      <button
                        type="button"
                        id={`faq-trigger-${index}`}
                        className="faq-item__trigger"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                      >
                        <span className="faq-item__number" aria-hidden="true">
                          0{index + 1}
                        </span>
                        <span className="faq-item__question">{item.question}</span>
                        <span className="faq-item__chevron" aria-hidden="true">
                          <ChevronDown size={20} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${index}`}
                      className="faq-item__panel"
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      hidden={!isOpen}
                    >
                      <p>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
