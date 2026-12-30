import { site } from '../config/site';
import { GUIDES } from '../data/guides';
import { CLASSES } from '../data/classCatalog';
import { getClassDetail } from '../data/classDetails';
import { locales, localeOf, localePrefix, type Locale } from '../i18n';

/**
 * Single source of truth for per-URL metadata.
 * Used by the build-time prerender (head tags, page list, sitemap) and by the client at runtime,
 * so titles/descriptions/canonicals stay identical before and after JavaScript runs.
 */
export type PageMeta = {
  /** Router path with leading and trailing slash, e.g. "/classes/" ("/" for home) */
  path: string;
  title: string;
  description: string;
  image: string;
  noindex?: boolean;
  /** Include in sitemap.xml (prerendered, indexable content pages only) */
  sitemap?: boolean;
  jsonLd?: object;
};

const OG_IMAGE = `${site.siteUrl}/hero-battle.png`;
const BRAND_SUFFIX = 'RPGSkills Minecraft RPG Plugin';

function localizedPages(locale: Locale): Omit<PageMeta, 'image'>[] {
  const t = locales[locale];
  const korean = locale === 'ko';
  return [
    {
      path: '/',
      title: korean ? 'RPGSkills - 마인크래프트 무료 RPG 플러그인과 32개 직업' : 'RPGSkills – Free Minecraft RPG Plugin for Paper & Spigot',
      description: korean
        ? '마인크래프트 Paper·Spigot 서버에 32개 직업과 스킬 트리, 커스텀 몬스터, 퀘스트, 보스 레이드와 파티를 추가하는 무료 RPG 플러그인입니다.'
        : 'Add 32 classes, skill trees, quests and boss raids to your Minecraft server. Download the free plugin for Paper or Spigot and follow the setup guide.',
      sitemap: true,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.name,
        url: `${site.siteUrl}${localePrefix(locale)}/`,
        inLanguage: locale,
      },
    },
    {
      path: '/installation/',
      title: korean ? 'Paper·Spigot 서버에 RPGSkills 설치하기 | RPGSkills' : `How to Install RPGSkills on Paper or Spigot | ${site.name}`,
      description: korean
        ? 'Java 25로 Paper·Spigot 서버를 준비하고 마인크래프트 버전에 맞는 RPGSkills JAR와 리소스팩을 설치하는 방법과 첫 직업 선택 과정을 안내합니다.'
        : 'Install the RPGSkills Minecraft RPG plugin: Java 25, the right JAR for Minecraft 26.3, 26.2, or 26.1.2, resource pack setup, first commands, and troubleshooting.',
      sitemap: true,
    },
    {
      path: '/classes/',
      title: korean ? '마인크래프트 32개 직업과 무기 조합식 | RPGSkills' : `32 Minecraft RPG Classes: Weapons & Skill Trees | RPGSkills`,
      description: korean
        ? 'RPGSkills 8개 계열과 4개 역할별로 직업을 비교하고 추천 장비, 능력치, 스킬 트리와 무기 조합식을 확인하세요.'
        : 'Browse all 32 RPGSkills classes across 8 archetypes and 4 roles, with recommended gear, stats, skill trees, and custom weapon crafting recipes.',
      sitemap: true,
    },
    {
      path: '/skills/',
      title: `${t.skills.pageTitle} | ${site.name}`,
      description: t.skills.pageDescription,
      sitemap: true,
    },
    {
      path: '/monsters/',
      title: korean ? '몬스터와 보스 도감 | RPGSkills' : `Monster Encyclopedia - ${BRAND_SUFFIX}`,
      description: t.monsters.pageDescription,
      sitemap: true,
    },
    {
      path: '/roblox/',
      title: korean ? 'RPGSkills 로블록스 | 플레이와 32개 직업 가이드' : 'RPGSkills on Roblox | Play and explore 32 classes',
      description: korean
        ? '로블록스에서 RPGSkills를 플레이하세요. 전투 영상과 32개 직업의 무기와 역할을 살펴보고 첫 사냥부터 탑, 원정, 보스 레이드까지 준비하세요.'
        : 'Play RPGSkills on Roblox. Watch combat, compare weapons and roles for 32 classes, and plan your first hunt, solo trials and boss raids.',
      sitemap: true,
    },
    {
      path: '/simulator/',
      title: korean ? '스킬 계수와 예상 피해량 계산기 | RPGSkills' : `Skill Coefficient Calculator | ${site.name}`,
      description: t.simulator.pageDescription,
      sitemap: true,
    },
    {
      path: '/features/',
      title: korean ? '몬스터·장비·퀘스트·레이드와 파티 기능 | RPGSkills' : `Features - ${BRAND_SUFFIX}`,
      description: korean
        ? '바이옴에 따라 달라지는 몬스터, 속성 무기 강화, 퀘스트, 보스 레이드와 파티 등 RPGSkills의 주요 기능을 소개합니다.'
        : 'Custom monsters with biome scaling, combo field bosses, elemental weapon upgrades with /smith, quests, boss raids, parties, and per-world configuration in RPGSkills.',
      sitemap: true,
    },
    {
      path: '/download/',
      title: korean ? '마인크래프트 플러그인과 리소스팩 다운로드 | RPGSkills' : `Download RPGSkills for Minecraft 26.3, 26.2, and 26.1.2 | ${site.name}`,
      description: korean
        ? '마인크래프트 26.3, 26.2, 26.1.2 서버용 RPGSkills 플러그인과 커스텀 장비 및 몬스터 리소스팩을 다운로드하세요.'
        : 'Download the RPGSkills plugin JAR for Minecraft 26.3, 26.2, or 26.1.2 from GitHub Releases, plus the optional resource pack for custom textures.',
      sitemap: true,
    },
    {
      path: '/support/',
      title: korean ? '명령어와 자주 묻는 질문 | RPGSkills' : `Commands, FAQ and Support | ${site.name}`,
      description: korean
        ? '플레이어와 서버 운영자를 위한 RPGSkills 명령어, 설치 및 스킬 관련 질문과 오류 제보 방법을 확인하세요.'
        : 'RPGSkills player, party, and admin commands, frequently asked questions, and how to report bugs through GitHub Issues.',
      sitemap: true,
    },
    {
      path: '/story/',
      title: korean ? '세계관과 위더의 귀환 | RPGSkills' : `Lore: Return of the Wither | ${site.name}`,
      description: t.story.pageDescription,
      sitemap: true,
    },
    {
      path: '/donate/',
      title: korean ? '개발 후원 | RPGSkills' : `Donate | ${site.name}`,
      description: t.donate.pageDescription,
      sitemap: true,
    },
    {
      path: '/updates/',
      title: korean ? '업데이트와 변경 기록 | RPGSkills' : `Updates and Changelog | ${site.name}`,
      description: t.updates.pageDescription,
      sitemap: true,
    },
    {
      path: '/guides/',
      title: korean ? '플레이어와 서버 운영자 가이드 | RPGSkills' : `Guides | ${site.name}`,
      description: t.guidesIndex.pageDescription,
      sitemap: true,
    },
    ...GUIDES.map((guide) => ({
      path: `/guides/${guide.slug}/`,
      title: `${guide[locale].title} | ${site.name}`,
      description: guide[locale].description,
      sitemap: true,
    })),
    {
      path: '/about/',
      title: korean ? '사이트 소개 | RPGSkills' : `About | ${site.name}`,
      description: t.about.pageDescription,
      sitemap: true,
    },
    {
      path: '/privacy/',
      title: korean ? '개인정보 처리방침 | RPGSkills' : `Privacy Policy | ${site.name}`,
      description: t.privacy.pageDescription,
      sitemap: true,
    },
    // Community lists are prerendered so direct access works, but posts load from Firebase at runtime,
    // so they are left out of the sitemap.
    {
      path: '/community/free/',
      title: korean ? '자유게시판 | RPGSkills' : `Free Board | ${site.name} Community`,
      description: t.community.free.pageDescription,
      noindex: true,
    },
    {
      path: '/community/qna/',
      title: korean ? '질문과 답변 | RPGSkills' : `Q&A | ${site.name} Community`,
      description: t.community.qna.pageDescription,
      noindex: true,
    },
  ];
}

