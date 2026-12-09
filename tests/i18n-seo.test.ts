import { describe, expect, it } from 'bun:test';
import libraryData from '../src/data/library.generated.json';
import { buildAiDoc } from '../src/data/ai/docs';
import { getUpstreamSourceRepo, UPSTREAM_SOURCE_REPOS } from '../src/data/sources';
import {
  buildHreflangLinks,
  buildLocaleAlternates,
  LOCALES,
  LOCALE_LABELS,
  localePath,
  resolveRouteLocale,
  stripLocalePrefix,
} from '../src/i18n/config';
import { localizeLogo } from '../src/i18n/dictionaries';
import { hasChinese, toSimplified, toTraditional } from '../src/i18n/zh-convert';
import { buildLogoDetailSchemas, websiteId } from '../src/server/seo';
import { extractSvgMeta, formatSvgForCodeDisplay } from '../src/server/svg-meta';
import type { LogoItem } from '../src/server/types';

const SITE_URL = 'https://example.com';

const SAMPLE_ALIPAY: LogoItem = {
  id: 'alipay',
  slug: 'alipay',
  name: '支付宝',
  enName: 'Alipay',
  svgFile: 'alipay.svg',
  darkSvgFile: 'alipay-dark.svg',
  wordmarkFile: 'alipay-wordmark.svg',
  category: 'pay',
  categoryName: '金融支付',
  brandColor: '#1677FF',
  palette: ['#1677FF', '#0C6BFC', '#0562FA'],
  description: '支付宝（Alipay）矢量标志及品牌图形资产',
  tags: ['支付宝', 'Alipay', '矢量Logo', 'SVG下载', '金融支付'],
  svgContent:
    '<svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g"><stop stop-color="#1677FF"/></linearGradient></defs><path d="M0 0h1024v1024H0z"/><circle cx="512" cy="512" r="200"/></svg>',
  sourceUrl: 'https://www.alipay.com',
  createdAt: '2026-09-20 08:00:00',
  updatedAt: '2026-10-10 12:00:00',
};

describe('1. 多语言路由解析与防重复/防爬虫陷阱', () => {
  it('stripLocalePrefix 与 localePath 在五种语言路径下具备双向幂等性', () => {
    const barePaths = ['/', '/logo/alipay', '/category/aigc', '/copyright', '/licenses', '/ai/mcp', '/ai/api.md', '/?page=2', '/ai'];

    for (const bare of barePaths) {
      for (const loc of LOCALES) {
        const localized = localePath(bare, loc);
        const stripped = stripLocalePrefix(localized);
        expect(stripped.locale).toBe(loc);
        expect(stripped.barePath).toBe(bare);
        expect(localePath(localized, loc)).toBe(localized);
      }
    }
  });

  it('zh-CN 保持无前缀根路径，其余语言挂载 /zh-tw、/ja、/en', () => {
    expect(LOCALES).toEqual(['zh-CN', 'zh-TW', 'ja', 'en']);
    expect(localePath('/', 'zh-CN')).toBe('/');
    expect(localePath('/logo/alipay', 'zh-CN')).toBe('/logo/alipay');
    expect(localePath('/', 'zh-TW')).toBe('/zh-tw');
    expect(localePath('/category/aigc', 'zh-TW')).toBe('/zh-tw/category/aigc');
    expect(localePath('/logo/alipay', 'ja')).toBe('/ja/logo/alipay');
    expect(localePath('/copyright', 'en')).toBe('/en/copyright');
    expect(LOCALE_LABELS['zh-CN']).toBe('简体中文');
    expect(LOCALE_LABELS['zh-TW']).toBe('繁體中文');
    expect(LOCALE_LABELS.ja).toBe('日本語');
    expect(LOCALE_LABELS.en).toBe('English');
  });

  it('resolveRouteLocale：/zh-tw、/ja、/en 是独立语言；/zh-hk 与 /zh-hant 等别名及大小写永久 301；非法前缀 404', () => {
    expect(resolveRouteLocale('ja', new URL('https://example.com/ja'))).toEqual({ kind: 'ok', locale: 'ja' });
    expect(resolveRouteLocale('zh-tw', new URL('https://example.com/zh-tw/logo/alipay'))).toEqual({
      kind: 'ok',
      locale: 'zh-TW',
    });

    expect(resolveRouteLocale('zh-cn', new URL('https://example.com/zh-cn/logo/alipay?from=1'))).toEqual({
      kind: 'redirect',
      location: '/logo/alipay?from=1',
      status: 301,
    });
    expect(resolveRouteLocale('zh-CN', new URL('https://example.com/zh-CN'))).toEqual({
      kind: 'redirect',
      location: '/',
      status: 301,
    });
    expect(resolveRouteLocale('zh-hans', new URL('https://example.com/zh-hans/copyright'))).toEqual({
      kind: 'redirect',
      location: '/copyright',
      status: 301,
    });
    expect(resolveRouteLocale('zh-hant', new URL('https://example.com/zh-hant/logo/alipay'))).toEqual({
      kind: 'redirect',
      location: '/zh-tw/logo/alipay',
      status: 301,
    });
    expect(resolveRouteLocale('zh-hk', new URL('https://example.com/zh-hk/logo/android'))).toEqual({
      kind: 'redirect',
      location: '/zh-tw/logo/android',
      status: 301,
    });
    expect(resolveRouteLocale('ZH-HK', new URL('https://example.com/ZH-HK/logo/alipay?q=1'))).toEqual({
      kind: 'redirect',
      location: '/zh-tw/logo/alipay?q=1',
      status: 301,
    });
    expect(resolveRouteLocale('JA', new URL('https://example.com/JA'))).toEqual({
      kind: 'redirect',
      location: '/ja',
      status: 301,
    });
    expect(resolveRouteLocale('EN', new URL('https://example.com/EN/logo/deepseek'))).toEqual({
      kind: 'redirect',
      location: '/en/logo/deepseek',
      status: 301,
    });

    for (const invalid of ['fr', 'hongkong', 'taiwan', 'zh', 'jp', undefined]) {
      expect(resolveRouteLocale(invalid, new URL('https://example.com/x/logo/alipay'))).toEqual({ kind: 'not_found' });
    }
  });
});

