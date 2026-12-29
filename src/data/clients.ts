// 메인 '함께한 기관·업체'에 기본으로 나오는 곳. 실제로 작업한 곳만 넣는다.
// 로고 파일이 있으면 partnerLogos(public/clients/), 없으면 partnerNames에 이름만 적는다.
// 관리자에서 올린 로고는 partnerLogos 뒤에 이어서 나온다.

export interface PartnerLogo {
    name: string;
    src: string;
    width: number;
    height: number;
}

export const partnerLogos: PartnerLogo[] = [
    { name: '화성시청', src: '/clients/hwaseong.webp', width: 640, height: 294 },
    { name: '강남구청', src: '/clients/gangnam.webp', width: 640, height: 234 },
    { name: '인천참사랑병원', src: '/clients/hospital.webp', width: 640, height: 156 },
    { name: '미추홀구청소년수련관', src: '/clients/michuhol.webp', width: 640, height: 56 },
    { name: '화성문화원', src: '/clients/culture.webp', width: 528, height: 120 },
    { name: '화성시정조효노인복지관', src: '/clients/jeongjo.webp', width: 640, height: 191 },
    { name: '봉담읍 주민자치회', src: '/clients/bongdam.webp', width: 364, height: 300 },
    { name: '우정청소년문화의집', src: '/clients/ujeong.webp', width: 511, height: 91 },
    { name: '화성시 늘봄이음터', src: '/clients/neulbom.webp', width: 640, height: 103 },
    { name: '전주기전대학', src: '/clients/kijeon.webp', width: 640, height: 119 },
    { name: '전주교육대학교', src: '/clients/jnue.webp', width: 640, height: 154 },
    { name: '한국환경공단', src: '/clients/keco.webp', width: 640, height: 166 },
];

export const partnerNames: string[] = [
    '금천구',
    '기배동 주민자치회',
    '동탄청소년문화의집',
    '화성시아동상담소',
    '정남보건지소',
    '다사랑장애인거주시설',
    '정선군보건소',
    '제천시장애인체육회',
    '한국산업단지공단',
    '부산지방공인회계사회',
    '전주동초등학교',
    '시흥5동 주민자치회',
];
