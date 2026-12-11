// 방문 통계 관리 페이지 비밀번호
// 비밀번호는 Vercel 환경변수 ADMIN_PASSWORD 에만 둔다. 쿠키에는 비밀번호에서 만든 값만 넣는다.

import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE = 'pium_admin';
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 180;
const MIN_PASSWORD_LENGTH = 6;

function adminPassword(): string | null {
    const password = process.env.ADMIN_PASSWORD;
    return password && password.length >= MIN_PASSWORD_LENGTH ? password : null;
}

export function isAdminConfigured(): boolean {
    return adminPassword() !== null;
}

// 비밀번호를 바꾸면 값이 달라져 예전에 로그인한 기기는 자동으로 풀린다.
export function adminToken(): string | null {
    const password = adminPassword();
    return password ? createHmac('sha256', password).update('pium-admin-v1').digest('hex') : null;
}

function sameBytes(a: Buffer, b: Buffer): boolean {
    return a.length === b.length && timingSafeEqual(a, b);
}

export function isAdminToken(value: string | undefined): boolean {
    const token = adminToken();
    if (!token || !value) return false;
    return sameBytes(Buffer.from(token), Buffer.from(value));
}

export function passwordMatches(input: string): boolean {
    const password = adminPassword();
    if (!password) return false;
    const digest = (text: string): Buffer => createHash('sha256').update(text).digest();
    return sameBytes(digest(input), digest(password));
}
