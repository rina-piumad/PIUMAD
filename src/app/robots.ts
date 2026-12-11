import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/siteInfo';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/', disallow: ['/login', '/admin', '/api/'] },
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
