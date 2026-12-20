import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  // 开发时让同一个 Wi-Fi 下的手机也能打开电脑上的页面。
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.*.*.*'],
  experimental: {
    serverActions: {
      // 打卡时会连同照片、视频一起提交，所以放宽默认的 1MB 限制。
      bodySizeLimit: '64mb',
    },
  },
};

export default config;
