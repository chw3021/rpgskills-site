import { useEffect, useState } from 'react';
import { downloads } from '../config/downloads';
import { site, type SupportedMcVersion } from '../config/site';
import type { ReleaseInfo } from '../types/release';

type GithubRelease = {
  tag_name?: string;
  prerelease?: boolean;
  draft?: boolean;
  assets?: { name: string; browser_download_url: string }[];
};

type ReleaseState =
  | { status: 'loading' | 'unavailable' }
  | { status: 'ready'; releases: GithubRelease[] };

const apiBase = `https://api.github.com/repos/${site.githubOrg}/${site.pluginReleaseRepo}`;

async function fetchReleases(signal: AbortSignal): Promise<GithubRelease[]> {
  const latest = await fetch(`${apiBase}/releases/latest`, { signal, cache: 'no-cache' });
  if (latest.ok) {
    return [(await latest.json()) as GithubRelease];
  }
  if (latest.status === 404) {
    const list = await fetch(`${apiBase}/releases?per_page=30`, { signal });
    if (list.ok) {
      return (await list.json()) as GithubRelease[];
    }
  }
  throw new Error('release_unavailable');
}

export function useLatestRelease(mcVersion: SupportedMcVersion): ReleaseInfo {
  const [state, setState] = useState<ReleaseState>({ status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    let disposed = false;
    void fetchReleases(controller.signal)
      .then((releases) => {
        if (!Array.isArray(releases) || releases.some((release) => !Array.isArray(release?.assets))) {
          throw new Error('invalid_release');
        }
        if (!disposed) setState({ status: 'ready', releases });
      })
      .catch(() => {
        if (!disposed) setState({ status: 'unavailable' });
      })
      .finally(() => clearTimeout(timer));
    return () => {
      disposed = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  // Derive the link in the same render as the selected tab, including while the API is pending.
  if (state.status === 'ready') {
    for (const release of state.releases) {
      if (release.draft || release.prerelease) continue;
      const asset = release.assets?.find((entry) =>
        typeof entry?.name === 'string' && downloads.jar.matchesAsset(entry.name, mcVersion),
      );
      if (asset?.browser_download_url) {
        return {
          version: release.tag_name ?? 'latest',
          jarUrl: asset.browser_download_url,
          loading: false,
          directJar: true,
          mcVersion,
        };
      }
    }

    return {
      version: '',
      jarUrl: site.pluginReleasesUrl,
      loading: false,
      directJar: false,
      mcVersion,
      error: 'no_jar_on_github',
    };
  }

  return {
    version: '',
    jarUrl: downloads.jar.fallbackUrl(mcVersion),
    loading: state.status === 'loading',
    directJar: true,
    mcVersion,
    error: state.status === 'unavailable' ? 'release_unavailable' : undefined,
  };
}
