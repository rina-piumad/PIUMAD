// 서비스 4묶음. 건수는 데이터에서 센다. 0건이면 건수를 표시하지 않는다 (기획서 13장 7번).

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
                    로고·간판부터 인쇄 홍보물, 온라인 콘텐츠까지 네 가지로 나눠 보여드립니다. 디자인부터 인쇄·제작까지 한 번에 맡기실 수 있습니다.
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
