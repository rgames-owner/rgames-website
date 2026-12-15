'use client';

import DocumentPage, { ReadingLayout } from './DocumentPage';
import s from './DocumentPage.module.css';
import { useLang } from './LangProvider';
import { patchHeadline, type Game } from '@/lib/games/types';

function Body({ text }: { text: string }) {
  const lines = text
    .split(/\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const bulletish = lines.length > 0 && lines.every((l) => /^[•\-\*]\s+/.test(l));
  if (bulletish) {
    return (
      <ul className="policy-list">
        {lines.map((l, i) => (
          <li key={i}>{l.replace(/^[•\-\*]\s+/, '')}</li>
        ))}
      </ul>
    );
  }

  return <p className="policy-p patch-note-body">{text}</p>;
}

export default function GamePatchNotesPage({ game }: { game: Game }) {
  const { lang } = useLang();
  const notes = game.patchNotes;
  if (!notes) return null;

  const versions = notes.entries.map(({ version }) => ({ id: 'v' + version, label: 'v' + version }));
  const ko = lang === 'ko';

  return (
    <DocumentPage game={game} art="history" title={notes.title[lang]}
      subtitle={versions.length ? (ko ? '최근 업데이트 ' : 'Latest update ') + versions[0].label : undefined}>
      <ReadingLayout headings={versions} label={ko ? '버전별 보기' : 'Versions'}>
        {notes.entries.map((entry, i) => (
          <details key={entry.version} id={versions[i].id} className={s.patch}>
            <summary>
              <strong>{versions[i].label}</strong>
              <span>{patchHeadline(entry, lang)}</span>
              <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m4 7 6 6 6-6" /></svg>
            </summary>
            <Body text={entry.body[lang]} />
          </details>
        ))}
      </ReadingLayout>
    </DocumentPage>
  );
}
