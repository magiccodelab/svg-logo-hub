import { describe, expect, it } from 'bun:test';
import { LOCALES, LOCALE_LABELS, LOCALE_PROMPTS, matchLocale } from '../src/i18n/config';

describe('浏览器语言匹配', () => {
  it('简体、繁体（含港台澳与 zh-Hant）、日语与英语各归入对应语言', () => {
    expect(matchLocale(['zh-CN'])).toBe('zh-CN');
    expect(matchLocale(['zh'])).toBe('zh-CN');
    expect(matchLocale(['zh-Hans-CN'])).toBe('zh-CN');
    expect(matchLocale(['zh-SG'])).toBe('zh-CN');
    expect(matchLocale(['zh-HK'])).toBe('zh-TW');
    expect(matchLocale(['zh-MO'])).toBe('zh-TW');
    expect(matchLocale(['zh-Hant-HK'])).toBe('zh-TW');
    expect(matchLocale(['zh-TW'])).toBe('zh-TW');
    expect(matchLocale(['zh-Hant'])).toBe('zh-TW');
    expect(matchLocale(['zh-Hant-TW'])).toBe('zh-TW');
    expect(matchLocale(['ja'])).toBe('ja');
    expect(matchLocale(['ja-JP'])).toBe('ja');
    expect(matchLocale(['en-US'])).toBe('en');
  });

  it('按偏好顺序取第一个受支持的语言，忽略大小写', () => {
    expect(matchLocale(['fr-FR', 'ZH-tw', 'en'])).toBe('zh-TW');
    expect(matchLocale(['fr-FR', 'JA-jp', 'en'])).toBe('ja');
    expect(matchLocale(['en-GB', 'zh-CN'])).toBe('en');
  });

  it('没有受支持的语言时返回 undefined，且不把相似前缀误判为日语', () => {
    expect(matchLocale([])).toBeUndefined();
    expect(matchLocale(['fr-FR', 'ko-KR', 'de'])).toBeUndefined();
    expect(matchLocale(['jv'])).toBeUndefined();
  });

  it('每种语言都有完整的提示文案', () => {
    for (const locale of LOCALES) {
      const prompt = LOCALE_PROMPTS[locale];
      expect(prompt.suggest.length).toBeGreaterThan(0);
      expect(prompt.action.length).toBeGreaterThan(0);
      expect(prompt.dismiss.length).toBeGreaterThan(0);
    }
  });

  it('繁体的菜单名与提示统一为「繁體中文」，不出现国家或地区名称', () => {
    expect(LOCALE_LABELS['zh-TW']).toBe('繁體中文');
    const forbidden = /香港|台灣|台湾|臺灣|澳門|澳门|hong\s*kong|taiwan|macau/i;
    for (const locale of LOCALES) {
      const prompt = LOCALE_PROMPTS[locale];
      expect(forbidden.test(`${LOCALE_LABELS[locale]}${prompt.suggest}${prompt.action}${prompt.dismiss}`)).toBe(false);
    }
  });
});
