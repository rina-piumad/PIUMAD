'use client';

// 페이지를 열 때마다 방문 기록을 사이트 서버(/api/v)로 보낸다. 화면에는 아무것도 그리지 않는다.
// 외부 분석 서비스를 쓰지 않아 광고 차단 앱에 막히지 않는다.

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const ENDPOINT = '/api/v';

export default function VisitTracker(): null {
    const pathname = usePathname();
    const isLanding = useRef(true);

    useEffect(() => {
        if (!pathname || pathname.startsWith('/admin')) return;

        // 어디서 왔는지는 사이트에 처음 들어온 페이지에서만 의미가 있다.
        const landing = isLanding.current;
        isLanding.current = false;
        const body = JSON.stringify({ p: pathname, l: landing, r: landing ? document.referrer : undefined });

        const sent = navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: 'application/json' }));
        if (!sent) {
            fetch(ENDPOINT, {
                method: 'POST',
                body,
                keepalive: true,
                headers: { 'Content-Type': 'application/json' },
            }).catch(() => undefined);
        }
    }, [pathname]);

    return null;
}