describe('2. Hreflang 全网双向闭环与 Google Hreflang 规则校验', () => {
  it('任一路径的 hreflang 集合包含全部语言自引用、繁简兜底（zh-TW / zh-HK / zh-Hant 同指 /zh-tw）与指向默认语言的 x-default', () => {
    const paths = ['/', '/category/aigc', '/logo/alipay', '/copyright', '/licenses', '/ai/api', '/?page=3'];

    for (const barePath of paths) {
      const links = buildHreflangLinks(barePath, SITE_URL);
      expect(links.map((l) => l.hreflang)).toEqual([
        'zh-CN',
        'zh-Hans',
        'zh-TW',
        'zh-HK',
        'zh-Hant',
        'ja',
        'en',
        'x-default',
      ]);

      for (const loc of LOCALES) {
        const expectedCanonical = `${SITE_URL}${localePath(barePath, loc)}`;
        expect(links.find((l) => l.hreflang === loc)?.href).toBe(expectedCanonical);
      }

      const twCanonical = `${SITE_URL}${localePath(barePath, 'zh-TW')}`;
      expect(links.find((l) => l.hreflang === 'zh-Hans')?.href).toBe(`${SITE_URL}${localePath(barePath, 'zh-CN')}`);
      expect(links.find((l) => l.hreflang === 'zh-TW')?.href).toBe(twCanonical);
      expect(links.find((l) => l.hreflang === 'zh-HK')?.href).toBe(twCanonical);
      expect(links.find((l) => l.hreflang === 'zh-Hant')?.href).toBe(twCanonical);
      expect(links.find((l) => l.hreflang === 'x-default')?.href).toBe(`${SITE_URL}${localePath(barePath, 'zh-CN')}`);

      // 每个语言版本输出的集合完全一致（双向互指），且全部为完整 URL
      for (const link of links) expect(link.href.startsWith(`${SITE_URL}/`) || link.href === SITE_URL).toBe(true);
      expect(new Set(links.map((l) => l.hreflang)).size).toBe(links.length);
    }
  });

  it('alternates 为每种语言给出完整地址，键与 LOCALES 一一对应', () => {
    const alternates = buildLocaleAlternates('/logo/alipay', SITE_URL);
    expect(Object.keys(alternates)).toEqual([...LOCALES]);
    expect(alternates['zh-CN']).toBe(`${SITE_URL}/logo/alipay`);
    expect(alternates['zh-TW']).toBe(`${SITE_URL}/zh-tw/logo/alipay`);
    expect(alternates.ja).toBe(`${SITE_URL}/ja/logo/alipay`);
  });
});

