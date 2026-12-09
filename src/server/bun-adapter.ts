// LogoHub 原生 Bun 生产适配器：
// 替代 @astrojs/node（省去 node:http 流桥接、send 静态 ENOENT 异常栈、AsyncLocalStorage 与文件系统 Session 存储开销），
// 构建阶段直接将 src/server/bun-server-entry.ts 编译为 dist/server/entry.mjs，并在构建尾声自动预烘焙开放索引文件。
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

export default function bunAdapter(): AstroIntegration {
  const entryUrl = fileURLToPath(new URL('./bun-server-entry.ts', import.meta.url));

  return {
    name: 'logohub-bun-adapter',
    hooks: {
      'astro:config:setup': ({ updateConfig, config, command }) => {
        updateConfig({
          build: {
            redirects: false,
          },
          image: {
            endpoint: {
              route: config.image.endpoint.route ?? '_image',
              entrypoint:
                config.image.endpoint.entrypoint ??
                (command === 'dev' ? 'astro/assets/endpoint/dev' : 'astro/assets/endpoint/node'),
            },
          },
        });
      },
      'astro:config:done': ({ setAdapter }) => {
        setAdapter({
          name: 'logohub-bun-adapter',
          entrypointResolution: 'auto',
          serverEntrypoint: entryUrl,
          adapterFeatures: {
            buildOutput: 'server',
            middlewareMode: 'classic',
          },
          supportedAstroFeatures: {
            hybridOutput: 'stable',
            staticOutput: 'stable',
            serverOutput: 'stable',
            sharpImageService: 'stable',
            i18nDomains: 'experimental',
            envGetSecret: 'stable',
          },
        });
      },
    },
  };
}
