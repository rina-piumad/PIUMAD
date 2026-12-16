'use client';

// 로고 파일을 브라우저에서 정리해 올린다: 흰 배경 지우기 → 여백 자르기 → 가로 최대 480px PNG

import { useState } from 'react';
import { addClientLogo } from '../actions';
import styles from '../page.module.css';

const MAX_W = 480;
const MAX_H = 200;

function loadImage(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('이미지를 열 수 없습니다'));
        img.src = url;
    });
}

async function processLogo(file: File): Promise<string> {
    const img = await loadImage(file);
    const w = img.naturalWidth;
    const h = img.naturalHeight;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('canvas');
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, w, h);
    const px = data.data;

    // 흰색에 가까운 픽셀은 투명하게 (경계는 부드럽게)
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const min = Math.min(px[i], px[i + 1], px[i + 2]);
            if (min > 235) px[i + 3] = 0;
            else if (min > 215) px[i + 3] = Math.round(px[i + 3] * ((235 - min) / 20));
            if (px[i + 3] > 16) {
                if (x < x0) x0 = x;
                if (y < y0) y0 = y;
                if (x > x1) x1 = x;
                if (y > y1) y1 = y;
            }
        }
    }
    if (x1 < 0) throw new Error('빈 이미지');
    ctx.putImageData(data, 0, 0);

    const cw = x1 - x0 + 1;
    const ch = y1 - y0 + 1;
    const scale = Math.min(1, MAX_W / cw, MAX_H / ch);
    const out = document.createElement('canvas');
    out.width = Math.max(1, Math.round(cw * scale));
    out.height = Math.max(1, Math.round(ch * scale));
    const octx = out.getContext('2d');
    if (!octx) throw new Error('canvas');
    octx.imageSmoothingQuality = 'high';
    octx.drawImage(c, x0, y0, cw, ch, 0, 0, out.width, out.height);
    return out.toDataURL('image/png');
}

export default function LogoUploader({ disabled }: { disabled: boolean }) {
    const [data, setData] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    const onFile = async (file: File | undefined) => {
        setError('');
        setData('');
        if (!file) return;
        if (!name) setName(file.name.replace(/\.[^.]+$/, ''));
        try {
            const url = await processLogo(file);
            if (url.length > 400_000) throw new Error('too big');
            setData(url);
        } catch {
            setError('이 파일은 처리하지 못했습니다. PNG나 JPG 로고 파일을 골라 주세요.');
        }
    };

    return (
        <form action={addClientLogo}>
            <div className={styles.field}>
                <label htmlFor="logo-file">로고 파일 (PNG·JPG)</label>
                <input id="logo-file" type="file" accept="image/png,image/jpeg,image/webp" onChange={e => onFile(e.target.files?.[0])} />
            </div>
            <div className={styles.preview}>{data ? <img src={data} alt="미리보기" /> : <span className={styles.empty}>파일을 고르면 사이트에 보일 모습이 여기 나옵니다</span>}</div>
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.field}>
                <label htmlFor="logo-name">고객사 이름 (이미지 설명으로 쓰입니다)</label>
                <input id="logo-name" name="name" value={name} maxLength={60} onChange={e => setName(e.target.value)} required />
            </div>
            <input type="hidden" name="data" value={data} />
            <button type="submit" className={styles.btn} disabled={disabled || !data || !name.trim()}>
                로고 등록
            </button>
        </form>
    );
}
