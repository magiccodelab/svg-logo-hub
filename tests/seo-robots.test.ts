import { describe, expect, it } from 'bun:test';
import { GET as getRobots } from '../src/pages/robots.txt';
import { GET as getStaticSitemap } from '../src/pages/sitemaps/static.xml';
import { GET as getCategorySitemap } from '../src/pages/sitemaps/[category].xml';
import { GET as getLlmsTxt } from '../src/pages/llms.txt';
import { GET as getLlmsFullTxt } from '../src/pages/llms-full.txt';
import { GET as getApiMd } from '../src/pages/ai/api.md';
import { GET as getMcpMd } from '../src/pages/ai/mcp.md';
import { GET as getSkillMd } from '../src/pages/ai/skills/SKILL.md';
import { GET as getLocaleApiMd } from '../src/pages/[locale]/ai/api.md';
import { GET as getLocaleMcpMd } from '../src/pages/[locale]/ai/mcp.md';
import { GET as getLocaleSkillMd } from '../src/pages/[locale]/ai/skills/SKILL.md';
import { GET as getStats } from '../src/pages/api/stats';
import { GET as getLogoDetail } from '../src/pages/api/logos/[slug]';
import { rasterResponse } from '../src/server/raster';

describe('Robots.txt 爬虫协议与 SEO 规则', () => {
  it('正确拦截搜索参数与排序参数，杜绝爬网黑洞与抓取预算浪费', async () => {
    const res = await (getRobots as any)({} as any);
    expect(res.status).toBe(200);
    const text = await res.text();

    // 必须包含核心拦截规则
    expect(text).toContain('Disallow: /*?*q=');
    expect(text).toContain('Disallow: /*?*sort=');
    expect(text).toContain('Disallow: /api/search');
    expect(text).toContain('Disallow: /api/logos?');

    // 验证主流搜索引擎与爬虫分组块中均有 sort 拦截规则
    const ruleBlocks = text
      .split(/\n\s*\n/)
      .map((b: string) => b.trim())
      .filter((b: string) => b.includes('User-agent:'));

    expect(ruleBlocks.length).toBeGreaterThanOrEqual(4);

    for (const block of ruleBlocks) {
      expect(block).toContain('Disallow: /*?*sort=');
      expect(block).toContain('Disallow: /*?*q=');
    }

    // 验证 Sitemap 声明
    expect(text).toContain('Sitemap: ');
    expect(text).toContain('/sitemap.xml');
  });

  it('static.xml 与分类子地图输出四种语言 loc（移除冗余 /zh-hk）、完整 xhtml:link 集合与双格式图像索引', async () => {
    const staticRes = await (getStaticSitemap as any)({} as any);
    expect(staticRes.status).toBe(200);
    const staticXml = await staticRes.text();
    expect(staticXml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(staticXml).toContain('hreflang="zh-CN"');
    expect(staticXml).toContain('hreflang="zh-HK"');
    expect(staticXml).toContain('hreflang="zh-TW"');
    expect(staticXml).toContain('hreflang="zh-Hant"');
    expect(staticXml).toContain('hreflang="ja"');
    expect(staticXml).toContain('hreflang="en"');
    expect(staticXml).toContain('hreflang="x-default"');
    for (const prefix of ['/zh-tw', '/ja', '/en']) {
      expect(staticXml).toContain(`${prefix}</loc>`);
      expect(staticXml).toContain(`${prefix}/ai/mcp</loc>`);
    }
    expect(staticXml).not.toContain('/zh-hk</loc>');
    expect(staticXml).not.toContain('/zh-hk/');

    // 每个 <url> 都带同一套 8 条 alternate，x-default 指向默认语言
    const urlBlocks: string[] = String(staticXml).split('<url>').slice(1);
    expect(urlBlocks.length).toBeGreaterThan(0);
    for (const block of urlBlocks) {
      expect(block.match(/<xhtml:link /g)?.length).toBe(8);
    }
    const homeBlock = urlBlocks.find((block) => block.includes('/ja</loc>'))!;
    expect(homeBlock).toMatch(/hreflang="x-default" href="[^"]+\/"/);

    const catRes = await (getCategorySitemap as any)({ params: { category: 'aigc' } } as any);
    expect(catRes.status).toBe(200);
    const catXml = await catRes.text();
    expect(catXml).toContain('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
    expect(catXml).toContain('/en/logo/');
    expect(catXml).toContain('/ja/logo/');
    expect(catXml).toContain('/zh-tw/logo/');
    expect(catXml).not.toContain('/zh-hk/logo/');
    expect(catXml).toContain('.svg</image:loc>');
    expect(catXml).toContain('.png</image:loc>');
    expect(catXml).not.toContain('<changefreq>');
    expect(catXml).not.toContain('<priority>');
  });

  it('llms.txt 暴露四种语言入口与各语言 AI 文档', async () => {
    const res = await (getLlmsTxt as any)({} as any);
    expect(res.status).toBe(200);
    expect(res.headers.get('X-Robots-Tag')).toBe('noindex');
    const text = await res.text();
    for (const prefix of ['/zh-tw', '/ja', '/en']) {
      expect(text).toContain(`${prefix})`);
      expect(text).toContain(`${prefix}/ai/mcp.md`);
      expect(text).toContain(`${prefix}/ai/skills/SKILL.md`);
    }
    expect(text).not.toContain('/zh-hk');
    expect(text).toContain('日本語');
    expect(text).toContain('繁體中文');
  });

  it('各语言 Markdown 路由返回本语言内容、Content-Language 与 hreflang Link 头，/zh-hk 301 到 /zh-tw', async () => {
    const cases = [
      { handler: getLocaleApiMd, path: '/ja/ai/api.md', locale: 'ja', marker: '## エンドポイント' },
      { handler: getLocaleMcpMd, path: '/zh-tw/ai/mcp.md', locale: 'zh-TW', marker: '## 端點協議' },
      { handler: getLocaleSkillMd, path: '/en/ai/skills/SKILL.md', locale: 'en', marker: '## Language Versions' },
      { handler: getLocaleSkillMd, path: '/zh-tw/ai/skills/SKILL.md', locale: 'zh-TW', marker: '## 語言版本' },
    ];
    for (const { handler, path, locale, marker } of cases) {
      const url = new URL(`http://localhost${path}`);
      const res = await (handler as any)({ params: { locale: path.split('/')[1] }, url } as any);
      expect(res.status).toBe(200);
      expect(res.headers.get('Content-Type')).toBe('text/markdown; charset=utf-8');
      expect(res.headers.get('Content-Language')).toBe(locale);
      expect(res.headers.get('X-Robots-Tag')).toBe('noindex');
      expect(res.headers.get('Link')).toContain('hreflang="ja"');
      const body = await res.text();
      expect(body).toContain(marker);
      expect(body).not.toContain('{SITE_URL}');
    }

    const redirect = await (getLocaleApiMd as any)({ params: { locale: 'zh-hant' }, url: new URL('http://localhost/zh-hant/ai/api.md') } as any);
    expect(redirect.status).toBe(301);
    expect(redirect.headers.get('Location')).toBe('/zh-tw/ai/api.md');

    const hkRedirect = await (getLocaleSkillMd as any)({ params: { locale: 'zh-hk' }, url: new URL('http://localhost/zh-hk/ai/skills/SKILL.md') } as any);
    expect(hkRedirect.status).toBe(301);
    expect(hkRedirect.headers.get('Location')).toBe('/zh-tw/ai/skills/SKILL.md');

    const missing = await (getLocaleApiMd as any)({ params: { locale: 'fr' }, url: new URL('http://localhost/fr/ai/api.md') } as any);
    expect(missing.status).toBe(404);
  });

  it('非 HTML 数据与 Markdown 端点声明 X-Robots-Tag: noindex，栅格图端点不加 noindex 以保 Google Images 收录', async () => {
    const llmsFullRes = await (getLlmsFullTxt as any)({ request: new Request('http://localhost/llms-full.txt') } as any);
    expect(llmsFullRes.headers.get('X-Robots-Tag')).toBe('noindex');

    for (const handler of [getApiMd, getMcpMd, getSkillMd, getStats]) {
      const res = await (handler as any)({} as any);
      expect(res.headers.get('X-Robots-Tag')).toBe('noindex');
    }

    const logoRes = await (getLogoDetail as any)({ params: { slug: 'alipay' }, url: new URL('http://localhost/api/logos/alipay') } as any);
    if (logoRes.status === 200) {
      expect(logoRes.headers.get('X-Robots-Tag')).toBe('noindex');
    }

    const rasterRes = await rasterResponse('alipay', 'png');
    if (rasterRes.status === 200) {
      expect(rasterRes.headers.get('X-Robots-Tag')).toBeNull();
    }
  });
});
