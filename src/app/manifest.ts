import type { MetadataRoute } from 'next';

/** 手机“添加到主屏幕”时读取的信息：名字、图标和打开方式。 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: '报平安',
    short_name: '报平安',
    description: '长辈每天报个平安，家人随时看得到。',
    lang: 'zh-CN',
    start_url: '/',
    display: 'standalone',
    background_color: '#f2f6f4',
    theme_color: '#f2f6f4',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
