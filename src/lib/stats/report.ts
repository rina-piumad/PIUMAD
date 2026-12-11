// 관리 페이지에 보여 줄 숫자를 저장소에서 한 번에 읽는다.

import { redisPipeline } from './redis';
import { kstDay, kstMonth, pageLabel, statsKeys } from './keys';

const RECENT_DAYS = 30;
const TOP_PAGES = 15;

export interface DayRow {
    day: string;
    visitors: number;
    views: number;
}

export interface Totals {
    visitors: number;
    views: number;
}

export interface RankRow {
    label: string;
    count: number;
}

export interface StatsReport {
    start: string | null;
    days: DayRow[];
    thisMonth: Totals;
    lastMonth: Totals;
    total: Totals;
    pages: RankRow[];
    sources: RankRow[];
}

function toNumber(value: unknown): number {
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
}

function asArray(value: unknown): unknown[] {
    return Array.isArray(value) ? value : [];
}

// HGETALL 결과는 [이름, 값, 이름, 값 …] 모양으로 온다.
function rank(flat: unknown, label: (key: string) => string, limit: number): RankRow[] {
    const items = asArray(flat);
    const totals = new Map<string, number>();
    for (let i = 0; i + 1 < items.length; i += 2) {
        const name = label(String(items[i]));
        totals.set(name, (totals.get(name) ?? 0) + toNumber(items[i + 1]));
    }
    return [...totals.entries()]
        .map(([name, count]) => ({ label: name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, limit);
}

export async function loadStatsReport(): Promise<StatsReport> {
    const days = Array.from({ length: RECENT_DAYS }, (_, i) => kstDay(i));
    const month = kstMonth();
    const prevMonth = kstMonth(1);

    const [visitorsByDay, viewsByDay, summary, pages, sources] = await redisPipeline([
        ['MGET', ...days.map(statsKeys.visitorsDay)],
        ['MGET', ...days.map(statsKeys.viewsDay)],
        [
            'MGET',
            statsKeys.visitorsMonth(month),
            statsKeys.viewsMonth(month),
            statsKeys.visitorsMonth(prevMonth),
            statsKeys.viewsMonth(prevMonth),
            statsKeys.visitorsAll,
            statsKeys.viewsAll,
            statsKeys.start,
        ],
        ['HGETALL', statsKeys.pagesMonth(month)],
        ['HGETALL', statsKeys.sourcesMonth(month)],
    ]);

    const visitorList = asArray(visitorsByDay);
    const viewList = asArray(viewsByDay);
    const s = asArray(summary);

    return {
        start: typeof s[6] === 'string' ? s[6] : null,
        days: days.map((day, i) => ({ day, visitors: toNumber(visitorList[i]), views: toNumber(viewList[i]) })),
        thisMonth: { visitors: toNumber(s[0]), views: toNumber(s[1]) },
        lastMonth: { visitors: toNumber(s[2]), views: toNumber(s[3]) },
        total: { visitors: toNumber(s[4]), views: toNumber(s[5]) },
        pages: rank(pages, pageLabel, TOP_PAGES),
        sources: rank(sources, key => key, TOP_PAGES),
    };
}
