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
    id: 'v1.0.28',
    date: '2027-01-02',
    releaseTag: 'v1.0.28',
    en: {
      title: 'RPGSkills v1.0.28 — Health, Wither prisons and water skills',
      summary: 'The first hit now preserves class health. Fixed the Wither prison display, Rip Current and Dolphin Surf. Includes the skill, raid and knockback changes from v1.0.27.',
      highlights: [
        'Taking damage for the first time no longer resets maximum health to 20. Class stats, horse health and custom mob health are preserved.',
        'During the Wither prison attack, each player sees only their own cage. Look at its glowing white block and click within three seconds. In the final trial, collect five lights as a team.',
        'At basic proficiency, Rip Current pulls the nearest eligible enemy. High Tide pulls multiple enemies and keeps party members in place.',
        'Stopping during Riptide no longer sends enemies below the floor or triggers an invalid-coordinate error. While moving, the pull stops short of an obstruction.',
        'Dolphin Surf now stops without dealing damage if you disconnect, change worlds or lose the mount. Right-clicking to dismount still damages nearby enemies.',
        'Sneak and left-click for Ocean Charge, then repeat for Trident Explosion and Impale as you unlock them.',
      ],
    },
    ko: {
      title: 'RPGSkills v1.0.28 — 최대 체력, 위더 감옥과 물 속성 스킬 수정',
      summary: '첫 피격 시 최대 체력이 바뀌던 문제를 고치고 위더 감옥, 바다기사 역조와 귀족 돌고래 타기를 수정했습니다. v1.0.27의 스킬·레이드·넉백 수정도 포함합니다.',
      highlights: [
        '첫 피격 시 최대 체력이 20으로 바뀌던 문제를 수정했습니다. 직업별 체력과 말이나 다른 몹에 설정된 최대 체력이 유지됩니다.',
        '위더의 감옥 공격 때는 자기 감옥만 보입니다. 3초 안에 빛나는 흰색 블록을 바라보고 클릭하세요. 마지막 시련에서는 파티가 함께 빛 5개를 모읍니다.',
        '기본 역조는 가장 가까운 적 한 명을 끌어옵니다. 고조를 습득하면 주변의 여러 적을 끌어오며 파티원은 이동하지 않습니다.',
        '급류가 멈춰도 적이 바닥 아래로 내려가거나 좌표 오류가 발생하지 않습니다. 이동 중에는 장애물 앞에서 멈춥니다.',
        '돌고래를 타다가 접속을 종료하거나 월드를 옮기거나 탈것이 사라지면 공격 없이 종료됩니다. 우클릭으로 내리면 기존처럼 주변 적에게 피해를 줍니다.',
        '웅크린 채 좌클릭을 반복하면 숙련도에 따라 삼지창 돌격, 삼지창 폭발, 찌르기 순으로 이어집니다. 부두술사의 팬텀습격 표기도 수정했습니다.',
      ],
    },
  },
  {
    id: 'v1.0.27',
    date: '2027-01-02',
    releaseTag: 'v1.0.27',
    en: {
      title: 'RPGSkills v1.0.27 — Skill chains, raid mechanics and knockback',
      summary: 'Fixes combat and raid issues on Minecraft 26.3, 26.2 and 26.1.2. Each version has its own server JAR.',
      highlights: [
        'The final Wither trial now starts at low health. Each player can escape their prison and the team can collect lights together. Several other bosses now give clearer signals and reset their trials correctly.',
        'Raid arrows and the Elder Guardian inhibitor respect party membership. Regional bosses grant rewards once.',
        'Nobility tridents return safely. Tamer pets avoid party members, the ArrowMedic tower heals around its location, and Boxer recovery ends when combat stops.',
        'Untrained attacks stay locked. Nearby allies no longer interrupt area attacks. Hideout protects continuously and Rescue gives you five seconds to revive a teammate.',
        'Sapper carts and Musician fireworks no longer damage allies. Engineer turrets stop firing when their owner leaves combat.',
        'Stretcher unlocks at proficiency tier 2. Passengers can click to dismount outside combat. A previous timer can no longer end a new untargetable phase early.',
        'Disconnecting during Astral Projection, Execute, Soul Divider or Overcome no longer leaves you in spectator mode. Overcome also returns you from the sky.',
        'Witch Doctor Incantation restores transformed mobs. Harvest souls reach the caster, and fatal Harvest hits can raise zombies.',
        'Fixed knockback differences across server versions and updated the English and Korean skill controls.',
      ],
    },
    ko: {
      title: 'RPGSkills v1.0.27 — 연계기·레이드·넉백 수정',
      summary: '마인크래프트 26.3, 26.2, 26.1.2에서 전투와 레이드 중 발생하던 오류를 수정했습니다. 서버 버전에 맞는 JAR 한 개를 설치하세요.',
      highlights: [
        '위더의 체력이 낮아지면 마지막 시련이 시작됩니다. 각자 감옥에서 탈출하고 파티가 함께 빛을 모을 수 있습니다. 다른 보스의 공격 예고와 시련 재도전도 수정했습니다.',
        '레이드 화살과 엘더가디언 억제기는 참가 파티를 구분합니다. 지역 보스 보상은 한 번만 지급합니다.',
        '귀족의 삼지창 회수와 조련사 소환수의 아군 판정을 수정했습니다. 의궁의 탑은 설치 위치 주변을 회복시키고, 권사의 심호흡은 전투 종료 시 끝납니다.',
        '배우지 않은 공격 기술이 발동하거나 파티원 때문에 범위 공격이 멈추는 문제를 수정했습니다. 의궁의 은신처는 방어 효과를 유지하며 구조 가능 시간은 5초입니다.',
        '공병의 돌격 수레와 예술가의 폭죽이 아군에게 피해를 주던 문제를 수정했습니다. 공학자의 설치물은 전투 종료 시 사라집니다.',
        '환자운반은 숙련도 2단계에서 열리고, 탑승자는 전투 모드 밖에서도 클릭해 내릴 수 있습니다. 이전 단계의 만료 예약이 다음 피격 불가 단계를 일찍 끝내던 문제도 수정했습니다.',
        '부두술사의 유체이탈, 사냥꾼의 집행, 무기공의 영혼절단기, 위더리스트의 극복 도중 접속을 종료해도 관전 모드에 남지 않습니다. 극복으로 공중에 뜬 캐릭터도 원래 위치로 돌아옵니다.',
        '주술로 변한 몹이 정상 복구되고, 수확한 영혼이 시전자에게 도착하지 않던 문제를 수정했습니다. 수확으로 즉시 처치한 적도 좀비로 소환됩니다.',
        '서버 버전에 따른 넉백 차이를 수정하고 한국어와 영어 스킬 설명을 게임 안의 조작에 맞췄습니다.',
      ],
    },
  },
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
