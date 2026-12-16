// 관리자에서 고치는 내용 (작업 설명, 고객사 로고, FAQ)
// 방문 통계와 같은 Upstash Redis 저장소에 둔다. 저장소가 없거나 읽기에 실패하면 코드에 있는 기본값을 쓴다.
// 읽기는 'pium-content' 태그로 캐시하고, 관리자에서 저장할 때 태그와 페이지를 새로 고친다.

import { revalidatePath, revalidateTag } from 'next/cache';
import { isStatsConfigured, redisPipeline } from '@/lib/stats/redis';
import { DEFAULT_FAQ, type ClientLogo, type FaqItem, type SiteContent } from './defaults';

export const CONTENT_TAG = 'pium-content';

export const contentKeys = {
    faq: 'pium:content:faq',
    clients: 'pium:content:clients',
    desc: 'pium:content:desc',
    logo: (id: string) => `pium:content:logo:${id}`,
};

function config(): { url: string; token: string } | null {
    const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
    return url && token ? { url, token } : null;
}

function parse<T>(raw: unknown, fallback: T): T {
    if (typeof raw !== 'string') return fallback;
    try {
        return JSON.parse(raw) as T;
    } catch {
        return fallback;
    }
}

/** 사이트에 보여 줄 내용. 저장소가 비어 있으면 기본값. */
export async function getContent(): Promise<SiteContent> {
    const fallback: SiteContent = { faq: DEFAULT_FAQ, clients: [], desc: {} };
    const cfg = config();
    if (!cfg) return fallback;
    try {
        const keys = [contentKeys.faq, contentKeys.clients, contentKeys.desc].map(encodeURIComponent).join('/');
        const res = await fetch(`${cfg.url}/mget/${keys}`, {
            headers: { Authorization: `Bearer ${cfg.token}` },
            next: { tags: [CONTENT_TAG], revalidate: 86400 },
            signal: AbortSignal.timeout(3000),
        });
        if (!res.ok) return fallback;
        const { result } = (await res.json()) as { result?: unknown[] };
        const [faq, clients, desc] = result ?? [];
        return {
            faq: parse<FaqItem[] | null>(faq, null) ?? DEFAULT_FAQ,
            clients: parse<ClientLogo[]>(clients, []),
            desc: parse<Record<string, string>>(desc, {}),
        };
    } catch {
        return fallback;
    }
}

export function isContentStoreConfigured(): boolean {
    return isStatsConfigured();
}

/** 관리자 화면용: 캐시 없이 지금 저장된 값 */
export async function readContentFresh(): Promise<SiteContent & { faqSaved: boolean }> {
    const [faq, clients, desc] = await redisPipeline([
        ['GET', contentKeys.faq],
        ['GET', contentKeys.clients],
        ['GET', contentKeys.desc],
    ]);
    const savedFaq = parse<FaqItem[] | null>(faq, null);
    return {
        faq: savedFaq ?? DEFAULT_FAQ,
        faqSaved: savedFaq !== null,
        clients: parse<ClientLogo[]>(clients, []),
        desc: parse<Record<string, string>>(desc, {}),
    };
}

export async function writeJson(key: string, value: unknown): Promise<void> {
    await redisPipeline([['SET', key, JSON.stringify(value)]]);
}

/** 저장 뒤 사이트 화면을 새로 고친다 */
export function refreshSite(): void {
    revalidateTag(CONTENT_TAG, { expire: 0 });
    revalidatePath('/');
    revalidatePath('/portfolio/[id]', 'page');
}
