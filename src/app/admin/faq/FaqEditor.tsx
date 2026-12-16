'use client';

import { useState } from 'react';
import type { FaqItem } from '@/lib/content/defaults';
import { saveFaq } from '../actions';
import styles from '../page.module.css';

export default function FaqEditor({ initial, disabled }: { initial: FaqItem[]; disabled: boolean }) {
    const [items, setItems] = useState<FaqItem[]>(initial);

    const update = (i: number, patch: Partial<FaqItem>) => setItems(prev => prev.map((it, k) => (k === i ? { ...it, ...patch } : it)));
    const move = (i: number, dir: -1 | 1) =>
        setItems(prev => {
            const j = i + dir;
            if (j < 0 || j >= prev.length) return prev;
            const next = [...prev];
            [next[i], next[j]] = [next[j], next[i]];
            return next;
        });

    return (
        <form action={saveFaq}>
            <input type="hidden" name="faq" value={JSON.stringify(items)} />
            {items.map((it, i) => (
                <div key={i} className={styles.faqItem}>
                    <div className={styles.field}>
                        <label htmlFor={`q${i}`}>질문 {i + 1}</label>
                        <input id={`q${i}`} value={it.q} maxLength={200} onChange={e => update(i, { q: e.target.value })} />
                    </div>
                    <div className={styles.field}>
                        <label htmlFor={`a${i}`}>답변</label>
                        <textarea id={`a${i}`} value={it.a} maxLength={1500} onChange={e => update(i, { a: e.target.value })} />
                    </div>
                    <div className={styles.row}>
                        <button type="button" className={styles.btnGhost} onClick={() => move(i, -1)} disabled={i === 0}>
                            ↑ 위로
                        </button>
                        <button type="button" className={styles.btnGhost} onClick={() => move(i, 1)} disabled={i === items.length - 1}>
                            ↓ 아래로
                        </button>
                        <button type="button" className={styles.btnDanger} onClick={() => setItems(prev => prev.filter((_, k) => k !== i))}>
                            삭제
                        </button>
                    </div>
                </div>
            ))}
            <div className={styles.row} style={{ marginTop: 16 }}>
                <button type="button" className={styles.btnGhost} onClick={() => setItems(prev => [...prev, { q: '', a: '' }])}>
                    + 질문 추가
                </button>
                <button type="submit" className={styles.btn} disabled={disabled}>
                    FAQ 저장
                </button>
            </div>
        </form>
    );
}
