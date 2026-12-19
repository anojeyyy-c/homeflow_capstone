import { propertyMeta, type Property } from '../data/pages';

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
  const href = `#/properties/${property.slug}`;

  return (
    <article className="listing-card">
      <a className="listing-card__media" href={href} aria-label={`View ${property.name}`} tabIndex={-1}>
        <img
          className="listing-card__photo"
          src={property.image}
          alt={property.imageAlt}
          width={1024}
          height={768}
          loading="lazy"
          decoding="async"
        />
        <span className="listing-card__headline">{property.headline}</span>
        <span className="listing-card__brand">Resident-owned · SDHAI</span>
      </a>

      <p className="listing-card__price">{property.price}</p>
      <h2 className="listing-card__name">
        <a href={href}>{property.name}</a>
      </h2>
      <p className="listing-card__meta">{propertyMeta(property)}</p>
      <p className="listing-card__tagline">{property.tagline}</p>

      <a href={href} className="btn btn--white btn--md listing-card__btn">
        View property
      </a>
    </article>
  );
}
