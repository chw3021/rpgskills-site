/**
 * Build step 4/4: fails the build when the static output breaks basic SEO or loading guarantees.
 *
 * Checks every dist/**\/index.html: language, hreflang, one title (unique), meta description, h1 with text,
 * self-referencing canonical (noindex for community lists), and that every /rpgskills-site/ asset or page link it references exists.
 * Checks sitemap.xml: every URL maps to a prerendered file whose canonical equals that URL.
 * Checks 404.html: noindex and no canonical.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://chw3021.github.io/rpgskills-site';
const BASE = '/rpgskills-site/';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const errors = [];

async function findIndexFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return entry.name === 'assets' ? [] : findIndexFiles(full);
      return entry.name === 'index.html' ? [full] : [];
    }),
  );
  return nested.flat();
}

/** "/rpgskills-site/classes/" → dist/classes/index.html, "/rpgskills-site/logo.svg" → dist/logo.svg */
function localTarget(urlPath) {
  const rel = decodeURIComponent(urlPath.slice(BASE.length).split(/[?#]/)[0]);
  if (rel === '' || rel.endsWith('/') || !path.extname(rel)) return path.join(distDir, rel, 'index.html');
  return path.join(distDir, rel);
}

function first(html, pattern) {
  return pattern.exec(html)?.[1];
}

const titles = new Map();
const expectedSitemap = new Set();
const files = await findIndexFiles(distDir);

for (const file of files) {
  const html = await readFile(file, 'utf-8');
  const rel = path.relative(distDir, path.dirname(file)).split(path.sep).filter(Boolean).join('/');
  const expectedUrl = `${SITE_URL}/${rel ? `${rel}/` : ''}`;
  const label = `/${rel}${rel ? '/' : ''}`;

  // SVG <title> tooltips live in <body>, so only the head is checked for the document title.
  const head = html.slice(0, html.indexOf('</head>'));
  const korean = label.startsWith('/ko/');
  const route = korean ? label.slice(3) : label;
  const lang = korean ? 'ko' : 'en';
  if (!html.includes(`<html lang="${lang}">`)) errors.push(`${label}: wrong document language`);
  if (!head.includes(`property="og:locale" content="${korean ? 'ko_KR' : 'en_US'}"`)) errors.push(`${label}: wrong OG locale`);
  if (korean && !/[가-힣]/.test(first(head, /<meta name="description" content="([^"]+)"/) ?? '')) {
    errors.push(`${label}: missing Korean description`);
  }
  if (route === '/installation/' && (!html.includes('Java 25') || html.includes('Java 21'))) {
    errors.push(`${label}: incorrect Java requirement`);
  }
  if ((head.match(/<title>/g) ?? []).length !== 1) errors.push(`${label}: expected exactly one <title> in head`);

  const title = first(head, /<title>([^<]+)<\/title>/);
  if (!title) errors.push(`${label}: empty title`);
  else if (titles.has(title)) errors.push(`${label}: title duplicates ${titles.get(title)}`);
  else titles.set(title, label);

  if (!first(html, /<meta name="description" content="([^"]+)"/)) errors.push(`${label}: missing description`);
  if (!/<h1[^>]*>[^<]*\S/.test(html)) errors.push(`${label}: missing h1 text`);

  const canonical = first(html, /<link rel="canonical" href="([^"]+)"/);
  if (route.startsWith('/community/')) {
    if (head.includes('hreflang=')) errors.push(`${label}: unexpected hreflang`);
    if (canonical || !head.includes('name="robots" content="noindex"')) errors.push(`${label}: board must be noindex without canonical`);
  } else {
    expectedSitemap.add(expectedUrl);
    if (canonical !== expectedUrl) errors.push(`${label}: canonical ${canonical} !== ${expectedUrl}`);
    for (const code of ['en', 'ko', 'x-default']) {
      const target = (code === 'ko' ? '/ko' : '') + route;
      if (!head.includes(`rel="alternate" hreflang="${code}" href="${SITE_URL}${target}"`) ||
          !existsSync(localTarget(BASE + target.slice(1)))) errors.push(`${label}: invalid alternate ${code}`);
    }
  }

  if (!head.includes('name="google-adsense-account"')) errors.push(`${label}: missing account verification`);
  if (html.includes('adsbygoogle.js')) errors.push(`${label}: unexpected global ad script`);
  if (/^(community\/|donate$|privacy$|download$|about$)/.test(route.slice(1)) && html.includes('class="adsbygoogle"')) {
    errors.push(`${label}: unexpected display unit`);
  }

  const body = html.slice(html.indexOf('<body'));
  if (body.includes(`href="${SITE_URL}`)) errors.push(`${label}: use language-aware internal links`);
  for (const [, href] of body.matchAll(/<a [^>]*href="(\/rpgskills-site\/[^"]*)"[^>]*>/g)) {
    if (href.startsWith(BASE + 'ko/') === korean) continue;
    if (href !== BASE + (korean ? '' : 'ko/') + route.slice(1)) errors.push(`${label}: wrong language link ${href}`);
  }
  for (const [, ref] of html.matchAll(/(?:src|href)="(\/rpgskills-site\/[^"]*)"/g)) {
    if (!existsSync(localTarget(ref))) errors.push(`${label}: broken reference ${ref}`);
  }
}

const sitemap = await readFile(path.join(distDir, 'sitemap.xml'), 'utf-8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
for (const lang of ['en', 'ko']) {
  const subset = await readFile(path.join(distDir, `sitemap-${lang}.xml`), 'utf-8');
  const urls = [...subset.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expected = sitemapUrls.filter((url) => url.startsWith(SITE_URL + '/ko/') === (lang === 'ko'));
  if (!urls.length || urls.join() !== expected.join()) errors.push(`sitemap-${lang}.xml: incorrect page set`);
}
for (const url of expectedSitemap) {
  if (!sitemapUrls.includes(url)) errors.push(`sitemap.xml: missing ${url}`);
}
const textMap = await readFile(path.join(distDir, 'sitemap.txt'), 'utf-8');
if (textMap !== sitemapUrls.join('\n') + '\n') errors.push('sitemap.txt: incorrect URLs');
if (sitemapUrls.length === 0) errors.push('sitemap.xml: no URLs');
if (new Set(sitemapUrls).size !== sitemapUrls.length) errors.push('sitemap.xml: duplicate URLs');
for (const url of sitemapUrls) {
  if (!url.startsWith(`${SITE_URL}/`) || url.includes('#')) {
    errors.push(`sitemap.xml: invalid URL ${url}`);
    continue;
  }
  const file = localTarget(`${BASE}${url.slice(SITE_URL.length + 1)}`);
  if (!existsSync(file)) {
    errors.push(`sitemap.xml: ${url} has no prerendered file`);
    continue;
  }
  const html = await readFile(file, 'utf-8');
  if (!html.includes(`<link rel="canonical" href="${url}"`)) errors.push(`sitemap.xml: ${url} canonical mismatch`);
  if (html.includes('name="robots" content="noindex"')) errors.push(`sitemap.xml: ${url} is noindex`);
}

const notFound = await readFile(path.join(distDir, '404.html'), 'utf-8');
if (!notFound.includes('<meta name="robots" content="noindex"')) errors.push('404.html: missing noindex');
if (notFound.includes('rel="canonical"')) errors.push('404.html: must not have a canonical');

if (notFound.includes('adsbygoogle')) errors.push('404.html: unexpected ad code');

if (errors.length > 0) {
  console.error(`SEO verification failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`SEO verification passed: ${files.length} pages, ${sitemapUrls.length} sitemap URLs, 404.html.`);
