import { useEffect, useState } from 'react';
import type { SectionId } from '../data/content';

/**
 * Tracks which landing-page section is currently in the reading zone.
 * Returns the active section id and a setter so click navigation can update
 * the indicator immediately without waiting for the observer.
 */
export function useActiveSection(ids: SectionId[]) {
  const [activeId, setActiveId] = useState<SectionId>('home');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveId(visible.target.id as SectionId);
        }
      },
      {
        // A narrow reading line around the upper-middle of the viewport.
        rootMargin: '-32% 0px -58% 0px',
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return [activeId, setActiveId] as const;
}
