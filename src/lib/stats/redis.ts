// 방문 통계 저장소 (Upstash Redis REST)
// 사이트에 서버·DB가 없어 방문 숫자만 무료 저장소에 둔다. 저장소 호출은 이 파일에서만 한다.

export type RedisCommand = (string | number)[];

// Vercel에서 Upstash를 연결하면 KV_* 이름으로, Upstash에서 직접 만들면 UPSTASH_* 이름으로 들어온다.
function config(): { url: string; token: string } | null {
    const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
    return url && token ? { url, token } : null;
}

export function isStatsConfigured(): boolean {
    return config() !== null;
}

// 방문자 구분값을 만들 때 쓰는 비밀값. 따로 설정할 것을 늘리지 않으려고 저장소 키를 재사용한다.
export function statsSecret(): string {
    return config()?.token ?? '';
}

export async function redisPipeline(commands: RedisCommand[]): Promise<unknown[]> {
    const cfg = config();
    if (!cfg) throw new Error('stats store not configured');

    const res = await fetch(`${cfg.url}/pipeline`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${cfg.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(commands.map(cmd => cmd.map(String))),
        cache: 'no-store',
        signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`stats store ${res.status}`);

    const data = (await res.json()) as { result?: unknown; error?: string }[];
    return data.map(item => (item.error ? null : item.result ?? null));
}
