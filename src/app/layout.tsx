// Next.js App Layout
// 루트 레이아웃 - 전체 앱에 적용

import type { Metadata } from 'next';
import { Noto_Serif_KR } from 'next/font/google';
import '@/styles/globals.css';
import { SITE_URL } from '@/data/siteInfo';
import VisitTracker from '@/components/common/VisitTracker';

// 큰 제목·숫자용 명조 (로고 글씨와 맞춤). 첫 화면이 늦지 않게 굵기 하나만 불러온다.
const serifKr = Noto_Serif_KR({
    weight: '700',
    subsets: ['latin'],
    display: 'swap',
    preload: false,
    variable: '--font-serif-kr',
});

const SITE_DESCRIPTION =
    '피움디자인 - 카탈로그·책자, 리플렛, 전단지·포스터, 카드뉴스, 명함, 간판(SIGN), 로고 디자인과 인쇄 제작 전문. 경기도 화성.';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: '피움디자인 | PIUM DESIGN',
        template: '%s | 피움디자인',
    },
    description: SITE_DESCRIPTION,
    keywords: ['피움디자인', 'PIUM DESIGN', '카탈로그 디자인', '리플렛', '전단지', '카드뉴스', '명함', '간판 디자인', '로고 디자인', '인쇄', '화성'],
    alternates: { canonical: '/' },
    icons: {
        icon: '/image/pium-logo.png',
        apple: '/image/pium-logo.png',
    },
    openGraph: {
        type: 'website',
        locale: 'ko_KR',
        url: SITE_URL,
        siteName: '피움디자인',
        title: '피움디자인 | PIUM DESIGN',
        description: SITE_DESCRIPTION,
        // 공유 미리보기 이미지. 1200×630 새 이미지를 만들기 전까지 기존 슬라이드 사진을 복사해 씀 (기획서 13장 9번)
        images: [{ url: '/og/og-default.jpg', alt: '피움디자인 포트폴리오' }],
    },
    // ChatGPT 비즈니스 소유권 인증 → <head>에 <meta name="business-profile-verification"> 로 출력됨
    other: {
        'business-profile-verification': 'd-AT3n2h1OgdnIOt0kC6y7f0JXNOhODQjAUYajpBomQ',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ko" className={serifKr.variable}>
            <body>
                {children}
                <VisitTracker />
            </body>
        </html>
    );
}
