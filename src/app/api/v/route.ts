// 방문 기록 받는 곳. 화면의 VisitTracker 가 페이지를 열 때마다 보낸다.
// 어떤 경우에도 204만 돌려준다. 숫자 세기가 실패해도 손님 화면에는 영향이 없어야 한다.

import type { NextRequest } from 'next/server';
import { ADMIN_COOKIE, isAdminToken } from '@/lib/stats/adminAuth';
import { normalizePath, sourceLabel } from '@/lib/stats/keys';
import { recordPageView } from '@/lib/stats/record';
import { isStatsConfigured } from '@/lib/stats/redis';

// 검색엔진 로봇, 링크 미리보기(카톡 등), 점검 도구는 사람이 아니므로 세지 않는다.
const NOT_A_PERSON = /bot|crawl|spider|slurp|scrap|preview|facebookexternalhit|headless|lighthouse|pagespeed|python|curl|wget|axios|node-fetch|monitor|uptime/i;

function noContent(): Response {
    return new Response(null, { status: 204 });
}

function isSameSite(request: NextRequest): boolean {
    const origin = request.headers.get('origin');
    if (!origin) return true;
    try {
        return new URL(origin).host === request.headers.get('host');
    } catch {
        return false;
    }
}

function clientIp(request: NextRequest): string {
    const forwarded = request.headers.get('x-forwarded-for');
    return forwarded?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || '';
}

export async function POST(request: NextRequest): Promise<Response> {
    // 미리보기 배포·개발 PC에서 연 것은 운영 숫자에 섞지 않는다.
    const env = process.env.VERCEL_ENV;
    if (!isStatsConfigured() || (env !== undefined && env !== 'production')) return noContent();

    const userAgent = request.headers.get('user-agent') ?? '';
    if (!userAgent || NOT_A_PERSON.test(userAgent) || !isSameSite(request)) return noContent();

    // 사장님이 관리 페이지에 로그인한 기기에서 본 것은 손님 방문이 아니다.
    if (isAdminToken(request.cookies.get(ADMIN_COOKIE)?.value)) return noContent();

    let body: { p?: unknown; r?: unknown; l?: unknown };
    try {
        body = (await request.json()) as typeof body;
    } catch {
        return noContent();
    }

    try {
        await recordPageView({
            path: normalizePath(body.p),
            source: body.l === true ? sourceLabel(body.r, request.headers.get('host')) : null,
            ip: clientIp(request),
            userAgent,
        });
    } catch (error) {
        console.error('[stats] record failed', error);
    }
    return noContent();
}
