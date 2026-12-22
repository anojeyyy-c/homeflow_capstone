import { useCallback, useEffect, useRef, useState } from 'react';
import { useHashRoute } from './hooks/useHashRoute';
import type { DemoSession, PageId, SignInIntent } from './types';
import { CommunitySection } from './components/CommunitySection';
import { FaqSection } from './components/FaqSection';
import { Hero } from './components/Hero';
import { InfoStrip } from './components/InfoStrip';
import { PropertySection } from './components/PropertySection';
import { ServicesSection } from './components/ServicesSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SdhaiSection } from './components/SdhaiSection';
import { Toast } from './components/Toast';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { BusinessPage } from './pages/BusinessPage';
import { ChangePasswordPage } from './pages/ChangePasswordPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { RegisterDetailsPage } from './pages/RegisterDetailsPage';
import { RegisterPage } from './pages/RegisterPage';
import { ServicesPage } from './pages/ServicesPage';
import { TermsPage } from './pages/TermsPage';
import { VerifyPage } from './pages/VerifyPage';

const SESSION_KEY = 'homeflow-demo-session';

function parseSession(raw: string | null): DemoSession | null {
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<DemoSession>;
    if (
      typeof parsed.email === 'string' &&
      typeof parsed.name === 'string' &&
      (parsed.role === 'resident' || parsed.role === 'admin')
    ) {
      return { email: parsed.email, name: parsed.name, role: parsed.role };
    }
  } catch {
    // Ignore malformed storage values.
  }
  return null;
}

function readStoredSession(): DemoSession | null {
  try {
    return (
      parseSession(window.sessionStorage.getItem(SESSION_KEY)) ??
      parseSession(window.localStorage.getItem(SESSION_KEY))
    );
  } catch {
    return null;
  }
}

function clearStoredSession() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage can be unavailable in private browsing; the in-memory session still works.
  }
}

