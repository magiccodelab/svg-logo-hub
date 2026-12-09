import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import bunAdapter from './src/server/bun-adapter';

const defaultSite = 'http://localhost:34567';
const site = (process.env.SITE_URL || defaultSite).replace(/\/$/, '');

// https://astro.build/config
export default defineConfig({
  // 全站按需服务端渲染（SSR），不再产出静态页面
  output: 'server',
  site,
  adapter: bunAdapter(),
  server: {
    port: 34567,
    host: '0.0.0.0'
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    })
  ],
  vite: {
    // 构建期把站点规范根地址内联为常量：dev 与 build 分别取 .env.development / .env.production 的 SITE_URL，
    // 避免在服务端产物里引用 import.meta.env（会把构建机环境变量打进 dist）。
    define: {
      __SITE_URL__: JSON.stringify(site),
    },
    // 开发服务器不监听 vendor 上游仓库与大量静态资产，避免 inotify 句柄耗尽（ENOSPC）
    server: {
      watch: {
        ignored: [
          '**/vendor/**',
          '**/dist/**',
          '**/data/**',
          '**/.astro/**',
          '**/public/logos/library/**',
        ],
      },
    },
    // 原生模块与协议 SDK 保持外部依赖：bun:sqlite 由运行时提供，sharp 含预编译二进制，不能打进 bundle
    ssr: {
      external: ['bun:sqlite', 'sharp', '@modelcontextprotocol/server', '@modelcontextprotocol/core'],
    },
    optimizeDeps: {
      exclude: ['bun:sqlite', 'sharp', '@modelcontextprotocol/server', '@modelcontextprotocol/core'],
    },
  },
});
