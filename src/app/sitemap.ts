import type { MetadataRoute } from 'next';
import { allPortfolioItems } from '@/data/portfolioData';
import { SITE_URL } from '@/data/siteInfo';

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ['', '/about', '/portfolio', '/print-guide'].map((path) => ({
        url: `${SITE_URL}${path}`,
        changeFrequency: 'weekly' as const,
        priority: path === '' ? 1 : 0.8,
    }));

    // 작업 페이지: 제작 시기를 수정일로, 대표 이미지를 이미지 사이트맵으로 (네이버·구글 공통)
    const portfolio = allPortfolioItems.map((item) => ({
        url: `${SITE_URL}/portfolio/${item.id}`,
        lastModified: new Date(`${item.date}-01T00:00:00+09:00`),
        changeFrequency: 'monthly' as const,
        priority: item.featured !== undefined ? 0.8 : 0.6,
        images: [`${SITE_URL}${encodeURI(item.thumbnail)}`],
    }));

    return [...pages, ...portfolio];
}
