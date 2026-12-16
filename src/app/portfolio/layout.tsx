import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포트폴리오',
    description: '피움디자인 포트폴리오 - 브랜딩(로고·명함), 패키지(단상자·파우치·라벨·쇼핑백), 편집(리플렛·카탈로그·책자), 광고(포스터·전단지·현수막), 간판·사인, 카드뉴스·굿즈 제작 사례.',
    openGraph: {
        title: '포트폴리오 | 피움디자인',
        description: '기업과 공공기관, 지역 가게와 함께한 피움디자인의 디자인·제작 사례.',
        url: '/portfolio',
        images: [{ url: '/og/og-main.jpg', width: 1200, height: 630, alt: '피움디자인 포트폴리오' }],
    },
    alternates: { canonical: '/portfolio' },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
    return children;
}
