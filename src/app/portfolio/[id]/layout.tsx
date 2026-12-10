import type { Metadata } from 'next';
import { allPortfolioItems } from '@/data/portfolioData';

type Props = {
    children: React.ReactNode;
    params: Promise<{ id: string }>;
};

// 모든 포트폴리오 상세 페이지를 빌드할 때 미리 만들어 둠 (빠른 로딩)
export function generateStaticParams() {
    return allPortfolioItems.map((item) => ({ id: item.id }));
}

// 목록에 없는 번호(/portfolio/999 등)는 404 페이지로
export const dynamicParams = false;

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
    const { id } = await params;
    const item = allPortfolioItems.find((p) => p.id === id);
    if (!item) return {};

    const description = `${item.client} - ${item.workType} | 피움디자인 포트폴리오`;
    return {
        title: { absolute: `${item.title} | 피움디자인` },
        description,
        alternates: { canonical: `/portfolio/${item.id}` },
        openGraph: {
            title: `${item.title} | 피움디자인`,
            description,
            images: [{ url: encodeURI(item.thumbnail), alt: item.title }],
        },
    };
}

export default function PortfolioDetailLayout({ children }: Props) {
    return children;
}
