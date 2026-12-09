import { describe, expect, it } from 'bun:test';
import { LOCALES } from '../src/i18n/config';
import { MESSAGES } from '../src/i18n/messages';

const SVG_META = {
  aspectRatioLabel: '1:1',
  viewBox: '0 0 24 24',
  hasGradient: true,
  contrastOnWhite: 4.5,
  contrastOnDark: 3.1,
  formattedSize: '1.2 KB',
};

/** 字典的结构签名：键路径 + 值类型；函数会被调用一次，确保返回值同样完整 */
/** 键由数据决定的映射表（如标签译名），只比较类型不比较键 */
const RECORD_PATHS = new Set(['brand.tagTranslations']);

function shape(value: unknown, path = ''): string[] {
  if (RECORD_PATHS.has(path)) return [`${path}:record`];
  if (typeof value === 'function') return [`${path}:fn`];
  if (Array.isArray(value)) return [`${path}:array`];
  if (value && typeof value === 'object') {
    return Object.keys(value)
      .sort()
      .flatMap((key) => shape((value as Record<string, unknown>)[key], path ? `${path}.${key}` : key));
  }
  return [`${path}:${typeof value}`];
}

function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(strings);
  return [];
}

describe('界面字典', () => {
  const base = MESSAGES['zh-CN'];

  it('每种语言的键集合与 zh-CN 完全一致', () => {
    for (const locale of LOCALES) {
      expect(shape(MESSAGES[locale])).toEqual(shape(base));
      expect(shape(MESSAGES[locale].detail.ui(SVG_META))).toEqual(shape(base.detail.ui(SVG_META)));
    }
  });

  it('文案非空，带插值的模板正确代入参数', () => {
    for (const locale of LOCALES) {
      const m = MESSAGES[locale];
      // 日语计数文案把数字放在句首，前缀为空属于正常写法
      const optional = new Set([m.search.matchPrefix]);
      for (const text of strings(m)) if (!optional.has(text)) expect(text.trim().length).toBeGreaterThan(0);
      for (const text of strings(m.detail.ui(SVG_META))) expect(text.trim().length).toBeGreaterThan(0);

      const title = m.home.title({ q: 'DeepSeek', page: 3 });
      expect(title).toContain('DeepSeek');
      expect(title).toContain('3');
      expect(m.category.title({ q: '', page: 1, name: 'NAME' })).toContain('NAME');
      expect(m.detail.title({ name: 'Alipay', secondary: 'Alipay' })).toContain('Alipay');
      expect(m.explorer.resultMeta('1,234', 2, 5)).toContain('1,234');
      expect(m.pagination.pageLabel(5, 5)).toContain('5');
      expect(m.detail.ui(SVG_META).guideline1).toContain('0 0 24 24');
    }
  });

  it('非中文语言的界面文案不混入中文', () => {
    const han = /[\u4e00-\u9fff]/;
    const allowed = new Set(['微信']);
    const en = strings(MESSAGES.en).filter((text) => !allowed.has(text));
    expect(en.filter((text) => han.test(text))).toEqual([]);
    expect(strings(MESSAGES.en.detail.ui(SVG_META)).filter((text) => han.test(text))).toEqual([]);
  });

  it('日语字典是日文而非中文', () => {
    const kana = /[\u3040-\u30ff]/;
    const ja = MESSAGES.ja;
    for (const text of [ja.defaultDescription, ja.footerBrandDesc, ja.explorer.heroDescAll, ja.copyright.lead, ja.notFound.desc]) {
      expect(kana.test(text)).toBe(true);
    }
  });

  it('繁体字典不含简体专用字形，且用词符合繁体习惯', () => {
    const simplifiedOnly = /[这为们说图标检获开发数据读码时选择设复简体页]/;
    const all = [...strings(MESSAGES['zh-TW']), ...strings(MESSAGES['zh-TW'].detail.ui(SVG_META))];
    // 品牌名示例（支付宝等）属于原始数据，允许保留
    const offenders = all.filter((text) => simplifiedOnly.test(text));
    expect(offenders).toEqual([]);
    expect(MESSAGES['zh-TW'].categories.social).toBe('社群媒體');
    expect(MESSAGES['zh-TW'].search.dialogLabel).toContain('搜尋');
  });

  it('详情页标题在中英文同名时不出现重复括号，异名时保留括号', () => {
    for (const locale of LOCALES) {
      const m = MESSAGES[locale];
      const sameTitle = m.detail.title({ name: 'Android', secondary: 'Android', color: '#3DDC84' });
      expect(sameTitle).not.toContain('Android（Android）');
      expect(sameTitle).not.toContain('Android (Android)');
      const diffTitle = m.detail.title({ name: '支付宝', secondary: 'Alipay', color: '#1677FF' });
      expect(diffTitle).toContain('Alipay');
    }
  });

  it('界面文案不出现国家或地区名称', () => {
    const forbidden = /香港|台灣|台湾|臺灣|澳門|澳门|hong\s*kong|taiwan|macau/i;
    for (const locale of LOCALES) {
      const all = [...strings(MESSAGES[locale]), ...strings(MESSAGES[locale].detail.ui(SVG_META))];
      expect(all.filter((text) => forbidden.test(text))).toEqual([]);
    }
  });
});
