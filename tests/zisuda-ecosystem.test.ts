import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORY_DEFS } from '../src/data/categories';
import { ICON_BODIES } from '../src/data/icon-map';
import {
  ZISUDA_ORIGIN,
  ZISUDA_RESOURCES,
  externalRel,
  getAiDocEcosystemSection,
  getDetailEcosystemSection,
  getExplorerEcosystemSection,
  getFooterEcosystemLinks,
  isZisudaLocaleEnabled,
} from '../src/data/zisuda-ecosystem';

const ROOT = join(import.meta.dir, '..');

describe('资速达强相关生态外链挂载契约', () => {
  it('仅在简体中文页面启用，不污染其他语言镜像', () => {
    expect(isZisudaLocaleEnabled('zh-CN')).toBe(true);
    expect(isZisudaLocaleEnabled('zh-TW')).toBe(false);
    expect(isZisudaLocaleEnabled('en')).toBe(false);
    expect(isZisudaLocaleEnabled('ja')).toBe(false);

    for (const locale of ['zh-TW', 'en', 'ja'] as const) {
      expect(getExplorerEcosystemSection(locale, 'all', 'All')).toBeNull();
      expect(getDetailEcosystemSection(locale, 'deepseek', 'aigc', 'DeepSeek')).toBeNull();
      expect(getAiDocEcosystemSection(locale, 'skills')).toBeNull();
      expect(getFooterEcosystemLinks(locale, '/')).toBeNull();
    }
  });

  it('全部外链均使用干净规范的 zisuda.com HTTPS URL 且无查询串参数', () => {
    const iconSet = new Set<string>(Object.keys(ICON_BODIES));
    for (const item of Object.values(ZISUDA_RESOURCES)) {
      expect(item.url.startsWith(`${ZISUDA_ORIGIN}/`)).toBe(true);
      expect(item.url.includes('?')).toBe(false);
      expect(item.url.includes('#')).toBe(false);
      expect(item.name.trim().length).toBeGreaterThanOrEqual(8);
      expect(item.desc.trim().length).toBeGreaterThanOrEqual(15);
      expect(iconSet.has(item.icon)).toBe(true);
    }
  });

  it('首页与全部 14 个分类页均映射到强相关且可传递权重的深链', () => {
    const home = getExplorerEcosystemSection('zh-CN', 'all', '全部');
    expect(home).not.toBeNull();
    expect(home!.items).toHaveLength(4);
    expect(home!.items.every((i) => i.follow)).toBe(true);

    for (const def of CATEGORY_DEFS) {
      const cat = getExplorerEcosystemSection('zh-CN', def.key, def.name);
      expect(cat).not.toBeNull();
      expect(cat!.items).toHaveLength(3);
      expect(cat!.items.every((i) => i.follow)).toBe(true);
    }
  });

  it('精准品牌详情页命中专属深链并传权，长尾品牌页回退分类工具并加 nofollow', () => {
    const deepseek = getDetailEcosystemSection('zh-CN', 'deepseek', 'aigc', 'DeepSeek');
    expect(deepseek?.isExactMatch).toBe(true);
    expect(deepseek?.items.map((i) => i.id)).toEqual(['ai-md-word', 'ai-prompt']);
    expect(deepseek?.items.every((i) => i.follow)).toBe(true);

    const workbuddy = getDetailEcosystemSection('zh-CN', 'workbuddy', 'company', 'Workbuddy');
    expect(workbuddy?.isExactMatch).toBe(true);
    expect(workbuddy?.items.map((i) => i.id)).toContain('post-xhs-minitool');

    const baidupan = getDetailEcosystemSection('zh-CN', 'baidupan', 'tools', '百度网盘');
    expect(baidupan?.isExactMatch).toBe(true);
    expect(baidupan?.items[0].url).toBe('https://www.zisuda.com/tools/pan-link-checker/baidu');

    const feishu = getDetailEcosystemSection('zh-CN', 'feishu', 'tools', '飞书');
    expect(feishu?.isExactMatch).toBe(true);
    expect(feishu?.items[0].url).toBe('https://www.zisuda.com/tools/pan-link-checker/feishu');

    const longTail = getDetailEcosystemSection('zh-CN', 'some-long-tail-brand-xyz', 'tools', 'LongTail');
    expect(longTail?.isExactMatch).toBe(false);
    expect(longTail?.items).toHaveLength(2);
    expect(longTail?.items.every((i) => !i.follow)).toBe(true);
    expect(longTail?.moreFollow).toBe(false);
  });

  it('AI 文档三页按场景精准挂载 Skill 与 SVG 工程工具', () => {
    const skills = getAiDocEcosystemSection('zh-CN', 'skills');
    const mcp = getAiDocEcosystemSection('zh-CN', 'mcp');
    const api = getAiDocEcosystemSection('zh-CN', 'api');
    expect(skills?.items.map((i) => i.id)).toEqual(['skills-hub', 'skill-auditor', 'skill-prompt']);
    expect(mcp?.items.map((i) => i.id)).toEqual(['skills-hub', 'skill-code-review', 'svg-optimizer']);
    expect(api?.items.map((i) => i.id)).toEqual(['svg-optimizer', 'app-icon-suite', 'mermaid-studio']);
  });

  it('页脚仅首页传权，非首页统一输出 nofollow 防全站重复外链', () => {
    const homeFooter = getFooterEcosystemLinks('zh-CN', '/');
    const detailFooter = getFooterEcosystemLinks('zh-CN', '/logo/deepseek');
    const catFooter = getFooterEcosystemLinks('zh-CN', '/category/aigc');

    expect(homeFooter?.links.every((l) => l.follow)).toBe(true);
    expect(detailFooter?.links.every((l) => !l.follow)).toBe(true);
    expect(catFooter?.links.every((l) => !l.follow)).toBe(true);
    expect(externalRel(true)).toBe('noopener');
    expect(externalRel(false)).toBe('noopener nofollow');
  });

  it('页脚包含源码专区外链且法律页面不挂载外链卡片', () => {
    const homeFooter = getFooterEcosystemLinks('zh-CN', '/');
    expect(homeFooter?.links.some((l) => l.href === 'https://www.zisuda.com/yuan-ma' && l.follow)).toBe(true);
    expect(readFileSync(join(ROOT, 'src/views/CopyrightView.astro'), 'utf8')).not.toContain('Zisuda');
    expect(readFileSync(join(ROOT, 'src/views/LicensesView.astro'), 'utf8')).not.toContain('Zisuda');
  });
});
