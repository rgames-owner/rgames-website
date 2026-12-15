'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLang } from './LangProvider';
import s from './DocumentPage.module.css';

type Art = 'history' | 'support' | 'privacy' | 'terms' | 'studio';
type Heading = { id: string; label: string };

export default function DocumentPage({ game, art, title, subtitle, children }: {
  game?: { slug: string; title: string };
  art: Art;
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
}) {
  const { lang, t } = useLang();
  const back = game ? '/games/' + game.slug : '/';
  const name = game?.title ?? 'R Games';

  return (
    <article className={'studio-game ' + s.document} data-game={game?.slug} id="top">
      <div className={s.masthead}>
        {game?.slug === 'hunter-tower' &&
          <Image src={'/hunter-tower/' + art + '.webp'} alt="" fill priority />}
        <div className={s.wrap}>
          <Link className={s.back} href={back}>← {name}</Link>
          <h1>{title.startsWith(name + ' ') ? title.slice(name.length + 1) : title}</h1>
          {subtitle && <div className={s.subtitle}>{subtitle}</div>}
        </div>
      </div>
      <div className={s.wrap}>
        {children}
        <nav className={s.end} aria-label={lang === 'ko' ? '페이지 이동' : 'Page navigation'}>
          <Link href={back}>← {name}</Link>
          <a href="#top">{t.backToTop} ↑</a>
        </nav>
      </div>
    </article>
  );
}

export function ReadingLayout({ headings, label, children }: {
  headings: Heading[];
  label?: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  const contents = label ?? (lang === 'ko' ? '목차' : 'Contents');
  const [current, setCurrent] = useState('');
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const outline = useRef<HTMLDivElement>(null);
  const version = label && headings.find(h => h.id === current)?.label;

  useEffect(() => {
    if (!expanded) return;
    const index = trigger.current?.parentElement;
    const list = outline.current;
    if (list) {
      const overflow = list.getBoundingClientRect().bottom + 16 - window.innerHeight;
      if (overflow > 0) window.scrollBy({ top: overflow, behavior: 'instant' });
    }
    const compact = window.matchMedia('(max-width: 56rem)');
    const close = () => setExpanded(false);
    function dismiss(event: Event) {
      if (!index?.contains(event.target as Node)) close();
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    compact.addEventListener('change', close);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      compact.removeEventListener('change', close);
    };
  }, [expanded]);

  function navigate(event: KeyboardEvent<HTMLElement>) {
    const button = trigger.current;
    const list = outline.current;
    if (!button?.offsetWidth || !list) return;
    if (event.key === 'Escape' && expanded) {
      event.preventDefault();
      setExpanded(false);
      button.focus({ preventScroll: true });
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const links = Array.from(list.querySelectorAll('a'));
    const index = links.indexOf(event.target as HTMLAnchorElement);
    let next = index + (event.key === 'ArrowDown' ? 1 : -1);
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = links.length - 1;
    else if (index === -1) next = headings.findIndex(h => h.id === current);
    setExpanded(true);
    const target = links[Math.max(0, Math.min(links.length - 1, next))];
    requestAnimationFrame(() => target?.focus());
  }

  useEffect(() => {
    const sections = headings.map(({ id }) => document.getElementById(id));
    function update() {
      let active = sections[0];
      const linked = window.location.hash.slice(1);
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1;
      const threshold = Math.max(145, window.innerHeight * .23);
      for (const section of sections) {
        if (!section) continue;
        const top = section.getBoundingClientRect().top;
        // Short entries can share the top of the viewport, especially near the footer.
        if (top > threshold && !atEnd) break;
        if (section.id === linked && top >= 0) {
          active = section;
          break;
        }
        if (top <= threshold) active = section;
      }
      setCurrent(active?.id ?? '');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, [headings]);

  useEffect(() => {
    const list = outline.current;
    const active = list?.querySelector('[aria-current]');
    if (!active || !list || !list.clientHeight) return;
    const bounds = list.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.bottom > bounds.bottom) list.scrollTop += item.bottom - bounds.bottom;
    if (item.top < bounds.top) list.scrollTop -= bounds.top - item.top;
  }, [current, expanded]);

  return (
    <div className={s.layout}>
      <nav className={s.index} aria-label={contents} onKeyDown={navigate}>
        <strong>{contents}</strong>
        <button className={s.picker} ref={trigger} type="button"
          aria-expanded={expanded} aria-controls={listId} disabled={!headings.length}
          onClick={() => setExpanded(!expanded)}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d={label ? 'M3 7l9-4 9 4-9 4-9-4Zm0 5 9 4 9-4M3 17l9 4 9-4' :
              'M4 6h1m-1 6h1m-1 6h1M9 6h11M9 12h11M9 18h11'} />
          </svg>
          <span>{contents}</span>
          {version && <span className={s.version}>{version}</span>}
          <svg className={s.chevron} aria-hidden="true" viewBox="0 0 20 20">
            <path d="m4 7 6 6 6-6" />
          </svg>
        </button>
        <div className={s.outline} id={listId} ref={outline}>
          {headings.map(h => (
            <a href={'#' + h.id} key={h.id} aria-current={current === h.id ? 'location' : undefined}
              onClick={() => setExpanded(false)}>{h.label}</a>
          ))}
        </div>
      </nav>
      <div className={s.reading}>{children}</div>
    </div>
  );
}
