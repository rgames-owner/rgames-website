'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CONTACT } from '@/lib/i18n';
import type { Game } from '@/lib/games/types';
import { useLang } from './LangProvider';
import DocumentPage from './DocumentPage';
import s from './DocumentPage.module.css';

export default function GameSupportPage({ game }: { game: Game }) {
  const { lang } = useLang();
  const [selected, setSelected] = useState(0);
  const copy = game.support?.[lang];
  if (!copy) return null;
  const ko = lang === 'ko';
  const topic = copy.categories[selected];
  const subject = copy.emailSubject + ' · ' + topic.title;
  const emailHref = `mailto:${CONTACT.csEmail}?subject=${encodeURIComponent(subject)}`;
  const deletion = game.slug === 'hunter-tower' && selected === 2;

  return (
    <DocumentPage game={game} art="support" title={copy.title} subtitle={copy.intro}>
      <div className={s.help}>
        <section>
          <h2>{copy.categoriesTitle}</h2>
          <div className={s.topics} role="group" aria-label={copy.categoriesTitle}>
            {copy.categories.map((category, i) => (
              <button key={i} type="button" onClick={() => setSelected(i)} aria-pressed={selected === i}>
                {category.title}<span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </section>
        <section className={s.instructions} aria-live="polite">
          <h2>{topic.title}</h2>
          <p>{topic.description}</p>
          {deletion ? (
            <Link className={s.primary} href="/games/hunter-tower/account-deletion">
              {ko ? '삭제 요청 절차 보기' : 'View deletion instructions'} →
            </Link>
          ) : (
            <>
              <h3>{copy.includeTitle}</h3>
              <ul>{copy.includeItems.map(item => <li key={item}>{item}</li>)}</ul>
            </>
          )}
          <p className={s.warning}>{copy.privacyWarning}</p>
        </section>
      </div>
      <section className={s.contact}>
        <div>
          <h2>{copy.contactTitle}</h2>
          <p>{copy.contactDescription}</p>
          <a href={emailHref}>{CONTACT.csEmail}</a>
        </div>
        <a className={s.primary} href={emailHref}>{copy.emailAction} ↗</a>
      </section>
      <nav className={s.related} aria-label={ko ? '관련 페이지' : 'Related pages'}>
        <Link href={`/games/${game.slug}/privacy`}>{copy.privacyLink}</Link>
        <Link href={`/games/${game.slug}/terms`}>{copy.termsLink}</Link>
        {game.slug === 'hunter-tower' &&
          <Link href="/games/hunter-tower/account-deletion">
            {ko ? '계정 및 데이터 삭제 요청' : 'Request account and data deletion'}
          </Link>}
      </nav>
    </DocumentPage>
  );
}
