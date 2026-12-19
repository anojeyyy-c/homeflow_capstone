import { PageStage } from '../components/PageStage';
import { PropertyCard } from '../components/PropertyCard';
import { PROPERTIES, PROPERTIES_PAGE } from '../data/pages';

export function PropertiesPage() {
  return (
    <PageStage labelledBy="properties-page-title" className="page-stage--properties">
      <div className="page-panel properties-panel">
        <header className="page-heading page-heading--center">
          <p className="eyebrow">{PROPERTIES_PAGE.eyebrow}</p>
          <h1 id="properties-page-title" className="section-title">
            {PROPERTIES_PAGE.title}
          </h1>
          <p className="section-subtitle">{PROPERTIES_PAGE.subtitle}</p>
        </header>

        <div className="listing-grid">
          {PROPERTIES.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>

        <p className="page-note">{PROPERTIES_PAGE.note}</p>
      </div>
    </PageStage>
  );
}
