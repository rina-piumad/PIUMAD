// 취급 품목이 가로로 흐르는 띠. 움직임 줄이기 설정이면 멈추고 한 벌만 보인다.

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
                {/* 끊김 없이 흐르도록 같은 목록을 한 번 더 */}
                {NAMES.map((n) => (
                    <span key={`${n}-2`} aria-hidden="true">
                        {n}
                    </span>
                ))}
            </div>
        </div>
    );
}
