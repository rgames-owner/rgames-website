import Image from 'next/image';
import { useState } from 'react';
import type { HomeGame } from '@/lib/home-games';
import { socialLinks } from '@/lib/social-links';
import { opening, preview, redraw, type Suit } from '@/lib/summon-preview';
import { GameHero, Arrow } from './World';
import { useLang } from './LangProvider';
import s from './GamePage.module.css';
import GameGuide from './GameGuide';

const houses = {
  sun: {
    id: 'felix',
    en: ['Sun', 'Tank', 'Felix', 'Felix draws nearby enemies to him, shielding his allies from their attacks.'],
    ko: ['태양', '탱커형', '펠릭스', '주변 적을 도발해 자신에게 시선을 끌고 동료를 지킵니다.'],
  },
  sword: {
    id: 'valter',
    en: ['Sword', 'Damage', 'Valter', 'Valter cuts through his target with four quick slashes and one decisive thrust.'],
    ko: ['검', '딜러형', '발테르', '네 번의 빠른 베기에 이어 날카로운 찌르기로 마무리합니다.'],
  },
  moon: {
    id: 'noah',
    en: ['Moon', 'Mage', 'Noah', 'From the back line, Noah draws his bow and lets loose an arrow of moonlight.'],
    ko: ['달', '마법형', '노아', '후방에서 활시위를 당겨 달빛을 머금은 화살을 날립니다.'],
  },
  rose: {
    id: 'lily',
    en: ['Rose', 'Support', 'Lily', 'An apprentice healer, Lily uses powdered herbs to mend the wounds of the ally who needs her most.'],
    ko: ['장미', '서포터형', '릴리', '견습 치유사 릴리는 약초 가루로 가장 크게 다친 동료를 치료합니다.'],
  },
};

const hands = {
  high: { en: ['High card', 'Basic attack only'], ko: ['하이 카드', '기본 공격'] },
  pair: { en: ['One pair', 'First active skill unlocked'], ko: ['원페어', '첫 번째 액티브 스킬 개방'] },
  twoPair: { en: ['Two pair', 'Passive skill unlocked'], ko: ['투페어', '패시브 스킬 추가 개방'] },
  three: { en: ['Three of a kind', 'Second active skill unlocked'], ko: ['트리플', '두 번째 액티브 스킬 추가 개방'] },
  fullHouse: { en: ['Full house', 'First active and passive skills upgraded'], ko: ['풀하우스', '첫 번째 액티브와 패시브 스킬 강화'] },
};

function symbol(suit: Suit) {
  return <Image src={'/kings-pair/' + suit + '.webp'} width={96} height={96} alt="" />;
}

function Summon({ selectHouse }: { selectHouse: (suit: Suit) => void }) {
  const { lang } = useLang();
  const ko = lang === 'ko';
  const [held, setHeld] = useState<number[]>([]);
  const [drawn, setDrawn] = useState(false);
  const cards = drawn ? redraw(held) : opening;
  const { suit, hand, tied } = preview(cards);
  const [house, role] = houses[suit][lang];
  const [label, effect] = hands[hand][lang];

  return (
    <section id="summon" className={s.summon}>
      <div className={s.lesson}>
        <p className={s.kicker}>{ko ? '소환 체험' : 'Summoning preview'}</p>
        <h2>{ko ? '어떤 카드를 남길까요?' : 'Which cards will you keep?'}</h2>
        <p>{ko ? '예시 패에서 최대 세 장을 선택하세요. 나머지는 한 번만 다시 뽑을 수 있습니다.' :
          'Choose up to three cards to hold. You get one redraw for the rest of this sample hand.'}</p>
      </div>
      <div className={s.hand} role="group" aria-label={ko ? '다섯 장의 카드' : 'Five-card hand'}>
        {cards.map(({ rank, suit: mark }, index) => {
          const value = rank === 11 ? 'J' : rank;
          const selected = held.includes(index);
          return (
            <button key={index} type="button" aria-pressed={selected}
              disabled={drawn || (!selected && held.length === 3)}
              aria-label={houses[mark][lang][0] + ' ' + value}
              onClick={() => setHeld(selected ? held.filter(i => i !== index) : [...held, index])}>
              <span>{value}</span>{symbol(mark)}<span>{value}</span>
              {selected && <b aria-hidden="true">✓</b>}
            </button>
          );
        })}
      </div>
      <button type="button" className={s.redraw} onClick={() => {
        if (drawn) setHeld([]);
        setDrawn(!drawn);
      }}>{drawn ? (ko ? '다시 체험하기' : 'Start over') : (ko ? '다시 뽑기' : 'Redraw')}
        {!drawn && <span>{5 - held.length}</span>}
      </button>
      <div aria-live="polite" aria-atomic="true" className={s.result}>
        <div>
          <strong>{label}</strong>
          {effect}
        </div>
        <div>
          <strong>{symbol(suit)}{house} · {role}</strong>
          <a href="#heroes" onClick={() => selectHouse(suit)}>{ko ? '가문 영웅 보기' : 'Meet a hero from this house'} ↓</a>
        </div>
      </div>
      <p className={s.rules}>
        {ko ? '가장 많은 문양이 가문을 정하고 족보가 스킬을 엽니다. ' :
          'The most common suit determines the house. Your hand unlocks skills. '}
        {tied && (ko ? '문양 수가 같으면 높은 카드부터 비교합니다. ' :
          'Tied suits are compared from the highest card down. ')}
        {ko ? '해당 가문에 편성한 세 영웅 중 한 명이 무작위로 소환됩니다.' :
          'One of the three heroes you chose for that house is summoned at random.'}
      </p>
    </section>
  );
}

