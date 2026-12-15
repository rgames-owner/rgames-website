'use client';

import { useLang } from './LangProvider';
import DocumentPage, { ReadingLayout } from './DocumentPage';

export default function PolicyPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const { t } = useLang();
  const sections = kind === 'privacy' ? t.privacySections : t.termsSections;
  const title = kind === 'privacy' ? t.privacyTitle : t.termsTitle;
  const effectiveDate = kind === 'privacy' ? t.privacyEffectiveDate : t.termsEffectiveDate;
  const headings = sections.map((sec, i) => ({ id: 'section-' + i, label: sec.h }));

  return (
    <DocumentPage art="studio" title={title} subtitle={effectiveDate}>
      <ReadingLayout headings={headings}>
        {sections.map((sec, i) => (
          <section id={headings[i].id} key={sec.h}>
            <h2>{sec.h}</h2>
            <p>{sec.b}</p>
          </section>
        ))}
      </ReadingLayout>
    </DocumentPage>
  );
}
