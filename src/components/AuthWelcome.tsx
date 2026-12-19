type AuthWelcomeProps = {
  titleId: string;
};

/** Green community welcome panel shared by the sign-in, register, and verify screens. */
export function AuthWelcome({ titleId }: AuthWelcomeProps) {
  return (
    <aside className="login-welcome" aria-labelledby={titleId}>
      <figure className="login-welcome__photo">
        <img
          src="/assets/hero-community.jpg"
          alt="Aerial view of a green residential community with tree-lined streets and family homes."
          width={1024}
          height={768}
          fetchPriority="high"
          decoding="async"
        />
      </figure>
      <h2 id={titleId} className="login-welcome__title">
        A community you
        <br />
        can come home to.
      </h2>
      <p className="login-welcome__caption">
        HomeFlow for Severina Diamond
        <br />
        Homeowners Association Inc.
      </p>
    </aside>
  );
}
