/** @type {import('next').NextConfig} */
const nextConfig = {
    // 같은 와이파이에서 개발 서버 접속 허용 (192.168.x.x 전체)
    allowedDevOrigins: ['192.168.*.*', 'localhost'],
};

module.exports = nextConfig;
