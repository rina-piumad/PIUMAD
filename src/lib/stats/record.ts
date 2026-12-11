// 페이지 한 번 열림을 기록한다.
// 방문자 = 하루 동안 같은 사람(접속 주소 + 브라우저)을 한 번만 센 수. 접속 주소는 저장하지 않고 하루짜리 암호값만 쓴다.

import { createHash } from 'node:crypto';
import { redisPipeline, statsSecret } from './redis';
import { kstDay, kstMonth, statsKeys } from './keys';

const SEEN_TTL_SECONDS = 2 * 24 * 60 * 60;

export interface PageView {
    path: string;
    source: string | null;
    ip: string;
    userAgent: string;
}

function visitorId(day: string, ip: string, userAgent: string): string {
    return createHash('sha256').update(`${statsSecret()}|${day}|${ip}|${userAgent}`).digest('hex').slice(0, 32);
}

export async function recordPageView(view: PageView): Promise<void> {
    const day = kstDay();
    const month = kstMonth();

    const [seen] = await redisPipeline([
        ['SET', statsKeys.seen(day, visitorId(day, view.ip, view.userAgent)), 1, 'NX', 'EX', SEEN_TTL_SECONDS],
        ['INCR', statsKeys.viewsDay(day)],
        ['INCR', statsKeys.viewsMonth(month)],
        ['INCR', statsKeys.viewsAll],
        ['HINCRBY', statsKeys.pagesMonth(month), view.path, 1],
        ['SET', statsKeys.start, day, 'NX'],
    ]);
    if (seen !== 'OK') return;

    // 오늘 처음 온 사람만 방문자와 들어온 경로를 센다.
    await redisPipeline([
        ['INCR', statsKeys.visitorsDay(day)],
        ['INCR', statsKeys.visitorsMonth(month)],
        ['INCR', statsKeys.visitorsAll],
        ...(view.source ? [['HINCRBY', statsKeys.sourcesMonth(month), view.source, 1]] : []),
    ]);
}
