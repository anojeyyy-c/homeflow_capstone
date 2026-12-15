import { useCallback, useState } from 'react';
import { NAV_LINKS } from './data/content';
import { useActiveSection } from './hooks/useActiveSection';
import type { DemoSession, SignInIntent } from './types';
import { CommunitySection } from './components/CommunitySection';
import { FaqSection } from './components/FaqSection';
import { Hero } from './components/Hero';
import { InfoStrip } from './components/InfoStrip';
import { PropertySection } from './components/PropertySection';
import { ServicesSection } from './components/ServicesSection';
import { SignInModal } from './components/SignInModal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SdhaiSection } from './components/SdhaiSection';
import { Toast } from './components/Toast';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);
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
  const [activeId, setActiveId] = useActiveSection(SECTION_IDS);
  const [session, setSession] = useState<DemoSession | null>(readStoredSession);
  const [signInOpen, setSignInOpen] = useState(false);
  const [signInIntent, setSignInIntent] = useState<SignInIntent>('general');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const dismissToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const openSignIn = useCallback((intent: SignInIntent = 'general') => {
    setSignInIntent(intent);
    setSignInOpen(true);
  }, []);

  const closeSignIn = useCallback(() => {
    setSignInOpen(false);
  }, []);

  const handleSignInSuccess = useCallback((nextSession: DemoSession, remember: boolean) => {
    setSession(nextSession);
    clearStoredSession();
    try {
      const storage = remember ? window.localStorage : window.sessionStorage;
      storage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    } catch {
      // Storage can be unavailable in private browsing; the in-memory session still works.
    }
    setSignInOpen(false);
    const roleLabel = nextSession.role === 'admin' ? 'Board / Admin' : 'Resident';
    setToastMessage(`Welcome, ${nextSession.name}. You are previewing the ${roleLabel} experience.`);
  }, []);

  const handleSignOut = useCallback(() => {
    setSession(null);
    clearStoredSession();
    setToastMessage('You have been signed out of the preview.');
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader
        activeId={activeId}
        onNavigate={setActiveId}
        onSignIn={openSignIn}
        session={session}
        onSignOut={handleSignOut}
      />

      <main id="main-content">
        <div id="home">
          <InfoStrip />
          <Hero onSignIn={() => openSignIn('general')} />
        </div>
        <ServicesSection onSignIn={openSignIn} />
        <CommunitySection />
        <PropertySection />
        <SdhaiSection />
        <FaqSection />
      </main>

      <SiteFooter onToast={showToast} />

      <SignInModal
        open={signInOpen}
        intent={signInIntent}
        onClose={closeSignIn}
        onSuccess={handleSignInSuccess}
      />

      <Toast message={toastMessage} onDismiss={dismissToast} />
    </>
  );
}
