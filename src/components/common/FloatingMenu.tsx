// Common Components - FloatingMenu
// 데스크톱: 오른쪽 아래 카톡 상담 버튼. 모바일(640px 이하): 하단 바(전화 + 카톡).
// 모든 페이지에서 Layout이 불러온다.

import styles from './FloatingMenu.module.css';
import { siteInfo } from '@/data/siteInfo';
import { KakaoIcon, PhoneIcon } from './icons';

export default function FloatingMenu() {
    return (
        <>
            <a className={styles.fab} href={siteInfo.kakao} target="_blank" rel="noopener noreferrer">
                <KakaoIcon />
                카톡 상담
            </a>
            <div className={styles.mobileBar}>
                <a className={styles.tel} href={`tel:${siteInfo.phone}`}>
                    <PhoneIcon />
                    전화
                </a>
                <a className={styles.kakao} href={siteInfo.kakao} target="_blank" rel="noopener noreferrer">
                    <KakaoIcon />
                    카카오톡으로 견적 문의
                </a>
            </div>
        </>
    );
}
