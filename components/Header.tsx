'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './Home.module.css';
import Link from 'next/link';
import BrandMark from './BrandMark';
import { useLang } from './LangProvider';

export default function Header() {
  const path = usePathname();
  const [, game, detail] = path.match(/^\/games\/([^/]+)(?:\/([^/]+))?\/?$/) ?? [];
  if (!game && !['/', '/privacy', '/terms'].includes(path)) return <SiteHeader />;
  return <HomeHeader key={path} game={game} detail={detail} home={path === '/'} />;
}

function SiteHeader() {
  const { lang, t, toggle } = useLang();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="header-logo">
          <BrandMark />
        </Link>
        <nav className="header-nav">
          <Link href="/#games">{t.navGames}</Link>
          <Link href="/#company">{t.navCompany}</Link>
          <Link href="/#contact">{t.navContact}</Link>
          <button className="lang-btn" onClick={toggle}>
            {lang === 'ko' ? 'EN' : '한국어'}
          </button>
        </nav>
      </div>
    </header>
  );
}

function HomeHeader({ game, detail, home }: { game?: string; detail?: string; home: boolean }) {
  const { lang, t, toggle } = useLang();
  const ko = lang === 'ko';
  const base = home ? '' : '/';
  const links = detail && game === 'hunter-tower' ? [
    ['/games/hunter-tower', ko ? '헌터타워' : 'Hunter Tower'],
    ['/games/hunter-tower/patch-notes', t.footPatchNotes],
    ['/games/hunter-tower/support', t.footSupport],
  ] : game === 'kings-pair' ? [
    ['#story', ko ? '세계관' : 'Story'], ['#summon', ko ? '소환 체험' : 'Summon'],
    ['#hands', ko ? '족보' : 'Hands'], ['#heroes', ko ? '영웅' : 'Heroes'], ['#launch', ko ? '출시 소식' : 'Updates'],
  ] : game === 'hunter-tower' ? [
    ['#download', t.download], ['#gameplay', ko ? '게임 소개' : 'Gameplay'],
    ['#elements', ko ? '속성타워' : 'Elements'], ['#gallery', ko ? '스크린샷' : 'Gallery'], ['#support', t.footSupport],
  ] : [
    [base + '#games', t.navGames], [base + '#news', ko ? '소식' : 'News'],
    [base + '#cast', ko ? '캐릭터' : 'Cast'], [base + '#company', t.studio], [base + '#contact', t.footSupport],
  ];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={styles.header}
      data-game={game || "studio"}
      data-scrolled={scrolled}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <Link href={home ? '#top' : '/'} className={styles.brand} onClick={() => setOpen(false)}>
        <BrandMark />
      </Link>
      <label className={styles.locale}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2Q4 12 12 22Q20 12 12 2Z" />
        </svg>
        {lang.toUpperCase()}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
        <select aria-label={lang === 'ko' ? '언어' : 'Language'} value={lang} onChange={toggle}>
          <option value="ko">한국어</option>
          <option value="en">English</option>
        </select>
      </label>
      <button
        ref={menu}
        className={styles.menu}
        aria-expanded={open}
        aria-controls="home-nav"
        aria-label={t.menu}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={open ? 'M4 4l16 16M20 4 4 20' : 'M2 7h20M2 17h20'} />
        </svg>
      </button>
      <nav id="home-nav" className={styles.nav} data-open={open} onClick={() => setOpen(false)}>
        {links.map(([href, label]) => <a key={href} href={href} aria-current={detail && href.endsWith('/' + detail) ? 'page' : undefined}>{label}</a>)}
      </nav>
    </header>
  );
}
