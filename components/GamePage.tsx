'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { HomeGame } from '@/lib/home-games';
import { useLang } from './LangProvider';
import HunterTower from './HunterTower';
import KingsPair from './KingsPair';
import s from './GamePage.module.css';

type Preview = Pick<HomeGame, 'slug' | 'title' | 'koreanTitle' | 'cover'>;

function OtherGame({ game }: { game: HomeGame }) {
  const { lang, t } = useLang();
  return (
    <section className={s.other}>
      <Image src={game.cover} alt="" width={450} height={675} priority />
      <div>
        <p className={s.kicker}>{game.copy[lang].genre}</p>
        <h1>{lang === 'ko' ? game.koreanTitle : game.title}</h1>
        <p>{game.copy[lang].description}</p>
        {game.status === 'live' ? game.stores.map(store =>
          <a key={store.name} href={store.href}>{store.name} ↗</a>
        ) : game.registrationUrl ?
          <a href={game.registrationUrl}>{lang === 'ko' ? '사전예약' : 'Pre-register'} ↗</a> :
          <p>{t.upcoming}</p>}
      </div>
    </section>
  );
}

export default function GamePage({ game, nextGame }: { game: HomeGame; nextGame: Preview | null }) {
  const { lang, t } = useLang();
  const ko = lang === 'ko';
  return (
    <article id="top" className={'studio-game ' + s.page} data-title={game.slug}>
      {game.slug === 'kings-pair' ? <KingsPair game={game} /> :
        game.slug === 'hunter-tower' && game.status === 'live' ? <HunterTower game={game} /> :
          <OtherGame game={game} />}
      {game.resources.length > 0 && (
        <section id="support" className={s.resources}>
          <div>
            <p className={s.kicker}>{game.title}</p>
            <h2>{ko ? '게임 이용 안내' : 'Player resources'}</h2>
            {game.latestPatch && (
              <p>{ko ? '최근 업데이트' : 'Latest update'} · v{game.latestPatch.version}</p>
            )}
          </div>
          <nav aria-label={t.footSupport}>
            {game.resources.map(resource =>
              <Link key={resource.href} href={resource.href}>{t[resource.label]} <span aria-hidden="true">→</span></Link>
            )}
            {game.slug === 'hunter-tower' && (
              <Link href="/games/hunter-tower/account-deletion">
                {ko ? '계정 및 데이터 삭제 요청' : 'Account and data deletion'} <span aria-hidden="true">→</span>
              </Link>
            )}
          </nav>
        </section>
      )}
      <div className={s.more}>
        <Link href="/#games">← {ko ? '모든 게임' : 'All games'}</Link>
        {nextGame && (
          <Link className={s.next} href={'/games/' + nextGame.slug}>
            <Image alt="" width={70} height={70} src={nextGame.cover} />
            <span>{ko ? '다음 게임' : 'Next game'}
              <strong>{ko ? nextGame.koreanTitle : nextGame.title} →</strong>
            </span>
          </Link>
        )}
        <a href="#top">{t.backToTop} ↑</a>
      </div>
    </article>
  );
}
