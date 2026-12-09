import { describe, expect, it } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildIconMapSource, collectUsedIconNames } from '../scripts/generate-icon-map';
import { ICON_BODIES, ICON_SPRITE_HTML, renderIconSvg } from '../src/data/icon-map';
import { LOCALES } from '../src/i18n/config';
import {
  buildCategorySitemapArtifact,
  buildLlmsFullTxtArtifact,
  buildLlmsTxtArtifact,
  buildSitemapIndexArtifact,
  buildStaticSitemapArtifact,
  serveArtifactResponse,
} from '../src/server/bulk-artifacts';
import { getCategories, getDb, getLogoBySlug, searchLogos } from '../src/server/db';
import { getSiteUrl } from '../src/server/site';
import { getFeaturedModalGridHtml, renderLogoCardsHtml } from '../src/server/html-fast';
import { rasterResponse } from '../src/server/raster';
import { resetRateLimits } from '../src/server/rate-limit';
import type { LogoItem } from '../src/server/types';

describe('1. 预编译图标精灵表完整性与安全转义', () => {
  it('仓库内的 src/data/icon-map.ts 与源码扫描结果严格同步', () => {
    const diskContent = readFileSync(join(process.cwd(), 'src/data/icon-map.ts'), 'utf8');
    expect(diskContent).toBe(buildIconMapSource());
    expect(Object.keys(ICON_BODIES).length).toBeGreaterThanOrEqual(65);
    expect(ICON_SPRITE_HTML).toContain('<symbol id="ico-Search"');
    expect(ICON_SPRITE_HTML).toContain('<symbol id="ico-Copy"');
    expect(ICON_SPRITE_HTML).toContain('<symbol id="ico-Download"');
    for (const name of collectUsedIconNames()) {
      expect(name in ICON_BODIES).toBe(true);
    }
  });

  it('renderIconSvg 输出轻量 <use> 引用并对特殊属性字符做 HTML 转义', () => {
    const svg = renderIconSvg('Search', 18, 'shrink-0 "quoted" <x>', 2.4);
    expect(svg).toContain('<use href="#ico-Search"/>');
    expect(svg).toContain('width="18"');
    expect(svg).toContain('stroke-width="2.4"');
    expect(svg).toContain('&quot;quoted&quot; &lt;x&gt;');
    expect(renderIconSvg('DefinitelyMissingIcon')).toBe('');
  });
});

describe('2. 卡片与弹窗 HTML 直出渲染器契约与防注入', () => {
  it('首屏前 N 张卡片使用 eager，后续卡片使用 lazy，暗色副本与色板去重一致', () => {
    const sample: LogoItem = {
      id: 'demo',
      slug: 'demo',
      name: '示例品牌',
      enName: 'Demo',
      svgFile: 'alipay.svg',
      darkSvgFile: 'appwrite_on_dark.svg',
      category: 'aigc',
      categoryName: 'AI 产品',
      brandColor: '#1677ff',
      palette: ['#1677FF', '#0C6BFC', '#0562FA', '#015DF8', '#000000'],
      description: '示例描述',
      tags: ['AI'],
      svgContent: '',
    };
    const html = renderLogoCardsHtml([sample, { ...sample, id: 'demo2', slug: 'demo2', darkSvgFile: undefined }], 'zh-CN', 1);
    expect(html).toContain('loading="eager"');
    expect(html).toContain('art-dark');
    expect(html.match(/class="swatch-dot"/g)?.length).toBe(8); // 每张卡片最多 4 个去重色点
    expect(html).toContain('<use href="#ico-Copy"/>');
    expect(html).toContain('<use href="#ico-Download"/>');
  });

  it('恶意字段中的尖括号与引号被严格转义，绝不形成 DOM 注入', () => {
    const xssLogo: LogoItem = {
      id: '"><script>alert(1)</script>',
      slug: 'xss-slug"><img onerror=alert(1)>',
      name: '<svg onload=alert(1)>',
      enName: '"><b id="bad">',
      svgFile: 'alipay.svg',
      category: 'tools',
      categoryName: '工具产品',
      brandColor: '#3B82F6',
      palette: ['#3B82F6'],
      description: 'desc',
      tags: [],
      svgContent: '',
    };
    const html = renderLogoCardsHtml([xssLogo], 'en', 0);
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<svg onload');
    expect(html).not.toContain('<b id="bad">');
    expect(html).toContain('&lt;svg onload=alert(1)&gt;');
  });

  it('全局搜索弹窗精选推荐网格支持全部四种语言且缓存稳定', () => {
    for (const loc of LOCALES) {
      const first = getFeaturedModalGridHtml(loc);
      const second = getFeaturedModalGridHtml(loc);
      expect(first).toBe(second);
      expect(first).toContain('class="modal-item');
      expect(first).toContain('/logos/');
    }
  });
});

