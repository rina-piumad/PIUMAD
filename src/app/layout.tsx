// Next.js App Layout
// 루트 레이아웃 - 전체 앱에 적용

import type { Metadata } from 'next';
import { Noto_Serif_KR } from 'next/font/google';
import '@/styles/globals.css';
import { SITE_URL, siteInfo } from '@/data/siteInfo';
import VisitTracker from '@/components/common/VisitTracker';

// 큰 제목·숫자용 명조 (로고 글씨와 맞춤). 첫 화면이 늦지 않게 굵기 하나만 불러온다.
const serifKr = Noto_Serif_KR({
    weight: '700',
    subsets: ['latin'],
    display: 'swap',
    preload: false,
    variable: '--font-serif-kr',
});

const SITE_TITLE = '피움디자인 | 화성 패키지·로고·편집 디자인 전문';
const SITE_DESCRIPTION =
    '경기도 화성 디자인 스튜디오 피움디자인. 로고·CI·BI, 패키지(단상자·파우치·라벨·쇼핑백), 리플렛·카탈로그 편집 디자인, 포스터·전단지·현수막, 간판, 카드뉴스까지 기획부터 인쇄·제작까지 함께합니다.';

// 검색엔진 소유 확인 코드: Vercel 환경변수에 넣으면 <head>에 들어간다 (코드 수정 없이 등록 가능)
const verification: Metadata['verification'] = {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NAVER_SITE_VERIFICATION ? { other: { 'naver-site-verification': process.env.NAVER_SITE_VERIFICATION } } : {}),
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_TITLE,
        template: '%s | 피움디자인',
    },
    description: SITE_DESCRIPTION,
    applicationName: '피움디자인',
    keywords: [
        '피움디자인', 'PIUM DESIGN', '화성 디자인', '화성 디자인 업체', '동탄 디자인', '패키지 디자인', '단상자 디자인', '파우치 디자인', '라벨 디자인', '쇼핑백 디자인',
        '로고 디자인', 'CI BI 디자인', '명함 디자인', '편집 디자인', '리플렛 디자인', '카탈로그 디자인', '책자 디자인', '포스터 디자인', '전단지 디자인', '현수막 디자인',
        '간판 디자인', '카드뉴스 제작', '상패 디자인', '인쇄', '공공기관 디자인',
    ],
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
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [{ url: '/og/og-main.jpg', width: 1200, height: 630, alt: '피움디자인 - 화성 패키지·로고·편집 디자인 전문' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: ['/og/og-main.jpg'],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
    verification,
    // ChatGPT 비즈니스 소유권 인증 → <head>에 <meta name="business-profile-verification"> 로 출력됨
    other: {
        'business-profile-verification': 'd-AT3n2h1OgdnIOt0kC6y7f0JXNOhODQjAUYajpBomQ',
    },
};

// 검색엔진용 업체 정보 (구조화 데이터)
const businessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteInfo.name,
    alternateName: 'PIUM DESIGN',
    url: SITE_URL,
    logo: `${SITE_URL}/image/pium-logo.png`,
    image: `${SITE_URL}/og/og-main.jpg`,
    description: SITE_DESCRIPTION,
    telephone: siteInfo.phone,
    email: siteInfo.email,
    foundingDate: '2022',
    address: {
        '@type': 'PostalAddress',
        streetAddress: siteInfo.businessInfo.address.replace('경기도 화성시 ', ''),
        addressLocality: '화성시',
        addressRegion: '경기도',
        addressCountry: 'KR',
    },
    areaServed: '대한민국',
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
        },
    ],
    sameAs: [siteInfo.instagram, siteInfo.kakao],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ko" className={serifKr.variable}>
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd).replace(/</g, '\\u003c') }}
                />
                {children}
                <VisitTracker />
            </body>
        </html>
    );
}
