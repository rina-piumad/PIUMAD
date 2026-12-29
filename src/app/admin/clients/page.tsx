// 관리: 함께한 고객사 로고 (등록, 이름 수정, 삭제, 순서 변경)

import { isContentStoreConfigured, readContentFresh } from '@/lib/content/store';
import { deleteClientLogo, moveClientLogo, renameClientLogo } from '../actions';
import { adminGate, GateScreen, Notice, Saved, Shell, StoreMissing } from '../ui';
import LogoUploader from './LogoUploader';
import styles from '../page.module.css';

const SAVED: Record<string, string> = {
    add: '로고를 등록했습니다.',
    delete: '로고를 삭제했습니다.',
    move: '순서를 바꿨습니다.',
    rename: '이름을 바꿨습니다.',
};
const ERRORS: Record<string, string> = {
    logo: '이미지를 처리하지 못했습니다. PNG·JPG 로고 파일을 다시 골라 주세요.',
    many: '로고는 60개까지 등록할 수 있습니다.',
};

export default async function AdminClientsPage({ searchParams }: { searchParams: Promise<{ e?: string; saved?: string }> }) {
    const { e, saved } = await searchParams;
    const gate = await adminGate();
    if (gate !== 'ok') return <GateScreen gate={gate} active="/admin/clients" error={e} />;

    const configured = isContentStoreConfigured();
    const clients = configured ? (await readContentFresh().catch(() => null))?.clients ?? [] : [];

    return (
        <Shell active="/admin/clients">
            <p className={styles.lead}>
                메인 페이지 서비스 아래 &lsquo;함께한 기관·업체&rsquo;에 기본 로고 뒤로 이어서 이름과 함께 나옵니다. 흰 배경은 자동으로 지우니, 배경이 흰색이거나 투명한 로고 파일을 올려 주세요. 기본 로고와 기관 이름은 코드(src/data/clients.ts)에 있어 여기에는 보이지 않습니다.
            </p>
            {!configured && <StoreMissing />}
            <Saved show={!!saved && !!SAVED[saved]}>{saved ? SAVED[saved] : ''}</Saved>
            {e && ERRORS[e] && (
                <Notice title="등록하지 못했습니다">
                    <p>{ERRORS[e]}</p>
                </Notice>
            )}

            <section className={styles.panel}>
                <h2>새 로고 등록</h2>
                <LogoUploader disabled={!configured} />
            </section>

            <section className={styles.panel}>
                <h2>등록된 로고 {clients.length}개 (위에서부터 사이트에 나오는 순서)</h2>
                {clients.length === 0 ? (
                    <p className={styles.empty}>아직 등록된 로고가 없습니다.</p>
                ) : (
                    <ul className={styles.logoGrid}>
                        {clients.map((c, i) => (
                            <li key={c.id}>
                                <img className={styles.logoPreview} src={`/client-logo/${c.id}?v=${c.v}`} alt={c.name} />
                                <form action={renameClientLogo} className={styles.row}>
                                    <input type="hidden" name="id" value={c.id} />
                                    <input name="name" defaultValue={c.name} maxLength={60} aria-label="고객사 이름" className={styles.textarea} style={{ minHeight: 0, width: 'auto', flex: 1 }} />
                                    <button type="submit" className={styles.btnGhost}>
                                        이름 저장
                                    </button>
                                </form>
                                <div className={styles.row}>
                                    <form action={moveClientLogo}>
                                        <input type="hidden" name="id" value={c.id} />
                                        <input type="hidden" name="dir" value="up" />
                                        <button type="submit" className={styles.btnGhost} disabled={i === 0} aria-label={`${c.name} 위로`}>
                                            ↑
                                        </button>
                                    </form>
                                    <form action={moveClientLogo}>
                                        <input type="hidden" name="id" value={c.id} />
                                        <input type="hidden" name="dir" value="down" />
                                        <button type="submit" className={styles.btnGhost} disabled={i === clients.length - 1} aria-label={`${c.name} 아래로`}>
                                            ↓
                                        </button>
                                    </form>
                                    <form action={deleteClientLogo}>
                                        <input type="hidden" name="id" value={c.id} />
                                        <button type="submit" className={styles.btnDanger}>
                                            삭제
                                        </button>
                                    </form>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </Shell>
    );
}