describe('3. SQLite 检索引擎与边界条件全覆盖', () => {
  it('单字、双字、繁体、拼音、多词 AND、通配符转义、越界翻页与未知分类均精确工作', () => {
    expect(searchLogos({ q: '云', limit: 5 }).total).toBeGreaterThan(0);
    expect(searchLogos({ q: 'a', limit: 5 }).total).toBeGreaterThan(100);
    expect(searchLogos({ q: '微信', limit: 5 }).items[0]?.slug).toBe('weixin');
    expect(searchLogos({ q: '支付寶', limit: 5 }).items[0]?.slug).toBe('alipay');
    expect(searchLogos({ q: 'a%b', limit: 5 }).total).toBe(0);
    expect(searchLogos({ q: '100%', limit: 5 }).total).toBeGreaterThanOrEqual(0);
    expect(searchLogos({ q: '支付宝', category: 'non_existent_cat', limit: 5 }).total).toBe(0);
    expect(searchLogos({ category: 'non_existent_cat', limit: 5 }).total).toBe(0);

    const highOffset = searchLogos({ q: '支付宝', limit: 10, offset: 99999 });
    expect(highOffset.total).toBeGreaterThan(0);
    expect(highOffset.items).toHaveLength(0);

    // 搜索态分类聚合计数之和与全库搜索命中数一致
    const allHit = searchLogos({ q: 'bank', limit: 1 }).total;
    const cats = getCategories('en', { q: 'bank' });
    expect(cats.find((c) => c.key === 'all')?.count).toBe(allHit);
  });

  it('入库瘦身后主表不残留冗余大体积 SVG 文本，按需读取仍完整返回带 viewBox 的矢量源码', () => {
    const inlineBytes =
      getDb()
        .query<{ n: number }, []>('SELECT SUM(LENGTH(svg_content)) AS n FROM logos')
        .get()?.n ?? 0;
    expect(inlineBytes).toBe(0);

    const alipay = getLogoBySlug('alipay');
    expect(alipay).toBeDefined();
    expect(alipay!.svgContent).toContain('<svg');
    expect(alipay!.svgMeta?.viewBox.length).toBeGreaterThan(0);
  });
});

describe('4. 磁盘流式开放索引产物：Gzip 协商与 ETag / 304 校验', () => {
  it('llms.txt / llms-full.txt / sitemap 支持 gzip 协商且解压后与原文逐字节一致，If-None-Match 命中 304', async () => {
    const artifacts = [
      buildLlmsTxtArtifact(),
      buildLlmsFullTxtArtifact(),
      buildSitemapIndexArtifact(),
      buildStaticSitemapArtifact(),
      buildCategorySitemapArtifact('aigc')!,
    ];

    for (const art of artifacts) {
      const rawRes = serveArtifactResponse(art, new Request('https://example.com/test'));
      expect(rawRes.status).toBe(200);
      expect(rawRes.headers.get('Content-Encoding')).toBeNull();
      const etag = rawRes.headers.get('ETag');
      expect(etag).toBeTruthy();
      const rawBytes = new Uint8Array(await rawRes.arrayBuffer());
      expect(rawBytes.byteLength).toBeGreaterThan(100);

      const gzRes = serveArtifactResponse(
        art,
        new Request('https://example.com/test', {
          headers: { 'Accept-Encoding': 'br, gzip, deflate' },
        })
      );
      expect(gzRes.status).toBe(200);
      expect(gzRes.headers.get('Content-Encoding')).toBe('gzip');
      const gzBytes = new Uint8Array(await gzRes.arrayBuffer());
      expect(gzBytes.byteLength).toBeLessThan(rawBytes.byteLength);
      const inflated = Bun.gunzipSync(gzBytes);
      expect(Buffer.from(inflated).equals(Buffer.from(rawBytes))).toBe(true);

      const notModified = serveArtifactResponse(
        art,
        new Request('https://example.com/test', {
          headers: { 'If-None-Match': etag! },
        })
      );
      expect(notModified.status).toBe(304);
    }

    expect(buildCategorySitemapArtifact('unknown-cat')).toBeNull();
  });
});

