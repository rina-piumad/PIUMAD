// 방문 통계의 날짜·키·이름 규칙

import { allPortfolioItems } from '@/data/portfolioData';

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

// 서버(Vercel)는 UTC로 돌기 때문에 날짜는 한국 시간으로 끊는다.
export function kstDay(daysAgo = 0): string {
    return new Date(Date.now() + KST_OFFSET_MS - daysAgo * DAY_MS).toISOString().slice(0, 10);
}

export function kstMonth(monthsAgo = 0): string {
    const [year, month] = kstDay().split('-').map(Number);
    const index = year * 12 + (month - 1) - monthsAgo;
    return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}`;
}

export const OTHER_PATH = '(기타)';

const STATIC_PAGES: Record<string, string> = {
    '/': '메인',
    '/about': '소개 (ABOUT)',
    '/portfolio': '포트폴리오 목록',
    '/print-guide': '인쇄가이드',
};

const portfolioTitles = new Map(allPortfolioItems.map(item => [item.id, item.title]));

// 아무 주소나 보내 저장소를 채우지 못하게, 실제 있는 페이지만 따로 세고 나머지는 하나로 묶는다.
export function normalizePath(raw: unknown): string {
    if (typeof raw !== 'string' || raw.length > 200) return OTHER_PATH;
    const path = raw.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
    if (path in STATIC_PAGES) return path;
    const match = /^\/portfolio\/([^/]+)$/.exec(path);
    if (match && portfolioTitles.has(match[1])) return path;
    return OTHER_PATH;
}

export function pageLabel(path: string): string {
    if (path in STATIC_PAGES) return STATIC_PAGES[path];
    const match = /^\/portfolio\/([^/]+)$/.exec(path);
    const title = match ? portfolioTitles.get(match[1]) : undefined;
    if (title) return `작업물 · ${title}`;
    return '없는 주소 (404 등)';
}

export const DIRECT_SOURCE = '직접 입력·즐겨찾기';

const SOURCES: [RegExp, string][] = [
    [/naver/, '네이버'],
    [/google/, '구글'],
    [/instagram/, '인스타그램'],
    [/kakao|daum/, '카카오·다음'],
    [/facebook|fb\./, '페이스북'],
    [/youtube|youtu\.be/, '유튜브'],
    [/bing/, 'Bing'],
];

// 들어온 경로는 정해진 이름으로만 저장한다 (주소 전체는 남기지 않음).
export function sourceLabel(referrer: unknown, ownHost: string | null): string {
    if (typeof referrer !== 'string' || referrer === '') return DIRECT_SOURCE;
    let host: string;
    try {
        host = new URL(referrer).host.toLowerCase();
    } catch {
        host = referrer.toLowerCase().slice(0, 100);
    }
    if (ownHost && host === ownHost.toLowerCase()) return DIRECT_SOURCE;
    for (const [pattern, label] of SOURCES) {
        if (pattern.test(host)) return label;
    }
    return '기타 사이트';
}

export const statsKeys = {
    seen: (day: string, visitor: string) => `seen:${day}:${visitor}`,
    visitorsDay: (day: string) => `v:d:${day}`,
    visitorsMonth: (month: string) => `v:m:${month}`,
    visitorsAll: 'v:all',
    viewsDay: (day: string) => `pv:d:${day}`,
    viewsMonth: (month: string) => `pv:m:${month}`,
    viewsAll: 'pv:all',
    pagesMonth: (month: string) => `pg:m:${month}`,
    sourcesMonth: (month: string) => `src:m:${month}`,
    start: 'meta:start',
    loginFails: (day: string) => `adm:fail:${day}`,
};
