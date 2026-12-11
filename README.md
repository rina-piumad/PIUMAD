# 피움디자인 홈페이지 (PIUMAD)

경기도 화성 피움디자인의 홈페이지 **https://www.piumad.co.kr** 원본 코드입니다.
명함·리플렛·전단·간판·현수막 등 작업물(포트폴리오)을 보여 주고, 카카오톡 채널 상담으로 연결합니다.

> ⚠ **`main` 브랜치에 push하면 Vercel이 바로 실제 사이트에 배포합니다.**
> 손님이 보는 화면이 곧바로 바뀌므로, 큰 수정은 작업 브랜치에서 Vercel 미리보기 주소로 먼저 확인한 뒤 `main`에 합칩니다.

## 기술

- Next.js 16 (App Router) · React 19 · TypeScript · CSS Modules
- 서버·DB 없음. 작업물은 `src/data/portfolioData.ts`, 연락처·사업자 정보는 `src/data/siteInfo.ts` 한 곳에서 관리
- 호스팅: Vercel (GitHub `main` push 시 자동 배포), 도메인 piumad.co.kr → www.piumad.co.kr

## 실행

```bash
npm install
npm run dev      # http://localhost:3000 (같은 와이파이 휴대폰에서도 접속 가능)
npm run build    # 배포용 빌드 (빌드 전에 이미지 경로를 자동 검사)
npm run lint
```

Windows에서는 `dev.bat`을 더블클릭해도 됩니다. 자세한 사용법은 [GUIDE.md](GUIDE.md)를 봅니다.

## 폴더 구조

```
src/
├── app/                 페이지 (메인, about, portfolio, print-guide, login, 404, robots, sitemap)
├── components/          layout(헤더·푸터·메뉴) · home(메인 구역) · common(카톡·맨 위로·하단 바) · ui
├── data/
│   ├── portfolioData.ts 작업물 목록 (sitemap·상세 페이지 제목도 여기서 만듦)
│   └── siteInfo.ts      전화·카카오 채널·사업자 정보
└── styles/globals.css
public/                  작업물 사진(portfolio/품목별), 공유 미리보기 이미지(og), 로고
scripts/optimize-images.mjs  이미지 변환·썸네일·경로 검사
```

## 작업물 추가하기

1. 사진을 `public/portfolio/<품목>/`에 넣습니다.
2. `npm run images`로 사진을 줄입니다 (PNG → JPG, 원본은 `design-src/originals/`에 백업, repo에는 올라가지 않음).
3. `src/data/portfolioData.ts`에 한 항목을 추가합니다 (제목·품목·거래처·사진 경로).
4. `npm run build`로 확인한 뒤 push합니다. sitemap과 상세 페이지는 자동으로 생깁니다.

## 연락처·사업자 정보 바꾸기

`src/data/siteInfo.ts`만 고치면 사이트 전체(헤더·푸터·상담 버튼)에 반영됩니다.

## 올리지 않는 것

디자인 원본(`.ai`, `.psd`), 원본 이미지 백업(`design-src/`), 자동 생성 썸네일(`public/_thumbs/`)은 `.gitignore`로 제외합니다.
