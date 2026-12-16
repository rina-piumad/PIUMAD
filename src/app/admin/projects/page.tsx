// 관리: 작업별 디자인 설명. 비워 두면 기본 문장이 나온다.

import { allPortfolioItems, categoryGroups, defaultDescription, getCategory } from '@/data/portfolioData';
import { isContentStoreConfigured, readContentFresh } from '@/lib/content/store';
import { thumbSrc } from '@/components/ui/thumbSrc';
import { saveDescription } from '../actions';
import { adminGate, GateScreen, Saved, Shell, StoreMissing } from '../ui';
import styles from '../page.module.css';

export default async function AdminProjectsPage({ searchParams }: { searchParams: Promise<{ e?: string; saved?: string }> }) {
    const { e, saved } = await searchParams;
    const gate = await adminGate();
    if (gate !== 'ok') return <GateScreen gate={gate} active="/admin/projects" error={e} />;

    const configured = isContentStoreConfigured();
    const desc = configured ? (await readContentFresh().catch(() => null))?.desc ?? {} : {};
    const latest = [...allPortfolioItems].sort((a, b) => b.date.localeCompare(a.date) || parseInt(b.id) - parseInt(a.id));
    const savedItem = saved ? allPortfolioItems.find(p => p.id === saved) : undefined;

    return (
        <Shell active="/admin/projects">
            <p className={styles.lead}>
                포트폴리오 상세 페이지의 &lsquo;디자인 소개&rsquo; 문장입니다. 비워 두고 저장하면 기본 문장(회색 글씨)이 나옵니다. 저장하면 사이트에 바로 반영됩니다.
            </p>
            {!configured && <StoreMissing />}
            <Saved show={!!savedItem}>&lsquo;{savedItem?.title}&rsquo; 설명을 저장했습니다.</Saved>

            {categoryGroups.map(g => {
                const items = latest.filter(p => getCategory(p.category)?.group === g.id);
                const written = items.filter(p => desc[p.id]).length;
                return (
                    <details key={g.id} className={styles.group} open={!!savedItem && getCategory(savedItem.category)?.group === g.id}>
                        <summary>
                            {g.label} · {items.length}건 <span className={styles.badge}>설명 작성 {written}건</span>
                        </summary>
                        <div>
                            {items.map(p => (
                                <form key={p.id} id={`p${p.id}`} action={saveDescription} className={styles.item}>
                                    <img src={encodeURI(thumbSrc(p.thumbnail))} alt="" loading="lazy" />
                                    <div>
                                        <p className={styles.itemTitle}>
                                            {p.title}
                                            {desc[p.id] && <span className={styles.badge}>직접 작성</span>}
                                        </p>
                                        <p className={styles.itemMeta}>
                                            {getCategory(p.category)?.label} · {p.client} · {p.date.replace('-', '. ')} ·{' '}
                                            <a href={`/portfolio/${p.id}`} target="_blank" rel="noopener noreferrer">
                                                상세 보기
                                            </a>
                                        </p>
                                        <input type="hidden" name="id" value={p.id} />
                                        <textarea
                                            name="description"
                                            className={styles.textarea}
                                            defaultValue={desc[p.id] ?? ''}
                                            placeholder={defaultDescription(p)}
                                            maxLength={2000}
                                            aria-label={`${p.title} 디자인 설명`}
                                        />
                                        <div className={styles.row} style={{ marginTop: 8 }}>
                                            <button type="submit" className={styles.btn} disabled={!configured}>
                                                저장
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            ))}
                        </div>
                    </details>
                );
            })}
        </Shell>
    );
}
