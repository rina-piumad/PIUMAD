// 목록/카드용 썸네일 주소 (서버·클라이언트 공용)
// 썸네일은 scripts/optimize-images.mjs 가 dev/build 전에 public/_thumbs 에 만들어 둡니다.

const THUMB_SOURCE_RE = /^\/(portfolio|main-slides|about)\/.+\.(jpe?g|png)$/i;

/** '/portfolio/명함/a.jpg' → '/_thumbs/portfolio/명함/a.jpg.webp' (대상이 아니면 원본 경로) */
export function thumbSrc(src: string): string {
    return THUMB_SOURCE_RE.test(src) ? `/_thumbs${src}.webp` : src;
}
