// 서비스 6분야. 건수는 데이터에서 센다. 0건이면 건수를 표시하지 않는다 (기획서 13장 7번).

import Link from 'next/link';
import { categoryGroups, getItemsByGroup } from '@/data/portfolioData';
import styles from './home.module.css';

export default function ServiceList() {
    return (
        <div className={`${styles.wrap} ${styles.svcGrid}`}>
            <div>
                <span className={styles.eyebrow}>Service</span>
                <h2 className={styles.h2}>
                    필요한 디자인,
                    <br />
                    한 곳에서 끝까지
                </h2>
                <p className={styles.lead}>
                    브랜딩부터 패키지, 편집·광고 디자인, 간판, 온라인 콘텐츠까지. 기획과 디자인부터 인쇄·제작까지 한 번에 맡기실 수 있습니다.
                </p>
            </div>
            <ul className={styles.svcList}>
                {categoryGroups.map((g, i) => {
                    const count = getItemsByGroup(g.id).length;
                    return (
                        <li key={g.id}>
                            <Link href={`/portfolio?group=${g.id}`}>
                                <span className={styles.svcNo}>{String(i + 1).padStart(2, '0')}</span>
                                <div>
                                    <h3>{g.label}</h3>
                                    <p>{g.summary}</p>
                                </div>
                                {count > 0 && <span className={styles.svcCount}>작업 {count}건</span>}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
