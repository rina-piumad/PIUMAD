import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
    ...nextVitals,
    {
        rules: {
            // 이미지는 next/image 대신 미리 최적화한 파일 + 썸네일(ThumbImage)을 씁니다.
            // (Vercel 이미지 최적화 사용량 한도, 세로로 긴 이미지 WebP 변환 실패 문제) → GUIDE.md '이미지 관리' 참고
            '@next/next/no-img-element': 'off',
        },
    },
    {
        ignores: ['.next/**', 'node_modules/**', 'out/**', 'build/**', 'next-env.d.ts', 'design-src/**', 'public/**'],
    },
];

export default eslintConfig;
