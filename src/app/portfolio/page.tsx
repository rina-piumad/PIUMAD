// Portfolio Page
// 포트폴리오 목록 페이지: 전체 / 묶음(?group=) / 카테고리(?category=) 보기

'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Layout } from '@/components/layout';
import ThumbImage from '@/components/ui/ThumbImage';
import styles from './page.module.css';
import {
    allPortfolioItems,
    categoryGroups,
    getCategory,
    getItemsByGroup,
    isCategoryGroupId,
    portfolioCategories,
    type CategoryGroupId,
    type PortfolioItem,
} from '@/data/portfolioData';
import { siteInfo } from '@/data/siteInfo';

// 카탈로그 카드 컴포넌트 (미니 슬라이더 포함)
interface CatalogItem {
    id: string;
    title: string;
    thumbnail: string;
    images?: string[];
    workType: string;
    client: string;
    designer: string;
    isBest: boolean;
    bestRank?: number;
    isNew: boolean;
    category: string;
    subCategory?: string;
}

function CatalogCard({ item, index, showBest = false }: { item: CatalogItem, index?: number, showBest?: boolean }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const images = item.images || [item.thumbnail];

    // 자동 슬라이드 (2초 간격)
    useEffect(() => {
        if (images.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 2000);

        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <Link href={`/portfolio/${item.id}`} className={styles.portfolioCard} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
            <div className={styles.imageWrapper}>
                <ThumbImage
                    src={images[currentImageIndex]}
                    alt={item.title}
                    className={styles.cardImage}
                    eager={index !== undefined && index < 3}
                />
                {showBest && item.isBest && (
                    <span className={styles.bestBadge}>
                        BEST {item.bestRank || (index !== undefined ? index + 1 : '')}
                    </span>
                )}
                {item.isNew && <span className={styles.newBadge}>NEW</span>}
                {images.length > 1 && (
                    <div className={styles.miniSliderDots}>
                        {images.map((_, idx) => (
                            <span
                                key={idx}
                                className={`${styles.miniDot} ${idx === currentImageIndex ? styles.activeMiniDot : ''}`}
                            />
                        ))}
                    </div>
                )}
            </div>
            <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <ul className={styles.cardMeta}>
                    <li>
                        <span className={styles.metaLabel}>WORK :</span> {item.workType}
                    </li>
                    <li>
                        <span className={styles.metaLabel}>클라이언트 :</span> {item.client}
                    </li>
                </ul>
            </div>
        </Link>
    );
}

// 보기 방식 (리뉴얼 기획서 7장)
// ?category= 가 있으면 카테고리, ?group= 이 있으면 묶음, 둘 다 없으면 "전체". 둘 다 있으면 category를 따른다.
type View =
    | { kind: 'all' }
    | { kind: 'group'; group: CategoryGroupId }
    | { kind: 'category'; category: string };

function readView(group: string | null, category: string | null): View {
    if (category && getCategory(category)) return { kind: 'category', category };
    if (isCategoryGroupId(group)) return { kind: 'group', group };
    return { kind: 'all' };
}

const ITEMS_PER_PAGE = 12;

const byLatest = (a: PortfolioItem, b: PortfolioItem) => parseInt(b.id) - parseInt(a.id);

function PortfolioContent() {
    const searchParams = useSearchParams();
    const view = readView(searchParams.get('group'), searchParams.get('category'));
    const viewKey = view.kind === 'all' ? 'all' : view.kind === 'group' ? `g:${view.group}` : `c:${view.category}`;

    // 보기가 바뀌면 1페이지로 (렌더 중 상태 조정 - effect 연쇄 렌더 방지)
    const [currentPage, setCurrentPage] = useState(1);
    const [prevViewKey, setPrevViewKey] = useState(viewKey);
    if (viewKey !== prevViewKey) {
        setPrevViewKey(viewKey);
        setCurrentPage(1);
    }

    const activeGroup: CategoryGroupId | null =
        view.kind === 'group' ? view.group : view.kind === 'category' ? getCategory(view.category)?.group ?? null : null;

    const items =
        view.kind === 'all'
            ? allPortfolioItems
            : view.kind === 'group'
              ? getItemsByGroup(view.group)
              : allPortfolioItems.filter(item => item.category === view.category);

    // BEST 순위는 카테고리마다 따로 매긴 값이라, 카테고리 탭에서만 앞쪽 정렬·배지를 쓴다
    const showBest = view.kind === 'category';
    const bestItems = showBest
        ? items.filter(item => item.isBest).sort((a, b) => (a.bestRank ?? 99) - (b.bestRank ?? 99))
        : [];
    const regularItems = (showBest ? items.filter(item => !item.isBest) : [...items]).sort(byLatest);

    const totalPages = Math.ceil(regularItems.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const currentItems = regularItems.slice(startIndex, endIndex);

    const goToPage = (page: number) => {
        setCurrentPage(page);
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 100);
    };

    const subCategories = portfolioCategories.filter(c => activeGroup === null || c.group === activeGroup);
    const countOf = (categoryId: string) => allPortfolioItems.filter(item => item.category === categoryId).length;

    return (
        <Layout>
            <div className={styles.container}>
                {/* 페이지 헤더 */}
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>포트폴리오</h1>
                </div>

                {/* 묶음 필터 */}
                <nav aria-label="작업 분야" className={styles.filterNav}>
                    <div className={styles.filterRow}>
                        <Link
                            href="/portfolio"
                            scroll={false}
                            className={`${styles.filterPill} ${view.kind === 'all' ? styles.filterPillActive : ''}`}
                            aria-current={view.kind === 'all' ? 'page' : undefined}
                        >
                            전체 <sup>{allPortfolioItems.length}</sup>
                        </Link>
                        {categoryGroups.map(g => {
                            const active = view.kind === 'group' && view.group === g.id;
                            return (
                                <Link
                                    key={g.id}
                                    href={`/portfolio?group=${g.id}`}
                                    scroll={false}
                                    className={`${styles.filterPill} ${active || (view.kind === 'category' && activeGroup === g.id) ? styles.filterPillActive : ''}`}
                                    aria-current={active ? 'page' : undefined}
                                >
                                    {g.label} <sup>{getItemsByGroup(g.id).length}</sup>
                                </Link>
                            );
                        })}
                    </div>

                    {/* 카테고리 (묶음을 고르면 그 묶음 안의 것만) */}
                    <div className={styles.subRow}>
                        {subCategories.map(c => {
                            const active = view.kind === 'category' && view.category === c.id;
                            const count = countOf(c.id);
                            return (
                                <Link
                                    key={c.id}
                                    href={`/portfolio?category=${c.id}`}
                                    scroll={false}
                                    className={`${styles.subPill} ${active ? styles.subPillActive : ''}`}
                                    aria-current={active ? 'page' : undefined}
                                >
                                    {c.label}
                                    {count > 0 && <span className={styles.subCount}>{count}</span>}
                                </Link>
                            );
                        })}
                    </div>
                </nav>

                {/* 메인 포트폴리오 그리드 */}
                <section className={styles.portfolioSection}>
                    {items.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p>작업 사례를 준비 중입니다. 상담은 카톡으로 문의해 주세요.</p>
                            <a href={siteInfo.kakao} target="_blank" rel="noopener noreferrer" className={styles.emptyKakao}>
                                카카오톡 상담
                            </a>
                        </div>
                    ) : (
                        <>
                            <div className={styles.sortBar}>
                                <span className={styles.itemCount}>
                                    총 {items.length}개
                                    {totalPages > 1 && ` · ${currentPage} / ${totalPages} 페이지`}
                                </span>
                                <span className={styles.itemCount}>최신순</span>
                            </div>

                            {/* 베스트 아이템 (카테고리 탭 1페이지에서만 상단 노출) */}
                            {currentPage === 1 && bestItems.length > 0 && (
                                <div className={styles.portfolioGrid} style={{ marginBottom: '40px' }}>
                                    {bestItems.map((item, index) => (
                                        <CatalogCard key={item.id} item={item} index={index} showBest />
                                    ))}
                                </div>
                            )}

                            {/* 일반 아이템 그리드 */}
                            <div className={styles.portfolioGrid}>
                                {currentItems.map((item, index) => (
                                    <CatalogCard key={item.id} item={item} index={currentPage === 1 && bestItems.length === 0 ? index : undefined} />
                                ))}
                            </div>
                        </>
                    )}
                </section>

                {/* 페이지네이션 */}
                {totalPages > 1 && (
                    <div className={styles.pagination}>
                        <button
                            type="button"
                            className={styles.pageButton}
                            onClick={() => goToPage(1)}
                            disabled={currentPage === 1}
                        >
                            ‹‹ 처음
                        </button>
                        <button
                            type="button"
                            className={styles.pageButton}
                            onClick={() => goToPage(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            ‹ 이전
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                type="button"
                                className={`${styles.pageButton} ${currentPage === page ? styles.activePage : ''}`}
                                onClick={() => goToPage(page)}
                                aria-current={currentPage === page ? 'page' : undefined}
                            >
                                {page}
                            </button>
                        ))}

                        <button
                            type="button"
                            className={styles.pageButton}
                            onClick={() => goToPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            다음 ›
                        </button>
                        <button
                            type="button"
                            className={styles.pageButton}
                            onClick={() => goToPage(totalPages)}
                            disabled={currentPage === totalPages}
                        >
                            끝 ››
                        </button>
                    </div>
                )}
            </div>
        </Layout>
    );
}
export default function PortfolioPage() {
    return (
        <Suspense fallback={
            <Layout>
                <div className={styles.container}>
                    <div className={styles.pageHeader}>
                        <h1 className={styles.pageTitle}>포트폴리오</h1>
                    </div>
                    <div style={{ textAlign: 'center', padding: '60px 0', color: '#888' }}>
                        로딩 중...
                    </div>
                </div>
            </Layout>
        }>
            <PortfolioContent />
        </Suspense>
    );
}