const pages = { en: localizedPages('en'), ko: localizedPages('ko') };

function classPageMeta(classId: string, locale: Locale): PageMeta | null {
  const cls = CLASSES.find((c) => c.id === classId);
  const detail = getClassDetail(classId);
  if (!cls || !detail) return null;

  const t = locales[locale];
  const archetype = t.classes.archetypeLabels[cls.archetype];
  const role = t.classes.roleLabels[cls.role];
  const portrait = detail.proficiency.tiers[0]?.portraitFile;
  return {
    path: `${localePrefix(locale)}/classes/${cls.id}/`,
    title: locale === 'ko' ? `${cls.ko.name} 스킬 트리와 추천 장비 | RPGSkills` : `${cls.en.name} Skill Tree, Gear & Controls | RPGSkills`,
    description: locale === 'ko'
      ? `RPGSkills ${cls.ko.name} 공략입니다. ${cls.ko.summary} 추천 장비(${cls.ko.equipment})와 스킬 조작법, 한계 돌파 조건을 확인하세요.`
      : `${cls.en.name} (${archetype}, ${role}): ${cls.en.summary} Gear: ${cls.en.equipment}. Check skill inputs and limit breaks in RPGSkills.`,
    image: portrait ? `${site.siteUrl}/class-icons/${portrait}` : OG_IMAGE,
    sitemap: true,
  };
}

