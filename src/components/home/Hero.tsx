// 메인 히어로 + 수치 띠. 제목이 메인의 유일한 h1 (리뉴얼 기획서 5장 2·3번)

import Link from 'next/link';
import { allPortfolioItems } from '@/data/portfolioData';
import styles from './home.module.css';

// 등록 프로젝트 수는 포트폴리오 데이터에서 센다 (5 단위로 내림해 '105+'처럼 표시)
const projectCount = Math.floor(allPortfolioItems.length / 5) * 5;

const STATS = [
    { value: '2022', label: '피움디자인 설립' },
    { value: `${projectCount}+`, label: '등록 프로젝트' },
    { value: '1~2일', label: '첫 시안 전달' },
    { value: 'ONE STOP', label: '디자인부터 제작까지' },
];

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`${styles.wrap} ${styles.heroGrid}`}>
                <div>
                    <span className={styles.pill}>
                        <i aria-hidden="true" />
                        평일 09:00–18:00 · 카카오톡 상담
                    </span>
                    <h1 className={styles.heroTitle}>
                        브랜드가 <em>피어나는</em>
                        <br />
                        순간을 디자인합니다
                    </h1>
                    <p className={styles.heroSub}>
                        브랜드 디자인부터 패키지, 인쇄 홍보물까지.
                        <br />
                        기업과 공공기관에 필요한 디자인을 기획부터 제작까지 함께합니다.
                    </p>
                    <div className={styles.heroCta}>
                        <Link className={`${styles.btn} ${styles.btnGold}`} href="#contact">
                            견적 문의하기 <span aria-hidden="true">→</span>
                        </Link>
                        <Link className={`${styles.btn} ${styles.btnGhost}`} href="#work">
                            작업물 보기
                        </Link>
                    </div>
                </div>

                <figure className={styles.heroVisual}>
                    <img
                        src="/image/hero-products.webp"
                        alt="피움디자인 인쇄물 — 리플렛, 선물 상자, 쇼핑백, 명함, 책자"
                        width={1339}
                        height={990}
                        fetchPriority="high"
                    />
                </figure>
            </div>

            <div className={styles.stats}>
                <div className={`${styles.wrap} ${styles.statsGrid}`}>
                    {STATS.map((s) => (
                        <div key={s.label} className={styles.stat}>
                            <b>{s.value}</b>
                            <span>{s.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
