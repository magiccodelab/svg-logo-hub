import { describe, expect, it } from 'bun:test';
import { buildLogoUrls, matchRasterPath, rasterContentType, svgUrl } from '../src/server/assets';
import {
  PUBLIC_API_LIMIT_MAX,
  parseOrder,
  parseSort,
  parseLocale,
  publicLimit,
  toLocalizedPublicLogo,
} from '../src/server/serialize';
import { LOCALES } from '../src/i18n/config';
import { getSiteUrl } from '../src/server/site';
import { buildSortOrderBy } from '../src/server/db';
import { buildListingUrl } from '../src/server/page-loaders';
import { computeAdaptivePreviewSize, ensureSvgViewBox, extractSvgMeta } from '../src/server/svg-meta';
import type { LogoItem } from '../src/server/types';

const logo: LogoItem = {
  id: 'alipay',
  slug: 'alipay',
  name: '支付宝',
  enName: 'Alipay',
  svgFile: 'library/svglogo/pay/alipay.svg',
  category: 'pay',
  categoryName: '金融支付',
  brandColor: '#1677FF',
  palette: ['#1677FF'],
  description: '第三方支付平台',
  tags: ['支付'],
  svgContent: '<svg></svg>',
  darkSvgContent: '<svg data-dark></svg>',
  wordmarkSvgContent: '<svg data-wordmark></svg>',
};

describe('资源 URL', () => {
  it('静态 SVG 保留子目录斜杠', () => {
    expect(svgUrl('library/svglogo/pay/alipay.svg')).toBe('/logos/library/svglogo/pay/alipay.svg');
  });

  it('urls 同时给出页面、矢量与三种栅格格式', () => {
    expect(buildLogoUrls(logo)).toEqual({
      page: '/logo/alipay',
      svg: '/logos/library/svglogo/pay/alipay.svg',
      png: '/logos/alipay.png',
      jpg: '/logos/alipay.jpg',
      webp: '/logos/alipay.webp',
    });
  });

  it('slug 中的特殊字符按段编码', () => {
    expect(buildLogoUrls({ slug: 'a/b', svgFile: 'x.svg' }).png).toBe('/logos/a%2Fb.png');
  });

  it('详情页地址随语言带前缀，矢量与栅格图地址与语言无关', () => {
    for (const [locale, page] of [
      ['zh-CN', '/logo/alipay'],
      ['zh-TW', '/zh-tw/logo/alipay'],
      ['ja', '/ja/logo/alipay'],
      ['en', '/en/logo/alipay'],
    ] as const) {
      const urls = buildLogoUrls(logo, locale);
      expect(urls.page).toBe(page);
      expect(urls.svg).toBe('/logos/library/svglogo/pay/alipay.svg');
      expect(urls.png).toBe('/logos/alipay.png');
    }
  });

  it('对外序列化默认剥离全部 SVG 源码但始终带 urls', () => {
    const slim = toLocalizedPublicLogo(logo, 'zh-CN', false);
    expect(slim.urls.png).toBe('/logos/alipay.png');
    expect('svgContent' in slim).toBe(false);
    expect('darkSvgContent' in slim).toBe(false);
    expect('wordmarkSvgContent' in slim).toBe(false);
    expect('localized' in slim).toBe(false);

    const full = toLocalizedPublicLogo(logo, 'zh-CN', true);
    expect('svgContent' in full ? full.svgContent : null).toBe('<svg></svg>');
    expect('wordmarkSvgContent' in full ? full.wordmarkSvgContent : null).toBe('<svg data-wordmark></svg>');
    expect(full.urls.page).toBe('/logo/alipay');
  });

  it('默认语言保留原始元数据字段', () => {
    const slim = toLocalizedPublicLogo(logo, 'zh-CN', false);
    expect(slim.locale).toBe('zh-CN');
    expect(slim.name).toBe('支付宝');
    expect(slim.nameZhCN).toBe('支付宝');
    expect(slim.svgFile).toBe('library/svglogo/pay/alipay.svg');
    expect(slim.brandColor).toBe('#1677FF');
    expect(slim.tags).toEqual(['支付']);
  });

  it('非默认语言返回本地化字段、带前缀的详情页与全部语言 alternates', () => {
    const ja = toLocalizedPublicLogo(logo, 'ja', false);
    expect(ja.locale).toBe('ja');
    expect(ja.name).toBe('Alipay');
    expect(ja.enName).toBe('支付宝');
    expect(ja.nameZhCN).toBe('支付宝');
    expect(ja.categoryName).toBe('金融・決済');
    expect(ja.urls.page).toBe('/ja/logo/alipay');
    expect(ja.urls.png).toBe('/logos/alipay.png');
    expect(Object.keys(ja.alternates)).toEqual([...LOCALES]);
    const site = getSiteUrl();
    expect(ja.alternates['zh-CN']).toBe(`${site}/logo/alipay`);
    expect(ja.alternates['zh-TW']).toBe(`${site}/zh-tw/logo/alipay`);
    expect(ja.alternates.en).toBe(`${site}/en/logo/alipay`);

    const tw = toLocalizedPublicLogo(logo, 'zh-TW', false);
    expect(tw.name).toBe('支付寶');
    expect(tw.urls.page).toBe('/zh-tw/logo/alipay');
  });

  it('优先使用入库生成的本地化文本', () => {
    const withStored: LogoItem = {
      ...logo,
      localized: { locale: 'en', name: 'Alipay Override', secondaryName: '支付宝', description: 'stored', tags: ['x'] },
    };
    const en = toLocalizedPublicLogo(withStored, 'en', false);
    expect(en.name).toBe('Alipay Override');
    expect(en.description).toBe('stored');
    expect(en.tags).toEqual(['x']);
    // 入库文本属于其他语言时不得误用
    expect(toLocalizedPublicLogo(withStored, 'ja', false).name).toBe('Alipay');
  });

  it('lang 参数大小写不敏感，兼容 zh-hk / zh-hant 归一为 zh-TW，缺省为默认语言，非法值报错', () => {
    expect(parseLocale(null)).toEqual({ ok: true, locale: 'zh-CN' });
    expect(parseLocale('')).toEqual({ ok: true, locale: 'zh-CN' });
    expect(parseLocale('ZH-hk')).toEqual({ ok: true, locale: 'zh-TW' });
    expect(parseLocale('zh-hant')).toEqual({ ok: true, locale: 'zh-TW' });
    expect(parseLocale(' ja ')).toEqual({ ok: true, locale: 'ja' });
    expect(parseLocale('fr')).toEqual({ ok: false, error: 'invalid_locale' });
    expect(parseLocale('zh')).toEqual({ ok: false, error: 'invalid_locale' });
  });
});

