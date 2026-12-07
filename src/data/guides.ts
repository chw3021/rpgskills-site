export type GuideSection = {
  heading: string;
  paragraphs: string[];
};

export type GuideCopy = {
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
};

export type GuideDef = {
  slug: string;
  en: GuideCopy;
  ko: GuideCopy;
};

/** Long-form pages written from documented RPGSkills systems. Newest editorial pages live here. */
export const GUIDES: GuideDef[] = [
  {
    slug: 'first-hour',
    en: {
      title: 'Your first hour with RPGSkills',
      description:
        'What to do in the first session after RPGSkills is installed: class menu, skill GUI, commands, and what to ignore until you know the controls.',
      intro:
        'RPGSkills adds classes, skill trees, custom monsters, crafting, and raids on top of a normal Paper or Spigot world. The first hour goes better if you learn the menus before you chase a raid portal. This walkthrough uses only the commands and systems documented on this site.',
      sections: [
        {
          heading: 'Confirm the server is actually running the plugin',
          paragraphs: [
            'The JAR has to match the server. Minecraft 26.3, 26.2, and 26.1.2 each have their own build: RPGskills-26.3.jar, RPGskills-26.2.jar, or RPGskills-26.1.2.jar. A mismatch is the usual reason commands or menus fail. Check the server version, then use the Download page selector instead of grabbing a random file from a mirror.',
            'After the first restart, configuration is created under plugins/RPGskills/. Language and per-world enable flags live there. If a world should not run the plugin, turn it off in config and restart. The resource pack is optional, but custom weapons, armor, and monsters are hard to read without it. Install the ZIP as-is. Do not unzip it into the resource pack folder.',
          ],
        },
        {
          heading: 'Pick a class before you fight',
          paragraphs: [
            'In game, run /rpg class. The menu is the same 8 by 4 grid as the Classes page on this site: eight archetypes across, four roles down. Read the weapon line and the one-sentence summary before you click. Sword, bow, trident, and the other gear types are not cosmetic. Skills on that class expect that equipment.',
            'You do not need a “best” class for the first hour. Assault classes lean on damage reduction, nukers trade armor for boss damage, suppressors bring more lockdown, and supporters buff or debuff with lower personal damage. Open the matching class page afterward so the skill names you see in game line up with the written tree.',
          ],
        },
        {
          heading: 'Learn the first row of the skill GUI',
          paragraphs: [
            'Run /rpg skill. The GUI is a 9 by 3 grid. Only the first row is available at the start. The second row unlocks at the first limit break and the third row at the second. Those proficiency thresholds are different per class and are listed on that class page. Ignore locked slots until the numbers say you qualify.',
            'Inputs are vanilla keys: sneak, jump, left-click, right-click, swap hands, and hotbar keys in combat mode. Skills in one column are a combo chain, and many follow-ups happen when you use the same skill again. Do not mash every key. Pick one column, read its input on the class page, and land that chain on a normal mob.',
          ],
        },
        {
          heading: 'Check numbers before you blame the class',
          paragraphs: [
            '/rpg dam shows your current attack damage. /rpg element shows elemental power and resistance. Every skill has one of eight elements, and weapon fragments from biomes feed the same elemental track: Earth on plains, then wind, frost, ocean, dark, hyper, burning, poison, and wild. If damage feels empty, look at element and weapon tier before you switch class.',
            '/rpg graph records damage you dealt, and /rpg gclear wipes that record. /rpg rank lists the top 10 proficiency scores for a class. Those commands are how you tell “I am under-geared” from “I am pressing the wrong follow-up.”',
          ],
        },
        {
          heading: 'Leave raids and field bosses for later',
          paragraphs: [
            'Combo stacks on custom monsters can spawn extra enemies, and milestones summon field bosses. Jungle and Nether kills can open a raid portal you enter with right-click. The End raid starts from EnderMimic. The Wither raid is still marked Beta: beat the Wither in the field first. None of that is the first-hour goal.',
            'If you play with other people, /rpg party covers create, join, invite, kick, leave, and assemble. Supporters are built around that group. Solo, a supporter’s attack bonus scales with experience level when you are not in a party, which is documented on the role description, but the skill buttons are still the thing to practice first.',
          ],
        },
      ],
    },
    ko: {
      title: 'RPGSkills 첫 한 시간',
      description:
        '플러그인을 설치한 뒤 첫 세션에서 할 일: 직업 메뉴, 스킬 GUI, 확인용 명령어, 조작을 익히기 전에 미뤄도 되는 콘텐츠.',
      intro:
        'RPGSkills는 Paper 또는 Spigot 월드 위에 직업, 스킬 트리, 커스텀 몬스터, 제작, 레이드를 올립니다. 레이드 포탈부터 찾기보다 메뉴와 조작을 먼저 익히면 첫 한 시간이 덜 헷갈립니다. 아래 순서는 이 사이트에 문서화된 명령어와 시스템만 사용합니다.',
      sections: [
        {
          heading: '서버에 맞는 JAR가 떠 있는지 확인',
          paragraphs: [
            'JAR는 서버 버전과 같아야 합니다. 마인크래프트 26.3, 26.2, 26.1.2는 각각 RPGskills-26.3.jar, RPGskills-26.2.jar, RPGskills-26.1.2.jar 입니다. 명령어나 메뉴가 안 뜨는 가장 흔한 이유는 버전이 어긋난 파일입니다. 서버 버전을 확인한 뒤 다운로드 페이지에서 고르세요.',
            '첫 재시작 후 설정은 plugins/RPGskills/ 에 생깁니다. 언어와 월드별 사용 여부가 거기 있습니다. 플러그인을 끌 월드는 설정에서 끄고 다시 시작하세요. 리소스팩은 선택이지만, 없으면 커스텀 무기·방어구·몬스터를 알아보기 어렵습니다. ZIP은 압축을 풀지 말고 그대로 리소스팩으로 적용하세요.',
          ],
        },
        {
          heading: '싸우기 전에 직업을 고름',
          paragraphs: [
            '게임에서 /rpg class 를 입력하세요. 메뉴는 이 사이트 직업 페이지와 같은 8×4 칸입니다. 가로가 계열, 세로가 역할입니다. 클릭하기 전에 무기 종류와 한 줄 설명을 읽으세요. 검, 활, 삼지창 같은 장비는 외형이 아니라 그 직업 스킬이 기대하는 무기입니다.',
            '첫 한 시간의 “최강 직업”은 필요 없습니다. 돌격은 받는 피해를 줄이는 쪽에, 공격은 방어를 낮추고 보스 피해를 올리는 쪽에, 제압은 잠금 기술이 더 많고, 지원은 버프·디버프 위주에 개인 공격력이 낮습니다. 고른 뒤 해당 직업 페이지를 열면 게임 스킬 이름과 문서를 맞춰 볼 수 있습니다.',
          ],
        },
        {
          heading: '스킬 GUI의 첫 줄만 익힘',
          paragraphs: [
            '/rpg skill 을 입력하세요. GUI는 9×3 입니다. 처음에는 첫 줄만 열려 있습니다. 둘째 줄은 1차 한계 돌파, 셋째 줄은 2차 한계 돌파 때 열립니다. 필요한 숙련도는 직업마다 다르고, 직업 페이지에 적혀 있습니다. 숫자가 되기 전에는 잠긴 칸을 무시하세요.',
            '조작은 바닐라 키입니다. 웅크리기, 점프, 좌클릭, 우클릭, 손 바꾸기, 전투 모드의 단축키입니다. 같은 열의 스킬이 연계이고, 같은 스킬을 다시 써서 후속기가 나가는 경우가 많습니다. 키를 전부 누르지 마세요. 열 하나를 정하고, 직업 페이지의 입력을 읽은 다음, 일반 몹에게 그 연계만 맞춰 보세요.',
          ],
        },
        {
          heading: '직업 탓을 하기 전에 수치를 확인',
          paragraphs: [
            '/rpg dam 은 현재 공격력, /rpg element 는 속성력과 저항입니다. 스킬에는 여덟 속성 중 하나가 붙고, 바이옴 조각도 같은 속성 강화로 이어집니다. 평원의 대지에서 시작해 바람, 서리, 바다, 어둠, 초월, 화염, 독, 야생 순서입니다. 타격이 비면 직업을 바꾸기 전에 속성과 무기 단계를 보세요.',
            '/rpg graph 는 가한 피해 기록, /rpg gclear 는 그 기록을 지웁니다. /rpg rank 는 직업 숙련도 상위 10명입니다. 장비가 부족한지, 후속기를 잘못 눌렀는지 가르는 명령어입니다.',
          ],
        },
        {
          heading: '레이드와 필드 보스는 나중으로',
          paragraphs: [
            '커스텀 몬스터 콤보가 쌓이면 추가 몬스터가 나오고, 이정표에서는 필드 보스가 소환됩니다. 정글과 네더에서는 처치 중 레이드 포탈이 뜰 수 있고, 우클릭으로 들어갑니다. 엔드 레이드는 엔더 미믹에서 시작됩니다. 위더 레이드는 아직 베타이며, 필드에서 위더를 먼저 쓰러뜨려야 포탈이 열립니다. 이건 첫 한 시간의 목표가 아닙니다.',
            '여럿이 플레이하면 /rpg party 로 생성, 참가, 초대, 추방, 탈퇴, 소집을 합니다. 지원 직업은 그 파티를 전제로 설계되어 있습니다. 혼자일 때는 파티가 없으면 경험치 레벨에 비례한 공격 보너스가 역할 설명에 적혀 있지만, 먼저 익힐 것은 여전히 스킬 버튼입니다.',
          ],
        },
      ],
    },
  },
  {
    slug: 'choosing-a-class',
    en: {
      title: 'How to choose a class',
      description:
        'How the 32 RPGSkills classes are split into 8 archetypes and 4 roles, and how to read a class page before you commit in /rpg class.',
      intro:
        'There are 32 classes because the class GUI is eight archetypes by four roles. The Classes page on this site is that same grid, with stats, weapons, and the full skill tree. Use the grid to narrow the fantasy, then open one class page instead of sampling every button in game.',
      sections: [
        {
          heading: 'Roles decide the job, archetypes decide the weapon',
          paragraphs: [
            'Roles are the rows. Assault classes have tools that reduce incoming damage. Nukers deal extra damage to bosses and leaders and have lower armor. Suppressors carry more lockdown than the other rows. Supporters buff and debuff, deal less personal damage, and if you are not in a party their attack bonus scales with experience level.',
            'Archetypes are the columns: warrior, shooter, fighter, mage, technician, marine, avenger, and battle line. Warriors want melee or wide swings. Shooters want range. Fighters are built for high vitality and damage over time. Mages are burst. Technicians deny space. Marines gain ocean-related effects while swimming and hit wide areas. Avengers lean on survival and flexible tools. Battle line classes use spears and put more skills into ally buffs.',
          ],
        },
        {
          heading: 'Read the class page, not just the icon',
          paragraphs: [
            'Each class card lists a difficulty, a weapon, a short summary, and a stat radar: attack, defence, control, support, area, range, and mobility. Those bars are comparative inside RPGSkills. A high area score means the kit is written around groups of enemies, not that every hit is a room-clear.',
            'The class page then lists limit-break proficiency, the skill grid, and the input for every skill. If the first-row inputs are all sneak-plus-click chains you dislike, pick a different class before you invest proficiency. Proficiency thresholds for the second and third rows are per class. A class with a huge second-break number stays on its base kit longer.',
          ],
        },
        {
          heading: 'Match the class to the content you actually run',
          paragraphs: [
            'Field farming and combo milestones reward area and sustained kits: warriors, fighters, and some marines. Boss raids and the Wither raid reward the nuker row’s extra boss damage, with the armor tradeoff written on that role. If your group wipes to adds, a suppressor’s extra lockdown is the documented reason that row exists.',
            'A supporter is a poor solo “main damage” pick relative to the other rows, because personal attack is lower by design. In a party the value is buffs and debuffs. Solo, the experience-level attack bonus is the compensation the role description states. Bring one when someone else is already covering damage.',
          ],
        },
        {
          heading: 'A practical shortlist',
          paragraphs: [
            'If you want a simple melee start, open the warrior column and compare the four roles on the Classes page. If you want to stand off the hitbox, start in the shooter column. If you already know you will fight raid bosses, read a nuker in the weapon you like and check that you accept the lower armor.',
            'The skill coefficient calculator on this site is for comparing skill numbers once you are choosing between two remaining classes. It does not replace reading the control line. A higher coefficient you cannot input on purpose is worse than a lower one you can chain.',
          ],
        },
      ],
    },
    ko: {
      title: '직업 고르는 법',
      description:
        'RPGSkills 32개 직업이 8개 계열과 4개 역할로 나뉘는 방식, 그리고 /rpg class 에서 고르기 전에 직업 페이지를 읽는 순서.',
      intro:
        '직업이 32개인 이유는 직업 GUI가 계열 8개 × 역할 4개이기 때문입니다. 이 사이트의 직업 페이지가 그 표이고, 스탯·무기·스킬 트리 전문이 있습니다. 표에서 방향을 줄인 다음, 게임에서 버튼을 전부 눌러 보기 전에 직업 페이지 하나를 여세요.',
      sections: [
        {
          heading: '역할은 하는 일, 계열은 무기',
          paragraphs: [
            '역할은 가로 줄이 아니라 역할 행입니다. 돌격은 받는 피해를 줄이는 기술을 가집니다. 공격은 보스·우두머리에게 추가 피해를 주고 방어력은 낮습니다. 제압은 다른 행보다 제압 기술이 많습니다. 지원은 버프·디버프가 중심이고 개인 공격력은 낮으며, 파티가 없으면 경험치 레벨에 비례해 공격 보너스가 붙습니다.',
            '계열은 열입니다. 전사, 사수, 격투가, 마법사, 전문가, 해상, 복수자, 군진입니다. 전사는 근접이나 넓은 베기, 사수는 원거리, 격투가는 체력과 지속 피해, 마법사는 한 점에 모으는 화력, 전문가는 공간 차단, 해상은 수영 중 바다 관련 효과와 광역, 복수자는 생존과 유연한 도구, 군진은 창과 아군 버프 비중이 높습니다.',
          ],
        },
        {
          heading: '아이콘이 아니라 직업 페이지를 읽기',
          paragraphs: [
            '직업 카드에는 난이도, 무기, 한 줄 요약, 스탯 레이더가 있습니다. 공격, 방어, 제압, 지원, 범위, 사거리, 기동입니다. 이 막대는 RPGSkills 안에서의 비교입니다. 범위가 높다고 해서 모든 타격이 방을 비운다는 뜻은 아니고, 그 키트가 여러 적을 전제로 쓰였다는 뜻입니다.',
            '직업 페이지에는 한계 돌파 숙련도, 스킬 칸, 스킬마다의 입력이 있습니다. 첫 줄 입력이 전부 웅크리기+클릭 연계인데 그 조작이 싫으면, 숙련도를 쌓기 전에 다른 직업을 보세요. 둘째·셋째 줄 숙련도 기준은 직업마다 다릅니다. 2차 기준이 큰 직업은 기본 키트를 더 오래 씁니다.',
          ],
        },
        {
          heading: '실제로 도는 콘텐츠에 맞추기',
          paragraphs: [
            '필드 파밍과 콤보 이정표는 범위와 지속 키트에 맞습니다. 전사, 격투가, 일부 해상입니다. 보스 레이드와 위더 레이드는 공격 행의 보스 추가 피해가 문서화된 이유이고, 방어력이 낮은 대가가 역할 설명에 있습니다. 쫄 때문에 파티가 터지면 제압 행의 잠금 기술이 그 행이 있는 이유입니다.',
            '지원은 다른 행에 비해 혼자 주딜을 맡기기 어렵습니다. 개인 공격력이 낮게 설계되어 있기 때문입니다. 파티에서는 버프·디버프가 가치입니다. 혼자일 때의 보완이 경험치 레벨 비례 공격 보너스입니다. 피해를 맡는 사람이 이미 있을 때 넣는 직업입니다.',
          ],
        },
        {
          heading: '짧게 좁히는 순서',
          paragraphs: [
            '근접으로 시작하고 싶으면 전사 열에서 역할 네 개를 직업 페이지로 비교하세요. 피격 판정 밖에서 서고 싶으면 사수 열부터 보세요. 레이드 보스를 이미 알고 있다면, 쓰는 무기 쪽 공격 직업을 읽고 낮은 방어를 감수할 수 있는지 확인하세요.',
            '이 사이트의 스킬 계수 계산기는 후보가 둘로 줄었을 때 숫자를 비교하는 도구입니다. 조작 설명을 대신하지 않습니다. 계수가 높아도 입력을 의도대로 못 누르면, 낮아도 연계가 되는 쪽보다 못합니다.',
          ],
        },
      ],
    },
  },
  {
    slug: 'running-a-server',
    en: {
      title: 'Running RPGSkills on a server',
      description:
        'Operator notes for Paper and Spigot: which JAR to install, config and raid worlds, resource pack delivery, and what to collect when something breaks.',
      intro:
        'Players see classes and raids. Operators see a single plugin JAR, a config folder, and optional raid dimensions. This page is the operator path that the installation guide assumes you already know.',
      sections: [
        {
          heading: 'One plugin, three JARs',
          paragraphs: [
            'RPGSkills does not depend on other plugins. It does depend on the Minecraft line. Paper or Spigot 26.3 uses RPGskills-26.3.jar. 26.2 and 26.1.2 have their own files. Put one matching JAR in plugins/ and restart. Keeping two RPGSkills JARs in plugins/ is not a supported setup. Delete the old file when you change lines.',
            'Java 21 is the documented runtime. The Download page follows GitHub Releases for the public mirror. Spigot, CurseForge, Modrinth, and KoreaMinecraft are distribution pages. When those pages and the site disagree on the file name, trust the version selector on this site and the asset names on the release.',
          ],
        },
        {
          heading: 'Config, language, and worlds',
          paragraphs: [
            'The first boot writes plugins/RPGskills/. Set the language there if the server is not English, then set which worlds load the plugin. A lobby or a minigame world usually should not roll biome monsters and raid portals. Restart after config edits. There is no documented live reload that replaces that restart.',
            'Raid content uses extra worlds. The install notes say that after you reinstall raids you should delete OverworldRaid, NethercoreRaid, EndercoreRaid, and WitherRaid if those folders are left over. Deleting them resets the raid instances. Do that on a stopped server, and do not delete the main world folder by mistake.',
          ],
        },
        {
          heading: 'Resource pack and crafting',
          paragraphs: [
            'The resource pack ZIP is optional and still marked Beta. Players can drop it in their resourcepacks folder, or you can point server.properties resource-pack at a hosted copy of the same ZIP. Extracting the ZIP breaks the pack. Custom item and monster readability is the reason to ship it. Gameplay commands work without it.',
            'Players enhance netherite-tier weapons with biome fragments, in the element order listed on the Features page, using /smith with the gear and the ingredient in the documented slots. Tridents and maces can be enhanced directly. You do not install a second crafting plugin for that. If /smith does nothing, confirm the player is holding the slots the command expects and that the world has the plugin enabled.',
          ],
        },
        {
          heading: 'When a player reports a bug',
          paragraphs: [
            'Ask for four things before you change files: server software and Minecraft version, the exact JAR file name, the output of the plugin list, and the full console log from startup through the error. A screenshot of a skill tooltip without the log is not enough to tell a version mismatch from a real skill bug.',
            'Public bug reports go to the rpgskills-releases issue tracker. Gameplay questions can go to the Q&A board on this site, which requires a Google sign-in because posts are stored through Firebase. Do not send crash logs in a public comment if they contain machine paths you do not want copied. Trim to the RPGSkills stack and the version lines.',
          ],
        },
      ],
    },
    ko: {
      title: '서버에 RPGSkills 올리기',
      description:
        'Paper·Spigot 운영자용 메모: 어떤 JAR를 넣을지, 설정과 레이드 월드, 리소스팩 배포, 고장 났을 때 모을 정보.',
      intro:
        '플레이어에게는 직업과 레이드가 보입니다. 운영자에게는 JAR 하나, 설정 폴더, 선택적인 레이드 차원이 보입니다. 이 글은 설치 가이드가 이미 안다고 두는 운영 순서입니다.',
      sections: [
        {
          heading: '플러그인은 하나, JAR는 세 개',
          paragraphs: [
            'RPGSkills는 다른 플러그인에 의존하지 않습니다. 마인크래프트 버전에는 의존합니다. Paper 또는 Spigot 26.3은 RPGskills-26.3.jar, 26.2와 26.1.2는 각자 파일입니다. 맞는 JAR 하나만 plugins/ 에 넣고 재시작하세요. JAR 두 개를 같이 넣는 구성은 지원하지 않습니다. 라인을 바꿀 때는 이전 파일을 지우세요.',
            '문서화된 런타임은 Java 21입니다. 다운로드 페이지는 공개 미러인 GitHub Releases를 따라갑니다. Spigot, CurseForge, Modrinth, 코리아마인크래프트는 배포 페이지입니다. 그 페이지와 이 사이트의 파일 이름이 다르면, 이 사이트의 버전 선택과 릴리스 자산 이름을 기준으로 하세요.',
          ],
        },
        {
          heading: '설정, 언어, 월드',
          paragraphs: [
            '첫 부팅이 plugins/RPGskills/ 를 만듭니다. 서버 언어가 영어가 아니면 여기서 언어를 정하고, 플러그인을 켤 월드를 정하세요. 로비나 미니게임 월드는 바이옴 몬스터와 레이드 포탈을 켜 두지 않는 편이 일반적입니다. 설정을 바꾼 뒤에는 재시작하세요. 재시작을 대신하는 실시간 리로드는 문서에 없습니다.',
            '레이드는 추가 월드를 씁니다. 설치 안내대로, 레이드를 다시 깐 뒤에는 남아 있는 OverworldRaid, NethercoreRaid, EndercoreRaid, WitherRaid 폴더를 지우는 것이 좋습니다. 그 폴더를 지우면 레이드 인스턴스가 초기화됩니다. 서버를 끈 상태에서 하고, 메인 월드 폴더를 지우지 마세요.',
          ],
        },
        {
          heading: '리소스팩과 제작',
          paragraphs: [
            '리소스팩 ZIP은 선택이고 아직 베타입니다. 플레이어가 resourcepacks 폴더에 넣거나, 같은 ZIP을 호스팅해서 server.properties 의 resource-pack 으로 내려 줄 수 있습니다. ZIP을 풀면 팩이 깨집니다. 커스텀 아이템과 몬스터를 알아보게 하려고 배포하는 것입니다. 명령어 자체는 팩 없이도 동작합니다.',
            '플레이어는 기능 페이지에 적힌 속성 순서로 바이옴 조각을 모아, /smith 로 네더라이트급 무기를 강화합니다. 삼지창과 메이스는 직접 강화할 수 있습니다. 이를 위해 제작 플러그인을 하나 더 설치하지 않습니다. /smith 가 아무 일도 안 하면, 명령이 기대하는 슬롯을 들었는지, 그 월드에서 플러그인이 켜져 있는지 확인하세요.',
          ],
        },
        {
          heading: '플레이어가 버그를 제보할 때',
          paragraphs: [
            '파일을 바꾸기 전에 네 가지를 받으세요. 서버 소프트웨어와 마인크래프트 버전, JAR 파일 이름, 플러그인 목록, 시작부터 오류까지의 콘솔 로그입니다. 스킬 툴팁 스크린샷만으로는 버전 불일치와 스킬 버그를 구분할 수 없습니다.',
            '공개 버그 제보는 rpgskills-releases 이슈 트래커로 갑니다. 플레이 질문은 이 사이트 Q&A에 올릴 수 있고, 글은 Firebase에 저장되므로 Google 로그인이 필요합니다. 콘솔 로그에 공개하고 싶지 않은 컴퓨터 경로가 있으면 공개 댓글에 그대로 붙이지 마세요. RPGSkills 스택과 버전 줄만 남기면 됩니다.',
          ],
        },
      ],
    },
  },
];

export function getGuide(slug: string): GuideDef | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
