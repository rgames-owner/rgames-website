import Image from 'next/image';
import { useState } from 'react';
import { useLang } from './LangProvider';
import s from './GameGuide.module.css';

// The order follows the in-game summoning guide. A rank can be repeated only across different suits.
const hands = [
  { ranks: 'K 9 7 5 2', ko: ['탑', '기본 공격만 사용'], en: ['High card', 'Basic attack only'] },
  { ranks: 'A A 7 5 2', ko: ['원페어', '첫 번째 액티브'], en: ['One pair', 'First active skill'] },
  { ranks: 'K K 4 4 2', ko: ['투페어', '첫 번째 패시브'], en: ['Two pair', 'First passive skill'] },
  { ranks: 'Q Q Q 6 3', ko: ['트리플', '두 번째 액티브'], en: ['Three of a kind', 'Second active skill'] },
  { ranks: '5 6 7 8 9', ko: ['스트레이트', '버프'], en: ['Straight', 'Buff'] },
  { ranks: 'A 2 3 4 5', ko: ['백스트레이트', '두 번째 패시브'], en: ['Ace-low straight', 'Second passive skill'] },
  { ranks: '10 J Q K A', ko: ['마운틴', '세 번째 패시브'], en: ['Ace-high straight', 'Third passive skill'] },
  { ranks: 'K 9 7 5 2', flush: true, ko: ['플러시', '궁극기'], en: ['Flush', 'Ultimate skill'] },
  { ranks: 'J J J 8 8', ko: ['풀하우스', '첫 번째 액티브와 패시브 강화'], en: ['Full house', 'Upgrade the first active and passive skills'] },
  { ranks: '7 7 7 7 K', ko: ['포카드', '두 번째 액티브와 패시브 강화'], en: ['Four of a kind', 'Upgrade the second active and passive skills'] },
  { ranks: '5 6 7 8 9', flush: true, ko: ['스티플', '세 번째 패시브 강화'], en: ['Straight flush', 'Upgrade the third passive skill'] },
  { ranks: 'A 2 3 4 5', flush: true, ko: ['백스플', '버프 강화'], en: ['Ace-low straight flush', 'Upgrade the buff'] },
  { ranks: '10 J Q K A', flush: true, ko: ['로티플', '궁극기 강화'], en: ['Royal flush', 'Upgrade the ultimate skill'] },
];

const suits = ['sun', 'moon', 'rose', 'sword', 'sun'];

export default function GameGuide() {
  const { lang } = useLang();
  const ko = lang === 'ko';
  const [group, setGroup] = useState(0);
  const groups = ko ? ['기본', '추가 개방', '능력 강화'] : ['Basics', 'More skills', 'Upgrades'];
  const steps = ko ? [
    ['12명의 원정대', '태양·검·달·장미 가문에서 세 명씩 고릅니다. 같은 문양이 나와도 출전하는 영웅은 매번 달라질 수 있습니다.'],
    ['5장의 손패', '숫자 카드 52장과 크라운 3장이 한 덱입니다. 크라운은 가장 높은 족보를 만드는 카드로 바뀝니다.'],
    ['7명의 수비대', '5×3칸에 영웅을 최대 일곱 명 배치하면 전투가 자동으로 시작됩니다. 펠릭스가 적을 끄는 동안 후방의 노아가 화살을 날리게 해 보세요.'],
  ] : [
    ['Choose twelve heroes', 'Take three heroes from each house. The same suit can bring a different member of your party into battle each time.'],
    ['Draw five cards', 'Your deck holds 52 numbered cards and three Crowns. A Crown takes the value that makes your strongest hand.'],
    ['Field up to seven', 'Arrange heroes on a 5 × 3 grid for automatic battles. Put Felix up front to draw enemies while Noah fires from the back line.'],
  ];

  return (
    <>
      <section id="hands" className={s.guide}>
        <div className={s.heading}>
          <p className={s.kicker}>{ko ? '소환 가이드' : 'Summoning guide'}</p>
          <h2>{ko ? '13단계의 족보' : 'The thirteen hands'}</h2>
          <p>{ko ? '족보가 높아질수록 앞 단계의 능력에 새 능력이 더해집니다. 플러시에서 일곱 능력이 모두 열리고, 풀하우스부터는 기존 능력이 강화됩니다.' :
            'Each hand adds to the skills unlocked before it. A flush unlocks all seven abilities. A full house and higher hands upgrade them.'}</p>
          <div className={s.groups} role="group" aria-label={ko ? '족보 구간' : 'Hand ranks'}>
            {groups.map((label, index) =>
              <button key={index} aria-pressed={index === group} onClick={() => setGroup(index)}>{label}</button>
            )}
          </div>
        </div>
        <div className={s.hands} aria-live="polite">
          {hands.slice(group * 4, group === 2 ? hands.length : group * 4 + 4).map(hand => (
            <article className={s.row} key={hand.en[0]}>
              <div className={s.cards}>
                {hand.ranks.split(' ').map((rank, i) => {
                  const suit = hand.flush ? 'rose' : suits[i];
                  return (
                    <span key={i}>
                      {rank}
                      <Image src={'/kings-pair/' + suit + '.webp'} width={32} height={32}
                        alt={ko ? ({ sun: '태양', moon: '달', sword: '검', rose: '장미' }[suit] ?? '') : suit} />
                    </span>
                  );
                })}
              </div>
              <div><h3>{hand[lang][0]}</h3><p>{hand[lang][1]}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className={s.field} id="expedition">
        <Image src="/kings-pair/departure.webp" alt="" width={1024} height={1536} />
        <div>
          <p className={s.kicker}>{ko ? '편성과 배치' : 'Party and formation'}</p>
          <h2>{ko ? '첫 원정을 떠나기 전에' : 'Your first expedition'}</h2>
          {steps.map(([title, body]) =>
            <div className={s.step} key={title}><h3>{title}</h3><p>{body}</p></div>
          )}
        </div>
      </section>
    </>
  );
}
