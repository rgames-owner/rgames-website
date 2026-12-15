import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { HomeGame } from '@/lib/home-games';
import { GameHero, Arrow } from './World';
import { useLang } from './LangProvider';
import s from './GamePage.module.css';
import e from './HunterTower.module.css';

function Gallery({ shots }: { shots: string[] }) {
  const { lang, t } = useLang();
  const ko = lang === 'ko';
  const strip = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const labels = ko ?
    ['탑 등반', '후계자 육성', '헌터 조합', '유물 도감', '자동 전투', '방치 보상', '랭킹', '다운로드', '헌터 타워'] :
    ['Tower climb', 'Successor', 'Hunter roster', 'Relics', 'Auto battle', 'Idle rewards', 'Rankings', 'Download', 'Hunter Tower'];

  useEffect(() => {
    const el = strip.current!;
    const update = () => {
      const start = el.scrollLeft < 2;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener('scroll', update);
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);

  function scroll(direction: number) {
    const el = strip.current!;
    const distance = el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
    el.scrollBy({ left: distance * direction });
  }

  function step(direction: number) {
    setIndex(current => (current + direction + shots.length) % shots.length);
  }

  return (
    <section id="gallery" className={s.gallery}>
      <div className={s.galleryHead}>
        <h2>{ko ? '게임 화면' : 'Inside the tower'}</h2>
        <button aria-label={t.previousShot} disabled={edges.start} onClick={() => scroll(-1)}>←</button>
        <button aria-label={t.nextShot} disabled={edges.end} onClick={() => scroll(1)}>→</button>
      </div>
      <div className={s.strip} ref={strip}>
        {shots.map((src, i) => (
          <button key={src} onClick={() => {
            setIndex(i);
            modal.current?.showModal();
          }}>
            <Image src={src.replace(/\.png$/, '.webp')} width={608} height={1080}
              alt={labels[i] + ' · ' + t.screenshot + ' ' + (i + 1)} />
          </button>
        ))}
      </div>
      <dialog ref={modal} className={s.viewer} aria-label={t.screenshot}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}>
        <button className={s.close} onClick={() => modal.current?.close()} aria-label={ko ? '닫기' : 'Close'}>×</button>
        <Image key={shots[index]} src={shots[index]} alt={labels[index]} width={1080} height={1920} />
        <div>
          <button aria-label={t.previousShot} onClick={() => step(-1)}>←</button>
          <span aria-live="polite">{index + 1} / {shots.length}</span>
          <button aria-label={t.nextShot} onClick={() => step(1)}>→</button>
        </div>
      </dialog>
    </section>
  );
}

const elements = [
  {
    key: 'fire', ko: ['화염', '시간이 지날수록 저항이 높아집니다. 몬스터가 나타나자마자 큰 피해를 주는 카드를 고르세요.'],
    en: ['Fire', 'Resistance builds over time. Choose cards that hit hard as soon as a monster appears.'],
  },
  {
    key: 'frost', ko: ['빙결', '갑옷을 입은 적에게는 직접 공격이 덜 통합니다. 화상을 걸어 갑옷부터 벗겨 내세요.'],
    en: ['Ice', 'Armor absorbs direct hits. Apply Burn to wear it down while your hunters attack.'],
  },
  {
    key: 'lightning', ko: ['번개', '보호막이 처음 네 번의 직접 공격을 막습니다. 연속 공격으로 먼저 보호막을 깨세요.'],
    en: ['Lightning', 'Shields block the first four direct hits. Break through with a flurry of quick attacks.'],
  },
  {
    key: 'earth', ko: ['대지', '적은 공격을 받을 때마다 일정량의 피해를 줄입니다. 한 번에 큰 피해를 주는 카드를 골라 보세요.'],
    en: ['Earth', 'Enemies shrug off a fixed amount of damage from every hit. Make each hit count with a heavy strike.'],
  },
  {
    key: 'wind', ko: ['바람', '주기적으로 기본 공격을 피하는 몬스터를 빙결시키면 회피를 막을 수 있습니다.'],
    en: ['Wind', 'These monsters periodically dodge basic attacks. Freeze them to stop them slipping away.'],
  },
  {
    key: 'light', ko: ['빛', '6초마다 적의 체력이 차오릅니다. 회복량을 줄이는 카드로 틈을 만드세요.'],
    en: ['Light', 'Monsters heal every six seconds. Add a card that reduces their healing to your deck.'],
  },
  {
    key: 'darkness', ko: ['어둠', '같은 헌터가 연달아 공격하면 저항이 쌓입니다. 두 헌터를 같은 층에 배치해 번갈아 공격하세요.'],
    en: ['Dark', 'Repeated hits from one hunter build resistance. Put two hunters on the same floor so they take turns.'],
  },
];

function ElementalTowers() {
  const { lang, t } = useLang();
  const [selected, setSelected] = useState(0);
  const ko = lang === 'ko';
  const element = elements[selected];
  const [name, tip] = element[lang];
  const steps = ko ? [
    ['헌터 배치', '층마다 세 자리를 헌터와 계승자가 나눠 씁니다. 최상층부터 열 개 층에서만 전투가 벌어지니 강한 헌터를 위로 올려 보세요.'],
    ['카드 선택', '100종 중 최대 6종으로 덱을 만드세요. 같은 카드를 다시 고르면 5레벨까지 성장합니다. 선택을 미뤘다면 대기 배너에서 이어가세요.'],
    ['보스와 주간 순위', '10층마다 보스를 넘어 500층에 도전하세요. 매주 한 개의 탑을 골라 최고층을 겨룹니다. 같은 층이라면 먼저 등록한 기록이 앞섭니다.'],
  ] : [
    ['Place your hunters', 'Hunters and your Successor share three spots per floor. Only the top ten floors fight, so move your strongest hunters up.'],
    ['Choose your cards', 'Pick up to six card types from a pool of 100. Pick a card again to level it up, up to level five. Use the pending banner to revisit a skipped choice.'],
    ['Climb the rankings', 'Face a boss every ten floors on your way to floor 500. Enter one tower each week for the rankings. The earlier submission wins a tie.'],
  ];

  return (
    <section id="elements" className={e.elements}>
      <div className={e.scene}>
        <Image src={'/hunter-tower/elements/' + element.key + '.webp'} alt="" fill />
        <div className={e.sceneContent}>
          <p className={s.kicker}>{ko ? '도전 · 경쟁전' : 'Challenge · Competitive'}</p>
          <h2>{ko ? '일곱 속성의 탑' : 'The seven elemental towers'}</h2>
          <div className={e.selector} role="group" aria-label={ko ? '탑 속성' : 'Tower element'}>
            {elements.map((item, i) =>
              <button key={item.key} type="button" aria-pressed={selected === i}
                onClick={() => setSelected(i)}>{item[lang][0]}</button>
            )}
          </div>
          <div className={e.tip} aria-live="polite">
            <h3>{ko ? name + ' 탑' : name + ' Tower'}</h3>
            <p>{tip}</p>
          </div>
        </div>
      </div>
      <div className={e.guide}>
        <div>
          <p className={s.kicker}>{ko ? '속성타워 가이드' : 'Elemental Tower guide'}</p>
          <h2>{ko ? '첫 등반을 시작하려면' : 'Your first climb'}</h2>
          <p>{ko ? '도전 메뉴에서 경쟁전을 여세요. 일곱 탑마다 골드와 헌터 레벨, 카드 덱을 따로 쌓습니다.' :
            'Open Competitive in the Challenge menu. Each tower has its own Gold, hunter levels and card deck.'}</p>
          <Link href="/games/hunter-tower/patch-notes">{t.footPatchNotes} <Arrow /></Link>
        </div>
        <ol>{steps.map(([title, body]) => (
          <li key={title}><h3>{title}</h3><p>{body}</p></li>
        ))}</ol>
      </div>
    </section>
  );
}

export default function HunterTower({ game }: { game: Extract<HomeGame, { status: 'live' }> }) {
  const { lang, t } = useLang();
  const ko = lang === 'ko';
  const copy = game.copy[lang];

  return (
    <>
      <GameHero game={game} scene="/hunter-tower/frost.webp" description={ko ?
        '자리를 비워도 헌터들의 등반은 계속됩니다.' :
        'Your hunters keep climbing, even when you’re away.'}>
        {game.stores.map(store =>
          <a key={store.name} href={store.href} rel="noopener noreferrer" target="_blank"
            aria-label={store.name + ' · ' + t.download}>
            {store.name} <Arrow />
          </a>
        )}
      </GameHero>
      <section className={s.climb} id="gameplay">
        <div>
          <p className={s.kicker}>{ko ? '게임 소개' : 'Gameplay'}</p>
          <h2>{ko ? '더 높은 층을 향해' : 'One floor higher'}</h2>
          <div className={s.party}>
            {['angel', 'swordsman', 'paladin', 'mage', 'elementalist'].map(name =>
              <Image src={'/hunter-tower/' + name + '.webp'} key={name} width={500} height={500} alt="" />
            )}
          </div>
          <div className={s.features}>
            {copy.features?.map(feature =>
              <div key={feature.title}><h3>{feature.title}</h3><p>{feature.description}</p></div>
            )}
          </div>
        </div>
      </section>
      <ElementalTowers />
      {game.screenshots && <Gallery shots={game.screenshots[lang]} />}
    </>
  );
}
