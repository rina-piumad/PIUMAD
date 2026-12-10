import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '회사소개',
    description: '피움디자인 회사 소개 - 연혁, 주요 클라이언트, 작업 프로세스와 서비스 분야.',
    alternates: { canonical: '/about' },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return children;
}
