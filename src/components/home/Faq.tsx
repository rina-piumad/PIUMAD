// 자주 묻는 질문 (아코디언). 내용은 관리자에서 고친다. 검색엔진용 FAQ 구조화 데이터도 같이 넣는다.

import type { FaqItem } from '@/lib/content/defaults';
import styles from './home.module.css';

export default function Faq({ items }: { items: FaqItem[] }) {
    if (items.length === 0) return null;
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((it) => ({
            '@type': 'Question',
            name: it.q,
            acceptedAnswer: { '@type': 'Answer', text: it.a },
        })),
    };
    return (
        <div className={`${styles.wrap} ${styles.faqGrid}`}>
            <div>
                <span className={styles.eyebrow}>FAQ</span>
                <h2 className={styles.h2}>
                    자주 묻는
                    <br />
                    질문
                </h2>
                <p className={styles.lead}>더 궁금한 점은 카카오톡이나 전화로 편하게 물어봐 주세요.</p>
            </div>
            <div className={styles.faqList}>
                {items.map((it, i) => (
                    <details key={i} name="faq" open={i === 0}>
                        <summary>{it.q}</summary>
                        <p className={styles.faqAnswer}>{it.a}</p>
                    </details>
                ))}
            </div>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
            />
        </div>
    );
}
