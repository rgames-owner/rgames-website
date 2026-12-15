'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { HomeGame } from '@/lib/home-games';
import { CONTACT } from '@/lib/i18n';
import { useLang } from './LangProvider';
import styles from './Home.module.css';
import WorldFeatures from './WorldFeatures';
import { Arrow, WorldDivider, WorldTitle } from './World';

function Cover({ game, priority }: { game: HomeGame; priority: boolean }) {
  const { t } = useLang();
  return (
    <Link className={styles.cover} href={`/games/${game.slug}`} data-accent={game.accent}>
      <Image fill src={game.cover} alt="" priority={priority} className={styles.art} />
      <div className={styles.caption}>
        <WorldTitle game={game} />
        <span className={styles.action}>
          {game.status === 'upcoming' ? `${t.upcoming} · ${t.learnMore}` : t.download}
          <Arrow />
        </span>
      </div>
    </Link>
  );
}

export default function Home({ games }: { games: HomeGame[] }) {
  const { lang, t } = useLang();
  const router = useRouter();
  const ko = lang === 'ko';
  const kings = games.find(game => game.slug === 'kings-pair');
  const tower = games.find(game => game.slug === 'hunter-tower');
  useEffect(() => {
    // Preserve links shared before games had standalone pages.
    const openLegacyLink = () => {
      const target = games.find(({ slug }) => location.hash === '#game-' + slug);
      if (target) router.replace('/games/' + target.slug);
    };
    openLegacyLink();
    window.addEventListener('hashchange', openLegacyLink);
    return () => window.removeEventListener('hashchange', openLegacyLink);
  }, [games, router]);

  return (
    <div className={`studio-home ${styles.home}`} id="top">
      <h1 className={styles.srOnly}>R Games</h1>
      <section id="games" className={styles.worlds} aria-label={t.navGames}>
        {games.map((game, i) => <Cover key={game.slug} game={game} priority={i < 3} />)}
        {games.length === 2 && <WorldDivider />}
      </section>

      <WorldFeatures games={games} />

      <section id="company" className={styles.studio}>
        <div className={styles.split}>
          <div>
            <h2>{t.companyTitle}</h2>
            <p>{t.heroDesc}</p>
          </div>
          <dl className={styles.facts}>
            {t.companyRows.map(({ k, v }) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className={styles.split}>
        <div>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactDesc}</p>
          <a className={styles.email} href={`mailto:${CONTACT.csEmail}`}>{CONTACT.csEmail} <Arrow /></a>
        </div>
        <div className={styles.questions}>
          <h3>{ko ? '자주 묻는 질문' : 'Common questions'}</h3>
          {kings?.status === 'upcoming' && (
            <details>
              <summary>{ko ? '킹스페어 사전예약은 어디서 하나요?' : 'How can I pre-register for King’s Pair?'}</summary>
              <p>{kings.registrationUrl
                ? (ko ? '공식 사전예약 페이지에서 신청할 수 있습니다.' : 'Registration is open on the official pre-registration page.')
                : (ko ? '현재 사전예약을 준비 중입니다. 일정은 공식 SNS에서 안내합니다.' : 'Pre-registration dates will be announced on our social channels.')}</p>
              <Link href={kings.registrationUrl || '/games/kings-pair#launch'}>
                {kings.registrationUrl ? (ko ? '사전예약하기' : 'Pre-register') : (ko ? '출시 소식' : 'Launch updates')} <Arrow />
              </Link>
            </details>
          )}
          {tower?.status === 'live' && (
            <details>
              <summary>{ko ? '헌터타워는 어디서 받나요?' : 'Where can I download Hunter Tower?'}</summary>
              <div>{tower.stores.map(store =>
                <a key={store.href} href={store.href} target="_blank" rel="noopener noreferrer">{store.name} ↗</a>
              )}</div>
            </details>
          )}
          {games.map((game) => {
            const support = game.resources.find(({ label }) => label === 'footSupport');
            return support && (
              <details key={game.slug}>
                <summary>{ko ? game.koreanTitle + ' 오류나 결제 문의는 어떻게 하나요?' : 'How do I report a ' + game.title + ' issue?'}</summary>
                <p>{ko ? '플레이어 ID, 앱 버전, 문제가 발생한 시각과 상황을 함께 알려 주세요. 비밀번호나 카드 정보는 보내지 마세요.' :
                  'Include your Player ID, app version, what happened and when. Keep passwords and payment card details private.'}</p>
                <Link href={support.href}>{ko ? game.koreanTitle : game.title} {t.footSupport} <Arrow /></Link>
              </details>
            );
          })}
        </div>
      </section>
      <div className={styles.back}><a href="#top">{t.backToTop} <Arrow /></a></div>
    </div>
  );
}
