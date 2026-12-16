import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '회사소개',
    description: '2022년 경기도 화성에서 시작한 디자인 스튜디오 피움디자인 소개 - 연혁, 작업 프로세스, 브랜딩·패키지·편집·광고·간판·온라인 서비스 분야.',
    openGraph: { title: '회사소개 | 피움디자인', url: '/about', images: [{ url: '/og/og-main.jpg', width: 1200, height: 630 }] },
    alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
