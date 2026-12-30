export const site = {
  name: 'RPGSkills',
  robloxUrl: 'https://www.roblox.com/games/87434375477249/RPGSkills',
  tagline: 'Transform your Minecraft server into an RPG adventure',
  /** Default / recommended Minecraft line (newest first in supportedMcVersions) */
  mcVersion: '26.3',
  /** Matches recommended rpgskills-mc263 spigot-api */
  spigotApiVersion: '26.3',
  /** Supported MC / Spigot API lines — newest first */
  supportedMcVersions: ['26.3', '26.2', '26.1.2'] as const,
  spigotUrl: 'https://www.spigotmc.org/resources/rpgskills.122034/',
  curseforgeUrl: 'https://www.curseforge.com/minecraft/bukkit-plugins/rpgskills-by-chw3021',
  modrinthUrl: 'https://modrinth.com/plugin/rpgskills?loader=bukkit',
  koreaminecraftUrl: 'https://www.koreaminecraft.net/plugins/4245632',
  /** Private source — not used for JAR downloads */
  pluginRepo: 'https://github.com/chw3021/rpgskills.github.io',
  /** Public mirror — GitHub Releases API + direct JAR URLs */
  pluginReleaseRepo: 'rpgskills-releases',
  pluginPublicRepoUrl: 'https://github.com/chw3021/rpgskills-releases',
  pluginReleasesUrl: 'https://github.com/chw3021/rpgskills-releases/releases',
  resourcePackRepo: 'https://github.com/chw3021/RpgSkills',
  githubOrg: 'chw3021',
  siteUrl: 'https://chw3021.github.io/rpgskills-site',
  paypalDonateUrl: 'https://www.paypal.com/ncp/payment/4E3ZVDBYBCW62',
  githubSponsorsUrl: 'https://github.com/sponsors/chw3021',
} as const;

export type SupportedMcVersion = (typeof site.supportedMcVersions)[number];

/** Main documentation pages linked from the home page and footer (router paths, trailing slash). */
export const guideLinks = {
  installation: '/installation/',
  classes: '/classes/',
  skills: '/skills/',
  simulator: '/simulator/',
  monsters: '/monsters/',
  download: '/download/',
} as const;
