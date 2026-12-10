// UI Components - ThumbImage
// 목록/카드용 이미지: 원본 대신 가벼운 썸네일(WebP, 가로 800px)을 보여줍니다.
// 썸네일은 scripts/optimize-images.mjs 가 dev/build 전에 public/_thumbs 에 만들어 둡니다.
// 썸네일이 없으면(새로 넣은 이미지 등) 자동으로 원본을 보여줍니다.

'use client';

import { useEffect, useRef, useState } from 'react';

const THUMB_SOURCE_RE = /^\/(portfolio|main-slides|about)\/.+\.(jpe?g|png)$/i;

/** '/portfolio/명함/a.jpg' → '/_thumbs/portfolio/명함/a.jpg.webp' (대상이 아니면 원본 경로) */
export function thumbSrc(src: string): string {
    return THUMB_SOURCE_RE.test(src) ? `/_thumbs${src}.webp` : src;
}

interface ThumbImageProps {
    src: string;
    alt: string;
    className?: string;
    /** 첫 화면에 바로 보이는 이미지만 true (기본: 스크롤해서 보일 때 로딩) */
    eager?: boolean;
}

export default function ThumbImage({ src, alt, className, eager = false }: ThumbImageProps) {
    const thumb = thumbSrc(src);
    const [failedThumb, setFailedThumb] = useState<string | null>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const useOriginal = failedThumb === thumb;
    const current = encodeURI(useOriginal ? src : thumb);

    // 화면이 준비(hydration)되기 전에 실패한 경우는 onError가 오지 않으므로 한 번 더 확인
    useEffect(() => {
        const img = imgRef.current;
        if (useOriginal || !img || !img.complete || img.naturalWidth > 0) return;
        const probe = new Image();
        probe.onerror = () => setFailedThumb(thumb);
        probe.src = encodeURI(thumb);
        return () => {
            probe.onerror = null;
        };
    }, [thumb, useOriginal]);

    return (
        <img
            ref={imgRef}
            src={current}
            alt={alt}
            className={className}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => {
                if (!useOriginal) setFailedThumb(thumb);
            }}
        />
    );
}
