export type Locale = 'en' | 'ko';

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
};

export type FeatureSection = {
  title: string;
  items: string[];
};

export type InstallStep = {
  title: string;
  body: string;
};

export type CommandRow = {
  cmd: string;
  desc: string;
};

export type ReportChannel = {
  label: string;
  description: string;
};

export type FactRow = {
  label: string;
  value: string;
};

export type GuideKey = 'installation' | 'classes' | 'skills' | 'simulator' | 'monsters' | 'download';

export type SkillsTranslations = {
  pageTitle: string;
  pageDescription: string;
  intro: string;
  /** `{skills}` and `{classes}` are replaced with counts computed from the class data */
  statsLine: string;
  layoutTitle: string;
  layoutItems: string[];
  typesTitle: string;
  types: { name: string; body: string }[];
  controlsTitle: string;
  controlsBody: string;
  elementsTitle: string;
  /** `{list}` is replaced with the localized element names */
  elementsBody: string;
  indexTitle: string;
  indexHint: string;
  /** `{name}` is replaced with the class name */
  classLink: string;
  /** `{count}` is replaced with the number of skills */
  skillCount: string;
};

export type MonstersTranslations = {
  pageTitle: string;
  pageDescription: string;
  intro: string;
  /** `{monsters}` and `{zones}` are replaced with counts computed from the monster data */
  statsLine: string;
  jumpLabel: string;
  biomesLabel: string;
  hpLabel: string;
  /** `{scale}` is replaced with the raid-phase HP multiplier */
  hpScales: string;
  baseLabel: string;
  storyLabel: string;
  comboBoss: string;
  raidBoss: string;
  bossesTitle: string;
  /** `{count}` is replaced with the number spawned at once */
  pack: string;
  replaces: Record<'undead' | 'spider' | 'creeper' | 'enderman' | 'guardian' | 'bee' | 'ocean' | 'end', string>;
};

export type SimulatorTranslations = {
  pageTitle: string;
  pageDescription: string;
  intro: string;
  disclaimer: string;
  classLabel: string;
  levelLabel: string;
  compareLabel: string;
  changeCol: string;
  example: string;
  exampleLink: string;
  attackLabel: string;
  classPageLink: string;
  skillCol: string;
  keyCol: string;
  formulaCol: string;
  /** `{level}` is replaced with the selected skill level */
  valueCol: string;
  estimateCol: string;
  noteCol: string;
  /** Translations of the Korean notes in the plugin skeleton; unknown notes are shown as-is */
  noteLabels: Record<string, string>;
};

export type ClassesTranslations = {
  pageTitle: string;
  pageDescription: string;
  tabListLabel: string;
  tabClasses: string;
  tabCrafting: string;
  archetypesTitle: string;
  rolesTitle: string;
  rosterTitle: string;
  rosterHint: string;
  filterArchetype: string;
  filterRole: string;
  filterAll: string;
  showingCount: string;
  viewDetail: string;
  equipmentLabel: string;
  portraitZoom: string;
  closeLightbox: string;
  archetypeLabels: Record<
    | 'warrior'
    | 'shooter'
    | 'fighter'
    | 'mage'
    | 'technician'
    | 'marine'
    | 'avenger'
    | 'battleLine',
    string
  >;
  roleLabels: Record<'assault' | 'nuker' | 'suppressor' | 'supporter', string>;
  difficulty: Record<'easy' | 'normal' | 'hard', string>;
  stats: {
    attack: string;
    defence: string;
    control: string;
    support: string;
    area: string;
    range: string;
    mobility: string;
  };
};

export type ClassDetailTranslations = {
  pageTitle: string;
  notFoundTitle: string;
  notFoundBody: string;
  backToRoster: string;
  classIndex: string;
  storyTitle: string;
  skillsTitle: string;
  skillsHint: string;
  elementLabel: string;
  elementEarth: string;
  elementWind: string;
  elementFire: string;
  elementPoison: string;
  elementLightning: string;
  elementWater: string;
  elementDark: string;
  elementFrost: string;
  chainHint: string;
  sectionBase: string;
  sectionLimit1: string;
  sectionLimit2: string;
  tierBase: string;
  tierLimit1: string;
  tierLimit2: string;
  proficiencyHint: string;
  unlockAt: string;
  inputLabel: string;
  followUp: string;
  passive: string;
  ultimate: string;
  masterLevel: string;
  allSkills: string;
};

export type CommunityBoardCopy = {
  pageTitle: string;
  pageDescription: string;
  newPost: string;
  writePost: string;
  editPost: string;
  empty: string;
  noSearchResults: string;
  notFound: string;
  searchPlaceholder: string;
  titlePlaceholder: string;
  bodyPlaceholder: string;
  submit: string;
  saveEdit: string;
  back: string;
  comments: string;
  commentPlaceholder: string;
  addComment: string;
  deletePost: string;
  deleteComment: string;
  solved: string;
  markSolved: string;
  markOpen: string;
  solvedBadge: string;
  prevPage: string;
  nextPage: string;
  confirmDeletePost: string;
  confirmDeleteComment: string;
};

export type StoryChapter = {
  title: string;
  paragraphs: string[];
};

export type StoryTranslations = {
  pageTitle: string;
  pageDescription: string;
  epigraph: string;
  teaserLabel: string;
  teaserTitle: string;
  teaserParagraphs: string[];
  readFull: string;
  chapters: StoryChapter[];
  ctaTitle: string;
  ctaBody: string;
  ctaClasses: string;
  ctaDownload: string;
};

