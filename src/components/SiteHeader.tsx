import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LayoutDashboard, LogOut, Menu, ShieldCheck, UserRound, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import type { DemoSession, PageId, SignInIntent } from '../types';
import { Logo } from './Logo';

type SiteHeaderProps = {
  activePage: PageId | null;
  onSignIn: (intent: SignInIntent) => void;
  session: DemoSession | null;
  onSignOut: () => void;
};

export function SiteHeader({ activePage, onSignIn, session, onSignOut }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu when the viewport grows into desktop navigation.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 901px)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  // Lock page scroll and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  // Dismiss the account menu on outside click or Escape.
  useEffect(() => {
    if (!userMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setUserMenuOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [userMenuOpen]);

  const handleMobileSignIn = () => {
    setMobileOpen(false);
    onSignIn('general');
  };

  const handleSignOut = () => {
    setUserMenuOpen(false);
    setMobileOpen(false);
    onSignOut();
  };

  /** Re-clicking the link for the page you are already on scrolls back to the top. */
  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (window.location.hash === href) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const firstName = session?.name.split(' ')[0] ?? '';

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${mobileOpen ? 'is-menu-open' : ''}`.trim()}>
      <div className="site-header__inner">
        <a
          className="site-header__brand"
          href="#/"
          aria-label="HomeFlow — back to home"
          onClick={() => handleNavClick('#/')}
        >
          <Logo size={48} wordmarkSize={28} />
        </a>

        <nav className="site-header__nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link ${link.compact ? 'nav-link--compact' : ''} ${isActive ? 'is-active' : ''}`.trim()}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(link.href)}
              >
                <span className="nav-link__label">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="site-header__actions">
          {session ? (
            <div className="user-menu" ref={userMenuRef}>
              <button
                type="button"
                className="user-chip"
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
                onClick={() => setUserMenuOpen((open) => !open)}
              >
                <span className="user-chip__avatar" aria-hidden="true">
                  {firstName.slice(0, 1).toUpperCase()}
                </span>
                <span className="user-chip__name">{firstName}</span>
                <ChevronDown size={15} aria-hidden="true" />
              </button>

              {userMenuOpen && (
                <div className="user-menu__panel" role="menu" aria-label="Account menu">
                  <p className="user-menu__eyebrow">Preview session</p>
                  <p className="user-menu__name">{session.name}</p>
                  <p className="user-menu__email">{session.email}</p>
                  <p className="user-menu__role">
                    {session.role === 'admin' ? <ShieldCheck size={14} aria-hidden="true" /> : <UserRound size={14} aria-hidden="true" />}
                    {session.role === 'admin' ? 'Board / Admin preview' : 'Resident preview'}
                  </p>
                  {session.role === 'resident' && (
                    <a
                      href="#/dashboard"
                      className="user-menu__dashboard"
                      role="menuitem"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <LayoutDashboard size={15} aria-hidden="true" />
                      Open dashboard
                    </a>
                  )}
                  <button type="button" className="user-menu__signout" role="menuitem" onClick={handleSignOut}>
                    <LogOut size={15} aria-hidden="true" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              className="btn btn--yellow btn--nav site-header__signin"
              onClick={() => onSignIn('general')}
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            className="icon-btn site-header__menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="mobile-menu">
          <nav className="mobile-menu__nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((link, index) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`mobile-menu__link ${isActive ? 'is-active' : ''}`.trim()}
                  aria-current={isActive ? 'page' : undefined}
                  style={{ animationDelay: `${60 + index * 45}ms` }}
                  onClick={() => handleNavClick(link.href)}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mobile-menu__footer">
            {session ? (
              <>
                <div className="mobile-menu__account">
                  <span className="user-chip__avatar" aria-hidden="true">
                    {firstName.slice(0, 1).toUpperCase()}
                  </span>
                  <div>
                    <p>{session.name}</p>
                    <span>{session.role === 'admin' ? 'Board / Admin preview' : 'Resident preview'}</span>
                  </div>
                </div>
                {session.role === 'resident' && (
                  <a
                    href="#/dashboard"
                    className="btn btn--yellow btn--lg btn--bold mobile-menu__signin"
                    onClick={() => setMobileOpen(false)}
                  >
                    <LayoutDashboard size={18} aria-hidden="true" />
                    Open dashboard
                  </a>
                )}
                <button type="button" className="btn btn--ghost btn--lg mobile-menu__signout" onClick={handleSignOut}>
                  <LogOut size={18} aria-hidden="true" />
                  Sign out
                </button>
              </>
            ) : (
              <>
                <p className="mobile-menu__note">Already registered with the SDHAI office?</p>
                <button type="button" className="btn btn--yellow btn--lg btn--bold mobile-menu__signin" onClick={handleMobileSignIn}>
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
