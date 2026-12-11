'use server';

// 관리 페이지 로그인·로그아웃

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE, ADMIN_COOKIE_MAX_AGE, adminToken, passwordMatches } from '@/lib/stats/adminAuth';
import { kstDay, statsKeys } from '@/lib/stats/keys';
import { isStatsConfigured, redisPipeline } from '@/lib/stats/redis';

// 비밀번호를 계속 바꿔 넣어 맞히는 것을 막는다. 하루 기준이라 다음 날이면 풀린다.
const MAX_FAILS_PER_DAY = 20;
const FAIL_TTL_SECONDS = 2 * 24 * 60 * 60;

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
    if ((await failsToday()) >= MAX_FAILS_PER_DAY) redirect('/admin?e=locked');

    const token = adminToken();
    if (!token || !passwordMatches(String(formData.get('password') ?? ''))) {
        await addFail();
        redirect('/admin?e=wrong');
    }

    (await cookies()).set(ADMIN_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: ADMIN_COOKIE_MAX_AGE,
    });
    redirect('/admin');
}

export async function logout(): Promise<void> {
    (await cookies()).delete(ADMIN_COOKIE);
    redirect('/admin');
}
