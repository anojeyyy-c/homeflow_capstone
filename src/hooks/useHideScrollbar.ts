import { useEffect } from 'react';

/**
 * Hides the page scrollbar (keeping wheel / touch / keyboard scrolling) while
 * the calling screen is mounted. Used by the registration screens so the
 * browser's vertical scrollbar never appears beside the form card.
 */
export function useHideScrollbar(): void {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('hide-page-scrollbar');
    return () => root.classList.remove('hide-page-scrollbar');
  }, []);
}
