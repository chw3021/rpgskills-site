import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { site } from '../config/site';
import { useI18n } from '../i18n/useI18n';

export function AboutPage() {
  const { t } = useI18n();
  const a = t.about;

  return (
    <>
      <PageHeader title={a.pageTitle} description={a.pageDescription} />
      <article className="guide-doc">
        <p>{a.intro}</p>
        <section>
          <h2>{a.whoTitle}</h2>
          <p>{a.whoBody}</p>
        </section>
        <section>
          <h2>{a.siteTitle}</h2>
          <p>{a.siteBody}</p>
        </section>
        <section>
          <h2>{a.contactTitle}</h2>
          <p>
            {a.contactBody}{' '}
            <a href={site.pluginReleasesUrl} target="_blank" rel="noopener noreferrer">
              GitHub Releases
            </a>
            .{' '}
            <Link to="/community/qna/">{a.qnaLink}</Link>
            {' · '}
            <Link to="/privacy/">{a.privacyLink}</Link>
          </p>
        </section>
      </article>
    </>
  );
}