function Heroes({ suit, onChange }: { suit: Suit; onChange: (suit: Suit) => void }) {
  const { lang } = useLang();
  const ko = lang === 'ko';
  const hero = houses[suit];
  const [house, role, name, skill] = hero[lang];
  return (
    <section id="heroes" className={s.heroes}>
      <div className={s.roster}>
        <p className={s.kicker}>{ko ? '가문별 대표 영웅' : 'Meet the heroes'}</p>
        <h2>{ko ? '네 가문의 영웅들' : 'The four houses'}</h2>
        <div className={s.houses} role="group" aria-label={ko ? '가문 선택' : 'Select a house'}>
          {(Object.keys(houses) as Suit[]).map(mark => (
            <button key={mark} type="button" aria-pressed={mark === suit} onClick={() => onChange(mark)}>
              {symbol(mark)}{houses[mark][lang][0]}
            </button>
          ))}
        </div>
        <div aria-live="polite" className={s.bio}>
          <p>{ko ? house + ' 가문' : 'House of the ' + house} · {role}</p>
          <h3>{name}</h3>
          <p>{skill}</p>
        </div>
        <p className={s.promote}>{ko ?
          '승급 단계가 같은 영웅을 한 명 더 소환하면 둘을 함께 출전시키거나 하나로 합쳐 승급할 수 있습니다.' :
          'Summon the same hero twice at the same rank. Keep both on the field or combine them to promote one.'}</p>
      </div>
      <div className={s.portrait}>
        {symbol(suit)}
        <Image key={hero.id} src={'/kings-pair/' + hero.id + '.webp'} alt={name} width={840} height={1260} />
      </div>
    </section>
  );
}

export default function KingsPair({ game }: { game: HomeGame }) {
  const { lang, t } = useLang();
  const ko = lang === 'ko';
  const [suit, selectHouse] = useState<Suit>('sun');
  const registration = game.status === 'upcoming' && game.registrationUrl;
  const live = game.status === 'live';
  const preRegister = ko ? '사전예약하기' : 'Pre-register';
  const status = live ? (ko ? '정식 출시' : 'Available now') : registration ?
    (ko ? '사전예약 진행 중' : 'Pre-registration open') :
    (ko ? '사전예약 준비 중' : 'Pre-registration coming soon');

  return (
    <>
      <GameHero game={game} scene="/kings-pair/hall.webp" description={ko ?
        '다섯 장의 카드로 영웅을 소환하고 마지막 성을 지키세요.' :
        'Summon heroes with a five-card hand and defend the last castle.'}>
        <a href="#summon">{ko ? '소환 체험하기' : 'Try summoning'} <Arrow /></a>
        <a href={registration || '#launch'}>{registration ? preRegister : live ? t.download : status} <Arrow /></a>
      </GameHero>
      <section id="story" className={s.story}>
        <Image src="/kings-pair/night.webp" alt="" width={900} height={1350} />
        <div>
          <p className={s.kicker}>{ko ? '세계관' : 'The story'}</p>
          <h2>{ko ? '사라진 마지막 장' : 'The missing page'}</h2>
          <p>{ko ? '낮의 왕과 밤의 왕은 같은 이야기가 적힌 책을 한 권씩 갖고 있었습니다. 어느 날 밤의 왕이 마지막 장을 찢어내고 전쟁을 일으켰습니다.' :
            'The King of Day and the King of Night each held a book that told the same story. Then the King of Night tore out the last page and declared war.'}</p>
          <p>{ko ? '이제 네 가문이 낮의 책을 들고 길을 떠납니다. 마지막 성을 지키고 이야기의 결말을 되찾기 위해.' :
            'With the Book of Day in their hands, four houses set out to defend the last castle and reclaim the ending.'}</p>
        </div>
      </section>
      <Summon selectHouse={selectHouse} />
      <GameGuide />
      <Heroes suit={suit} onChange={selectHouse} />
      <section className={s.launch} id="launch">
        <Image src="/kings-pair/day.webp" alt="" fill />
        <p className={s.kicker}>{game.title}</p>
        <h2>{status}</h2>
        {registration ? <a className={s.join} href={registration}>{preRegister} <Arrow /></a> :
          live ? <div className={s.stores}>{game.stores.map(store =>
            <a key={store.name} href={store.href}>{store.name} ↗</a>
          )}</div> : <p>{ko ? '사전예약 일정과 출시 소식은 알 게임즈 공식 채널에서 전해 드립니다.' :
            'Follow R Games for pre-registration dates and launch news.'}</p>}
        <div className={s.channels}>
          {socialLinks.map(({ href, icon, name }) =>
            <a href={href} key={href} target="_blank" rel="noopener noreferrer">
              <Image src={icon} alt="" width={22} height={22} />{name}
            </a>)}
        </div>
      </section>
    </>
  );
}
