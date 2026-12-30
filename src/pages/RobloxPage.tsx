import { useState } from 'react';
import { site } from '../config/site';
import { CLASSES, ROLES, type RoleId } from '../data/classCatalog';
import { useI18n } from '../i18n/useI18n';
import { classIconSrc } from '../utils/classIcon';
import '../styles/roblox.css';

const starterIds = ['swordman', 'archer', 'gardener', 'paladin'];
const media = import.meta.env.BASE_URL + 'roblox/';

export function RobloxPage() {
  const { locale, t } = useI18n();
  const ko = locale === 'ko';
  const [filter, setFilter] = useState<RoleId | 'starter' | 'all'>('starter');
  const choices = [
    { id: 'starter' as const, name: ko ? '입문 추천' : 'Starter picks' },
    ...ROLES.map(role => ({ id: role.id, name: t.classes.roleLabels[role.id] })),
    { id: 'all' as const, name: ko ? '전체' : 'All' },
  ];
  const classes = CLASSES.filter(c => filter === 'all' || (filter === 'starter' ? starterIds.includes(c.id) : c.role === filter));
  const play = (
    <a className="rb-play" href={site.robloxUrl} target="_blank" rel="noopener noreferrer">
      {ko ? '로블록스에서 플레이' : 'Play on Roblox'} <span aria-hidden="true">↗</span>
    </a>
  );
  const steps = ko ? [
    ['직업 체험', '중앙 마을에서 직업 창을 열고 ‘스킬 시연’을 눌러 보세요. 첫 직업은 선택하기 전에 훈련장에서 30초간 직접 체험할 수 있어요.'],
    ['평원으로 이동', '가방에서 직업 무기를 장착하고 길잡이 표시를 따라 평원 마을로 이동하세요. 마을의 평원 던전 포탈로 들어가세요.'],
    ['첫 장비 강화', '몬스터 세 마리를 처치한 뒤 가방에서 장착 중인 미강화 무기나 방어구를 선택하세요. 첫 사냥 보상으로 무료 마법부여 +1을 받을 수 있어요.'],
  ] : [
    ['Try a class', 'Open Class in the central town and select Preview skills. Before choosing your first class, try it at the training grounds for 30 seconds.'],
    ['Reach the Plains', 'Equip your class weapon in your bag. Follow the guide to Plains Village, then take the portal to the Plains dungeon.'],
    ['Enchant your gear', 'Defeat three monsters. In your bag, select an equipped weapon or armor piece with no enchantment to claim your free +1 enchantment.'],
  ];
  return (
    <article className="rb">
      <header className="rb-hero">
        <div>
          <strong className="rb-kicker">ROBLOX / ACTION RPG</strong>
          <h1>RPGSkills</h1>
          <p>{ko ? '32개 직업 중 나에게 맞는 전투 방식을 찾으세요. 혼자 무한의 탑을 오르거나 파티와 함께 4종 레이드에서 보스 14명에 도전할 수 있어요.' : 'Find your fighting style across 32 classes. Climb the Tower solo or take on 14 bosses with your party across four raids.'}</p>
          {play}
          <small>{ko ? 'PC · 모바일 · 태블릿  /  마인크래프트 설치 없이 플레이' : 'PC · Mobile · Tablet  /  No Minecraft installation needed'}</small>
        </div>
        <figure>
          <video controls playsInline preload="none" poster={media + 'cover.png'} src={media + 'gameplay.mp4'} aria-label={ko ? '검사의 평원 던전 전투 영상' : 'SwordMan combat in the Plains dungeon'} />
          <figcaption>{ko ? '검사로 평원 던전에서 거미를 사냥하는 장면 · 11초 · 무음' : 'SwordMan hunting spiders in the Plains dungeon · 11s · Silent'}</figcaption>
        </figure>
      </header>
      <section>
        <h2>{ko ? '어떤 직업으로 시작할까?' : 'Choose your first class'}</h2>
        <div className="rb-filters" role="group" aria-label={ko ? '직업 필터' : 'Class filters'}>
          {choices.map(choice => <button key={choice.id} type="button" aria-pressed={filter === choice.id} onClick={() => setFilter(choice.id)}>{choice.name}</button>)}
        </div>
        <div className="rb-cards">
          {classes.map(c => (
            <article key={c.id}>
              <img src={classIconSrc(c.id)} width="64" height="64" alt="" loading="lazy" />
              <h3>{c[locale].name}</h3>
              <small>{c[locale].equipment} · {t.classes.difficulty[c.difficulty]}</small>
              <p>{c[locale].summary}</p>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>{ko ? '마을에서 첫 사냥까지' : 'From town to your first hunt'}</h2>
        <ol className="rb-steps">
          {steps.map(([title, body], i) => <li key={title}><h3><span>0{i + 1}</span> {title}</h3>{body}</li>)}
        </ol>
        <p>{ko ? 'PC 기본 조작은 C로 직업 선택, I로 가방 열기, 마우스 왼쪽 버튼으로 공격이에요. 모바일에서는 메뉴의 직업과 가방, 화면의 공격 버튼을 이용하세요.' : 'On PC, press C for Class, I for your bag and left-click to attack. On mobile, find Class and Bag in the menu and use the on-screen attack button.'}</p>
      </section>
      <section>
        <h2>{ko ? '첫 사냥 다음에는' : 'After your first hunt'}</h2>
        <p>{ko ? '11개 던전에서 장비를 모으고 보석을 세공해 원하는 능력치를 높여 보세요. 혼자 도전하려면 사냥터에서 모험 → 탑·원정을 여세요. 원정에서는 전투 사이에 축복과 경로를 고르며 여섯 번의 전투를 치릅니다.' : 'Collect gear in 11 dungeons and cut gems to improve your stats. For a solo challenge, open Adventure → Trials in a hunting zone. In an expedition, choose blessings and routes between six battles.'}</p>
        <p>{ko ? '월드 보스를 쓰러뜨리고 보상을 받으면 결과창에 개인 피해량, 지원량, 임무 수행 횟수가 표시돼요. 같은 서버에서는 레이드 기록에서 최근 결과를 다시 볼 수 있어요.' : 'After earning a world boss reward, see your damage, support and objectives in the results window. Reopen your latest result from raid records while on the same server.'}</p>
        {play}
      </section>
    </article>
  );
}
