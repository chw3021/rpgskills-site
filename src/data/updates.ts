type UpdateCopy = {
  title: string;
  summary: string;
  highlights: string[];
};

export type UpdateEntry = {
  id: string;
  date: string;
  en: UpdateCopy;
  ko: UpdateCopy;
  releaseTag?: string;
};

/**
 * Keep newest first. Separate published plugin releases from documentation changes.
 */
export const UPDATES: UpdateEntry[] = [
  {
    id: 'v1.0.26',
    date: '2027-01-02',
    releaseTag: 'v1.0.26',
    en: {
      title: 'RPGSkills v1.0.26 — Skill activation and inventory fixes',
      summary: 'This patch fixes skill unlocks, point allocation and combat backpack storage on Minecraft 26.3, 26.2 and 26.1.2.',
      highlights: [
        'Flicker Jab, Napalm, Shockwave, Crack and Coral Roots now check their own skill levels. Spreading Arrows keeps its direction during chained dashes.',
        'Arrow Clinic increases the damage enemies take for 10 seconds. With default settings, each hit adds 3% per skill level, up to 90% extra damage.',
        'Skill menus now use the same slots in both languages. Extra points spent on Switch above level 1 are returned when you access the class.',
        'Backpack stacks carry over to the next page. If the backpack is full, items you try to pick up in combat stay on the ground.',
      ],
    },
    ko: {
      title: 'RPGSkills v1.0.26 — 스킬 발동과 배낭 저장 오류 수정',
      summary: '마인크래프트 26.3, 26.2, 26.1.2에서 스킬 습득과 포인트 배분, 전투 중 아이템 보관 문제를 수정했습니다.',
      highlights: [
        '질풍권·네이팜·충격파·균열·산호뿌리가 각 스킬의 레벨을 확인합니다. 화살뿌리기를 연속으로 사용하면 처음 이동한 방향을 유지합니다.',
        '화살치료에 맞은 적은 10초 동안 받는 피해가 증가합니다. 기본 설정에서는 적중할 때마다 스킬 레벨당 3%씩, 최대 90%까지 증가합니다.',
        '한국어와 영어 스킬창에서 같은 위치의 스킬에 포인트를 배분합니다. 환술사 바꿔치기에 1레벨을 초과해 사용한 포인트는 해당 직업을 불러올 때 돌려받습니다.',
        '배낭 한 페이지에 다 들어가지 않는 수량은 다음 페이지에 보관합니다. 전투 중 배낭이 가득 차면 주우려던 아이템은 바닥에 남습니다.',
      ],
    },
  },
  {
    id: 'v1.0.25',
    date: '2026-12-22',
    releaseTag: 'v1.0.25',
    en: {
      title: 'RPGSkills v1.0.25 — In-game class guides and skill calculator',
      summary: 'Open guides in Korean or English from chat. Your first class selection includes links to its controls and calculator.',
      highlights: [
        'Use /rpg wiki and /rpg calculator for your class. Try /rpg guide, /rpg monster, /rpg update and /rpg support for other resources.',
        'Set Website.OnFirstClass to false to hide the first hint or Website.Enabled to false to disable player links.',
        'Wrestler throws and ultimate skills have stronger default coefficients. The calculator includes the new values.',
      ],
    },
    ko: {
      title: 'RPGSkills v1.0.25 — 게임에서 직업 공략과 계산기 열기',
      summary: '게임 언어에 맞춰 한국어 또는 영어 가이드로 연결합니다. 처음 직업을 고르면 조작법과 계산기 링크가 표시됩니다.',
      highlights: [
        '/rpg wiki와 /rpg calculator로 현재 직업의 공략과 계산기를 여세요. /rpg guide, /rpg monster, /rpg update, /rpg support도 추가했습니다.',
        '첫 안내만 끄려면 Website.OnFirstClass를, 플레이어용 링크를 모두 끄려면 Website.Enabled를 false로 설정하세요.',
        '유술가 던지기와 궁극기의 기본 계수를 높이고 계산기에도 반영했습니다.',
      ],
    },
  },
  {
    id: '2026-12-skill-comparison',
    date: '2026-12-21',
    en: {
      title: 'Compare skill levels using the v1.0.24 defaults',
      summary:
        'The calculator now uses the 753 coefficient entries in the v1.0.24 configuration reference. Some Cavalryman and other class values still reflected earlier builds.',
      highlights: [
        'Open the calculator from a class guide to keep that class selected.',
        'Choose two levels to see the change in each coefficient and the per-hit estimate for scaled damage.',
        'Copy the address to share your class, levels and attack value. Server-specific overrides still need to be checked in config.yml.',
      ],
    },
    ko: {
      title: 'v1.0.24 기본값으로 스킬 레벨 비교',
      summary: '기마병 등 일부 직업에 남아 있던 이전 버전 수치를 수정하고 v1.0.24 설정의 계수 753개를 반영했습니다.',
      highlights: [
        '직업 공략에서 계산기를 열면 해당 직업이 선택됩니다.',
        '두 레벨의 계수 변화와 레벨에 따라 배율이 달라지는 스킬의 타격당 예상 피해를 비교할 수 있습니다.',
        '주소를 복사하면 직업, 레벨, 공격력을 공유할 수 있습니다. 서버별 변경값은 config.yml에서 확인하세요.',
      ],
    },
    releaseTag: 'v1.0.24',
  },
  {
    id: '2026-12-guides',
    date: '2026-12-07',
    en: {
      title: 'Player and operator guides',
      summary:
        'Added long-form guides for the first session, class choice, and running the plugin, plus an About page that states who publishes the docs.',
      highlights: [
        'First hour: class menu, skill GUI, and the commands that explain a weak hit',
        'Class choice: how the 8 by 4 grid maps to weapons and roles',
        'Server operators: JAR lines, raid world folders, resource pack, and bug-report checklist',
      ],
    },
    ko: {
      title: '플레이어와 서버 운영자를 위한 가이드',
      summary: '첫 플레이와 직업 선택, 서버 운영 가이드와 사이트 소개를 추가했습니다.',
      highlights: [
        '첫 한 시간에 사용할 명령어와 스킬 조작법',
        '8개 계열과 4개 역할별 직업 선택 방법',
        '버전별 JAR 선택, 레이드 월드와 리소스팩 관리, 오류 제보 방법',
      ],
    },
  },
  {
    id: '2026-11-site-adsense-docs',
    date: '2026-11-27',
    en: {
      title: 'Documentation hub and privacy maintenance',
      summary:
        'Clarified the GitHub Pages root hub, kept the privacy policy current, and published this Updates page so install and release guidance stay easy to find.',
      highlights: [
        'Domain root now explains RPGSkills and links into the maintained guides',
        'Privacy policy remains linked from the footer for cookies and community sign-in',
        'Operators can track curated release notes on this page instead of only GitHub raw text',
      ],
    },
    ko: {
      title: '공식 문서와 개인정보 안내 정비',
      summary: '공식 홈페이지에서 가이드와 업데이트 내역을 찾아보기 쉽게 정리했습니다.',
      highlights: [
        '홈페이지에 RPGSkills 소개와 가이드 링크를 추가했습니다.',
        '방문 집계와 로그인, 쿠키 사용 방식을 안내합니다.',
        '서버 운영자는 이 페이지에서 주요 변경 사항을 확인할 수 있습니다.',
      ],
    },
  },
  {
    id: 'v1.0.24',
    date: '2026-11-13',
    en: {
      title: 'RPGSkills v1.0.24 — Minecraft 26.3 JARs',
      summary:
        'Public release mirror adds a dedicated JAR for Minecraft / Spigot API 26.3 while keeping 26.2 and 26.1.2 builds.',
      highlights: [
        'Download page: pick MC 26.3, 26.2, or 26.1.2 and install the matching JAR',
        'Site install and download guides updated for the three supported API lines',
        'Resource pack download remains optional for custom weapon, armor, and monster visuals',
      ],
    },
    ko: {
      title: 'RPGSkills v1.0.24 — 마인크래프트 26.3 지원',
      summary: '기존 26.2, 26.1.2 빌드에 26.3 전용 JAR를 추가했습니다.',
      highlights: [
        '다운로드 페이지에서 서버에 맞는 세 버전 중 하나를 고르세요.',
        '설치 및 다운로드 안내에 지원 버전을 반영했습니다.',
        '커스텀 외형을 위한 리소스팩은 선택 사항입니다.',
      ],
    },
    releaseTag: 'v1.0.24',
  },
  {
    id: 'v1.0.23',
    date: '2026-10-30',
    en: {
      title: 'RPGSkills v1.0.23',
      summary: 'Maintenance release on the public download mirror for servers on 26.2 and 26.1.2.',
      highlights: [
        'Continue using the Download page version selector so the JAR matches /version on your server',
        'Report bugs with full console logs, plugin list, and exact RPGSkills JAR name',
      ],
    },
    ko: {
      title: 'RPGSkills v1.0.23',
      summary: '26.2 및 26.1.2 서버용 유지보수 버전입니다.',
      highlights: [
        '/version 결과에 맞는 JAR를 선택하세요.',
        '오류 제보 시 콘솔 로그, 플러그인 목록과 정확한 JAR 파일명을 함께 알려 주세요.',
      ],
    },
    releaseTag: 'v1.0.23',
  },
  {
    id: 'v1.0.22',
    date: '2026-10-29',
    en: {
      title: 'RPGSkills v1.0.22',
      summary: 'Public mirror update for Paper/Spigot operators following the 26.x API lines.',
      highlights: [
        'Official docs stay on this site; Spigot is for reviews and discussion',
        'Class, skill, and monster pages remain the primary reference for gameplay systems',
      ],
    },
    ko: {
      title: 'RPGSkills v1.0.22',
      summary: 'Paper 및 Spigot 26.x 서버를 위한 공개 배포 파일을 갱신했습니다.',
      highlights: [
        '공식 문서는 이 사이트에서, 리뷰와 토론은 Spigot에서 확인하세요.',
        '직업, 스킬, 몬스터 페이지에서 자세한 플레이 방법을 확인할 수 있습니다.',
      ],
    },
    releaseTag: 'v1.0.22',
  },
];
