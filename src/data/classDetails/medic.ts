import type { ClassDetailDef } from './types';

export const medicDetail: ClassDetailDef = {
  id: 'medic',
  order: 26,
  element: { en: 'Frost & Wind', ko: '서리·바람' },
  proficiency: {
    expLimit1: 29_315,
    expLimit2: 155_015,
    tiers: [
      { tier: 0, portraitFile: 'medic.png', en: { title: 'ArrowMedic' }, ko: { title: '의궁' } },
      { tier: 1, portraitFile: 'medic-limit1.png', en: { title: 'Restorer' }, ko: { title: '소생자' } },
      { tier: 2, portraitFile: 'medic-limit2.png', en: { title: 'Rescuer' }, ko: { title: '명의' } },
    ],
  },
  story: {
    ko: [
      '쇠뇌로 치유 화살과 제독·보급을 펼치는 의궁입니다. 화살치료와 자동제세동기로 원거리 지원을 하고, 구조 패시브로 빈사 아군을 AED로 되살립니다.',
      '소생자는 진공·보호막·지원사격·미세바늘 연계와 카드세우스 탑으로 전장에 회복 구역을 세웁니다.',
      '명의는 회복펌프·집단치료·초음파 분무기로 범위를 넓히고, 날개슈트로 전장을 가로지르며 생명의은인처럼 아군을 구출합니다.',
    ],
    en: [
      'An arrow medic who heals and debuffs from range with remedying bolts, decontamination, and supply carts. Arrow Clinic and AED support allies; Rescue puts groggy allies back on their feet.',
      'The Restorer chains vacuum, barrier, support fire, and fine needles while Caduceus Tower anchors recovery on the field.',
      'The Rescuer expands with healing pump, mass treatment, and ultrasonic nebulizer, then crosses the battlefield in a wing suit like a lifesaver.',
    ],
  },
  skillSections: [
    {
      id: 'base',
      requiredProficiency: 0,
      skills: [
        {
          id: 'remedyingRocket',
          icon: 'crossbow',
          element: 'frost',
          ko: {
            name: '치유로켓',
            input: '좌클릭으로 장전 또는 해제, 우클릭으로 발사',
            description: '쇠뇌에서 치유로켓을 발사합니다. 폭발 범위 안의 자신과 파티원을 회복하고 적에게 피해를 줍니다.',
          },
          en: {
            name: 'Remedying Rocket',
            input: 'Left-click to load or unload, right-click to fire',
            description: 'Fires a rocket from your crossbow. The blast heals you and your party and damages nearby enemies.',
          },
          masterLevel: 50,
        },
        {
          id: 'decontamination',
          icon: 'crossbow',
          element: 'frost',
          ko: {
            name: '제독',
            input: '웅크리기 + 손 바꾸기',
            description: '해로운 효과를 제거하고 피해를 줍니다.',
          },
          en: {
            name: 'Decontamination',
            input: 'Sneak + swap hands',
            description: 'Clears negative effects and deals damage.',
          },
          masterLevel: 50,
        },
        {
          id: 'supplyCart',
          icon: 'crossbow',
          element: 'wind',
          ko: {
            name: '보급카트',
            input: '점프 + 손 바꾸기',
            description: '파티에 속도·점프·힘 효과를 부여합니다.',
          },
          en: {
            name: 'Supply Cart',
            input: 'Jump + swap hands',
            description: 'Grants party Speed, Jump Boost, and Strength.',
          },
          masterLevel: 5,
        },
        {
          id: 'hideout',
          icon: 'crossbow',
          element: 'wind',
          ko: {
            name: '은신처',
            input: '웅크리기',
            description: '쇠뇌를 들고 웅크리는 동안 자신과 주변 파티원에게 투명화와 흡수 효과를 부여합니다.',
          },
          en: {
            name: 'Hideout',
            input: 'Sneak',
            description: 'Sneak with a crossbow to grant invisibility and absorption to yourself and nearby party members.',
          },
          masterLevel: 1,
        },
        {
          id: 'arrowClinic',
          icon: 'crossbow',
          element: 'wind',
          ko: {
            name: '화살치료',
            description:
              '적중한 파티원을 치료합니다. 적에게 적중하면 10초 동안 부패를 중첩합니다. 기본 설정에서는 적중할 때마다 스킬 레벨당 3%씩, 최대 90%까지 받는 피해가 증가합니다.',
          },
          en: {
            name: 'Arrow Clinic',
            description:
              'Heals party members on hit. Each hit on an enemy applies Decay for 10 seconds. By default, each stack increases damage taken by 3% per skill level, up to 90% in total.',
          },
          masterLevel: 30,
        },
        {
          id: 'aed',
          icon: 'crossbow',
          element: 'wind',
          ko: {
            name: '자동제세동기',
            input: '웅크리기 + 좌클릭',
            description: '제세동 피해를 줍니다. 구조 패시브와 연계해 빈사 아군을 소생시킵니다.',
          },
          en: {
            name: 'AED',
            input: 'Sneak + left-click',
            description: 'Defibrillation damage. Works with Rescue to revive groggy allies.',
          },
          masterLevel: 50,
        },
        {
          id: 'rescue',
          icon: 'book',
          element: 'wind',
          passive: true,
          ko: {
            name: '구조',
            description:
              '피해 감소 후에도 치명적인 공격을 받은 파티원은 5초간 빈사 상태가 됩니다. 이동 속도가 증가한 의궁이 이 시간 안에 자동제세동기로 구조할 수 있습니다.',
          },
          en: {
            name: 'Rescue',
            description:
              'A hit that would still be lethal after damage reduction incapacitates a party member for 5 seconds. You gain speed and can revive them with AED during that time.',
          },
        },
        {
          id: 'medicine',
          icon: 'book',
          element: 'frost',
          passive: true,
          ko: {
            name: '의학',
            description: '공격력과 회복률이 상승합니다.',
          },
          en: {
            name: 'Medicine',
            description: 'Increases damage and healing rate.',
          },
        },
      ],
    },
    {
      id: 'limit1',
      requiredProficiency: 1,
      skills: [
        {
          id: 'vacuum',
          icon: 'storm',
          element: 'wind',
          followUp: true,
          chainOf: 'remedyingRocket',
          ko: {
            name: '진공',
            input: '치유로켓 적중 시 자동 적용',
            description: '주변 적을 끌어옵니다.',
          },
          en: {
            name: 'Vacuum',
            input: 'On a Remedying Rocket hit',
            description: 'Pulls nearby enemies.',
          },
        },
        {
          id: 'barrier',
          icon: 'recovery',
          element: 'frost',
          followUp: true,
          chainOf: 'decontamination',
          ko: {
            name: '보호막',
            input: '제독 재입력',
            description:
              '보호막을 설치합니다. 안의 파티원은 무적입니다.',
          },
          en: {
            name: 'Barrier',
            input: 'Use Decontamination again',
            description:
              'Places a barrier; allies inside are invulnerable.',
          },
        },
        {
          id: 'supportFire',
          icon: 'spectral-arrow',
          element: 'wind',
          followUp: true,
          chainOf: 'supplyCart',
          ko: {
            name: '지원사격',
            input: '보급카트 재입력',
            description: '지원사격을 요청합니다.',
          },
          en: {
            name: 'Support Fire',
            input: 'Use Supply Cart again',
            description: 'Calls support fire.',
          },
        },
        {
          id: 'anodyne',
          icon: 'recovery',
          element: 'frost',
          ko: {
            name: '진통제',
            description: '은신처가 유지되는 동안 자신과 범위 안에 있는 파티원이 받는 피해를 줄입니다.',
          },
          en: {
            name: 'Anodyne',
            description: 'Hideout reduces incoming damage for you and party members within range.',
          },
        },
        {
          id: 'excitometabolic',
          icon: 'rush',
          element: 'wind',
          ko: {
            name: '각성제',
            description: '적은 잠시 기절하고, 파티원에게 이동 속도를 줍니다.',
          },
          en: {
            name: 'Excitometabolic',
            description: 'Briefly stuns enemies and grants party speed.',
          },
        },
        {
          id: 'fineNeedles',
          icon: 'bow',
          element: 'wind',
          followUp: true,
          chainOf: 'aed',
          ko: {
            name: '미세바늘',
            input: '자동제세동기 재입력',
            description: '미세바늘을 뿌립니다.',
          },
          en: {
            name: 'Fine Needles',
            input: 'Use AED again',
            description: 'Spreads fine needles.',
          },
        },
        {
          id: 'evacuation',
          icon: 'recovery',
          element: 'wind',
          ko: {
            name: '후송',
            description: '빈사 상태가 된 파티원을 같은 월드에서 후송을 배운 가장 가까운 의궁에게 이송합니다.',
          },
          en: {
            name: 'Evacuation',
            description: 'Evacuates a downed party member to the nearest ArrowMedic with this ability in the same world.',
          },
        },
        {
          id: 'firstAids',
          icon: 'book',
          element: 'frost',
          ko: {
            name: '응급처치',
            description:
              '공격력이 증가합니다. 제독과 자동제세동기가 파티원을 치료하고 적은 기절시킵니다.',
          },
          en: {
            name: 'First Aids',
            description:
              'Increases damage. Decontamination and AED heal allies and stun enemies.',
          },
        },
        {
          id: 'caduceusTower',
          icon: 'recovery',
          element: 'frost',
          ultimate: true,
          ko: {
            name: '카드세우스 탑',
            input: '웅크리기 + 숫자키 4 (전투 모드)',
            description:
              '탑 근처의 자신과 파티원에게 주기적으로 회복과 포만을 제공합니다. 의학 레벨이 높을수록 회복 간격이 짧아집니다.',
          },
          en: {
            name: 'Caduceus Tower',
            input: 'Sneak + hotkey 4 (combat mode)',
            description:
              'Heals and feeds you and party members near the tower. Higher Medicine levels shorten the interval.',
          },
        },
      ],
    },
    {
      id: 'limit2',
      requiredProficiency: 2,
      skills: [
        {
          id: 'anesthetic',
          icon: 'recovery',
          element: 'wind',
          ko: {
            name: '마취',
            description: '적중한 파티원을 잠시 무적으로, 적은 기절시킵니다.',
          },
          en: {
            name: 'Anesthetic',
            description: 'Briefly makes hit allies invulnerable and stuns hit enemies.',
          },
        },
        {
          id: 'healingPump',
          icon: 'recovery',
          element: 'frost',
          followUp: true,
          chainOf: 'decontamination',
          ko: {
            name: '회복펌프',
            input: '제독 재입력',
            description: '회복펌프를 설치합니다.',
          },
          en: {
            name: 'Healing Pump',
            input: 'Use Decontamination again',
            description: 'Places a healing pump.',
          },
        },
        {
          id: 'massTreatment',
          icon: 'storm',
          element: 'wind',
          followUp: true,
          chainOf: 'supplyCart',
          ko: {
            name: '집단치료',
            input: '보급카트 재입력',
            description: '집단치료를 실시합니다.',
          },
          en: {
            name: 'Mass Treatment',
            input: 'Use Supply Cart again',
            description: 'Mass treatment burst.',
          },
        },
        {
          id: 'expand',
          icon: 'potion',
          element: 'frost',
          ko: {
            name: '확장',
            description: '범위와 보호막·흡수량이 증가합니다.',
          },
          en: {
            name: 'Expand',
            description: 'Increases range, barrier size, and absorption.',
          },
        },
        {
          id: 'ultrasonicNebulizer',
          icon: 'bow',
          element: 'wind',
          followUp: true,
          chainOf: 'aed',
          ko: {
            name: '초음파 분무기',
            input: '자동제세동기 재입력',
            description:
              '초음파 분무기를 사용합니다. 부패 중첩 수가 증가합니다.',
          },
          en: {
            name: 'Ultrasonic Nebulizer',
            input: 'Use AED again',
            description:
              'Uses an ultrasonic nebulizer. Increases decay stacks.',
          },
        },
        {
          id: 'stretcher',
          icon: 'recovery',
          element: 'wind',
          ko: {
            name: '환자운반',
            input: '파티원: 웅크리기 + 우클릭(맨손)',
            description:
              '파티원이 맨손으로 웅크린 채 의궁을 우클릭하면 은신 상태로 탑승합니다. 탑승자가 클릭하거나 파티가 해산되면 내립니다.',
          },
          en: {
            name: 'Stretcher',
            input: 'Party: sneak + right-click (bare hand)',
            description:
              'A party member can sneak and right-click you with an empty hand to ride invisibly. The passenger can click to dismount. Disbanding the party also ends the ride.',
          },
        },
        {
          id: 'lifeSaver',
          icon: 'book',
          element: 'frost',
          passive: true,
          chainOf: 'medicine',
          ko: {
            name: '생명의은인',
            description:
              '공격력과 방어력이 증가합니다. 카드세우스 탑 재사용 대기가 감소합니다.',
          },
          en: {
            name: 'Life Saver',
            description:
              'Increases damage and armor. Shortens Caduceus Tower cooldown.',
          },
        },
        {
          id: 'wingSuit',
          icon: 'rush',
          element: 'wind',
          ultimate: true,
          ko: {
            name: '날개슈트',
            input: '웅크리기 + 숫자키 5 (전투 모드)',
            description:
              '날개슈트가 활성화되는 동안 공격력이 오르고(25초) 치유로켓 대기시간이 없어집니다.',
          },
          en: {
            name: 'Wing Suit',
            input: 'Sneak + hotkey 5 (combat mode)',
            description:
              'Wing suit boosts damage for 25s and removes Remedying Rocket cooldown while active.',
          },
        },
      ],
    },
  ],
};
