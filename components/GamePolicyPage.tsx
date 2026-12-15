'use client';

import { useLang } from './LangProvider';
import type { Game } from '@/lib/games/types';
import PolicyBlocks from './PolicyBlocks';
import DocumentPage, { ReadingLayout } from './DocumentPage';

export default function GamePolicyPage({ game, kind }: { game: Game; kind: 'privacy' | 'terms' }) {
  const { lang } = useLang();
  const policy = game[kind][lang];
  const blocks = [
    ...(policy.introNote ? [{ type: 'note' as const, spans: policy.introNote }] : []),
    ...policy.blocks,
  ];
  // The source markdown uses ### for both articles and numbered subclauses.
  const headings = blocks.flatMap((block, i) =>
    (block.type === 'h2' || block.type === 'h3') && !/^\d+\.\d/.test(block.text)
      ? [{ id: 'section-' + i, label: block.text }] : []
  );

  return (
    <DocumentPage game={game} art={kind} title={policy.title} subtitle={<>
      <span>{lang === 'ko' ? '시행일' : 'Effective date'} {policy.effectiveDate}</span>
      <span>{lang === 'ko' ? '최종 수정일' : 'Last updated'} {policy.lastUpdated}</span>
    </>}>
      <ReadingLayout headings={headings}>
        <PolicyBlocks blocks={blocks} />
      </ReadingLayout>
    </DocumentPage>
  );
}
