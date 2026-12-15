import { PageStage } from '../components/PageStage';
import { TERMS_PAGE } from '../data/pages';
import type { SignInIntent } from '../types';

type TermsPageProps = {
  onSignIn: (intent: SignInIntent) => void;
};

export function TermsPage({ onSignIn }: TermsPageProps) {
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
              <button type="button" className="btn btn--yellow btn--bold btn--md" onClick={() => onSignIn('general')}>
                {TERMS_PAGE.backLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageStage>
  );
}
