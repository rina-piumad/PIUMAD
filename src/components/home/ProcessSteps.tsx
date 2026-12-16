// 작업 과정 네 단계 + 일하는 방식 문구 (소개 페이지 내용과 같게)
// 함께한 고객사는 별도 구역(Clients)에서 관리자 등록 로고로 보여 준다.

import Link from 'next/link';
import styles from './home.module.css';

export default function ProcessSteps() {
    return (
        <div className={styles.wrap}>
            <div className={styles.secHead}>
                <div>
                    <span className={styles.eyebrow}>Process</span>
                    <h2 className={styles.h2}>상담부터 납품까지, 네 단계</h2>
                </div>
                <p className={styles.lead}>시안 수정은 확정하실 때까지 횟수 제한 없이 진행합니다.</p>
            </div>

            <ol className={styles.steps}>
                <li className={styles.step}>
                    <span className={styles.stepNo}>01</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 5h16v11H9l-5 4z" />
                    </svg>
                    <h3>상담 · 견적</h3>
                    <p>
                        카카오톡, 전화·문자로 상담하고 <mark>정확한 견적</mark>을 안내합니다.
                    </p>
                </li>
                <li className={styles.step}>
                    <span className={styles.stepNo}>02</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 20l4-1L19 8l-3-3L5 16z" />
                        <path d="M14 7l3 3" />
                    </svg>
                    <h3>시안 제작</h3>
                    <p>
                        결제 후 <mark>1~2일 안에</mark> 첫 시안을 전달합니다.
                    </p>
                </li>
                <li className={styles.step}>
                    <span className={styles.stepNo}>03</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 12a8 8 0 0 1 14-5l2 2" />
                        <path d="M20 4v5h-5" />
                        <path d="M20 12a8 8 0 0 1-14 5l-2-2" />
                        <path d="M4 20v-5h5" />
                    </svg>
                    <h3>수정 · 확정</h3>
                    <p>
                        <mark>확정하실 때까지</mark> 횟수 제한 없이 수정합니다.
                    </p>
                </li>
                <li className={styles.step}>
                    <span className={styles.stepNo}>04</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 3l8 4v10l-8 4-8-4V7z" />
                        <path d="M4 7l8 4 8-4M12 11v10" />
                    </svg>
                    <h3>최종 납품</h3>
                    <p>확정 후 원본 파일을 전달하고, 인쇄·제작까지 이어집니다.</p>
                </li>
            </ol>

            <div className={styles.quote}>
                <p>
                    “꽃이 <em>피다</em>”에서 온 이름처럼,
                    <br />
                    고객의 일을 내 일처럼
                    <br />
                    정성스럽게 작업합니다.
                </p>
                <small>
                    피움디자인이 일하는 방식 · <Link href="/about">소개 더 보기</Link>
                </small>
            </div>
        </div>
    );
}
