// Layout Components - Footer
// 한 단 푸터: 사업자 정보, 접어 둔 입금 계좌, 메뉴 (리뉴얼 기획서 5장 10번)

import Link from 'next/link';
import styles from './Footer.module.css';
import { siteInfo } from '@/data/siteInfo';
import { footerNavigation } from './navigation';

export default function Footer() {
    const { businessInfo: b, bankInfo: bank } = siteInfo;

    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div>
                    <Link href="/" className={styles.brand}>
                        <img src="/image/pium-logo-white.png" alt="" width={51} height={44} />
                        <span>
                            피움디자인
                            <small>PIUM DESIGN</small>
                        </span>
                    </Link>
                    <p>
                        상호 {b.company} · 대표 {b.ceo} · 사업자등록번호 {b.businessNumber} · 통신판매업신고 {b.telecom}
                        <br />
                        {b.address} · <a href={`tel:${siteInfo.phone}`}>{siteInfo.phone}</a> ·{' '}
                        <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
                        <br />
                        상담 {siteInfo.hours}
                    </p>
                    <details className={styles.bank}>
                        <summary>입금 계좌 안내</summary>
                        <p>
                            {bank.bank} {bank.account} (예금주 {bank.holder})
                        </p>
                    </details>
                    <div className={styles.cert}>
                        <img src="/image/women-enterprise.svg" alt="여성기업 확인 기업" width={94} height={30} />
                    </div>
                    <p className={styles.copyright}>© PIUM Design. All rights reserved.</p>
                </div>

                <nav aria-label="푸터 메뉴" className={styles.nav}>
                    {footerNavigation.map((item) => (
                        <Link key={item.href} href={item.href}>
                            {item.label}
                        </Link>
                    ))}
                    <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer">
                        Instagram
                    </a>
                </nav>
            </div>
        </footer>
    );
}
