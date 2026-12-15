import { useId, type CSSProperties } from 'react';

type LogoProps = {
  /** Size of the circular seal in pixels. */
  size?: number;
  /** Render the "HomeFlow" wordmark next to the seal. */
  withWordmark?: boolean;
  /** Wordmark size in pixels (only used when withWordmark is true). */
  wordmarkSize?: number;
  className?: string;
};

/**
 * HomeFlow / SDHAI circular seal recreated as a crisp, scalable SVG.
 * The real SDHAI seal can be dropped in later without touching the layout.
 */
export function Logo({
  size = 48,
  withWordmark = true,
  wordmarkSize = 28,
  className = '',
}: LogoProps) {
  const id = useId().replace(/:/g, '');
  const topArc = `${id}-top-arc`;
  const bottomArc = `${id}-bottom-arc`;

  return (
    <span
      className={`brand ${className}`.trim()}
      style={
        {
          '--brand-size': `${size}px`,
          '--wordmark-size': `${wordmarkSize}px`,
        } as CSSProperties
      }
    >
      <svg
        className="brand__seal"
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="Severina Diamond Homeowners Association Inc. seal"
      >
        <defs>
          <path id={topArc} d="M 9.5 32 A 22.5 22.5 0 0 1 54.5 32" />
          <path id={bottomArc} d="M 9.5 32 A 22.5 22.5 0 0 0 54.5 32" />
        </defs>

        <circle cx="32" cy="32" r="31" fill="#FFFFFF" />
        <circle cx="32" cy="32" r="28.5" fill="#164D2C" />
        <circle cx="32" cy="32" r="25.7" fill="none" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.7" />

        <g fill="#FFFFFF" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="4.15">
          <text letterSpacing="0.55">
            <textPath href={`#${topArc}`} startOffset="50%" textAnchor="middle">
              SEVERINA DIAMOND HOMES
            </textPath>
          </text>
          <text letterSpacing="0.5">
            <textPath href={`#${bottomArc}`} startOffset="50%" textAnchor="middle">
              PARAÑAQUE CITY
            </textPath>
          </text>
        </g>

        {/* Two small separators between the arcs */}
        <circle cx="7.4" cy="32" r="1" fill="#FFF384" />
        <circle cx="56.6" cy="32" r="1" fill="#FFF384" />

        <circle cx="32" cy="32" r="17.2" fill="#FFFFFF" stroke="#0F3A21" strokeWidth="1" />

        {/* Stylised diamond */}
        <g transform="translate(0 0.4)">
          <polygon
            points="22.8,27 27,21.8 37,21.8 41.2,27 32,39.2"
            fill="#F7D93F"
            stroke="#B89616"
            strokeWidth="0.75"
            strokeLinejoin="round"
          />
          <path
            d="M22.8 27h18.4M27 21.8l2.2 5.2 2.8-5.2 2.8 5.2 2.2-5.2M29.2 27 32 39.2 34.8 27"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="0.85"
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity="0.95"
          />
          <polygon points="27.2,22.2 31.8,22.2 29.3,26.8 24.2,26.8" fill="#FFFFFF" opacity="0.42" />
        </g>
      </svg>

      {withWordmark && <span className="brand__word">HomeFlow</span>}
    </span>
  );
}
