import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { getGuide } from '../data/guides';
import { useI18n } from '../i18n/useI18n';

type GuidePageProps = {
  slug: string;
};

export function GuidePage({ slug }: GuidePageProps) {
  const { locale, t } = useI18n();
  const guide = getGuide(slug);
  if (!guide) return null;
  const copy = guide[locale];

  return (
    <>
      <PageHeader title={copy.title} description={copy.description} />
      <article className="guide-doc">
        <p>{copy.intro}</p>
        {copy.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <p className="guide-doc__more">
          <Link to="/guides/">{t.nav.guides}</Link>
        </p>
      </article>
    </>
  );
}
