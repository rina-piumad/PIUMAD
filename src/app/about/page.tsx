// About Page
// 소개 페이지: 메인 소개 → 서비스 분야 → 작업 방식 → 제작 과정 → 문의
// 사진은 포트폴리오에 있는 실제 작업만 쓴다.

import Link from 'next/link';
import { Layout } from '@/components/layout';
import ThumbImage from '@/components/ui/ThumbImage';
import { siteInfo } from '@/data/siteInfo';
import styles from './page.module.css';

const services = [
    {
        title: '브랜드 디자인',
        items: ['로고', '명함', '봉투', '스티커'],
        image: '/portfolio/LOGO/로고작업모음.jpg',
        alt: '미앤미, 라움뮤직, 하이얀코리아, 코스모스인셀덤 로고',
    },
    {
        title: '홍보·편집 디자인',
        items: ['리플렛', '브로슈어', '포스터', '카탈로그', '책자'],
        image: '/portfolio/리플렛/봉담읍둘레길 스토리 발굴/봉담읍둘레길 스토리 발굴.jpg',
        alt: '봉담읍둘레길 스토리 발굴 리플렛',
    },
    {
        title: '행사·매장 홍보물',
        items: ['현수막', '배너', '안내판', '간판 디자인'],
        image: '/portfolio/인스타작업/제4회-봉담읍-주민총회-가로등배너.jpg',
        alt: '제4회 봉담읍 주민총회 가로등배너',
    },
    {
        title: '패키지 디자인',
        items: ['제품 박스', '라벨', '슬리브', '쇼핑백'],
        image: '/portfolio/패키지/산양유 초유 단백질/산양유초유.jpg',
        alt: '산양유 초유 단백질 패키지',
    },
    {
        title: '디지털 디자인',
        items: ['카드뉴스', 'SNS 홍보 이미지', '온라인 배너'],
        image: '/portfolio/카드뉴스/청담미한의원/청담미한의원.jpg',
        alt: '청담미한의원 카드뉴스',
    },
];

const steps = [
    {
        title: '상담 및 견적',
        text: '제작 목적과 품목, 사이즈, 수량, 희망 일정을 확인하고 작업 범위와 견적을 안내합니다.',
    },
    {
        title: '자료 확인 및 디자인',
        text: '보내주신 문구와 사진, 로고를 확인하고 내용과 용도에 맞춰 시안을 제작합니다.',
    },
    {
        title: '수정 및 최종 확인',
        text: '의견을 반영해 디자인을 다듬고, 인쇄 전 문구와 연락처, 규격 등을 함께 확인합니다.',
    },
    {
        title: '제작 및 전달',
        text: '확정된 시안으로 인쇄를 진행하고 완성된 제작물을 전달합니다.',
        note: '디자인 파일의 제공 범위는 상담 시 안내합니다.',
    },
];

