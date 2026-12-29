// 포트폴리오 상세 화면 (클라이언트). 설명 문장은 서버(page.tsx)가 관리자 저장 내용을 읽어 넘겨 준다.

'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Layout } from '@/components/layout';
import ThumbImage, { thumbSrc } from '@/components/ui/ThumbImage';
import styles from './page.module.css';
import { allPortfolioItems, getCategory, getRelatedItems } from '@/data/portfolioData';
import { SITE_URL, siteInfo } from '@/data/siteInfo';

// 제작 STEP (수정 정책: 확정 때까지 횟수 제한 없음)
const PROCESS_STEPS = ['상담 · 견적', '결제', '시안 전달 (1~2일)', '수정 (확정 시까지 무제한)', '납품 · 제작'];
const NAMECARD_STEPS = ['견적 · 일정 확인', '결제', '시안 전달', '수정 · 확정', '인쇄 · 배송'];

function StepList({ steps }: { steps: string[] }) {
    return (
        <ol className={styles.stepList}>
            {steps.map((s, i) => (
                <li key={s}>
                    <span className={styles.stepNo}>{i + 1}</span>
                    {s}
                </li>
            ))}
        </ol>
    );
}

/** 이미지 확대 보기 (클릭·Esc·바깥 클릭으로 닫기, 좌우 화살표로 넘기기) */
function Lightbox({ images, index, alt, onClose, onMove }: { images: string[]; index: number; alt: string; onClose: () => void; onMove: (d: number) => void }) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') onMove(1);
            if (e.key === 'ArrowLeft') onMove(-1);
        };
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener('keydown', onKey);
        };
    }, [onClose, onMove]);

    return (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={`${alt} 확대 보기`} onClick={onClose}>
            <img src={encodeURI(images[index])} alt={`${alt} ${index + 1}번째 이미지 확대`} onClick={(e) => e.stopPropagation()} />
            <button type="button" className={styles.lightboxClose} onClick={onClose} aria-label="닫기">
                ✕
            </button>
            {images.length > 1 && (
                <>
                    <button type="button" className={`${styles.lightboxNav} ${styles.lightboxPrev}`} onClick={(e) => { e.stopPropagation(); onMove(-1); }} aria-label="이전 이미지">
                        ‹
                    </button>
                    <button type="button" className={`${styles.lightboxNav} ${styles.lightboxNext}`} onClick={(e) => { e.stopPropagation(); onMove(1); }} aria-label="다음 이미지">
                        ›
                    </button>
                    <span className={styles.lightboxCount}>
                        {index + 1} / {images.length}
                    </span>
                </>
            )}
        </div>
    );
}

const paperOptions = [
    { id: 'normal', name: '일반용지 500매', price: 30000 },
    { id: 'premium', name: '수입용지 200매', price: 30000 },
];

