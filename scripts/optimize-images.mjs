// 이미지 최적화 스크립트
//
//   npm run images          원본 정리 (PNG 사진 → JPG, 너무 큰 이미지 축소). 새 이미지를 넣은 뒤 한 번 실행.
//   npm run images -- --dry 무엇이 바뀔지 미리 보기만
//   npm run thumbs          목록/카드용 썸네일 생성 (dev/build 전에 자동 실행됨)
//
// 원본은 design-src/originals/ 에 백업됩니다 (git에는 올라가지 않음).

import fs from 'node:fs';
import path from 'node:path';


const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');
const SCAN_DIRS = ['portfolio', 'main-slides', 'about'];
const BACKUP = path.join(ROOT, 'design-src', 'originals');
const THUMBS = path.join(PUBLIC, '_thumbs');
const SRC_DIR = path.join(ROOT, 'src');

// ---- 기준값 ----
const MAX_LONG_SIDE = 3000; // 일반 이미지: 긴 변 최대 3000px
const TALL_RATIO = 2.5; // 세로/가로 비율이 이보다 크면 "긴 상세 이미지"
const TALL_MAX_WIDTH = 2400; // 긴 상세 이미지: 가로 최대 2400px (WebP/AVIF 한계 16383px 회피)
const PNG_TO_JPG_MIN_BYTES = 300 * 1024; // 이보다 큰 불투명 PNG는 JPG로 변환
const JPG_OPTIONS = { quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' }; // 글자가 번지지 않게 4:4:4
const THUMB_WIDTH = 800; // 카드 표시폭 ~400px × 레티나 2배
const THUMB_OPTIONS = { quality: 80 };

let sharp; // 아래 main()에서 불러옴 (설치 안 돼 있어도 빌드가 멈추지 않게)

const IMG_RE = /\.(jpe?g|png)$/i;

function walk(dir) {
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const p = path.join(dir, e.name);
        return e.isDirectory() ? walk(p) : [p];
    });
}

const rel = (p) => path.relative(PUBLIC, p).split(path.sep).join('/');
const mb = (n) => (n / 1024 / 1024).toFixed(2) + 'MB';

function sourceImages() {
    return SCAN_DIRS.flatMap((d) => walk(path.join(PUBLIC, d))).filter((p) => IMG_RE.test(p));
}

function backup(file) {
    const dest = path.join(BACKUP, path.relative(PUBLIC, file));
    if (fs.existsSync(dest)) return; // 처음 원본을 덮어쓰지 않음
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(file, dest);
}

function targetSize(w, h) {
    if (h / w > TALL_RATIO) return w > TALL_MAX_WIDTH ? { width: TALL_MAX_WIDTH } : null;
    if (Math.max(w, h) > MAX_LONG_SIDE) return w >= h ? { width: MAX_LONG_SIDE } : { height: MAX_LONG_SIDE };
    return null;
}

// src 안의 '/portfolio/.../a.png' 참조를 새 경로로 교체
function updateReferences(renames) {
    if (!renames.length) return;
    const files = walk(SRC_DIR).filter((p) => /\.(tsx?|css)$/.test(p));
    for (const f of files) {
        let text = fs.readFileSync(f, 'utf8');
        let changed = false;
        for (const [from, to] of renames) {
            for (const variant of new Set([from, from.normalize('NFC'), from.normalize('NFD')])) {
                if (text.includes(variant)) {
                    text = text.split(variant).join(to.normalize('NFC'));
                    changed = true;
                }
            }
        }
        if (changed) {
            fs.writeFileSync(f, text);
            console.log(`  참조 수정: ${path.relative(ROOT, f)}`);
        }
    }
}

