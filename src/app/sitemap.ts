import type { MetadataRoute } from 'next';
import { allPortfolioItems } from '@/data/portfolioData';

const SITE_URL = 'https://www.piumad.co.kr';

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ['', '/about', '/portfolio', '/print-guide'].map((path) => ({
        url: `${SITE_URL}${path}`,
        changeFrequency: 'weekly' as const,
        priority: path === '' ? 1 : 0.8,
    }));

    const portfolio = allPortfolioItems.map((item) => ({
        url: `${SITE_URL}/portfolio/${item.id}`,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    return [...pages, ...portfolio];
}