export default function PortfolioDetail({ id, description }: { id: string; description: string }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [zoomed, setZoomed] = useState(false);
    const [orderHint, setOrderHint] = useState<string | null>(null);
    const [orderFallback, setOrderFallback] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState('info');

    // E-commerce state for namecards
    const [selectedOptions, setSelectedOptions] = useState<{ id: string, name: string, price: number, quantity: number }[]>([]);

    const handleAddOption = (option: typeof paperOptions[0]) => {
        const existing = selectedOptions.find(o => o.id === option.id);
        if (existing) {
            setSelectedOptions(selectedOptions.map(o => o.id === option.id ? { ...o, quantity: o.quantity + 1 } : o));
        } else {
            setSelectedOptions([...selectedOptions, { ...option, quantity: 1 }]);
        }
    };


    const handleUpdateQuantity = (id: string, delta: number) => {
        setSelectedOptions(selectedOptions.map(o => {
            if (o.id === id) {
                const newQuantity = Math.max(1, o.quantity + delta);
                return { ...o, quantity: newQuantity };
            }
            return o;
        }));
    };

    const handleRemoveOption = (id: string) => {
        setSelectedOptions(selectedOptions.filter(o => o.id !== id));
    };

    const totalPrice = selectedOptions.reduce((acc, o) => acc + (o.price * o.quantity), 0);

    // 가져온 공통 데이터에서 아이디로 해당 항목 찾기 (없는 번호는 404)
    const foundItem = allPortfolioItems.find(item => item.id === id);
    if (!foundItem) notFound();

    // page.tsx에서 사용하던 형태(images 배열, 상세설명 등)로 데이터 매핑
    const portfolio = {
        ...foundItem,
        images: foundItem.images || [foundItem.thumbnail],
        description,
    };
    const categoryLabel = getCategory(foundItem.category)?.label ?? foundItem.workType;
    const imageAlt = `${portfolio.title} - ${portfolio.workType} (${portfolio.client})`;

    // 같은 카테고리 → 같은 분야 순으로 관련 작업
    const relatedItems = getRelatedItems(foundItem, 4);

    const imageCount = portfolio.images.length;
    const moveImage = useCallback(
        (d: number) => setCurrentImageIndex((prev) => (prev + d + imageCount) % imageCount),
        [imageCount]
    );
    const nextImage = () => moveImage(1);
    const prevImage = () => moveImage(-1);
    const closeZoom = useCallback(() => setZoomed(false), []);

    // 제작 의뢰: 프로젝트명을 넣은 문의 문장을 복사하고 카카오톡 채널을 연다.
    // 버튼 자체가 카톡 링크라서 누르는 순간 복사를 같이 시작한다 (아이폰 새 창 차단 회피).
    const orderMessage = `[제작 의뢰] 참고 작업: ${portfolio.title} (${categoryLabel})\n${SITE_URL}/portfolio/${portfolio.id}\n원하시는 품목·수량·일정을 적어 주세요.`;
    const handleOrder = () => {
        const fail = () => {
            setOrderFallback(orderMessage);
            setOrderHint('자동 복사가 되지 않았습니다. 아래 문장을 길게 눌러 복사해 카카오톡 채팅방에 붙여넣어 주세요.');
        };
        if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(orderMessage).then(() => {
                setOrderFallback(null);
                setOrderHint(`✓ '${portfolio.title}' 의뢰 문장이 복사되었습니다. 카카오톡 채팅방 입력창을 길게 눌러 붙여넣어 주세요.`);
            }, fail);
        } else {
            fail();
        }
    };

    const orderButton = (className: string) => (
        <a className={className} href={siteInfo.kakao} target="_blank" rel="noopener noreferrer" onClick={handleOrder}>
            제작 의뢰하기
        </a>
    );

    return (
        <Layout>
            <div className={styles.container}>
                {/* 상단 제품 영역 */}
                <div className={styles.productTop}>
                    {/* 이미지 갤러리 */}
                    <div className={styles.gallery}>
                        <div className={styles.mainImage}>
                            <button type="button" className={styles.navButton} onClick={prevImage} aria-label="이전 이미지">‹</button>
                            <button
                                type="button"
                                className={styles.zoomButton}
                                onClick={() => setZoomed(true)}
                                aria-label="이미지 크게 보기"
                            >
                                <picture>
                                    <source media="(max-width: 640px)" srcSet={encodeURI(thumbSrc(portfolio.images[currentImageIndex]))} type="image/webp" />
                                    <img
                                        src={encodeURI(portfolio.images[currentImageIndex])}
                                        alt={`${imageAlt} ${currentImageIndex + 1}번째 이미지`}
                                        className={styles.productImage}
                                        fetchPriority={currentImageIndex === 0 ? 'high' : 'auto'}
                                        decoding="async"
                                    />
                                </picture>
                                <span className={styles.zoomHint} aria-hidden="true">⤢ 크게 보기</span>
                            </button>
                            <button type="button" className={styles.navButton} onClick={nextImage} aria-label="다음 이미지">›</button>
                            <div className={styles.imageCounter}>
                                {currentImageIndex + 1} / {portfolio.images.length}
                            </div>
                        </div>
                    </div>

                    {/* 제품 정보 */}
                    <div className={styles.productInfo}>
                        <h1 className={styles.productTitle}>{portfolio.title}</h1>

                        <ul className={styles.metaList}>
                            <li>
                                <span className={styles.metaLabel}>○ WORK</span>
                                <span className={styles.metaValue}>{portfolio.workType}</span>
                            </li>
                            <li>
                                <span className={styles.metaLabel}>○ 클라이언트</span>
                                <span className={styles.metaValue}>{portfolio.client}</span>
                            </li>
                            <li>
                                <span className={styles.metaLabel}>○ 제작 시기</span>
                                <span className={styles.metaValue}>{portfolio.date.replace('-', '. ')}</span>
                            </li>
                            <li>
                                <span className={styles.metaLabel}>○ 디자이너</span>
                                <span className={styles.metaValue}>{portfolio.designer}</span>
                            </li>
                        </ul>

                        <p className={styles.summary}>{portfolio.description}</p>

                        {portfolio.category === 'namecard' ? (
                            <>
                                <a href={siteInfo.kakao} target="_blank" rel="noopener noreferrer" className={styles.consultationLink}>
                                    구매전 견적&일정 확인 필수 <span className={styles.consultationHighlight}>[견적 & 일정 실시간 상담하기]</span>
                                </a>

                                <div className={styles.processSectionNamecard}>
                                    <h3 className={styles.processTitleNamecard}>※제작 STEP</h3>
                                    <StepList steps={NAMECARD_STEPS} />
                                </div>

                                <div className={styles.optionSection}>
                                    <h4 className={styles.optionTitle}>디자인 품목 - 명함 디자인&인쇄</h4>
                                    <div className={styles.optionButtonGroup}>
                                        <button className={`${styles.optionButton} ${styles.active}`}>명함 디자인&인쇄</button>
                                    </div>
                                </div>

                                <div className={styles.optionSection}>
                                    <h4 className={styles.optionTitle}>용지 TYPE - 기본 30,000원</h4>
                                    <div className={styles.optionButtonGroup}>
                                        {paperOptions.map(opt => (
                                            <button 
                                                key={opt.id} 
                                                className={styles.optionButton}
                                                onClick={() => handleAddOption(opt)}
                                            >
                                                {opt.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {selectedOptions.length > 0 && (
                                    <div className={styles.cartList}>
                                        {selectedOptions.map(opt => (
                                            <div key={opt.id} className={styles.cartItem}>
                                                <div className={styles.cartItemInfo}>
                                                    <p className={styles.cartItemTitle}>명함 디자인&인쇄/{opt.name}</p>
                                                    <p className={styles.cartItemPrice}>{(opt.price * opt.quantity).toLocaleString()}원</p>
                                                </div>
                                                <div className={styles.cartItemControls}>
                                                    <div className={styles.quantityControl}>
                                                        <button className={styles.quantityBtn} onClick={() => handleUpdateQuantity(opt.id, -1)}>−</button>
                                                        <div className={styles.quantityValue}>{opt.quantity}</div>
                                                        <button className={styles.quantityBtn} onClick={() => handleUpdateQuantity(opt.id, 1)}>+</button>
                                                    </div>
                                                    <button className={styles.removeBtn} onClick={() => handleRemoveOption(opt.id)}>✕</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className={styles.totalSection}>
                                    <span className={styles.totalLabel}>총 상품금액</span>
                                    <span className={styles.totalPrice}>{totalPrice.toLocaleString()}원</span>
                                </div>

                                <div className={styles.actionButtonsNamecard}>
                                    {orderButton(styles.orderButtonNamecard)}
                                </div>
                            </>
                        ) : (
                            <>
                                <div className={styles.processSection}>
                                    <h3 className={styles.processTitle}>제작 STEP</h3>
                                    <StepList steps={PROCESS_STEPS} />
                                </div>

                                <div className={styles.actionButtons}>
                                    {orderButton(styles.orderButton)}
                                </div>
                            </>
                        )}

                        <p className={styles.orderNote} role="status">
                            {orderHint ?? '버튼을 누르면 이 작업명이 담긴 문의 문장이 복사되고 카카오톡 채널이 열립니다.'}
                        </p>
                        {orderFallback && <div className={styles.orderFallback}>{orderFallback}</div>}
                    </div>
                </div>

                {/* 상세 탭 */}
                <div className={styles.detailTabs}>
                    <button
                        className={`${styles.tabButton} ${activeTab === 'info' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('info')}
                    >
                        디자인 정보
                    </button>
                    <button
                        className={`${styles.tabButton} ${activeTab === 'guide' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('guide')}
                    >
                        제작 안내
                    </button>
                    <button
                        className={`${styles.tabButton} ${activeTab === 'chat' ? styles.activeTab : ''}`}
                        onClick={() => setActiveTab('chat')}
                    >
                        카카오톡 상담 <span className={styles.thunder}>⚡</span>
                    </button>
                </div>

                {/* 탭 콘텐츠 */}
                <div className={styles.tabContent}>
                    {activeTab === 'info' && (
                        <div className={styles.infoContent}>
                            <h3>디자인 소개</h3>
                            <p>{portfolio.description}</p>
                            <div className={styles.detailImageWrapper}>
                                <img
                                    src={encodeURI(portfolio.detailImage || portfolio.images[0])}
                                    alt={`${imageAlt} 상세 이미지`}
                                    className={styles.detailImage}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </div>
                    )}
                    {activeTab === 'guide' && (
                        <div className={styles.guideContent}>
                            <h3>제작 안내</h3>
                            {/* <p>명함 제작 과정을 안내해드립니다.</p>
                            <ol>
                                {portfolio.processSteps.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ol> */}
                            {portfolio.guideImage && (
                                <div className={styles.detailImageWrapper} style={{ marginTop: '2rem' }}>
                                    <img
                                        src={encodeURI(portfolio.guideImage)}
                                        alt={`${portfolio.workType} 제작 안내`}
                                        className={styles.detailImage}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                            )}
                        </div>
                    )}
                    {activeTab === 'chat' && (
                        <div className={styles.chatContent}>
                            <h3>카카오톡 상담</h3>
                            <p>카카오톡으로 편하게 문의해주세요!</p>
                            <a
                                href={siteInfo.kakao}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.kakaoButton}
                            >
                                💬 카카오톡 상담하기
                            </a>
                        </div>
                    )}
                </div>

                {/* 관련 포트폴리오 */}
                {relatedItems.length > 0 && (
                <section className={styles.relatedSection}>
                    <h2 className={styles.relatedTitle}>같은 분야의 다른 작업</h2>
                    <div className={styles.relatedGrid}>
                        {relatedItems.map((item) => (
                            <Link key={item.id} href={`/portfolio/${item.id}`} className={styles.relatedCard}>
                                <span className={styles.relatedFrame}>
                                    <ThumbImage fit src={item.thumbnail} alt={`${item.title} - ${item.workType}`} className={styles.relatedImage} />
                                </span>
                                <p className={styles.relatedCardTitle}>{item.title}</p>
                                <p className={styles.relatedCardMeta}>{item.client}</p>
                            </Link>
                        ))}
                    </div>
                </section>
                )}

                {/* 하단 네비게이션 */}
                <div className={styles.bottomNav}>
                    <Link href="/portfolio" className={styles.listButton}>목록으로</Link>
                </div>
            </div>
            {zoomed && (
                <Lightbox images={portfolio.images} index={currentImageIndex} alt={portfolio.title} onClose={closeZoom} onMove={moveImage} />
            )}
        </Layout>
    );
}
