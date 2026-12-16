// 관리 페이지 공통 틀: 상단 메뉴, 로그인 확인, 안내 상자

import Link from 'next/link';
import { cookies } from 'next/headers';
import { ADMIN_COOKIE, isAdminConfigured, isAdminToken } from '@/lib/stats/adminAuth';
import { login, logout } from './actions';
import styles from './page.module.css';

const MENU = [
    { href: '/admin', label: '방문 통계' },
    { href: '/admin/projects', label: '작업 설명' },
    { href: '/admin/clients', label: '고객사 로고' },
    { href: '/admin/faq', label: 'FAQ' },
];

const ERRORS: Record<string, string> = {
    wrong: '비밀번호가 맞지 않습니다.',
    locked: '오늘 비밀번호를 너무 많이 틀렸습니다. 내일 다시 시도해 주세요.',
};

export type AdminGate = 'unconfigured' | 'login' | 'ok';

export async function adminGate(): Promise<AdminGate> {
    if (!isAdminConfigured()) return 'unconfigured';
    const cookieStore = await cookies();
    return isAdminToken(cookieStore.get(ADMIN_COOKIE)?.value) ? 'ok' : 'login';
}

export function Shell({ active, children, showMenu = true }: { active: string; children: React.ReactNode; showMenu?: boolean }) {
    return (
        <main className={styles.page}>
            <div className={styles.wrap}>
                <h1 className={styles.title}>피움디자인 관리</h1>
                {showMenu && (
                    <nav className={styles.menu} aria-label="관리 메뉴">
                        {MENU.map(m => (
                            <Link key={m.href} href={m.href} aria-current={m.href === active ? 'page' : undefined}>
                                {m.label}
                            </Link>
                        ))}
                    </nav>
                )}
                {children}
                {showMenu && (
                    <form action={logout} className={styles.logout}>
                        <button type="submit">이 기기에서 로그아웃</button>
                    </form>
                )}
            </div>
        </main>
    );
}

export function Notice({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className={styles.notice}>
            <h2>{title}</h2>
            {children}
        </section>
    );
}

export function LoginForm({ error, next }: { error?: string; next?: string }) {
    return (
        <form action={login} className={styles.login}>
            <input type="hidden" name="next" value={next ?? '/admin'} />
            <label htmlFor="password">관리 비밀번호</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required />
            {error && ERRORS[error] && <p className={styles.error}>{ERRORS[error]}</p>}
            <button type="submit">들어가기</button>
        </form>
    );
}

/** 로그인 전·설정 전 화면. 통과하면 null */
export function GateScreen({ gate, active, error }: { gate: AdminGate; active: string; error?: string }) {
    if (gate === 'unconfigured') {
        return (
            <Shell active={active} showMenu={false}>
                <Notice title="관리 비밀번호를 먼저 설정해 주세요">
                    <p>Vercel 프로젝트 설정의 Environment Variables에 <code>ADMIN_PASSWORD</code>(6자 이상)를 넣고 다시 배포하면 이 화면에서 로그인할 수 있습니다.</p>
                </Notice>
            </Shell>
        );
    }
    if (gate === 'login') {
        return (
            <Shell active={active} showMenu={false}>
                <LoginForm error={error} next={active} />
            </Shell>
        );
    }
    return null;
}

export function StoreMissing() {
    return (
        <Notice title="저장소가 아직 연결되지 않았습니다">
            <p>
                지금은 코드에 들어 있는 기본 내용이 사이트에 보이고, 여기서 고친 내용은 저장되지 않습니다. Vercel의 Storage 메뉴에서 Upstash Redis(무료)를
                이 프로젝트에 연결하고 다시 배포하면 저장할 수 있습니다.
            </p>
        </Notice>
    );
}

export function Saved({ show, children }: { show: boolean; children: React.ReactNode }) {
    return show ? <p className={styles.saved} role="status">{children}</p> : null;
}