export default function App() {
  const route = useHashRoute();
  const [session, setSession] = useState<DemoSession | null>(readStoredSession);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const signedOutFromDashboardRef = useRef(false);

  const isAuthFlow =
    route.page === 'login' ||
    route.page === 'register' ||
    route.page === 'register-details' ||
    route.page === 'change-password' ||
    route.page === 'verify';
  const isDashboard = route.page === 'dashboard';
  const isAdmin = route.page === 'admin';
  const activePage: PageId | null =
    route.page === 'property' ||
    route.page === 'properties' ||
    isAuthFlow ||
    isDashboard ||
    isAdmin
      ? null
      : route.page;
  const isHome = route.page === 'home';

  // Residents use the resident portal; administrators use the admin portal.
  useEffect(() => {
    if (!isDashboard && !isAdmin) return;

    const expectedRole = isAdmin ? 'admin' : 'resident';
    if (session?.role === expectedRole) return;

    // Signing out of a portal deliberately returns to the public homepage.
    if (signedOutFromDashboardRef.current) {
      signedOutFromDashboardRef.current = false;
      window.location.hash = '#/';
      return;
    }

    if (!session) {
      window.location.hash = '#/login';
      return;
    }

    // A signed-in session on the other role's portal goes to its own portal.
    window.location.hash = session.role === 'admin' ? '#/admin' : '#/dashboard';
  }, [isDashboard, isAdmin, session]);

  // Reset the scroll position on page changes; bare anchors scroll to a home section.
  useEffect(() => {
    if (route.page === 'home' && route.anchor) {
      const anchor = route.anchor;
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(anchor);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    return undefined;
  }, [route]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const dismissToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const openSignIn = useCallback((intent: SignInIntent = 'general') => {
    const nextHash = intent === 'general' ? '#/login' : `#/login?intent=${intent}`;
    if (window.location.hash === nextHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = nextHash;
  }, []);

  const handleSignInSuccess = useCallback(
    (nextSession: DemoSession, remember: boolean, options?: { redirect?: boolean }) => {
      setSession(nextSession);
      clearStoredSession();
      try {
        const storage = remember ? window.localStorage : window.sessionStorage;
        storage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      } catch {
        // Storage can be unavailable in private browsing; the in-memory session still works.
      }
      const roleLabel = nextSession.role === 'admin' ? 'Administrator' : 'Resident';
      setToastMessage(`Welcome, ${nextSession.name}. You are signed in as ${roleLabel}.`);
      const shouldRedirect = options?.redirect ?? true;
      const onAuthRoute =
        window.location.hash.startsWith('#/login') || window.location.hash.startsWith('#/verify');
      if (shouldRedirect && onAuthRoute) {
        // Residents land in the resident portal; administrators land in the admin portal.
        window.location.hash = nextSession.role === 'admin' ? '#/admin' : '#/dashboard';
      }
    },
    [],
  );

  const handleSignOut = useCallback(() => {
    setSession(null);
    clearStoredSession();
    setToastMessage('You have been signed out of the preview.');
  }, []);

  const handleDashboardSignOut = useCallback(() => {
    signedOutFromDashboardRef.current = true;
    handleSignOut();
    window.location.hash = '#/';
  }, [handleSignOut]);

  const handleUpdateProfile = useCallback((nextSession: DemoSession) => {
    setSession(nextSession);
    try {
      const stored =
        window.localStorage.getItem(SESSION_KEY) ?? window.sessionStorage.getItem(SESSION_KEY);
      if (stored) {
        const storage = window.localStorage.getItem(SESSION_KEY)
          ? window.localStorage
          : window.sessionStorage;
        storage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      }
    } catch {
      // Storage can be unavailable in private browsing; the in-memory session still updates.
    }
  }, []);

  if (isAuthFlow) {
    return (
      <>
        {route.page === 'login' ? (
          <LoginPage intent={route.intent} />
        ) : route.page === 'register' ? (
          <RegisterPage />
        ) : route.page === 'register-details' ? (
          <RegisterDetailsPage />
        ) : route.page === 'change-password' ? (
          <ChangePasswordPage />
        ) : (
          <VerifyPage onSuccess={handleSignInSuccess} />
        )}
        <Toast message={toastMessage} onDismiss={dismissToast} />
      </>
    );
  }

  if (isAdmin) {
    if (session?.role !== 'admin') return null;

    return (
      <>
        <AdminDashboardPage
          session={session}
          onSignOut={handleDashboardSignOut}
          onToast={showToast}
          onUpdateProfile={handleUpdateProfile}
        />
        <Toast message={toastMessage} onDismiss={dismissToast} />
      </>
    );
  }

  if (isDashboard) {
    if (session?.role !== 'resident') return null;

    return (
      <>
        <DashboardPage
          session={session}
          onSignOut={handleDashboardSignOut}
          onToast={showToast}
          onUpdateProfile={handleUpdateProfile}
        />
        <Toast message={toastMessage} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <>
      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          // Keep the hash router on the current page and move focus to the content instead.
          event.preventDefault();
          const main = document.getElementById('main-content');
          if (main) {
            main.focus({ preventScroll: true });
            main.scrollIntoView();
          }
        }}
      >
        Skip to main content
      </a>

      <SiteHeader
        activePage={activePage}
        onSignIn={openSignIn}
        session={session}
        onSignOut={handleSignOut}
      />

      <main id="main-content" tabIndex={-1} className={isHome ? undefined : 'page-main'}>
        {isHome ? (
          <>
            <div id="home">
              <InfoStrip />
              <Hero onSignIn={() => openSignIn('general')} />
            </div>
            <ServicesSection onSignIn={openSignIn} />
            <CommunitySection />
            <PropertySection />
            <SdhaiSection />
            <FaqSection />
          </>
        ) : route.page === 'services' ? (
          <ServicesPage onSignIn={openSignIn} />
        ) : route.page === 'business' ? (
          <BusinessPage />
        ) : route.page === 'properties' ? (
          <PropertiesPage />
        ) : route.page === 'property' ? (
          <PropertyDetailPage slug={route.slug} />
        ) : route.page === 'terms' ? (
          <TermsPage />
        ) : (
          <AboutPage />
        )}
      </main>

      <SiteFooter onToast={showToast} />

      <Toast message={toastMessage} onDismiss={dismissToast} />
    </>
  );
}
