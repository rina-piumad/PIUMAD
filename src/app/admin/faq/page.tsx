// 관리: 메인 FAQ (질문·답변 추가, 삭제, 순서 변경)

import { DEFAULT_FAQ } from '@/lib/content/defaults';
import { isContentStoreConfigured, readContentFresh } from '@/lib/content/store';
import { resetFaq } from '../actions';
import { adminGate, GateScreen, Saved, Shell, StoreMissing } from '../ui';
import FaqEditor from './FaqEditor';
import styles from '../page.module.css';

export default async function AdminFaqPage({ searchParams }: { searchParams: Promise<{ e?: string; saved?: string }> }) {
    const { e, saved } = await searchParams;
    const gate = await adminGate();
    if (gate !== 'ok') return <GateScreen gate={gate} active="/admin/faq" error={e} />;

    const configured = isContentStoreConfigured();
    const content = configured ? await readContentFresh().catch(() => null) : null;
    const faq = content?.faq ?? DEFAULT_FAQ;

    return (
        <Shell active="/admin/faq">
            <p className={styles.lead}>메인 페이지 견적 문의 바로 위에 나오는 자주 묻는 질문입니다. 질문과 답변을 모두 채운 항목만 저장됩니다.</p>
            {!configured && <StoreMissing />}
            <Saved show={saved === '1'}>FAQ를 저장했습니다.</Saved>
            <Saved show={saved === 'reset'}>FAQ를 기본 내용으로 되돌렸습니다.</Saved>
            <section className={styles.panel}>
                <FaqEditor initial={faq} disabled={!configured} />
            </section>
            {content?.faqSaved && (
                <form action={resetFaq}>
                    <button type="submit" className={styles.btnGhost}>
                        기본 FAQ로 되돌리기
                    </button>
                </form>
            )}
        </Shell>
    );
}
