'use server';

// 관리 페이지: 로그인·로그아웃, 작업 설명·고객사 로고·FAQ 저장

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE, ADMIN_COOKIE_MAX_AGE, adminToken, isAdminToken, passwordMatches } from '@/lib/stats/adminAuth';
import { kstDay, statsKeys } from '@/lib/stats/keys';
import { isStatsConfigured, redisPipeline } from '@/lib/stats/redis';
import { contentKeys, readContentFresh, refreshSite, writeJson } from '@/lib/content/store';
import type { ClientLogo, FaqItem } from '@/lib/content/defaults';
import { allPortfolioItems } from '@/data/portfolioData';

// 비밀번호를 계속 바꿔 넣어 맞히는 것을 막는다. 하루 기준이라 다음 날이면 풀린다.
const MAX_FAILS_PER_DAY = 20;
const FAIL_TTL_SECONDS = 2 * 24 * 60 * 60;
const ADMIN_PATHS = ['/admin', '/admin/projects', '/admin/clients', '/admin/faq'];

function safeNext(value: FormDataEntryValue | null): string {
    const v = String(value ?? '');
    return ADMIN_PATHS.includes(v) ? v : '/admin';
}

async function failsToday(): Promise<number> {
    if (!isStatsConfigured()) return 0;
    try {
        const [count] = await redisPipeline([['GET', statsKeys.loginFails(kstDay())]]);
        return Number(count) || 0;
    } catch {
        return 0;
    }
}

async function addFail(): Promise<void> {
    if (!isStatsConfigured()) return;
    const key = statsKeys.loginFails(kstDay());
    await redisPipeline([['INCR', key], ['EXPIRE', key, FAIL_TTL_SECONDS]]).catch(() => undefined);
}

export async function login(formData: FormData): Promise<void> {
    const next = safeNext(formData.get('next'));
    if ((await failsToday()) >= MAX_FAILS_PER_DAY) redirect(`${next}?e=locked`);

    const token = adminToken();
    if (!token || !passwordMatches(String(formData.get('password') ?? ''))) {
        await addFail();
        redirect(`${next}?e=wrong`);
    }

    (await cookies()).set(ADMIN_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: ADMIN_COOKIE_MAX_AGE,
    });
    redirect(next);
}

export async function logout(): Promise<void> {
    (await cookies()).delete(ADMIN_COOKIE);
    redirect('/admin');
}

/** 저장 동작은 로그인한 기기에서만 */
async function requireAdmin(): Promise<void> {
    const cookieStore = await cookies();
    if (!isAdminToken(cookieStore.get(ADMIN_COOKIE)?.value)) redirect('/admin');
    if (!isStatsConfigured()) throw new Error('저장소가 연결되지 않았습니다.');
}

// ----- 작업 설명 -----

export async function saveDescription(formData: FormData): Promise<void> {
    await requireAdmin();
    const id = String(formData.get('id') ?? '');
    if (!allPortfolioItems.some(p => p.id === id)) redirect('/admin/projects');
    const text = String(formData.get('description') ?? '').trim().slice(0, 2000);

    const { desc } = await readContentFresh();
    if (text) desc[id] = text;
    else delete desc[id];
    await writeJson(contentKeys.desc, desc);
    refreshSite();
    redirect(`/admin/projects?saved=${id}#p${id}`);
}

// ----- 고객사 로고 -----

const LOGO_DATA_RE = /^data:image\/(png|webp);base64,[A-Za-z0-9+/=]+$/;
const MAX_LOGO_CHARS = 400_000; // 약 300KB 이미지
const MAX_LOGOS = 60;

export async function addClientLogo(formData: FormData): Promise<void> {
    await requireAdmin();
    const name = String(formData.get('name') ?? '').trim().slice(0, 60);
    const data = String(formData.get('data') ?? '');
    if (!name || !LOGO_DATA_RE.test(data) || data.length > MAX_LOGO_CHARS) redirect('/admin/clients?e=logo');

    const { clients } = await readContentFresh();
    if (clients.length >= MAX_LOGOS) redirect('/admin/clients?e=many');
    const id = crypto.randomUUID().replace(/-/g, '').slice(0, 16);
    await redisPipeline([['SET', contentKeys.logo(id), data]]);
    await writeJson(contentKeys.clients, [...clients, { id, name, v: Date.now() } satisfies ClientLogo]);
    refreshSite();
    redirect('/admin/clients?saved=add');
}

export async function deleteClientLogo(formData: FormData): Promise<void> {
    await requireAdmin();
    const id = String(formData.get('id') ?? '');
    const { clients } = await readContentFresh();
    await writeJson(contentKeys.clients, clients.filter(c => c.id !== id));
    await redisPipeline([['DEL', contentKeys.logo(id)]]);
    refreshSite();
    redirect('/admin/clients?saved=delete');
}

export async function moveClientLogo(formData: FormData): Promise<void> {
    await requireAdmin();
    const id = String(formData.get('id') ?? '');
    const dir = formData.get('dir') === 'up' ? -1 : 1;
    const { clients } = await readContentFresh();
    const i = clients.findIndex(c => c.id === id);
    const j = i + dir;
    if (i >= 0 && j >= 0 && j < clients.length) {
        [clients[i], clients[j]] = [clients[j], clients[i]];
        await writeJson(contentKeys.clients, clients);
        refreshSite();
    }
    redirect('/admin/clients?saved=move');
}

export async function renameClientLogo(formData: FormData): Promise<void> {
    await requireAdmin();
    const id = String(formData.get('id') ?? '');
    const name = String(formData.get('name') ?? '').trim().slice(0, 60);
    const { clients } = await readContentFresh();
    if (name) {
        await writeJson(contentKeys.clients, clients.map(c => (c.id === id ? { ...c, name } : c)));
        refreshSite();
    }
    redirect('/admin/clients?saved=rename');
}

// ----- FAQ -----

export async function saveFaq(formData: FormData): Promise<void> {
    await requireAdmin();
    let items: FaqItem[] = [];
    try {
        const raw = JSON.parse(String(formData.get('faq') ?? '[]')) as unknown;
        if (Array.isArray(raw)) {
            items = raw
                .map(r => ({ q: String((r as FaqItem)?.q ?? '').trim().slice(0, 200), a: String((r as FaqItem)?.a ?? '').trim().slice(0, 1500) }))
                .filter(r => r.q && r.a)
                .slice(0, 30);
        }
    } catch {
        redirect('/admin/faq?e=format');
    }
    await writeJson(contentKeys.faq, items);
    refreshSite();
    redirect('/admin/faq?saved=1');
}

export async function resetFaq(): Promise<void> {
    await requireAdmin();
    await redisPipeline([['DEL', contentKeys.faq]]);
    refreshSite();
    redirect('/admin/faq?saved=reset');
}
