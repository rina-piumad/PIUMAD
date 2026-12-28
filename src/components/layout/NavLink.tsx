// Layout Components - NavLink
// 메뉴 한 칸. 외부 사이트(스마트스토어)는 새 창으로 연다.

import Link from 'next/link';
import type { NavItem } from './navigation';

export default function NavLink({ item }: { item: NavItem }) {
    if (item.external) {
        return (
            <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
            </a>
        );
    }
    return <Link href={item.href}>{item.label}</Link>;
}
