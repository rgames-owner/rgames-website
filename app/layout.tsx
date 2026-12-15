import type { Metadata } from 'next';
import { Jua, Noto_Sans_KR } from 'next/font/google';
import { LangProvider } from '@/components/LangProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import '../tokens.css';

const jua = Jua({ weight: '400', subsets: ['latin'], variable: '--font-jua' });
const notoSansKr = Noto_Sans_KR({
  weight: ['400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-noto',
});

const description = 'Discover the games of R Games, a mobile game studio in Incheon, South Korea.';

export const metadata: Metadata = {
  metadataBase: new URL('https://rgames.co.kr'),
  title: 'R GAMES',
  description,
  icons: { icon: '/logo.png' },
  openGraph: {
    title: 'R GAMES',
    description,
    images: ['/logo.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jua.variable} ${notoSansKr.variable}`}>
      <body>
        <LangProvider>
          <div className="page">
            <Header />
            <main className="page-main">{children}</main>
            <Footer />
          </div>
        </LangProvider>
      </body>
    </html>
  );
}
