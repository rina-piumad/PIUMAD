// 함께한 기관·업체: 기본 로고(src/data/clients.ts) + 관리자에서 올린 로고, 로고가 없는 곳은 이름만.

import type { ClientLogo } from '@/lib/content/defaults';
import { partnerLogos, partnerNames } from '@/data/clients';
import styles from './home.module.css';

export default function Clients({ clients }: { clients: ClientLogo[] }) {
    return (
        <section id="clients" className={styles.clients} aria-labelledby="clients-title">
            <div className={styles.wrap}>
                <div className={styles.clientsHead}>
                    <span className={styles.eyebrow}>Clients</span>
                    <h2 id="clients-title" className={styles.h2}>
                        함께한 기관·업체
                    </h2>
                    <p className={styles.lead}>공공기관과 병원, 학교, 기업과 함께 작업했습니다.</p>
                </div>
                <ul className={styles.clientGrid}>
                    {partnerLogos.map((p) => (
                        <li key={p.src}>
                            <span className={styles.clientLogo}>
                                <img src={p.src} width={p.width} height={p.height} alt="" loading="lazy" decoding="async" />
                            </span>
                            <span className={styles.clientName}>{p.name}</span>
                        </li>
                    ))}
                    {clients.map((c) => (
                        <li key={c.id}>
                            <span className={styles.clientLogo}>
                                <img src={`/client-logo/${c.id}?v=${c.v}`} alt="" loading="lazy" decoding="async" />
                            </span>
                            <span className={styles.clientName}>{c.name}</span>
                        </li>
                    ))}
                </ul>
                <ul className={styles.clientNames}>
                    {partnerNames.map((name) => (
                        <li key={name}>{name}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
