import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '로그인',
    description: '피움디자인 로그인',
    robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
    return children;
}
