import { PageStage } from '../components/PageStage';
import { TERMS_PAGE } from '../data/pages';

export function TermsPage() {
  return (
    <PageStage labelledBy="terms-title" className="page-stage--terms">
      <div className="page-panel terms-panel">
        <h1 id="terms-title" className="terms-title">
          {TERMS_PAGE.title}
        </h1>
        <p className="terms-sub">{TERMS_PAGE.subtitle}</p>

        <div className="terms-box">
          <div className="terms-box__inner">
            {TERMS_PAGE.sections.map((section) => (
              <section key={section.title} className="terms-section">
                <h2 className="terms-section__title">{section.title}</h2>
                <p className="terms-section__body">{section.body}</p>
              </section>
            ))}

            <div className="terms-actions">
              <a href="#/register" className="btn btn--yellow btn--bold btn--md">
                {TERMS_PAGE.backLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageStage>
  );
}
