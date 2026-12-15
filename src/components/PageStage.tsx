import type { ReactNode } from 'react';
import { InfoStrip } from './InfoStrip';

type PageStageProps = {
  children: ReactNode;
  /** Extra class applied to the stage section (e.g. per-page modifier). */
  className?: string;
  /** id of the heading that labels the stage. */
  labelledBy?: string;
};

/**
 * Shared frame for the inner public pages (Figma: Community introduction +
 * Frame 2 with the tinted house photograph and the white content panel).
 */
export function PageStage({ children, className = '', labelledBy }: PageStageProps) {
  return (
    <>
      <InfoStrip />
      <section className={`page-stage ${className}`.trim()} aria-labelledby={labelledBy}>
        <div className="page-stage__bg" aria-hidden="true" />
        <div className="page-stage__inner">{children}</div>
      </section>
    </>
  );
}
