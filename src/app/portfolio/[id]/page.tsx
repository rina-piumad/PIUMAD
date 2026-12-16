// 포트폴리오 상세 페이지 (서버): 관리자에서 쓴 디자인 설명을 읽어 화면에 넘긴다.

import { notFound } from 'next/navigation';
import { allPortfolioItems, defaultDescription } from '@/data/portfolioData';
import { getContent } from '@/lib/content/store';
import PortfolioDetail from './PortfolioDetail';

export default async function PortfolioDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const item = allPortfolioItems.find((p) => p.id === id);
    if (!item) notFound();
    const { desc } = await getContent();
    return <PortfolioDetail key={id} id={id} description={desc[id] || defaultDescription(item)} />;
}
