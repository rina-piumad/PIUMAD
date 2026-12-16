// 고객사 로고 이미지 (관리자에서 올린 것). 주소에 ?v= 가 붙어 있어 오래 캐시해도 된다.

import { contentKeys } from '@/lib/content/store';
import { isStatsConfigured, redisPipeline } from '@/lib/stats/redis';

const DATA_URL_RE = /^data:(image\/(?:png|webp|jpeg));base64,(.+)$/;

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    if (!/^[a-z0-9]{6,32}$/.test(id) || !isStatsConfigured()) return new Response('Not found', { status: 404 });

    const [raw] = await redisPipeline([['GET', contentKeys.logo(id)]]).catch(() => [null]);
    const m = typeof raw === 'string' ? DATA_URL_RE.exec(raw) : null;
    if (!m) return new Response('Not found', { status: 404 });

    return new Response(Buffer.from(m[2], 'base64'), {
        headers: {
            'Content-Type': m[1],
            'Cache-Control': 'public, max-age=31536000, immutable',
        },
    });
}
