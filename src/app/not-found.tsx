// 404 페이지 - 존재하지 않는 주소로 들어왔을 때 표시

import type { Metadata } from 'next';
import Link from 'next/link';
import { Layout } from '@/components/layout';
import { siteInfo } from '@/data/siteInfo';
import styles from './not-found.module.css';

export const metadata: Metadata = {
    title: '페이지를 찾을 수 없습니다',
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <Layout>
            <div className={styles.container}>
                <p className={styles.code}>404</p>
                <h1 className={styles.title}>페이지를 찾을 수 없습니다</h1>
                <p className={styles.desc}>
                    주소가 잘못되었거나 삭제된 페이지입니다.<br />
                    아래 버튼으로 이동하시거나 카카오톡으로 문의해 주세요.
                </p>
                <div className={styles.buttons}>
                    <Link href="/" className={styles.primary}>홈으로</Link>
                    <Link href="/portfolio" className={styles.secondary}>포트폴리오 보기</Link>
                    <a href={siteInfo.kakao} className={styles.kakao} target="_blank" rel="noopener noreferrer">
                        카카오톡 상담
                    </a>
                </div>
            </div>
        </Layout>
    );
}
