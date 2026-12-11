// 30초 간편 문의: 품목·요청 내용을 문장으로 만들어 복사하고 카카오톡을 연다 (기획서 9장 A 방식)
// - 버튼 자체가 카톡 링크라서, 누르는 순간 복사를 같이 시작한다 (아이폰 사파리 새 창 차단 회피).
// - 복사가 안 되는 환경(http 내부 주소 등)에서는 문장을 화면에 펼쳐 길게 눌러 복사하게 한다.

'use client';

import { useState } from 'react';
import { siteInfo } from '@/data/siteInfo';
import { KakaoIcon } from '@/components/common/icons';
import styles from './home.module.css';

const ITEMS = ['로고', '간판', '명함', '리플렛·전단', '책자', '현수막', '기타'];
const DEFAULT_HINT = '선택한 내용이 복사되어 채팅방에 바로 붙여넣을 수 있습니다';

export default function QuickInquiry() {
    const [picked, setPicked] = useState<string[]>([]);
    const [memo, setMemo] = useState('');
    const [hint, setHint] = useState(DEFAULT_HINT);
    const [fallback, setFallback] = useState<string | null>(null);

    const toggle = (item: string) =>
        setPicked((prev) => (prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]));

    const buildMessage = () => {
        const parts = ['[견적 문의]'];
        if (picked.length) parts.push(`품목: ${picked.join(', ')}`);
        if (memo.trim()) parts.push(`내용: ${memo.trim()}`);
        return parts.join(' / ').replace('] / ', '] ');
    };

    const handleClick = () => {
        const msg = buildMessage();
        const showFallback = () => {
            setFallback(msg);
            setHint('자동 복사가 되지 않았습니다. 아래 문장을 길게 눌러 복사해 채팅방에 붙여넣어 주세요.');
        };
        if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(msg).then(() => {
                setFallback(null);
                setHint('문의 내용이 복사되었습니다. 채팅방에 붙여넣어 주세요.');
                window.setTimeout(() => setHint(DEFAULT_HINT), 3000);
            }, showFallback);
        } else {
            showFallback();
        }
    };

    return (
        <form className={styles.quick} onSubmit={(e) => e.preventDefault()}>
            <h3>30초 간편 문의</h3>
            <p className={styles.quickNote}>개인정보 입력 없이 카카오톡 채널로 연결됩니다.</p>

            <span className={styles.quickLabel} id="quick-items">
                필요한 품목 (복수 선택)
            </span>
            <div className={styles.chips} role="group" aria-labelledby="quick-items">
                {ITEMS.map((item) => (
                    <button
                        key={item}
                        type="button"
                        className={styles.chip}
                        aria-pressed={picked.includes(item)}
                        onClick={() => toggle(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <label className={styles.quickLabel} htmlFor="quick-memo">
                간단한 요청 내용
            </label>
            <textarea
                id="quick-memo"
                placeholder="예) 김밥집 오픈 예정, 간판과 명함이 필요해요"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
            />

            <a
                className={`${styles.btn} ${styles.kakaoBtn}`}
                href={siteInfo.kakao}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClick}
            >
                <KakaoIcon />
                카카오톡으로 문의 보내기
            </a>
            <div className={styles.hint} role="status">
                {hint}
            </div>
            {fallback && <div className={styles.fallback}>{fallback}</div>}
        </form>
    );
}
