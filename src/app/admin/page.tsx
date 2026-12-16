// 방문 통계 관리 페이지 (사장님 전용)
// 메뉴에 연결하지 않고 검색엔진도 막는다. 주소를 아는 사람이 비밀번호로만 들어온다.

import { loadStatsReport, type DayRow, type RankRow, type StatsReport, type Totals } from '@/lib/stats/report';
import { isStatsConfigured } from '@/lib/stats/redis';
import { adminGate, GateScreen, Notice, Shell } from './ui';
import styles from './page.module.css';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function formatDay(day: string): string {
    const [year, month, date] = day.split('-').map(Number);
    const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, date)).getUTCDay()];
    return `${month}/${date} (${weekday})`;
}

function formatCount(n: number): string {
    return n.toLocaleString('ko-KR');
}

function Card({ label, totals, note }: { label: string; totals: Totals; note?: string }) {
    return (
        <div className={styles.card}>
            <p className={styles.cardLabel}>{label}</p>
            <p className={styles.cardValue}>
                {formatCount(totals.visitors)}<span>명</span>
            </p>
            <p className={styles.cardSub}>페이지 {formatCount(totals.views)}회{note ? ` · ${note}` : ''}</p>
        </div>
    );
}

function DayTable({ days }: { days: DayRow[] }) {
    const max = Math.max(1, ...days.map(d => d.visitors));
    return (
        <table className={styles.table}>
            <thead>
                <tr>
                    <th scope="col">날짜</th>
                    <th scope="col">방문자</th>
                    <th scope="col">페이지</th>
                    <th scope="col" className={styles.barCol} aria-hidden="true"></th>
                </tr>
            </thead>
            <tbody>
                {days.map(d => (
                    <tr key={d.day}>
                        <td>{formatDay(d.day)}</td>
                        <td className={styles.num}>{formatCount(d.visitors)}</td>
                        <td className={styles.num}>{formatCount(d.views)}</td>
                        <td className={styles.barCol} aria-hidden="true">
                            <span className={styles.bar} style={{ width: `${(d.visitors / max) * 100}%` }} />
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

function RankList({ rows, unit, empty }: { rows: RankRow[]; unit: string; empty: string }) {
    if (rows.length === 0) return <p className={styles.empty}>{empty}</p>;
    return (
        <ol className={styles.rank}>
            {rows.map(row => (
                <li key={row.label}>
                    <span>{row.label}</span>
                    <b>{formatCount(row.count)}{unit}</b>
                </li>
            ))}
        </ol>
    );
}

function Report({ report }: { report: StatsReport }) {
    const [today, yesterday] = report.days;
    return (
        <>
            <div className={styles.cards}>
                <Card label="오늘" totals={today} />
                <Card label="어제" totals={yesterday} />
                <Card label="이번 달" totals={report.thisMonth} note={`지난달 ${formatCount(report.lastMonth.visitors)}명`} />
                <Card label="전체" totals={report.total} note={report.start ? `${report.start}부터` : undefined} />
            </div>

            <div className={styles.columns}>
                <section className={styles.panel}>
                    <h2>이번 달 많이 본 페이지</h2>
                    <RankList rows={report.pages} unit="회" empty="아직 기록이 없습니다." />
                </section>
                <section className={styles.panel}>
                    <h2>이번 달 들어온 경로</h2>
                    <RankList rows={report.sources} unit="명" empty="아직 기록이 없습니다." />
                    <p className={styles.hint}>카카오톡·인스타그램 앱 안에서 연 링크는 &ldquo;직접 입력&rdquo;으로 잡힐 때가 많습니다.</p>
                </section>
            </div>

            <section className={styles.panel}>
                <h2>최근 30일</h2>
                <DayTable days={report.days} />
            </section>
        </>
    );
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
    const { e } = await searchParams;
    const gate = await adminGate();
    if (gate !== 'ok') return <GateScreen gate={gate} active="/admin" error={e} />;

    let content: React.ReactNode;
    if (!isStatsConfigured()) {
        content = (
            <Notice title="숫자 저장소가 아직 연결되지 않았습니다">
                <p>Vercel의 Storage 메뉴에서 Upstash Redis(무료)를 이 프로젝트에 연결하고 다시 배포하면 그때부터 방문을 셉니다. 작업 설명·고객사 로고·FAQ 저장도 같은 저장소를 씁니다.</p>
            </Notice>
        );
    } else {
        const report = await loadStatsReport().catch((error: unknown) => {
            console.error('[stats] report failed', error);
            return null;
        });
        content = report ? (
            <Report report={report} />
        ) : (
            <Notice title="숫자를 불러오지 못했습니다">
                <p>잠시 뒤 새로고침해 주세요. 계속 안 되면 저장소 연결 상태를 확인해야 합니다.</p>
            </Notice>
        );
    }

    return (
        <Shell active="/admin">
            <p className={styles.lead}>
                방문자는 하루 동안 같은 사람을 한 번만 셉니다. 검색 로봇과, 이 기기처럼 관리 페이지에 로그인한 기기의 방문은 세지 않습니다. 날짜는 한국 시간 기준입니다.
            </p>
            {content}
        </Shell>
    );
}
