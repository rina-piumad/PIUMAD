// 취급 품목 띠. 가운데 정렬로 한 줄에 보여 주고, 좁은 화면에서는 여러 줄로 줄바꿈한다.

import styles from './home.module.css';

const NAMES = ['로고 디자인', '간판 · 네온사인', '명함', '리플렛', '전단지 · 포스터', '카탈로그 · 책자', '카드뉴스 · SNS', '현수막', '상패', '패키지', '홍보 물품'];

export default function Marquee() {
    return (
        <div className={styles.marquee}>
            <p className="sr-only">취급 품목: {NAMES.join(', ')}</p>
            <div className={styles.marqueeTrack} aria-hidden="true">
                {NAMES.map((n) => (
                    <span key={n}>{n}</span>
                ))}
            </div>
        </div>
    );
}
