export type UpdateEntry = {
  id: string;
  date: string;
  title: string;
  summary: string;
  highlights: string[];
  releaseTag?: string;
};

/**
 * Keep newest first. Separate published plugin releases from documentation changes.
 */
export const UPDATES: UpdateEntry[] = [
  {
    id: '2026-12-skill-comparison',
    date: '2026-12-21',
    title: 'Compare skill levels using the v1.0.24 defaults',
    summary:
      'The calculator now uses the 753 coefficient entries in the v1.0.24 configuration reference. Some Cavalryman and other class values still reflected earlier builds.',
    highlights: [
      'Open the calculator from a class guide to keep that class selected.',
      'Choose two levels to see the change in each coefficient and the per-hit estimate for scaled damage.',
      'Copy the address to share your class, levels and attack value. Server-specific overrides still need to be checked in config.yml.',
    ],
    releaseTag: 'v1.0.24',
  },
  {
    id: '2026-12-guides',
    date: '2026-12-07',
    title: 'Player and operator guides',
    summary:
      'Added long-form guides for the first session, class choice, and running the plugin, plus an About page that states who publishes the docs.',
    highlights: [
      'First hour: class menu, skill GUI, and the commands that explain a weak hit',
      'Class choice: how the 8 by 4 grid maps to weapons and roles',
      'Server operators: JAR lines, raid world folders, resource pack, and bug-report checklist',
    ],
  },
  {
    id: '2026-11-site-adsense-docs',
    date: '2026-11-27',
    title: 'Documentation hub and privacy maintenance',
    summary:
      'Clarified the GitHub Pages root hub, kept the privacy policy current, and published this Updates page so install and release guidance stay easy to find.',
    highlights: [
      'Domain root now explains RPGSkills and links into the maintained guides',
      'Privacy policy remains linked from the footer for cookies and community sign-in',
      'Operators can track curated release notes on this page instead of only GitHub raw text',
    ],
  },
  {
    id: 'v1.0.24',
    date: '2026-11-13',
    title: 'RPGSkills v1.0.24 — Minecraft 26.3 JARs',
    summary:
      'Public release mirror adds a dedicated JAR for Minecraft / Spigot API 26.3 while keeping 26.2 and 26.1.2 builds.',
    highlights: [
      'Download page: pick MC 26.3, 26.2, or 26.1.2 and install the matching JAR',
      'Site install and download guides updated for the three supported API lines',
      'Resource pack download remains optional for custom weapon, armor, and monster visuals',
    ],
    releaseTag: 'v1.0.24',
  },
  {
    id: 'v1.0.23',
    date: '2026-10-30',
    title: 'RPGSkills v1.0.23',
    summary: 'Maintenance release on the public download mirror for servers on 26.2 and 26.1.2.',
    highlights: [
      'Continue using the Download page version selector so the JAR matches /version on your server',
      'Report bugs with full console logs, plugin list, and exact RPGSkills JAR name',
    ],
    releaseTag: 'v1.0.23',
  },
  {
    id: 'v1.0.22',
    date: '2026-10-29',
    title: 'RPGSkills v1.0.22',
    summary: 'Public mirror update for Paper/Spigot operators following the 26.x API lines.',
    highlights: [
      'Official docs stay on this site; Spigot is for reviews and discussion',
      'Class, skill, and monster pages remain the primary reference for gameplay systems',
    ],
    releaseTag: 'v1.0.22',
  },
];
