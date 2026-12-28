import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '회사소개',
    description: '생각을 디자인으로, 디자인을 인쇄물로. 로고·명함부터 홍보물, 패키지까지 상담과 디자인, 인쇄 제작과 납품을 한 담당자가 이어서 진행하는 피움디자인을 소개합니다.',
    openGraph: { title: '회사소개 | 피움디자인', url: '/about', images: [{ url: '/og/og-main.jpg', width: 1200, height: 630 }] },
    alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