describe('5. 栅格化并发合并（Singleflight）与异常边界', () => {
  it('同一品牌的并发栅格请求共享单次渲染并返回合法 PNG，未知品牌快速返回 404 JSON', async () => {
    const concurrent = await Promise.all(
      Array.from({ length: 12 }, () => rasterResponse('deepseek', 'png'))
    );
    for (const res of concurrent) {
      expect(res.status).toBe(200);
      expect(res.headers.get('Content-Type')).toBe('image/png');
      const bytes = new Uint8Array(await res.arrayBuffer());
      // PNG 文件头：\x89PNG
      expect(bytes[0]).toBe(0x89);
      expect(bytes[1]).toBe(0x50);
      expect(bytes[2]).toBe(0x4e);
      expect(bytes[3]).toBe(0x47);
    }

    const jpgRes = await rasterResponse('deepseek', 'jpeg');
    expect(jpgRes.status).toBe(200);
    expect(jpgRes.headers.get('Content-Type')).toBe('image/jpeg');

    const missing = await rasterResponse('non-existent-logo-xyz', 'webp');
    expect(missing.status).toBe(404);
    const missingBody = await missing.json();
    expect(missingBody.error).toBe('not_found');

    const empty = await rasterResponse(undefined, 'png');
    expect(empty.status).toBe(404);
  });
});

