import { PageHeader } from '../components/ui/PageHeader';
import { site } from '../config/site';
import { useI18n } from '../i18n/useI18n';

export function PrivacyPage() {
  const { t } = useI18n();
  const p = t.privacy;

  return (
    <>
      <PageHeader title={p.pageTitle} description={p.pageDescription} />
      <article className="privacy-doc">
        <p className="privacy-updated">{p.updated}</p>
        <p>{p.intro}</p>
        <section>
          <h2>{p.adsTitle}</h2>
          <p>{p.adsBody}</p>
          <a href="https://myadcenter.google.com/">Google My Ad Center</a>
        </section>
        <section>
          <h2>{p.cookiesTitle}</h2>
          <p>{p.cookiesBody}</p>
        </section>
        <section>
          <h2>{p.dataTitle}</h2>
          <p>{p.dataBody}</p>
        </section>
        <section>
          <h2>{p.ticketsTitle}</h2>
          <p>{p.ticketsBody}</p>
        </section>
        <section>
          <h2>{p.contactTitle}</h2>
          <p>
            {p.contactBody}{' '}
            <a href={`${site.pluginPublicRepoUrl}/issues`} target="_blank" rel="noopener noreferrer">
              {p.contactLink}
            </a>
          </p>
        </section>
      </article>
    </>
  );
}