describe('栅格路径识别', () => {
  it('只命中四种栅格扩展名', () => {
    expect(matchRasterPath('/logos/alipay.png')).toEqual({ slug: 'alipay', ext: 'png' });
    expect(matchRasterPath('/logos/alipay.jpg')).toEqual({ slug: 'alipay', ext: 'jpg' });
    expect(matchRasterPath('/logos/alipay.jpeg')).toEqual({ slug: 'alipay', ext: 'jpeg' });
    expect(matchRasterPath('/logos/alipay.webp')).toEqual({ slug: 'alipay', ext: 'webp' });
  });

  it('放行静态矢量与嵌套目录', () => {
    expect(matchRasterPath('/logos/alipay.svg')).toBeNull();
    expect(matchRasterPath('/logos/library/svglogo/pay/alipay.png')).toBeNull();
    expect(matchRasterPath('/logos/alipay')).toBeNull();
  });

  it('slug 内允许点号', () => {
    expect(matchRasterPath('/logos/cncf.landscape.png')).toEqual({ slug: 'cncf.landscape', ext: 'png' });
  });

  it('畸形百分号编码不当作栅格请求（不抛错）', () => {
    expect(matchRasterPath('/logos/%E0.png')).toBeNull();
    expect(matchRasterPath('/logos/%ZZ.webp')).toBeNull();
    expect(matchRasterPath('/logos/alipay%20logo.png')).toEqual({ slug: 'alipay logo', ext: 'png' });
  });

  it('Content-Type 映射', () => {
    expect(rasterContentType('png')).toBe('image/png');
    expect(rasterContentType('jpg')).toBe('image/jpeg');
    expect(rasterContentType('jpeg')).toBe('image/jpeg');
    expect(rasterContentType('webp')).toBe('image/webp');
  });
});

describe('对外 API limit 上限', () => {
  it('缺省即封顶', () => {
    expect(publicLimit(null)).toBe(PUBLIC_API_LIMIT_MAX);
    expect(publicLimit(null)).toBe(20);
  });

  it('显式值取较小者', () => {
    expect(publicLimit('5')).toBe(5);
    expect(publicLimit('50')).toBe(PUBLIC_API_LIMIT_MAX);
  });

  it('非法值回退到封顶', () => {
    expect(publicLimit('abc')).toBe(PUBLIC_API_LIMIT_MAX);
    expect(publicLimit('-3')).toBe(PUBLIC_API_LIMIT_MAX);
    expect(publicLimit('0')).toBe(PUBLIC_API_LIMIT_MAX);
  });
});

