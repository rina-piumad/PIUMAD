import type { Metadata } from 'next';
import { allPortfolioItems, defaultDescription, getCategory } from '@/data/portfolioData';
import { getContent } from '@/lib/content/store';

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

    const { desc } = await getContent();
    const text = (desc[id] || defaultDescription(item)).replace(/\s+/g, ' ').slice(0, 120);
    const category = getCategory(item.category)?.label ?? item.workType;
    const description = `${item.title} (${item.client}) - ${text}`;
    return {
        title: { absolute: `${item.title} - ${category} | 피움디자인` },
        description,
        keywords: [item.workType, category, item.client, '피움디자인', '화성 디자인'],
        alternates: { canonical: `/portfolio/${item.id}` },
        openGraph: {
            type: 'article',
            url: `/portfolio/${item.id}`,
            title: `${item.title} | 피움디자인`,
            description,
            images: [{ url: encodeURI(item.thumbnail), alt: item.title }],
        },
    };
}

export default function PortfolioDetailLayout({ children }: Props) {
    return children;
}
