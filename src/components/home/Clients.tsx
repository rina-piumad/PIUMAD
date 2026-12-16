// 함께한 고객사: 관리자에서 올린 로고를 회색 단색으로. 로고가 없으면 구역을 그리지 않는다.

import type { ClientLogo } from '@/lib/content/defaults';
import styles from './home.module.css';

export default function Clients({ clients }: { clients: ClientLogo[] }) {
    if (clients.length === 0) return null;
    return (
        <section id="clients" className={styles.clients} aria-labelledby="clients-title">
            <div className={styles.wrap}>
                <div className={styles.clientsHead}>
                    <span className={styles.eyebrow}>Clients</span>
                    <h2 id="clients-title" className={`${styles.h2} ${styles.h2Sans}`}>
                        함께한 고객사
                    </h2>
                    <p className={styles.lead}>기업, 공공기관, 지역 가게와 함께 작업했습니다.</p>
                </div>
                <ul className={styles.clientGrid}>
                    {clients.map((c) => (
                        <li key={c.id}>
                            <img src={`/client-logo/${c.id}?v=${c.v}`} alt={c.name} loading="lazy" decoding="async" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
