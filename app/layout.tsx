import { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/app/providers';
import { IntlProvider } from '@/app/providers/IntlProvider';
import Footer from '@/widgets/footer/footer/Footer';
import { Header } from '@/widgets/header/index';
import { Toaster } from 'sonner';
import { GoogleScript, KakaoScript } from '@/shared/lib';

// ----------- Components -----------

// 링크 미리보기(OG) 이미지처럼 절대 주소가 필요한 메타데이터의 기준 주소.
// Vercel이 빌드·실행 시 자동으로 넣어주는 운영 도메인을 쓰고, 로컬에서는 localhost를 쓴다.
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

const SITE_DESCRIPTION =
  'K-POP, 드라마, 뉴스, 음식, 문화까지. 오늘의 한국 소식을 AI로 큐레이션해 라틴아메리카 독자에게 스페인어로 전합니다.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // 하위 페이지는 title만 지정하면 "기사 제목 | Corea Hoy" 형태가 된다
  title: {
    default: 'Corea Hoy | 오늘의 한국을 스페인어로',
    template: '%s | Corea Hoy',
  },
  description: SITE_DESCRIPTION,
  applicationName: 'Corea Hoy',
  openGraph: {
    type: 'website',
    siteName: 'Corea Hoy',
    title: 'Corea Hoy | 오늘의 한국을 스페인어로',
    description: SITE_DESCRIPTION,
    locale: 'ko_KR',
    alternateLocale: ['es_419'],
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <IntlProvider>
        <body className="bg-white text-black min-h-screen flex flex-col">
          <Providers>
            <Header />
            <main className="flex-1 max-w-screen-xl mx-auto w-full px-4 pb-20 lg:pb-0">
              <Suspense fallback={null}>{children}</Suspense>
            </main>
            <Footer />
          </Providers>
          <GoogleScript />
          <KakaoScript />
          <Toaster position="top-center" />
        </body>
      </IntlProvider>
    </html>
  );
}
