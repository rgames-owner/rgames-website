import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { HomeGame } from '@/lib/home-games';
import { useLang } from './LangProvider';
import { Arrow } from './World';
import s from './WorldFeatures.module.css';

function Highlight({ game }: { game: HomeGame }) {
  const { lang, t } = useLang();
  const ko = lang === 'ko';
  const base = '/games/' + game.slug;
  const kings = game.slug === 'kings-pair';
  const update = game.latestPatch;
  const feature = kings ? {
    image: '/kings-pair/moonbook.webp',
    category: ko ? '미리 보기' : 'Preview',
    headline: ko ? '숫자 9 두 장을 남긴다면?' : 'Would you keep the nines?',
    text: ko ? '한 번만 다시 뽑을 수 있습니다. 원페어로 시작해 어떤 영웅과 스킬을 불러낼지 직접 확인하세요.' :
      'Start with a pair and one redraw. See how the cards you hold change your hero’s house and skills.',
    action: ko ? '카드 소환 체험' : 'Try summoning',
    url: base + '#summon',
  } : game.slug === 'hunter-tower' && update ? {
    image: '/hunter-tower/elements.webp',
    category: 'v' + update.version,
    headline: t.footPatchNotes,
    text: update[lang],
    action: ko ? '업데이트 내역 보기' : 'View update history',
    url: base + '/patch-notes#v' + update.version,
  } : {
    image: game.cover,
    category: game.copy[lang].genre,
    headline: ko ? game.koreanTitle : game.title,
    text: game.copy[lang].description,
    action: t.learnMore,
    url: base,
  };

  return (
    <article className={s.highlight} data-accent={game.accent}>
      <Link href={feature.url}>
        <div className={s.banner}>
          <Image src={feature.image} alt="" fill />
        </div>
        <div className={s.label}>{ko ? game.koreanTitle : game.title} · {feature.category}</div>
        <h3>{feature.headline}</h3>
        <p>{feature.text}</p>
        <span className={s.action}>{feature.action} <Arrow /></span>
      </Link>
    </article>
  );
}

const casts = {
  'kings-pair': {
    backdrop: '/kings-pair/day.webp',
    characters: [
      { image: 'noah', ko: ['노아', '달 가문 · 마법형', '후방에서 활시위를 당겨 달빛 화살을 날립니다.'], en: ['Noah', 'Moon · Mage', 'Noah fires an arrow of moonlight from the back line.'] },
      { image: 'lily', ko: ['릴리', '장미 가문 · 서포터형', '약초 가루로 가장 크게 다친 동료를 치료합니다.'], en: ['Lily', 'Rose · Support', 'Lily treats the most wounded ally with powdered herbs.'] },
      { image: 'felix', ko: ['펠릭스', '태양 가문 · 탱커형', '적의 시선을 끌어 동료가 공격할 시간을 벌어 줍니다.'], en: ['Felix', 'Sun · Tank', 'Felix draws enemies away from his companions.'] },
      { image: 'valter', ko: ['발테르', '검 가문 · 딜러형', '네 번의 빠른 베기 뒤에 빈틈을 찌릅니다.'], en: ['Valter', 'Sword · Damage', 'Four quick slashes set up a final thrust.'] },
    ],
  },
  'hunter-tower': {
    backdrop: '/hunter-tower/frost.webp',
    characters: [
      { image: 'paladin', ko: ['팔라딘', '망치와 방패', '거대한 망치를 휘두르는 황금 갑옷의 헌터입니다.'], en: ['Paladin', 'Hammer and shield', 'A golden suit of armor and a great hammer mark this hunter.'] },
      { image: 'mage', ko: ['위자드', '수정 지팡이', '푸른 수정이 박힌 지팡이로 멀리서 적을 공격합니다.'], en: ['Wizard', 'Crystal staff', 'The Wizard strikes from a distance with a blue crystal staff.'] },
      { image: 'swordsman', ko: ['소드맨', '붉은 검', '몬스터에게 바짝 다가가 붉은 검을 빠르게 휘두릅니다.'], en: ['Swordsman', 'Crimson blade', 'The Swordsman closes the distance and lands a flurry of quick strikes.'] },
      { image: 'elementalist', ko: ['엘리멘탈 피스트', '속성 건틀릿', '양손에 서로 다른 색의 건틀릿을 끼고 근접전을 펼칩니다.'], en: ['Elemental Fist', 'Twin gauntlets', 'Red and blue gauntlets power this hunter’s close-range attacks.'] },
    ],
  },
};

function Cast({ game, cast }: { game: HomeGame; cast: typeof casts[keyof typeof casts] }) {
  const { lang } = useLang();
  const [index, setIndex] = useState(0);
  const character = cast.characters[index];
  const [name, role, description] = character[lang];
  const title = lang === 'ko' ? game.koreanTitle : game.title;
  const step = (delta: number) => setIndex(i => (i + delta + cast.characters.length) % cast.characters.length);

  return (
    <article className={s.cast} data-accent={game.accent} aria-label={title}>
      <Image className={s.landscape} src={cast.backdrop} fill alt="" />
      <Link className={s.world} href={'/games/' + game.slug}>{title} <Arrow /></Link>
      <div className={s.stage}>
        <button onClick={() => step(-1)} aria-label={title + (lang === 'ko' ? ' 이전 캐릭터' : ' previous character')}><Arrow /></button>
        <div className={s.portrait}>
          <Image src={'/' + game.slug + '/' + character.image + '.webp'} alt={name} fill />
        </div>
        <button onClick={() => step(1)} aria-label={title + (lang === 'ko' ? ' 다음 캐릭터' : ' next character')}><Arrow /></button>
      </div>
      <div aria-live="polite" className={s.bio}>
        <span>{role}</span>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
      <div className={s.dots}>
        {cast.characters.map((item, i) => (
          <button key={item.image} aria-label={item[lang][0]} aria-pressed={index === i} onClick={() => setIndex(i)} />
        ))}
      </div>
    </article>
  );
}

export default function WorldFeatures({ games }: { games: HomeGame[] }) {
  const { lang } = useLang();
  return (
    <>
      <section className={s.news} id="news">
        <h2>{lang === 'ko' ? '게임 소식' : 'What’s new'}</h2>
        <div className={s.stories}>
          {games.map(game => <Highlight key={game.slug} game={game} />)}
        </div>
      </section>
      <section id="cast" className={s.collection}>
        <h2>{lang === 'ko' ? '캐릭터 도감' : 'Meet the cast'}</h2>
        <div className={s.lineup}>
          {games.map(game => {
            const cast = casts[game.slug as keyof typeof casts];
            return cast && <Cast key={game.slug} game={game} cast={cast} />;
          })}
        </div>
      </section>
    </>
  );
}
