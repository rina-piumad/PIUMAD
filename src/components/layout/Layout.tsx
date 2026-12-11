// Layout Components - Layout
// 모든 페이지 공통: 헤더, 본문, 푸터, 카톡·맨 위로 버튼, 모바일 하단 바 (리뉴얼 기획서 5장 11번)

import Header from './Header';
import Footer from './Footer';
import styles from './Layout.module.css';
import { FloatingMenu, ScrollToTop } from '@/components/common';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className={styles.layout}>
            <Header />
            <main className={styles.main}>{children}</main>
            <Footer />
            <FloatingMenu />
            <ScrollToTop />
        </div>
    );
}
