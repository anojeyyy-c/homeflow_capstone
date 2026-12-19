type HeroProps = {
  onSignIn: () => void;
};

export function Hero({ onSignIn }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <img
          src="/assets/hero-community.jpg"
          alt=""
          width={1024}
          height={768}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span>HomeFlow</span>
          <span className="hero__slash" aria-hidden="true">
            /
          </span>
          <span>Severina Diamond Homeowners Association Inc.</span>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__title-line">Your community. Your home.</span>
          <span className="hero__title-line hero__title-line--accent">Life flows better here.</span>
        </h1>

        <p className="hero__subtitle">
          Reservations, records, requests, and conversations.
          <br />{' '}
          A simpler everyday experience for the SDHAI community.
        </p>

        <div className="hero__actions">
          <a href="#/services" className="btn btn--yellow btn--hero btn--bold">
            Explore our services
          </a>
          <button type="button" className="btn btn--white btn--hero" onClick={onSignIn}>
            Sign in
          </button>
        </div>

        <p className="hero__caption">Built for residents. Connected through community.</p>
      </div>
    </section>
  );
}
