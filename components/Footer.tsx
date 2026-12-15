'use client';

import Link from 'next/link';
import BrandMark from './BrandMark';
import { CONTACT } from '@/lib/i18n';
import { socialLinks } from '@/lib/social-links';
import { useLang } from './LangProvider';
import styles from './Footer.module.css';

export default function Footer() {
  const { lang, t } = useLang();

  return (
    <footer id="footer" className={`footer ${styles.footer}`}>
      <div className="container footer-inner">
        <div className="footer-top">
          <BrandMark />
          <div className="footer-links">
            <Link href="/#contact">{t.footSupport}</Link>
            <Link href="/privacy">{t.footPrivacy}</Link>
            <Link href="/terms">{t.footTerms}</Link>
          </div>
        </div>
        <div className={styles.details}>
          <div className="footer-legal">
            <div>{t.footLegal1}</div>
            <div>{t.footEmail}: <a href={`mailto:${CONTACT.csEmail}`}>{CONTACT.csEmail}</a></div>
          </div>
          {socialLinks.length > 0 && (
            <nav className={styles.social} aria-label={lang === 'ko' ? '공식 SNS' : 'Official social media'}>
              {socialLinks.map(({ name, icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`R Games ${name} (${lang === 'ko' ? '새 창' : 'opens in a new tab'})`}
                  title={name}
                >
                  <span aria-hidden="true" style={{ maskImage: `url(${icon})`, WebkitMaskImage: `url(${icon})` }} />
                </a>
              ))}
            </nav>
          )}
        </div>
        <div className="footer-copy">© 2026 R Games. All rights reserved.</div>
      </div>
    </footer>
  );
}
