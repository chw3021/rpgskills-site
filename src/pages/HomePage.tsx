import { Link } from 'react-router-dom';
import { Hero } from '../components/home/Hero';
import { StoryTeaser } from '../components/home/StoryTeaser';
import { guideLinks, site } from '../config/site';
import { CLASSES } from '../data/classCatalog';
import { GUIDES } from '../data/guides';
import type { GuideKey } from '../i18n/types';
import { useI18n } from '../i18n/useI18n';

export function HomePage() {
  const { locale, t } = useI18n();
  const sections = t.features.sections;
  const versions = site.supportedMcVersions.join(' / ');

  return (
    <>
      <Hero />
      <Link to="/roblox/" className="rb-banner">
        <img src={import.meta.env.BASE_URL + 'roblox/cover.png'} alt="" width="160" height="90" />
        <span><strong>{locale === 'ko' ? '로블록스에서 RPGSkills 플레이하기' : 'Play RPGSkills on Roblox'}</strong>
          {locale === 'ko' ? '전투 영상과 32개 직업을 살펴보고 바로 시작하세요.' : 'Watch gameplay, explore 32 classes and jump in.'}
        </span>
        <span aria-hidden="true">→</span>
      </Link>
      <section className="home-facts">
        <h2>{t.home.factsTitle}</h2>
        <dl className="fact-list">
          {t.home.facts.map((fact) => (
            <div key={fact.label} className="fact-list__row">
              <dt>{fact.label}</dt>
              <dd>{fact.value.replace('{versions}', versions)}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="home-guides">
        <h2>{t.home.guidesTitle}</h2>
        <div className="card-grid">
          {(Object.keys(guideLinks) as GuideKey[]).map((key) => (
            <Link key={key} to={guideLinks[key]} className="card card--link">
              <h3>{t.home.guides[key].title} →</h3>
              <p>{t.home.guides[key].body}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-guides">
        <h2>{t.home.writtenGuidesTitle}</h2>
        <div className="card-grid">
          {GUIDES.map((guide) => (
            <Link key={guide.slug} to={`/guides/${guide.slug}/`} className="card card--link">
              <h3>{guide[locale].title} →</h3>
              <p>{guide[locale].description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="home-updates">
        <h2>{t.home.updatesTitle}</h2>
        <p>{t.home.updatesBody}</p>
        <div className="btn-row">
          <Link to="/updates/" className="btn btn-secondary">
            {t.home.updatesCta}
          </Link>
        </div>
      </section>
      <StoryTeaser />
      <section className="home-champions">
        <h2>{t.home.championsTitle}</h2>
        <p className="home-champions__hint">{t.home.championsHint}</p>
      </section>
      <section className="home-guides">
        <h2>{locale === 'ko' ? '계열별 직업과 스킬 트리' : 'Skill trees for all 32 Minecraft RPG classes'}</h2>
        <dl className="fact-list">
          {Array.from(new Set(CLASSES.map(cls => cls.archetype))).map(group => (
            <div className="fact-list__row" key={group}>
              <dt>{t.classes.archetypeLabels[group]}</dt>
              <dd className="class-shortcuts">
                {CLASSES.filter(cls => cls.archetype === group).map(cls => (
                  <Link key={cls.id} to={`/classes/${cls.id}/`}>{cls[locale].name}</Link>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="home-why">
        <h2>{t.home.whyTitle}</h2>
        <div className="card-grid card-grid--numbered">
          {sections.slice(0, 3).map((section) => (
            <article key={section.title} className="card card--feature">
              <h3>{section.title}</h3>
              <ul>
                {section.items.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="btn-row">
          <Link to="/features/" className="btn btn-secondary">
            {t.home.viewAllFeatures}
          </Link>
          <Link to="/classes/" className="btn btn-secondary">
            {t.home.viewClasses}
          </Link>
        </div>
      </section>
    </>
  );
}
