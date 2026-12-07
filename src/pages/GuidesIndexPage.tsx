import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { GUIDES } from '../data/guides';
import { useI18n } from '../i18n/useI18n';

export function GuidesIndexPage() {
  const { locale, t } = useI18n();
  const page = t.guidesIndex;

  return (
    <>
      <PageHeader title={page.pageTitle} description={page.pageDescription} />
      <p className="guide-doc">{page.intro}</p>
      <div className="card-grid">
        {GUIDES.map((guide) => {
          const copy = guide[locale];
          return (
            <Link key={guide.slug} to={`/guides/${guide.slug}/`} className="card card--link">
              <h3>{copy.title} →</h3>
              <p>{copy.description}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
