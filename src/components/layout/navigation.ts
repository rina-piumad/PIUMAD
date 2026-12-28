// 상단 메뉴와 푸터 메뉴 (리뉴얼 기획서 4장)
// 목업은 메인 안 구역으로만 이동하지만, 이미 있는 /portfolio·/about 페이지로 연결한다.

import { siteInfo } from '@/data/siteInfo';

export interface NavItem {
    label: string;
    href: string;
    /** 외부 사이트: 새 창으로 연다 */
    external?: boolean;
}

export const mainNavigation: NavItem[] = [
    { label: '포트폴리오', href: '/portfolio' },
    { label: '서비스', href: '/#service' },
    { label: '작업 과정', href: '/#process' },
    { label: 'STORE', href: siteInfo.store, external: true },
    { label: '소개', href: '/about' },
];

// 인쇄가이드는 상단 메뉴에서 빠지므로 푸터에서 연결한다
export const footerNavigation: NavItem[] = [
    ...mainNavigation,
    { label: '자주 묻는 질문', href: '/#faq' },
    { label: '인쇄가이드', href: '/print-guide' },
];