/** "/classes" → "/classes/", "" → "/" */
export function normalizePath(pathname: string): string {
  const withLead = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

export function getPageMeta(pathname: string): PageMeta {
  const path = normalizePath(pathname);
  const locale = localeOf(path);
  const route = path.slice(localePrefix(locale).length);
  const t = locales[locale];

  const page = pages[locale].find((p) => p.path === route);
  if (page) return { ...page, path, image: route === '/roblox/' ? site.siteUrl + '/roblox/cover.png' : OG_IMAGE };

  const classMatch = /^\/classes\/([^/]+)\/$/.exec(route);
  const classMeta = classMatch ? classPageMeta(classMatch[1], locale) : null;
  if (classMeta) return classMeta;

  // Community posts and write/edit forms: user content loaded at runtime, not prerendered.
  if (route.startsWith('/community/')) {
    return {
      path,
      title: `${locale === 'ko' ? '커뮤니티' : 'Community'} | ${site.name}`,
      description: t.community.free.pageDescription,
      image: OG_IMAGE,
      noindex: true,
    };
  }

  return {
    path,
    title: `${t.notFound.title} | ${site.name}`,
    description: t.notFound.body,
    image: OG_IMAGE,
    noindex: true,
  };
}

/** Every URL written as a static HTML file at build time. */
export function getPrerenderPages(): PageMeta[] {
  return (['en', 'ko'] as const).flatMap((locale) => [
    ...pages[locale].map((page) => getPageMeta(localePrefix(locale) + page.path)),
    ...CLASSES.map((cls) => getPageMeta(`${localePrefix(locale)}/classes/${cls.id}/`)),
  ]);
}

function alternates(meta: PageMeta) {
  const route = meta.path.slice(localePrefix(localeOf(meta.path)).length);
  const en = site.siteUrl + route;
  return { en, ko: site.siteUrl + '/ko' + route, 'x-default': en };
}

function ogLocale(meta: PageMeta) {
  return localeOf(meta.path) === 'ko' ? 'ko_KR' : 'en_US';
}

export function canonicalUrl(meta: PageMeta): string {
  return `${site.siteUrl}${meta.path}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Head tags for the prerendered HTML (build time). */
export function renderHeadTags(meta: PageMeta): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = escapeHtml(canonicalUrl(meta));
  const image = escapeHtml(meta.image);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    meta.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    ...(!meta.sitemap ? [] : Object.entries(alternates(meta)).map(([lang, href]) =>
      `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(href)}" />`,
    )),
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:locale" content="${ogLocale(meta)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (meta.jsonLd) {
    // "<" is escaped so the JSON can never close the script element early.
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`,
    );
  }
  return tags.join('\n    ');
}

function upsertHeadTag(selector: string, create: () => HTMLElement, attr: string, value: string | null) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (value === null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/** Keeps head tags in sync after client-side navigation (runtime). */
export function applyPageMeta(meta: PageMeta): void {
  const url = canonicalUrl(meta);
  const named = (name: string) => () => Object.assign(document.createElement('meta'), { name });
  const property = (prop: string) => () => {
    const el = document.createElement('meta');
    el.setAttribute('property', prop);
    return el;
  };

  document.title = meta.title;
  upsertHeadTag('meta[name="description"]', named('description'), 'content', meta.description);
  upsertHeadTag('meta[name="robots"]', named('robots'), 'content', meta.noindex ? 'noindex' : null);
  upsertHeadTag(
    'link[rel="canonical"]',
    () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
    'href',
    meta.noindex ? null : url,
  );
  for (const [lang, href] of Object.entries(alternates(meta))) {
    upsertHeadTag(
      `link[rel="alternate"][hreflang="${lang}"]`,
      () => Object.assign(document.createElement('link'), { rel: 'alternate', hreflang: lang }),
      'href',
      meta.sitemap ? href : null,
    );
  }
  const schema = document.head.querySelector('script[type="application/ld+json"]');
  if (meta.jsonLd) {
    const script = schema ?? document.head.appendChild(document.createElement('script'));
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(meta.jsonLd);
  } else {
    schema?.remove();
  }
  upsertHeadTag('meta[property="og:locale"]', property('og:locale'), 'content', ogLocale(meta));
  upsertHeadTag('meta[property="og:title"]', property('og:title'), 'content', meta.title);
  upsertHeadTag('meta[property="og:description"]', property('og:description'), 'content', meta.description);
  upsertHeadTag('meta[property="og:url"]', property('og:url'), 'content', url);
  upsertHeadTag('meta[property="og:image"]', property('og:image'), 'content', meta.image);
}