export default function AboutPage() {
    const { womenEnterprise } = siteInfo;

    return (
        <Layout>
            <div className={styles.page}>
                {/* 1. 메인 소개 */}
                <section className={styles.hero}>
                    <div className={`${styles.wrap} ${styles.heroGrid}`}>
                        <div>
                            <p className={styles.brand}>피움디자인</p>
                            <h1 className={styles.h1}>
                                생각을 디자인으로,
                                <br />
                                디자인을 인쇄물로.
                            </h1>
                            <p className={styles.heroLead}>
                                ‘꽃을 피우다’에서 시작한 피움디자인은 고객의 생각과 이야기가 알맞은 모습으로 피어날 수 있도록
                                함께합니다.
                            </p>
                            <p className={styles.heroText}>
                                브랜드의 첫인상을 만드는 로고와 명함부터 행사를 알리는 홍보물, 제품의 가치를 담는 패키지까지.
                                사용 목적과 전달할 내용을 살펴 디자인하고, 인쇄 제작과 납품까지 꼼꼼하게 챙깁니다.
                            </p>
                        </div>
                        <div className={styles.heroImages}>
                            <ThumbImage
                                eager
                                className={styles.heroMain}
                                src="/portfolio/리플렛/포슬린아트전2026/포슬린아트전2026.jpg"
                                alt="마틸다포슬린 회원전 2026 리플렛"
                            />
                            <ThumbImage
                                eager
                                src="/portfolio/인스타작업/미미아이래쉬-스킨-명함.jpg"
                                alt="미미아이래쉬&스킨 명함"
                            />
                            <ThumbImage
                                eager
                                src="/portfolio/패키지/젖산마그네슘/젖산마그네슘.jpg"
                                alt="천상비기 젖산마그네슘 패키지"
                            />
                        </div>
                    </div>
                </section>

                {/* 2. 서비스 분야 */}
                <section className={styles.section}>
                    <div className={styles.wrap}>
                        <h2 className={styles.h2}>피움디자인이 하는 일</h2>
                        <ul className={styles.services}>
                            {services.map((s) => (
                                <li key={s.title} className={styles.service}>
                                    <ThumbImage src={s.image} alt={s.alt} />
                                    <div className={styles.serviceBody}>
                                        <h3>{s.title}</h3>
                                        <p>
                                            {s.items.map((item, i) => (
                                                <span key={item}>
                                                    {item}
                                                    {i < s.items.length - 1 && ','}{' '}
                                                </span>
                                            ))}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* 3. 작업 방식 */}
                <section className={`${styles.section} ${styles.cream}`}>
                    <div className={styles.wrap}>
                        <div className={styles.approach}>
                            <ThumbImage
                                className={styles.approachImage}
                                src="/portfolio/카탈로그/청년1939소책자/청년1939소책자.jpg"
                                alt="청년정책발굴단 성과공유회 소책자"
                            />
                            <div>
                                <h2 className={styles.h2}>
                                    보기 좋은 디자인에,
                                    <br />
                                    쓰임을 더합니다.
                                </h2>
                                <ul className={styles.points}>
                                    <li>전달할 정보가 잘 읽히는 구성,</li>
                                    <li>브랜드와 행사에 어울리는 색감,</li>
                                    <li>실제 제작에 맞는 규격과 마감까지 함께 고민합니다.</li>
                                </ul>
                                <p className={styles.text}>
                                    디자인은 직접 작업하고, 인쇄는 품목에 맞는 전문 제작처와 협업합니다. 상담부터 시안 수정, 제작
                                    확인과 납품까지 <strong>한 담당자가 이어서 진행합니다.</strong>
                                </p>
                            </div>
                        </div>

                        {/* 여성기업 확인 */}
                        <div className={styles.cert}>
                            <img src="/image/women-enterprise.svg" alt="여성기업 마크" width={155} height={50} />
                            <div>
                                <p className={styles.certText}>피움디자인은 여성기업 확인을 받은 기업입니다.</p>
                                <p className={styles.certPeriod}>
                                    확인서 유효기간 {womenEnterprise.validFrom} ~ {womenEnterprise.validTo}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. 제작 과정 */}
                <section className={styles.section}>
                    <div className={styles.wrap}>
                        <h2 className={styles.h2}>작업은 이렇게 진행됩니다.</h2>
                        <ol className={styles.steps}>
                            {steps.map((s, i) => (
                                <li key={s.title} className={styles.step}>
                                    <span className={styles.stepNo}>{String(i + 1).padStart(2, '0')}</span>
                                    <div>
                                        <h3>{s.title}</h3>
                                        <p>{s.text}</p>
                                        {s.note && <p className={styles.stepNote}>{s.note}</p>}
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* 5. 문의 */}
                <section className={styles.contact}>
                    <div className={styles.wrap}>
                        <h2 className={styles.h2}>
                            아직 구체적인 계획이 <span className={styles.keep}>없어도 괜찮습니다.</span>
                        </h2>
                        <p>
                            무엇을 만들어야 할지, 어떤 크기와 형태가 좋을지 고민된다면 사용 목적부터 알려주세요.
                        </p>
                        <p>작은 아이디어가 필요한 인쇄물로 완성될 때까지, 피움디자인이 함께하겠습니다.</p>
                        <div className={styles.buttons}>
                            <Link href="/portfolio" className={styles.btnGhost}>
                                포트폴리오 보기
                            </Link>
                            <a href={siteInfo.kakao} className={styles.btnKakao} target="_blank" rel="noopener noreferrer">
                                카카오톡 제작 문의
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    );
}
