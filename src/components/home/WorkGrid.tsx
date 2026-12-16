// 메인 포트폴리오: 크기가 다른 타일 + 4묶음 필터 칩 (리뉴얼 기획서 5장 5번)
// 메인 노출 작업이 없는 묶음의 칩은 숨긴다.

'use client';

import { useState } from 'react';
import Link from 'next/link';
import ThumbImage from '@/components/ui/ThumbImage';
import {
    categoryGroups,
    getCategory,
    getFeaturedItems,
    type CategoryGroupId,
} from '@/data/portfolioData';
import styles from './home.module.css';

type Filter = 'all' | CategoryGroupId;

const featured = getFeaturedItems().map((item) => ({
    item,
    group: getCategory(item.category)?.group,
    tag: getCategory(item.category)?.label ?? item.category,
}));

interface Chip {
    id: Filter;
    label: string;
    count: number;
}

const chips = ([
    { id: 'all', label: '전체', count: featured.length },
    ...categoryGroups.map((g): Chip => ({
        id: g.id,
        label: g.label,
        count: featured.filter((f) => f.group === g.id).length,
    })),
] satisfies Chip[] as Chip[]).filter((c) => c.count > 0);

export default function WorkGrid() {
    const [filter, setFilter] = useState<Filter>('all');
    const list = featured.filter((f) => filter === 'all' || f.group === filter);

    return (
        <>
            <div className={styles.secHead}>
                <div>
                    <span className={styles.eyebrow}>Selected Work</span>
                    <h2 className={`${styles.h2} ${styles.h2Sans}`}>주요 프로젝트</h2>
                </div>
                <div className={`${styles.chips} ${styles.chipsScroll}`} role="group" aria-label="작업 분야 필터">
                    {chips.map((c) => (
                        <button
                            key={c.id}
                            type="button"
                            className={styles.chip}
                            aria-pressed={filter === c.id}
                            onClick={() => setFilter(c.id)}
                        >
                            {c.label}
                            <sup>{c.count}</sup>
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.work}>
                {list.map(({ item, tag }, i) => {
                    // 전체 보기는 데이터의 타일 크기, 묶음 보기는 첫 타일만 가로 2칸 (목업과 같음)
                    const size =
                        filter === 'all' ? item.tile : i === 0 && list.length > 2 ? 'wide' : undefined;
                    const sizeClass = size === 'big' ? styles.tileBig : size === 'wide' ? styles.tileWide : '';
                    return (
                        <Link key={item.id} href={`/portfolio/${item.id}`} className={`${styles.tile} ${sizeClass}`}>
                            <ThumbImage src={item.thumbnail} alt={`${item.title} - ${item.workType} (${item.client})`} />
                            <span className={styles.tileTag}>{tag}</span>
                            <span className={styles.tileInfo}>
                                <span>
                                    <b>{item.title}</b>
                                    <small>{item.client}</small>
                                </span>
                                <span className={styles.tileGo} aria-hidden="true">
                                    ↗
                                </span>
                            </span>
                        </Link>
                    );
                })}
            </div>

            <div className={styles.more}>
                <Link className={`${styles.btn} ${styles.btnNavy}`} href="/portfolio">
                    포트폴리오 전체 보기 <span aria-hidden="true">→</span>
                </Link>
            </div>
        </>
    );
}