describe('3. 品牌本地化与全库中文品牌四语种完整性校验', () => {
  it('支付宝 (Alipay) 在四种语言下的主副名称与分类准确切换', () => {
    const cn = localizeLogo(SAMPLE_ALIPAY, 'zh-CN');
    expect(cn.displayName).toBe('支付宝');
    expect(cn.secondaryName).toBe('Alipay');
    expect(cn.localizedCategoryName).toBe('金融支付');

    const tw = localizeLogo(SAMPLE_ALIPAY, 'zh-TW');
    expect(tw.displayName).toBe('支付寶');
    expect(tw.secondaryName).toBe('Alipay');
    expect(tw.localizedCategoryName).toBe('金融支付');

    const ja = localizeLogo(SAMPLE_ALIPAY, 'ja');
    expect(ja.displayName).toBe('Alipay');
    expect(ja.secondaryName).toBe('支付宝');
    expect(ja.localizedCategoryName).toBe('金融・決済');
    expect(ja.localizedDescription).toContain('公式ベクターロゴ');
    expect(ja.localizedTags).not.toContain('金融支付');

    const en = localizeLogo(SAMPLE_ALIPAY, 'en');
    expect(en.displayName).toBe('Alipay');
    expect(en.secondaryName).toBe('支付宝');
    expect(en.localizedCategoryName).toBe('Finance & Pay');
  });

  it('简繁双向转换准确无误', () => {
    expect(toTraditional('人工智能与高清图标', 'zh-TW')).toBe('人工智慧與高畫質圖示');
    expect(toSimplified('支付寶 清華大學 嗶哩嗶哩 螞蟻集團')).toBe(
      '支付宝 清华大学 哔哩哔哩 蚂蚁集团'
    );
  });

  it('陈旧模板分类与重名括号自动修正（如 Android 从工具产品归入企业组织后不串台、不重复括号）', () => {
    const android: LogoItem = {
      ...SAMPLE_ALIPAY,
      id: 'android',
      slug: 'android',
      name: 'Android',
      enName: 'Android',
      category: 'company',
      categoryName: '企业组织',
      description: 'Android 官方标志，工具产品分类，提供 SVG 矢量图下载与源码复制，支持无损缩放。',
      tags: ['Android', '工具产品'],
    };
    const cn = localizeLogo(android, 'zh-CN');
    expect(cn.localizedCategoryName).toBe('企业组织');
    expect(cn.localizedDescription).toContain('企业组织');
    expect(cn.localizedDescription).not.toContain('工具产品');
    expect(cn.localizedDescription).not.toContain('Android（Android）');
    expect(cn.localizedTags).toContain('企业组织');
    expect(cn.localizedTags).not.toContain('工具产品');
  });

  it('遍历 library.generated.json 全部含中文品牌，五语种下均非空且日英主名不含未转换中文', () => {
    const entries = (libraryData as any).entries as LogoItem[];
    const zhEntries = entries.filter((e) => hasChinese(e.name));
    expect(zhEntries.length).toBeGreaterThanOrEqual(790);

    for (const entry of zhEntries) {
      for (const locale of LOCALES) {
        const loc = localizeLogo(
          {
            ...entry,
            svgContent: '<svg viewBox="0 0 100 100"></svg>',
            palette: entry.palette || [entry.brandColor],
            tags: entry.tags || [],
          },
          locale
        );
        expect(loc.displayName.length).toBeGreaterThan(0);
        expect(loc.secondaryName.length).toBeGreaterThan(0);
        expect(loc.localizedCategoryName.length).toBeGreaterThan(0);
        expect(loc.localizedDescription.length).toBeGreaterThan(0);

        if (locale === 'en') {
          expect(hasChinese(loc.displayName)).toBe(false);
          expect(hasChinese(loc.localizedCategoryName)).toBe(false);
        }
        if (locale === 'ja') {
          expect(hasChinese(loc.displayName)).toBe(false);
        }
      }
    }
  });
});

describe('3b. WebSite 实体按语言区分', () => {
  it('默认语言沿用 /#website，其余语言为 /{prefix}#website', () => {
    expect(websiteId(SITE_URL, 'zh-CN')).toBe(`${SITE_URL}/#website`);
    expect(websiteId(SITE_URL, 'ja')).toBe(`${SITE_URL}/ja#website`);
    expect(websiteId(SITE_URL, 'zh-TW')).toBe(`${SITE_URL}/zh-tw#website`);
  });
});

