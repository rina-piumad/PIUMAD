// 메인 히어로 + 수치 띠. 제목이 메인의 유일한 h1 (리뉴얼 기획서 5장 2·3번)

import Link from 'next/link';
import styles from './home.module.css';

// 누적 작업물(161+)은 사실 확인 전까지 뺀다 (기획서 13장 1번)
const STATS = [
    { value: '2022~', label: '화성에서 시작한 디자인 스튜디오' },
    { value: '1–2일', label: '첫 시안 전달' },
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
                        로고부터 간판, 명함, 리플렛까지. 가게와 기관의 첫인상을 피움디자인이 정성스럽게 만들어 드립니다.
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