describe('6. 原生 Bun 生产入口（dist/server/entry.mjs）全链路路由、SEO、限流与高并发压测', () => {
  const entryPath = join(process.cwd(), 'dist/server/entry.mjs');

  // dist 缺失时本用例会现场执行完整生产构建，远超 bun:test 默认 5s 超时，必须显式放宽
  it(
    '生产构建产物存在且全路由契约、Gzip 压缩缓存、301 规范化、静态 ETag 与限流全部准确生效',
    async () => {
      if (!existsSync(entryPath)) {
        const buildProc = Bun.spawnSync(['bun', 'run', 'dist'], {
          cwd: process.cwd(),
          stdout: 'inherit',
          stderr: 'inherit',
        });
        expect(buildProc.exitCode).toBe(0);
      }
      expect(existsSync(entryPath)).toBe(true);
      process.env.ASTRO_NODE_AUTOSTART = 'disabled';
    const prevTrust = process.env.TRUST_PROXY;
    process.env.TRUST_PROXY = 'forwarded';
    resetRateLimits();

    try {
      const prod = (await import(entryPath)) as {
        fetch: (req: Request, ip?: string | null) => Promise<Response>;
      };

      const siteUrl = getSiteUrl();

      // 1) 首页 HTML + Gzip 协商 + Schema.org + hreflang + 图标精灵表
      const homeRawRes = await prod.fetch(new Request(`${siteUrl}/`), '10.0.0.1');
      expect(homeRawRes.status).toBe(200);
      const homeHtml = await homeRawRes.text();
      expect(homeHtml).toContain(`<link rel="canonical" href="${siteUrl}/"`);
      expect(homeHtml).toContain('hreflang="x-default"');
      expect(homeHtml).toContain('application/ld+json');
      expect(homeHtml).toContain('<symbol id="ico-Search"');

      const homeGzRes = await prod.fetch(
        new Request(`${siteUrl}/`, { headers: { 'Accept-Encoding': 'gzip' } }),
        '10.0.0.2'
      );
      expect(homeGzRes.status).toBe(200);
      expect(homeGzRes.headers.get('Content-Encoding')).toBe('gzip');
      const inflatedHome = new TextDecoder().decode(Bun.gunzipSync(new Uint8Array(await homeGzRes.arrayBuffer())));
      expect(inflatedHome).toBe(homeHtml);

      // 2) HEAD 请求返回相同状态与头但响应体为空
      const headRes = await prod.fetch(
        new Request(`${siteUrl}/`, { method: 'HEAD', headers: { 'Accept-Encoding': 'gzip' } }),
        '10.0.0.2'
      );
      expect(headRes.status).toBe(200);
      expect((await headRes.arrayBuffer()).byteLength).toBe(0);

      // 3) 多语言别名与冗余参数 301 重定向，未知语言前缀 404
      const r1 = await prod.fetch(new Request(`${siteUrl}/zh-hk/logo/alipay?from=1`), '10.0.0.3');
      expect(r1.status).toBe(301);
      expect(r1.headers.get('Location')).toBe('/zh-tw/logo/alipay?from=1');

      const r2 = await prod.fetch(new Request(`${siteUrl}/?category=pay&page=1`), '10.0.0.3');
      expect(r2.status).toBe(301);
      expect(r2.headers.get('Location')).toBe('/category/pay');

      const r404 = await prod.fetch(new Request(`${siteUrl}/fr/logo/alipay`), '10.0.0.3');
      expect(r404.status).toBe(404);
      expect(await r404.text()).toContain('noindex');

      // 4) 静态 SVG 资产服务、ETag/304 与内部 _prebaked 目录隔离
      const svgRes = await prod.fetch(new Request(`${siteUrl}/logos/deepseek.svg`), '10.0.0.4');
      expect(svgRes.status).toBe(200);
      expect(svgRes.headers.get('Content-Type')).toContain('image/svg+xml');
      const svgEtag = svgRes.headers.get('ETag')!;
      const svg304 = await prod.fetch(
        new Request(`${siteUrl}/logos/deepseek.svg`, { headers: { 'If-None-Match': svgEtag } }),
        '10.0.0.4'
      );
      expect(svg304.status).toBe(304);

      const blockedInternal = await prod.fetch(
        new Request(`${siteUrl}/_prebaked/manifest.json`),
        '10.0.0.4'
      );
      expect(blockedInternal.status).toBe(404);

      // 5) CORS 预检、零成本 GET /mcp 405 与单 IP 20 rps 令牌桶限流
      const preflight = await prod.fetch(
        new Request(`${siteUrl}/api/search?q=ai`, { method: 'OPTIONS' }),
        '10.9.9.9'
      );
      expect(preflight.status).toBe(204);
      expect(preflight.headers.get('Access-Control-Allow-Origin')).toBe('*');

      for (let i = 0; i < 25; i++) {
        const getMcp = await prod.fetch(
          new Request(`${siteUrl}/mcp`, {
            method: 'GET',
            headers: { 'x-forwarded-for': '10.8.8.8' },
          })
        );
        expect(getMcp.status).toBe(405);
      }

      for (let i = 0; i < 20; i++) {
        const okApi = await prod.fetch(
          new Request(`${siteUrl}/api/stats`, {
            headers: { 'x-forwarded-for': '10.7.7.7' },
          })
        );
        expect(okApi.status).toBe(200);
      }
      const limitedApi = await prod.fetch(
        new Request(`${siteUrl}/api/stats`, {
          headers: { 'x-forwarded-for': '10.7.7.7' },
        })
      );
      expect(limitedApi.status).toBe(429);
      expect(limitedApi.headers.get('Retry-After')).toBeTruthy();
      expect(limitedApi.headers.get('Access-Control-Allow-Origin')).toBe('*');

      // 6) 200 并发混合请求风暴：零 5xx 错误
      const paths = [
        '/',
        '/en',
        '/ja/category/aigc',
        '/zh-tw/logo/alipay',
        '/?q=ai',
        '/api/search?q=zhifubao&lang=en',
        '/api/logos/bilibili?lang=zh-TW',
        '/ai/mcp.md',
        '/ja/ai/skills/SKILL.md',
        '/sitemap.xml',
        '/sitemaps/pay.xml',
        '/robots.txt',
      ];
      const burst = await Promise.all(
        Array.from({ length: 200 }, (_, i) =>
          prod.fetch(
            new Request(`${siteUrl}${paths[i % paths.length]}`, {
              headers: {
                'Accept-Encoding': 'gzip',
                'x-forwarded-for': `10.99.${(i >> 8) & 255}.${(i & 253) + 1}`,
              },
            })
          )
        )
      );
      for (const r of burst) {
        expect(r.status).toBe(200);
      }
    } finally {
      resetRateLimits();
      if (prevTrust === undefined) delete process.env.TRUST_PROXY;
      else process.env.TRUST_PROXY = prevTrust;
    }
    },
    300_000
  );
});
