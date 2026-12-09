import { describe, expect, it } from 'bun:test';
import { aiDocMarkdown, buildAiDoc } from '../src/data/ai/docs';
import { LOCALES, localePath } from '../src/i18n/config';
import { getSiteUrl } from '../src/server/site';

const SITE = 'https://example.test';
const SLUGS = ['api', 'mcp', 'skills'] as const;

describe('AI 文档内容源', () => {
  it('所有对外地址都带协议与域名', () => {
    for (const slug of SLUGS) {
      const doc = buildAiDoc(slug, SITE);
      expect(doc.endpoint.url.startsWith(`${SITE}/`)).toBe(true);

      const rows = doc.sections.flatMap((section) => section.rows ?? []);
      for (const row of rows) {
        // 端点行要么是完整地址，要么是不含路径的短标识（如 MCP 工具名）
        if (row.code.includes('/')) expect(row.code).toContain(SITE);
      }
      for (const section of doc.sections) {
        for (const example of section.examples ?? []) {
          if (example.code.includes('/api/') || example.code.includes('/logos/') || example.code.includes('/mcp')) {
            expect(example.code).toContain(SITE);
          }
        }
      }
    }
  });

  it('Markdown 包含端点协议与站点域名，且不留占位符', () => {
    for (const slug of SLUGS) {
      const markdown = aiDocMarkdown(buildAiDoc(slug, SITE));
      expect(markdown).toContain('## 端点协议');
      expect(markdown).toContain(SITE);
      expect(markdown).not.toContain('{SITE_URL}');
      expect(markdown).not.toContain('站点根域名');
      expect(markdown.endsWith('\n')).toBe(true);
    }
  });

  it('换域名时同一份数据整体切换', () => {
    const doc = buildAiDoc('mcp', 'https://cdn.example.com');
    const markdown = aiDocMarkdown(doc);
    expect(markdown).toContain('https://cdn.example.com/mcp');
    expect(markdown).not.toContain(SITE);
  });

  it('复制按钮与 Markdown 路由路径成对存在', () => {
    expect(buildAiDoc('api', SITE).copyPath).toBe('/ai/api.md');
    expect(buildAiDoc('mcp', SITE).copyPath).toBe('/ai/mcp.md');
    expect(buildAiDoc('skills', SITE).copyPath).toBe('/ai/skills/SKILL.md');
  });
});

describe('AI 文档多语言', () => {
  const HAN = /[\u4e00-\u9fff]/;
  const KANA = /[\u3040-\u30ff]/;
  // 简体专用字形：繁体文档中出现即说明转换遗漏
  const SIMPLIFIED_ONLY = /[这为们说图标检获开发数据读码]/;

  it('各语言的复制路径指向本语言的 Markdown', () => {
    for (const locale of LOCALES) {
      const prefix = localePath('/', locale) === '/' ? '' : localePath('/', locale);
      expect(buildAiDoc('api', SITE, locale).copyPath).toBe(`${prefix}/ai/api.md`);
      expect(buildAiDoc('mcp', SITE, locale).copyPath).toBe(`${prefix}/ai/mcp.md`);
      expect(buildAiDoc('skills', SITE, locale).copyPath).toBe(`${prefix}/ai/skills/SKILL.md`);
      expect(buildAiDoc('skills', SITE, locale).endpoint.url).toBe(`${SITE}${prefix}/ai/skills/SKILL.md`);
    }
  });

  it('文档语言不混入其他语言', () => {
    for (const slug of SLUGS) {
      const en = buildAiDoc(slug, SITE, 'en');
      expect(HAN.test(`${en.title}${en.lead}${en.eyebrow}`)).toBe(false);
      expect(HAN.test(aiDocMarkdown(en, 'en'))).toBe(false);

      const ja = buildAiDoc(slug, SITE, 'ja');
      expect(KANA.test(`${ja.lead}`)).toBe(true);
      expect(aiDocMarkdown(ja, 'ja')).toContain('## エンドポイント');

      const doc = buildAiDoc(slug, SITE, 'zh-TW');
      expect(SIMPLIFIED_ONLY.test(`${doc.title}${doc.lead}${doc.eyebrow}`)).toBe(false);
      expect(aiDocMarkdown(doc, 'zh-TW')).toContain('## 端點協議');
    }
  });

  it('文档说明多语言参数，并列出全部语言代码', () => {
    for (const locale of LOCALES) {
      const api = aiDocMarkdown(buildAiDoc('api', SITE, locale), locale);
      const mcp = aiDocMarkdown(buildAiDoc('mcp', SITE, locale), locale);
      for (const code of LOCALES) {
        expect(api).toContain(code);
        expect(mcp).toContain(code);
      }
      expect(api).toContain('lang');
      expect(api).toContain('alternates');
      expect(mcp).toContain('locale');
      expect(mcp).toContain('alternates');
    }
  });

  it('配套入口链接到本语言页面', () => {
    const ja = aiDocMarkdown(buildAiDoc('skills', SITE, 'ja'), 'ja');
    expect(ja).toContain(`${SITE}/ja/ai/mcp`);
    const cn = aiDocMarkdown(buildAiDoc('skills', SITE, 'zh-CN'), 'zh-CN');
    expect(cn).toContain(`${SITE}/ai/mcp`);
    expect(cn).not.toContain(`${SITE}/en/ai/mcp`);
  });
});

describe('站点根地址', () => {
  it('来自配置且不含末尾斜杠', () => {
    const siteUrl = getSiteUrl();
    expect(siteUrl.startsWith('http://') || siteUrl.startsWith('https://')).toBe(true);
    expect(siteUrl.endsWith('/')).toBe(false);
  });

  it('未依赖请求 Host', () => {
    // 参数已移除：函数签名不接受请求地址，域名只由环境配置决定。
    expect(getSiteUrl.length).toBe(0);
  });
});
