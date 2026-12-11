// 사이트 공통 정보 (연락처, 사업자 정보 등)
// 전화번호·카카오톡·이메일 등이 바뀌면 이 파일만 수정하면 사이트 전체에 반영됩니다.

export const SITE_URL = 'https://www.piumad.co.kr';

export const siteInfo = {
    name: '피움디자인',
    phone: '010-6314-1261',
    email: 'pium0711@naver.com',
    kakao: 'https://pf.kakao.com/_PrxjdG',
    instagram: 'https://www.instagram.com/pium.design/',
    instagramHandle: '@pium.design',
    hours: '평일 09:00–18:00 (점심 12–13시, 주말·공휴일 휴무)',
    businessInfo: {
        company: '피움디자인',
        ceo: '최성희',
        businessNumber: '278-75-00348',
        address: '경기도 화성시 장조4로13',
        telecom: '2023-경기화성',
    },
    bankInfo: {
        bank: '기업은행',
        account: '079-145136-01-015',
        holder: 'CHOI SUNG HEE',
    },
} as const;
