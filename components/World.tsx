import Image from 'next/image';
import type { ReactNode } from 'react';
import type { HomeGame } from '@/lib/home-games';
import { useLang } from './LangProvider';
import styles from './Home.module.css';

function Spark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 60" fill="currentColor">
      <path d="M0 30Q27 28 30 0Q33 28 60 30Q33 32 30 60Q27 32 0 30" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h18M13 4l8 8-8 8" />
    </svg>
  );
}

export function WorldDivider() {
  return <span className={styles.seal}><Spark /></span>;
}

export function WorldTitle({ game, main = false }: { game: HomeGame; main?: boolean }) {
  const { lang } = useLang();
  const Heading = main ? 'h1' : 'h2';
  return (
    <>
      <div className={styles.genre}>
        {lang === 'ko' && <><strong>{game.koreanTitle}</strong><Spark /></>}
        {game.copy[lang].genre}
      </div>
      <Heading lang="en" className={styles.worldTitle}>{game.title}</Heading>
    </>
  );
}

export function GameHero({ game, scene, description, children }: {
  game: HomeGame;
  scene: string;
  description: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={styles.worlds + ' ' + styles.entrance} data-accent={game.accent}
      id={game.status === 'live' ? 'download' : undefined}>
      <div className={styles.cover + ' ' + styles.illustration}>
        <Image src={game.cover} className={styles.art} fill priority alt="" />
      </div>
      <div className={styles.cover + ' ' + styles.intro}>
        <picture>
          <source media="(min-width: 46rem)" srcSet={scene} />
          <img className={styles.art} src={game.cover} fetchPriority="high" alt="" />
        </picture>
        <div className={styles.caption}>
          <WorldTitle game={game} main />
          <p className={styles.tagline}>{description}</p>
          <div className={styles.actions}>{children}</div>
        </div>
      </div>
      <WorldDivider />
    </section>
  );
}
