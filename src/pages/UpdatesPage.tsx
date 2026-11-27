import { PageHeader } from '../components/ui/PageHeader';
import { site } from '../config/site';
import { UPDATES } from '../data/updates';
import { useI18n } from '../i18n/useI18n';

export function UpdatesPage() {
  const { t } = useI18n();
  const u = t.updates;

  return (
    <>
      <PageHeader title={u.pageTitle} description={u.pageDescription} />
      <p className="updates-intro">{u.intro}</p>
      <ol className="updates-list">
        {UPDATES.map((entry) => (
          <li key={entry.id} className="updates-item">
            <header className="updates-item__head">
              <time dateTime={entry.date}>{entry.date}</time>
              <h2>{entry.title}</h2>
            </header>
            <p>{entry.summary}</p>
            <ul>
              {entry.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {entry.releaseTag ? (
              <p className="updates-item__link">
                <a
                  href={`${site.pluginReleasesUrl}/tag/${entry.releaseTag}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {u.releaseLink.replace('{tag}', entry.releaseTag)} ↗
                </a>
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </>
  );
}
