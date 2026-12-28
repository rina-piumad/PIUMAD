// 관리자에서 고치기 전까지 쓰는 기본 내용. 클라이언트 컴포넌트에서도 가져다 쓸 수 있게 저장소 코드와 분리했다.

export interface FaqItem {
    q: string;
    a: string;
}

export interface ClientLogo {
    id: string;
    name: string;
    /** 이미지가 바뀔 때마다 올려서 브라우저 캐시를 새로 받게 한다 */
    v: number;
}

export interface SiteContent {
    faq: FaqItem[];
    clients: ClientLogo[];
    desc: Record<string, string>;
}

/** 시안 수정 정책 (작업 과정·FAQ·제작 STEP에 같은 문구로 쓴다) */
export const REVISION_POLICY = '확정하실 때까지 횟수 제한 없이 수정해 드립니다. 처음과 전혀 다른 방향으로 새로 만드는 전면 변경만 별도로 상담합니다.';

export const DEFAULT_FAQ: FaqItem[] = [
    {
        q: '디자인만 맡겨도 되나요? 인쇄·제작까지 맡길 수 있나요?',
        a: '둘 다 가능합니다. 디자인 파일만 받으실 수도 있고, 인쇄·간판·패키지 제작까지 한 번에 맡기실 수도 있습니다.',
    },
    {
        q: '첫 시안은 언제 받을 수 있나요?',
        a: '결제 후 1~2일 안에 첫 시안을 보내 드립니다. 분량이 많은 책자나 패키지는 상담할 때 일정을 따로 안내해 드립니다.',
    },
    {
        q: '수정은 몇 번까지 가능한가요?',
        a: REVISION_POLICY,
    },
    {
        q: '견적은 어떻게 받나요?',
        a: '카카오톡이나 전화로 품목, 수량, 원하시는 일정을 알려 주시면 정확한 견적을 안내해 드립니다.',
    },
    {
        q: '화성이 아닌 지역도 진행할 수 있나요?',
        a: '네. 상담과 시안 확인을 카카오톡·이메일로 진행하기 때문에 지역과 상관없이 작업할 수 있습니다.',
    },
];
