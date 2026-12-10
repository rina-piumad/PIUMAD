import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포트폴리오',
    description: '피움디자인 포트폴리오 - 카탈로그, 리플렛, 전단지, 카드뉴스, 명함, 간판, 로고 등 제작 사례.',
    alternates: { canonical: '/portfolio' },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
    return children;
}
