import type { Metadata } from 'next';
import { allPortfolioItems } from '@/data/portfolioData';

type Props = {
    children: React.ReactNode;
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
    const { id } = await params;
    const item = allPortfolioItems.find((p) => p.id === id);
    if (!item) return { title: '포트폴리오' };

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