export type CraftingTranslations = {
  title: string;
  intro: string;
  smithTitle: string;
  smithBody: string;
  alternateTools: string;
  mirrorNote: string;
  legendMaterial: string;
  legendStick: string;
  legendMaterialShort: string;
  legendStickShort: string;
  recipeNames: Record<'knuckle' | 'wand' | 'dagger', string>;
};

export type Translations = {
  meta: {
    htmlLang: string;
  };
  nav: {
    home: string;
    roblox: string;
    groupBackground: string;
    groupDownload: string;
    groupCommunity: string;
    story: string;
    features: string;
    classes: string;
    skills: string;
    monsters: string;
    simulator: string;
    install: string;
    download: string;
    updates: string;
    guides: string;
    boardFree: string;
    boardQna: string;
    support: string;
    donate: string;
    ariaMain: string;
    menu: string;
  };
  community: {
    firebaseNotConfigured: string;
    authLoading: string;
    signInHint: string;
    signInGoogle: string;
    signOut: string;
    todayVisitors: string;
    loading: string;
    errorGeneric: string;
    pageOf: string;
    cancel: string;
    edited: string;
    free: CommunityBoardCopy;
    qna: CommunityBoardCopy;
  };
  lang: {
    label: string;
    en: string;
    ko: string;
  };
  theme: {
    label: string;
    paper: string;
    moss: string;
    emerald: string;
    wither: string;
    nether: string;
  };
  hero: {
    subtitle: string;
    tagline: string;
    intro: string;
    download: string;
    spigot: string;
    curseforge: string;
    modrinth: string;
    koreaminecraft: string;
    platformsLabel: string;
    gettingStarted: string;
    compatible: string;
    mcVersionLabel: string;
    battleImageAlt: string;
  };
  home: {
    whyTitle: string;
    viewAllFeatures: string;
    viewClasses: string;
    championsTitle: string;
    championsHint: string;
    factsTitle: string;
    /** `{versions}` is replaced with the supported Minecraft versions */
    facts: FactRow[];
    guidesTitle: string;
    guides: Record<GuideKey, { title: string; body: string }>;
    writtenGuidesTitle: string;
    updatesTitle: string;
    updatesBody: string;
    updatesCta: string;
  };
  updates: {
    pageTitle: string;
    pageDescription: string;
    intro: string;
    releaseLink: string;
  };
  guidesIndex: {
    pageTitle: string;
    pageDescription: string;
    intro: string;
  };
  about: {
    pageTitle: string;
    pageDescription: string;
    intro: string;
    whoTitle: string;
    whoBody: string;
    siteTitle: string;
    siteBody: string;
    contactTitle: string;
    contactBody: string;
    qnaLink: string;
    privacyLink: string;
  };
  skills: SkillsTranslations;
  monsters: MonstersTranslations;
  simulator: SimulatorTranslations;
  notFound: {
    title: string;
    body: string;
    home: string;
  };
  story: StoryTranslations;
  classes: ClassesTranslations;
  classDetail: ClassDetailTranslations;
  crafting: CraftingTranslations;
  features: {
    pageTitle: string;
    pageDescription: string;
    sections: FeatureSection[];
  };
  install: {
    pageTitle: string;
    pageDescription: string;
    requirementsTitle: string;
    /** `{versions}` is replaced with the supported Minecraft versions */
    requirements: FactRow[];
    downloadTitle: string;
    /** `{jars}` is replaced with the JAR file names */
    downloadBody: string;
    downloadCta: string;
    releasesCta: string;
    stepsTitle: string;
    steps: InstallStep[];
    firstRunTitle: string;
    firstRunSteps: string[];
    commandsTitle: string;
    commandsMore: string;
    commandsMoreLink: string;
    troubleshootingTitle: string;
    troubleshootingBody: string;
    reportIssue: string;
    supportLink: string;
  };
  download: {
    pageTitle: string;
    pageDescription: string;
    pluginJar: string;
    mcVersionSelect: string;
    latestFromGithub: string;
    loading: string;
    apiFallback: string;
    downloadJar: string;
    allReleases: string;
    resourcePackGithub: string;
    resourcePackGithubMeta: string;
    downloadZip: string;
    repository: string;
    noGithubReleaseHint: string;
    getJarFromSpigot: string;
  };
  support: {
    pageTitle: string;
    pageDescription: string;
    reportTitle: string;
    reportIntro: string;
    faqTitle: string;
    commandsTitle: string;
    playerCommands: string;
    partyCommands: string;
    adminCommands: string;
    commandCol: string;
    descriptionCol: string;
    reportChannels: ReportChannel[];
    bugReportChecklist: string[];
  };
  donate: {
    pageTitle: string;
    pageDescription: string;
    intro: string;
    introBold: string;
    paypalButton: string;
    githubSponsorsButton: string;
    disclaimer1: string;
    disclaimer2: string;
  };
  privacy: {
    pageTitle: string;
    pageDescription: string;
    updated: string;
    intro: string;
    adsTitle: string;
    adsBody: string;
    cookiesTitle: string;
    cookiesBody: string;
    dataTitle: string;
    dataBody: string;
    ticketsTitle: string;
    ticketsBody: string;
    contactTitle: string;
    contactBody: string;
    contactLink: string;
  };
  footer: {
    spigot: string;
    curseforge: string;
    modrinth: string;
    koreaminecraft: string;
    releases: string;
    website: string;
    updates: string;
    guides: string;
    about: string;
    privacy: string;
  };
  commands: {
    player: CommandRow[];
    party: CommandRow[];
    admin: CommandRow[];
  };
  faq: FaqEntry[];
};
