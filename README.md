# RPGSkills Website

Official documentation and download site for [RPGSkills](https://www.spigotmc.org/resources/rpgskills.122034/), a free Minecraft RPG plugin with classes and skills for Paper and Spigot.

**English:** https://chw3021.github.io/rpgskills-site/

**한국어:** https://chw3021.github.io/rpgskills-site/ko/

Each indexable route has English and Korean HTML with its own canonical and reciprocal hreflang links. Korean links open in Korean. On unprefixed links, the browser respects a saved language choice or defaults to Korean for a Korean browser or Seoul time zone. Keep the path after the language prefix identical for both versions.

## Official links

| Page | URL |
|------|-----|
| Introduction | https://chw3021.github.io/rpgskills-site/ |
| Installation guide | https://chw3021.github.io/rpgskills-site/installation/ |
| Classes (32) | https://chw3021.github.io/rpgskills-site/classes/ |
| Skills and skill trees | https://chw3021.github.io/rpgskills-site/skills/ |
| Download | https://chw3021.github.io/rpgskills-site/download/ |
| Commands, FAQ and support | https://chw3021.github.io/rpgskills-site/support/ |
| Plugin releases (JAR) | https://github.com/chw3021/rpgskills-releases/releases |
| Resource pack | https://github.com/chw3021/RpgSkills |
| Sitemap | https://chw3021.github.io/rpgskills-site/sitemap.xml |

Old hash links such as `/rpgskills-site/#/install` are rewritten in the browser to the new paths (client-side, not an HTTP redirect).

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The build runs four steps:

1. `tsc` and `vite build` (client bundle in `dist/`).
2. `vite build --ssr src/entry-server.tsx` (temporary `dist-ssr/`).
3. `scripts/prerender.mjs` writes `dist/<path>/index.html` for every content page, `dist/404.html` (noindex SPA fallback for community posts), and `dist/sitemap.xml`.
4. `scripts/verify-seo.mjs` fails the build if language alternates are missing, if a content page lacks a title, description, canonical, or h1, if a community list lacks noindex, if a title repeats, if the sitemap and canonicals disagree, or if a referenced asset is missing.

Per-page titles, descriptions, and sitemap membership live in `src/seo/pageMeta.ts`. Add new routes there as well as in `src/routes/index.tsx`.

SEO and Search Console notes: [docs/SEO.md](docs/SEO.md).

## Manual deploy

```bash
npm run deploy
```

GitHub Actions also deploys on every push to `main` (see `.github/workflows/deploy-site.yml`).

## GitHub Pages setup

1. Push `main` branch (Actions builds and deploys automatically).
2. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions** (not “Deploy from a branch”).
3. Open **https://chw3021.github.io/rpgskills-site/** (the domain homepage lives in the separate `chw3021.github.io` repository).

If you previously used the `gh-pages` branch, switch the source to **GitHub Actions** and re-run the deploy workflow.

## Plugin releases

JAR downloads come from [rpgskills-releases](https://github.com/chw3021/rpgskills-releases/releases).

## Maintaining the public guides

When a plugin release goes live, regenerate the calculator from the **released** revision of
`rpgskills-common/src/main/resources/Config/skill-coefficients-skeleton.yml` with
`npm run sync:coefficients -- <file>`. Check the worked example in both locales and the domain
article, then update the release notes. When adding a Minecraft version, check both the JAR and
pack assets and the matching table in the domain homepage.

Keep the static publisher meta tag and the domain's ads.txt for verification. The site loads a
manual footer unit only with both AdSense secrets set. Leave Auto ads off for this site because
the SDK can stay loaded across client-side navigation. Community, error, download, donation,
privacy and about screens do not mount the manual unit.
