'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CONTACT } from '@/lib/i18n';
import { useLang } from './LangProvider';

const copy = {
  ko: {
    title: '계정 및 데이터 삭제 요청',
    intro: 'R Games에 헌터타워 게임 계정과 연결된 데이터의 삭제를 요청할 수 있습니다. 게임을 설치하거나 로그인하지 않아도 이메일로 요청할 수 있습니다.',
    action: '삭제 요청 이메일 작성',
    subject: '[Hunter Tower] 계정 및 데이터 삭제 요청',
    instructions: '메일 앱이 열리면 내용을 확인하고 직접 보내 주세요. 메일 앱이 열리지 않으면 아래 주소를 이용해 이메일을 작성해 주세요.',
    details: '이메일에 적을 내용',
    items: [
      '헌터타워 계정과 연결 데이터(클라우드 저장, 랭킹 등)의 삭제를 요청한다고 적어 주세요.',
      '게임 내 Player ID를 알고 있다면 적어 주세요. Player ID를 모르는 경우에도 요청하실 수 있습니다.',
    ],
    warning: '비밀번호, 인증 코드 또는 결제 카드 정보를 보내지 마세요.',
    afterTitle: '요청을 보내면',
    after: '고객지원팀이 요청을 검토하고 계정 확인이나 처리 범위 확인에 필요한 경우 회신합니다. 이 페이지에서 이메일을 작성하는 것만으로 삭제가 접수되거나 완료되지는 않습니다.',
    privacy: '개인정보처리방침',
    support: '헌터타워 고객지원',
    email: '고객지원 이메일',
    copy: '이메일 주소 복사',
    copied: '이메일 주소를 복사했습니다.',
    fallback: '자동 복사가 안 되면 위 주소를 선택해 직접 복사해 주세요.',
  },
  en: {
    title: 'Request Account and Data Deletion',
    intro: 'Ask R Games to delete your Hunter Tower game account and associated data. You can send the request by email without installing the game or signing in.',
    action: 'Write a deletion request email',
    subject: '[Hunter Tower] Account and data deletion request',
    instructions: 'When your email app opens, review the message and send it yourself. If no app opens, use the address below to write your email.',
    details: 'What to include in your email',
    items: [
      'Say that you are requesting deletion of your Hunter Tower account and associated data, such as cloud saves and ranking records.',
      'Include your in-game Player ID if you know it. You can still send a request if you do not know it.',
    ],
    warning: 'Do not send passwords, verification codes or payment-card information.',
    afterTitle: 'After you send the request',
    after: 'Support will review your request and reply if it needs to verify your account or clarify what can be removed. Opening an email draft here does not submit or complete a deletion request.',
    privacy: 'Privacy Policy',
    support: 'Hunter Tower Support',
    email: 'Support email address',
    copy: 'Copy email address',
    copied: 'Email address copied.',
    fallback: 'If automatic copying is unavailable, select and copy the address above.',
  },
} as const;

export default function HunterTowerAccountDeletionPage() {
  const { lang } = useLang();
  const t = copy[lang];
  const [copyStatus, setCopyStatus] = useState<'copied' | 'fallback' | null>(null);
  const emailHref = `mailto:${CONTACT.csEmail}?subject=${encodeURIComponent(t.subject)}`;

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(CONTACT.csEmail);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('fallback');
    }
  }

  return (
    <article className="policy support-page">
      <p className="policy-game-label">Hunter Tower · R Games</p>
      <h1>{t.title}</h1>
      <p className="support-intro">{t.intro}</p>

      <section className="support-card deletion-contact" aria-label={t.email}>
        <a className="btn-primary deletion-email-action" href={emailHref}>{t.action}</a>
        <p>{t.instructions}</p>
        <div className="deletion-email-row">
          <a className="deletion-email-address" href={emailHref}>{CONTACT.csEmail}</a>
          <button className="deletion-copy-button" type="button" onClick={copyAddress}>{t.copy}</button>
        </div>
        {copyStatus && <p role="status">{t[copyStatus]}</p>}
      </section>

      <section className="support-section" aria-labelledby="deletion-details">
        <h2 className="policy-h2" id="deletion-details">{t.details}</h2>
        <ul className="policy-list">
          {t.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="support-warning">{t.warning}</p>
      </section>

      <section className="support-section" aria-labelledby="deletion-next">
        <h2 className="policy-h2" id="deletion-next">{t.afterTitle}</h2>
        <p className="policy-p">{t.after}</p>
      </section>

      <nav className="support-policy-links deletion-links" aria-label={lang === 'ko' ? '관련 페이지' : 'Related pages'}>
        <Link href="/games/hunter-tower/privacy">{t.privacy}</Link>
        <Link href="/games/hunter-tower/support">{t.support}</Link>
      </nav>
    </article>
  );
}