async function optimize(dry) {
    let before = 0;
    let after = 0;
    for (const file of sourceImages()) {
        const size = fs.statSync(file).size;
        const img = sharp(file);
        const meta = await img.metadata();
        const stats = await img.stats();
        const isPng = /\.png$/i.test(file);
        const toJpg = isPng && stats.isOpaque && size > PNG_TO_JPG_MIN_BYTES;
        const resize = targetSize(meta.width, meta.height);
        if (!toJpg && !resize) continue;

        let pipeline = sharp(file).rotate();
        if (resize) pipeline = pipeline.resize({ ...resize, withoutEnlargement: true });
        const out = toJpg || !isPng ? pipeline.jpeg(JPG_OPTIONS) : pipeline.png({ compressionLevel: 9 });
        const buf = await out.toBuffer();
        if (!toJpg && buf.length >= size) continue; // 작아지지 않으면 그대로 둠

        const dest = toJpg ? file.replace(/\.png$/i, '.jpg') : file;
        if (toJpg && fs.existsSync(dest)) {
            console.warn(`  건너뜀 (같은 이름의 JPG가 이미 있음): ${rel(dest)}`);
            continue;
        }
        const what = [toJpg && 'PNG→JPG', resize && `축소 ${meta.width}x${meta.height}`].filter(Boolean).join(', ');
        console.log(`${dry ? '[미리보기] ' : ''}${rel(file)}: ${what}  ${mb(size)} → ${mb(buf.length)}`);
        before += size;
        after += buf.length;
        if (dry) continue;

        backup(file);
        fs.writeFileSync(dest, buf);
        if (toJpg) {
            fs.unlinkSync(file);
            updateReferences([['/' + rel(file), '/' + rel(dest)]]); // 중간에 멈춰도 참조가 깨지지 않게 바로 수정
        }
    }
    console.log(before ? `합계: ${mb(before)} → ${mb(after)}` : '최적화할 이미지가 없습니다.');
}

export function thumbPath(publicRel) {
    return path.join(THUMBS, publicRel + '.webp');
}

async function thumbs() {
    let made = 0;
    let failed = 0;
    for (const file of sourceImages()) {
        const out = thumbPath(rel(file));
        try {
            if (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(file).mtimeMs) continue;
            fs.mkdirSync(path.dirname(out), { recursive: true });
            await sharp(file)
                .rotate()
                .resize({ width: THUMB_WIDTH, height: THUMB_WIDTH * TALL_RATIO, fit: 'inside', withoutEnlargement: true })
                .webp(THUMB_OPTIONS)
                .toFile(out);
            made++;
        } catch (e) {
            failed++;
            console.warn(`  썸네일 실패 (원본으로 표시됨): ${rel(file)} - ${e.message}`);
        }
    }
    console.log(`썸네일: ${made}개 생성${failed ? `, ${failed}개 실패` : ''} (public/_thumbs)`);
}

function safeDecode(p) {
    try {
        return decodeURI(p);
    } catch {
        return p;
    }
}

// src 안에서 참조하는 이미지/파일이 public 에 실제로 있는지 검사
function check() {
    const files = walk(SRC_DIR).filter((p) => /\.(tsx?|css)$/.test(p));
    const re = /['"`(](\/[^'"`()\n]+\.(?:png|jpe?g|webp|gif|svg|pdf|ico))['"`)]/gi;
    const missing = [];
    for (const f of files) {
        const text = fs
            .readFileSync(f, 'utf8')
            .replace(/\/\*[\s\S]*?\*\//g, '') // 주석은 검사하지 않음
            .replace(/^\s*\/\/.*$/gm, '');
        for (const m of text.matchAll(re)) {
            const p = m[1];
            if (p.includes('${')) continue; // 템플릿 문자열은 건너뜀
            if (!fs.existsSync(path.join(PUBLIC, safeDecode(p)))) missing.push(`${path.relative(ROOT, f)}: ${p}`);
        }
    }
    if (missing.length) {
        console.error('존재하지 않는 이미지 경로:\n  ' + [...new Set(missing)].join('\n  '));
        process.exitCode = 1;
    } else console.log('이미지 경로 검사: 모두 정상');
}

const args = process.argv.slice(2);
const cmd = args.find((a) => !a.startsWith('--')) ?? 'optimize';
try {
    if (cmd === 'check') check();
    else {
        sharp = (await import('sharp')).default;
        sharp.cache(false); // Windows에서 파일이 잠기는 문제 방지
        if (cmd === 'thumbs') await thumbs();
        else await optimize(args.includes('--dry'));
    }
} catch (e) {
    // 썸네일 생성이 실패해도 사이트 빌드는 계속되도록 (화면에서는 원본으로 대체됨)
    console.warn('이미지 스크립트 오류:', e.message);
    if (cmd !== 'thumbs') process.exitCode = 1;
}