describe('4. SVG 工程参数提取与 Google Schema.org 结构化数据完整性校验', () => {
  it('extractSvgMeta 精确提取 viewBox、宽高比、字节数、节点数、渐变与 WCAG 对比度，formatSvgForCodeDisplay 截断超长 base64', () => {
    const meta = extractSvgMeta(SAMPLE_ALIPAY.svgContent, SAMPLE_ALIPAY.brandColor);
    expect(meta.viewBox).toBe('0 0 1024 1024');
    expect(meta.aspectRatioLabel).toBe('1:1');
    expect(meta.byteSize).toBeGreaterThan(100);
    expect(meta.pathCount).toBe(2);
    expect(meta.hasGradient).toBe(true);
    expect(meta.rgbString).toBe('rgb(22, 119, 255)');
    expect(meta.contrastOnWhite).toBeGreaterThan(3);
    expect(meta.contrastOnDark).toBeGreaterThan(3);

    const b64Svg = `<svg viewBox="0 0 100 100"><image xlink:href="data:image/png;base64,${'A'.repeat(500)}"/></svg>`;
    const codeDisplay = formatSvgForCodeDisplay(b64Svg, '...[omitted]...');
    expect(codeDisplay.isTruncated).toBe(true);
    expect(codeDisplay.displaySvg).toContain('...[omitted]...');
    expect(codeDisplay.displaySvg.length).toBeLessThan(200);
  });

  it('buildLogoDetailSchemas 生成四大核心权威实体（剔除无效模板化 FAQPage），小 viewBox 自动归一化到 1024px', () => {
    const smallVbLogo: LogoItem = {
      ...SAMPLE_ALIPAY,
      svgContent: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h100v100H0z"/></svg>',
    };
    const meta = extractSvgMeta(smallVbLogo.svgContent, smallVbLogo.brandColor);
    expect(meta.vbWidth).toBe(100);
    expect(meta.vbHeight).toBe(100);

    for (const locale of LOCALES) {
      const schemas = buildLogoDetailSchemas({
        logo: smallVbLogo,
        locale,
        siteUrl: SITE_URL,
        pageTitle: 'Test Title',
        pageDescription: 'Test Description',
        svgMeta: meta,
      });

      const types = schemas.map((s) => s['@type']);
      expect(types).toEqual(['BreadcrumbList', 'WebPage', 'ImageObject', 'Brand']);

      const webPage = schemas.find((s) => s['@type'] === 'WebPage')!;
      expect(webPage.inLanguage).toBe(locale);
      expect(webPage.url).toBe(`${SITE_URL}${localePath('/logo/alipay', locale)}`);
      expect(webPage.isPartOf['@id']).toBe(websiteId(SITE_URL, locale));
      expect(webPage.datePublished).toBe('2026-09-20');
      expect(webPage.dateModified).toBe('2026-10-10');
      expect(webPage.breadcrumb['@id']).toContain('#breadcrumb');
      expect(webPage.about['@id']).toContain('#brand');
      expect(typeof webPage.keywords).toBe('string');

      const imageObj = schemas.find((s) => s['@type'] === 'ImageObject')!;
      expect(imageObj.width).toBe(1024);
      expect(imageObj.height).toBe(1024);
      expect(imageObj.representativeOfPage).toBe(true);
      expect(imageObj.thumbnailUrl).toBe(`${SITE_URL}/logos/alipay.png`);
      expect(imageObj.associatedMedia.length).toBe(5); // PNG, WebP, JPG, Dark SVG, Wordmark SVG

      const brand = schemas.find((s) => s['@type'] === 'Brand')!;
      expect(brand.sameAs).toEqual(['https://www.alipay.com']);
      expect(brand.alternateName).toContain('Alipay');
      expect(brand.alternateName).toContain('支付宝');
    }
  });

  it('AI 接入文档支持四种语言本地化生成', () => {
    for (const slug of ['api', 'mcp', 'skills'] as const) {
      for (const locale of LOCALES) {
        const doc = buildAiDoc(slug, SITE_URL, locale);
        expect(doc.title.length).toBeGreaterThan(0);
        expect(doc.sections.length).toBeGreaterThan(0);
        if (locale === 'en') {
          expect(hasChinese(doc.title)).toBe(false);
          expect(hasChinese(doc.lead)).toBe(false);
        }
      }
    }
  });

  it('上游 GitHub 开源仓库注册表（29 个数据源）元数据与四语言描述完整', () => {
    expect(UPSTREAM_SOURCE_REPOS.length).toBe(29);
    const seenIds = new Set<string>();
    const seenRepos = new Set<string>();

    for (const item of UPSTREAM_SOURCE_REPOS) {
      expect(seenIds.has(item.id)).toBe(false);
      expect(seenRepos.has(item.repo)).toBe(false);
      seenIds.add(item.id);
      seenRepos.add(item.repo);

      expect(item.url).toBe(`https://github.com/${item.repo}`);
      expect(item.licenseUrl.startsWith('https://github.com/')).toBe(true);
      expect(item.author.length).toBeGreaterThan(0);
      expect(getUpstreamSourceRepo(item.id)?.repo).toBe(item.repo);

      for (const locale of LOCALES) {
        expect(item.domain[locale].length).toBeGreaterThan(0);
        expect(item.description[locale].length).toBeGreaterThan(0);
      }
    }
  });
});