describe('sort 参数解析', () => {
  it('只认 latest / name，其余回退 default', () => {
    expect(parseSort('latest')).toBe('latest');
    expect(parseSort('name')).toBe('name');
    expect(parseSort(' latest ')).toBe('latest');
    expect(parseSort('updated')).toBe('default');
    expect(parseSort('')).toBe('default');
    expect(parseSort(null)).toBe('default');
  });

  it('order 只认 asc / desc（不区分大小写），其余交给自然方向', () => {
    expect(parseOrder('asc')).toBe('asc');
    expect(parseOrder(' DESC ')).toBe('desc');
    expect(parseOrder('up')).toBeUndefined();
    expect(parseOrder(null)).toBeUndefined();
  });

  it('ORDER BY 片段：方向只作用于更新时间与名称', () => {
    expect(buildSortOrderBy('latest')).toBe('updated_at DESC, rowid DESC');
    expect(buildSortOrderBy('latest', 'asc')).toBe('updated_at ASC, rowid ASC');
    expect(buildSortOrderBy('name', 'desc')).toContain('name COLLATE NOCASE DESC');
    expect(buildSortOrderBy('default', 'desc')).toBe('sort_order ASC, id ASC');
  });
});

describe('列表 URL', () => {
  const home = { category: 'all', q: '', page: 1, sort: 'default' as const, order: 'asc' as const };

  it('自然方向不写 order，非自然方向才带上', () => {
    expect(buildListingUrl(home, { sort: 'name' }, 'zh-CN')).toBe('/?sort=name');
    expect(buildListingUrl(home, { sort: 'name', order: 'desc' }, 'zh-CN')).toBe('/?sort=name&order=desc');
    expect(buildListingUrl(home, { sort: 'latest', order: 'asc' }, 'en')).toBe('/en?sort=latest&order=asc');
  });

  it('切换排序时方向回到该排序的自然方向', () => {
    const current = { ...home, sort: 'name' as const, order: 'desc' as const };
    expect(buildListingUrl(current, { sort: 'latest' }, 'zh-CN')).toBe('/?sort=latest');
  });

  it('切换分类时页码归 1，保留关键词与排序', () => {
    const current = { ...home, q: 'pay', page: 3, sort: 'name' as const, order: 'desc' as const };
    expect(buildListingUrl(current, { category: 'pay' }, 'zh-CN')).toBe('/category/pay?q=pay&sort=name&order=desc');
    expect(buildListingUrl({ ...current, category: 'pay' }, { page: 2 }, 'zh-CN')).toBe('/category/pay?q=pay&sort=name&order=desc&page=2');
  });
});

describe('SVG 智能自适应预览尺寸', () => {
  it('小尺寸 1:1 方形图标（如 18×18、46×46）统一自适应放大到 200×200', () => {
    expect(computeAdaptivePreviewSize(18, 18)).toEqual({
      previewWidth: 200,
      previewHeight: 200,
    });
    expect(computeAdaptivePreviewSize(46, 46)).toEqual({
      previewWidth: 200,
      previewHeight: 200,
    });
  });

  it('宽扁横版标志按等视觉面积放宽宽度并保持原生宽高比', () => {
    const tencent = computeAdaptivePreviewSize(153, 24);
    expect(tencent.previewWidth).toBe(420);
    expect(tencent.previewHeight).toBe(66);

    const kingdee = computeAdaptivePreviewSize(62, 29);
    expect(kingdee.previewWidth).toBeGreaterThan(250);
    expect(Math.abs(kingdee.previewWidth / kingdee.previewHeight - 62 / 29)).toBeLessThan(0.03);
  });

  it('竖版标志限制最大高度并保持原生宽高比', () => {
    const tall = computeAdaptivePreviewSize(50, 100);
    expect(tall.previewHeight).toBeLessThanOrEqual(228);
    expect(Math.abs(tall.previewWidth / tall.previewHeight - 0.5)).toBeLessThan(0.02);
  });

  it('非法或零尺寸安全回退到 200×200', () => {
    expect(computeAdaptivePreviewSize(0, 0)).toEqual({
      previewWidth: 200,
      previewHeight: 200,
    });
    expect(computeAdaptivePreviewSize(Number.NaN, -10)).toEqual({
      previewWidth: 200,
      previewHeight: 200,
    });
  });

  it('extractSvgMeta 仅从根 <svg> 提取宽高，避免误取内部节点属性', () => {
    const svg = '<svg viewBox="0 0 46 46"><rect width="12" height="12"/></svg>';
    const meta = extractSvgMeta(svg, '#ff6900');
    expect(meta.vbWidth).toBe(46);
    expect(meta.vbHeight).toBe(46);
    expect(meta.previewWidth).toBe(200);
    expect(meta.previewHeight).toBe(200);
  });

  it('ensureSvgViewBox 为缺失 viewBox 的小尺寸 SVG 补齐坐标系，已有 viewBox 保持不变', () => {
    const raw = '<svg width="46" height="46" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h46v46H0z"/></svg>';
    const normalized = ensureSvgViewBox(raw);
    expect(normalized).toContain('viewBox="0 0 46 46"');
    expect(normalized).toContain('width="46" height="46"');

    const withVb = '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M0 0h24v24H0z"/></svg>';
    expect(ensureSvgViewBox(withVb)).toBe(withVb);

    const noDims = '<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h10v10H0z"/></svg>';
    expect(ensureSvgViewBox(noDims)).toBe(noDims);
  });
});
