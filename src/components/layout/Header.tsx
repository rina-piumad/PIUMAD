// Layout Components - Header
// 네이비 상단 고정 헤더. 1024px 이하에서는 메뉴 버튼으로 접힌다 (리뉴얼 기획서 5장).

'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';
import { siteInfo } from '@/data/siteInfo';
import { mainNavigation } from './navigation';

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <Link href="/" className={styles.brand} aria-label="피움디자인 홈">
                    <img src="/image/pium-logo-white.png" alt="" width={51} height={44} />
                    <span>
                        피움디자인
                        <small>PIUM DESIGN</small>
                    </span>
                </Link>

                <nav aria-label="주 메뉴" className={styles.nav}>
                    <ul>
                        {mainNavigation.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href}>{item.label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className={styles.cta}>
                    <a className={styles.tel} href={`tel:${siteInfo.phone}`}>
                        {siteInfo.phone}
                    </a>
                    <Link className={styles.quoteButton} href="/#contact">
                        견적 문의
                    </Link>
                    <button
                        type="button"
                        className={styles.burger}
                        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
                        aria-expanded={open}
                        aria-controls="mobile-nav"
                        onClick={() => setOpen((v) => !v)}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
                        </svg>
                    </button>
                </div>
            </div>

            <nav
                id="mobile-nav"
                aria-label="모바일 메뉴"
                className={`${styles.mobileNav} ${open ? styles.mobileNavOpen : ''}`}
                onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a')) setOpen(false);
                }}
            >
                {mainNavigation.map((item) => (
                    <Link key={item.href} href={item.href}>
                        {item.label}
                    </Link>
                ))}
                <Link href="/#contact">견적 문의</Link>
                <a href={`tel:${siteInfo.phone}`}>전화 {siteInfo.phone}</a>
            </nav>
        </header>
    );
}
