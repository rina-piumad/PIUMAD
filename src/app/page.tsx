// 메인 페이지 (리뉴얼 기획서 5장)
// 무엇을 하는 곳인지 → 실제 작업 → 서비스 → 고객사 → 진행 방식 → FAQ → 문의 순서. 서버에서 바로 그린다.
// 고객사 로고·FAQ는 관리자에서 고친 내용(저장소)을 쓰고, 저장하면 이 페이지를 새로 만든다.

import { Layout } from '@/components/layout';
import Hero from '@/components/home/Hero';
import Marquee from '@/components/home/Marquee';
import WorkGrid from '@/components/home/WorkGrid';
import ServiceList from '@/components/home/ServiceList';
import ProcessSteps from '@/components/home/ProcessSteps';
import QuickInquiry from '@/components/home/QuickInquiry';
import Clients from '@/components/home/Clients';
import Faq from '@/components/home/Faq';
import { getContent } from '@/lib/content/store';
import styles from '@/components/home/home.module.css';
import { siteInfo } from '@/data/siteInfo';

export default async function Home() {
    const { faq, clients } = await getContent();
    return (
        <Layout>
            <div className={styles.page}>
                <Hero />
                <Marquee />

                <section id="work" className={styles.block}>
                    <div className={styles.wrap}>
                        <WorkGrid />
                    </div>
                </section>

                <section id="service" className={`${styles.block} ${styles.svc}`}>
                    <ServiceList />
                </section>

                <Clients clients={clients} />

                <section id="process" className={styles.block}>
                    <ProcessSteps />
                </section>

                <section id="faq" className={`${styles.block} ${styles.svc}`}>
                    <Faq items={faq} />
                </section>

                <section id="contact" className={`${styles.block} ${styles.contact}`}>
                    <div className={`${styles.wrap} ${styles.contactGrid}`}>
                        <div>
                            <span className={styles.eyebrow}>Contact</span>
                            <h2 className={styles.h2}>
                                어떤 디자인이
                                <br />
                                필요하신가요?
                            </h2>
                            <p className={styles.lead}>쓰시던 명함·전단지 사진을 보내 주세요. 카카오톡 채널에서 무료로 봐 드리고 견적까지 안내해 드립니다.</p>
                            <dl>
                                <dt>전화</dt>
                                <dd>
                                    <a href={`tel:${siteInfo.phone}`}>{siteInfo.phone}</a>
                                </dd>
                                <dt>이메일</dt>
                                <dd>
                                    <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a>
                                </dd>
                                <dt>인스타그램</dt>
                                <dd>
                                    <a href={siteInfo.instagram} target="_blank" rel="noopener noreferrer">
                                        {siteInfo.instagramHandle}
                                    </a>
                                </dd>
                                <dt>운영</dt>
                                <dd>{siteInfo.hours}</dd>
                            </dl>
                        </div>
                        <QuickInquiry />
                    </div>
                </section>
            </div>
        </Layout>
    );
}
