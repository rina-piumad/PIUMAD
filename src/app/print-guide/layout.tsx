import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '인쇄가이드',
    description: '인쇄가이드 - 용지 종류(아트지, 스노우지, 모조지 등), 리플렛 접지 방식, 후가공(형압, 에폭시 등) 안내.',
    alternates: { canonical: '/print-guide' },
};

export default function PrintGuideLayout({ children }: { children: React.ReactNode }) {
    return children;
}
