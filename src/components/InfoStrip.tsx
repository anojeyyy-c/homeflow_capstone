import type { CSSProperties } from 'react';
import { INFO_STRIP } from '../data/content';

export function InfoStrip() {
  return (
    <section className="info-strip" aria-label="HomeFlow at a glance">
      <div className="info-strip__inner">
        {INFO_STRIP.map((item, index) => (
          <div
            key={item.kind === 'heading' ? 'headline' : item.lines.join('-')}
            className={`info-strip__item ${
              item.kind === 'heading' ? 'info-strip__item--headline' : 'info-strip__item--detail'
            }`}
            style={{ ['--strip-delay' as string]: `${140 + index * 70}ms` } as CSSProperties}
          >
            {item.kind === 'heading' ? (
              <p className="info-strip__heading">
                {item.heading.split('\n').map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            ) : (
              <p className="info-strip__detail">
                {item.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
