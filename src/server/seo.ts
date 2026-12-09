/**
 * SEO 与开放索引核心辅助模块
 * 包含 XML 转义、ISO 日期规范化、多语言 Sitemap xhtml:link 生成以及 Schema.org 结构化数据生成器
 */

import { buildHreflangLinks, localePath, type Locale } from '../i18n/config';
import { localizeLogo } from '../i18n/dictionaries';
import { useTranslations } from '../i18n/messages';
import { buildLogoUrls, svgUrl } from './assets';
import type { SvgMeta } from './svg-meta';
import type { LogoItem } from './types';

/**
 * 转义 XML 特殊字符，保证 Sitemap 等 XML 文档完全符合 W3C 标准
 */
export function escapeXml(str: string | null | undefined): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * 取一组 ISO 日期（YYYY-MM-DD）中的最新值；空集合返回 null。
 * ISO 日期字符串可直接按字典序比较，无需排序。
 */
export function maxIsoDate(values: Iterable<string>): string | null {
  let latest: string | null = null;
  for (const value of values) {
    if (latest === null || value > latest) latest = value;
  }
  return latest;
}

export function formatIsoDate(dateStr?: string | null): string {
  if (!dateStr) return new Date().toISOString().split('T')[0];
  try {
    const normalized = dateStr.includes('T') ? dateStr : dateStr.replace(' ', 'T') + 'Z';
    const d = new Date(normalized);
    if (!isNaN(d.getTime())) {
      return d.toISOString().split('T')[0];
    }
    const d2 = new Date(dateStr);
    if (!isNaN(d2.getTime())) {
      return d2.toISOString().split('T')[0];
    }
  } catch {}
  return new Date().toISOString().split('T')[0];
}

/**
 * 各语言首页的 WebSite 实体 @id：每种语言一份 WebSite（url、name、inLanguage 不同），
 * 默认语言保持 `{site}/#website`，其余为 `{site}/{prefix}#website`，页面级实体的 isPartOf 指向本语言实体。
 */
export function websiteId(siteUrl: string, locale: Locale): string {
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const root = localePath('/', locale);
  return `${cleanSite}${root}#website`;
}

/**
 * 渲染 Sitemap <url> 内部的 <xhtml:link rel="alternate" hreflang="..." href="..." /> 节点（与页面 head 中的集合一致）
 */
export function renderSitemapAlternates(barePath: string, siteUrl: string): string {
  const links = buildHreflangLinks(barePath, siteUrl);
  return links
    .map(
      (link) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(link.hreflang)}" href="${escapeXml(encodeURI(link.href))}" />`
    )
    .join('\n');
}

/**
 * 构建品牌详情内页完整 Schema.org 结构化数据实体列表：
 * BreadcrumbList + WebPage + ImageObject（含多格式 associatedMedia 与 Google 图像版权元数据）+ Brand
 *
 * 取舍说明：
 * 不在数万个程序化详情页（品牌数 × 语言数）输出 FAQPage JSON-LD：
 * 1. Google 自 2023 年 8 月起仅向政府与医疗权威站点展示 FAQ 富媒体结果，普通站点零富媒体收益；
 * 2. 避免在数万个程序化页面中注入高重复度的模板化问答（防 Scaled Content Abuse 信号稀释）。
 */
export function buildLogoDetailSchemas(params: {
  logo: LogoItem;
  locale: Locale;
  siteUrl: string;
  pageTitle: string;
  pageDescription: string;
  svgMeta: SvgMeta;
}): Array<Record<string, any>> {
  const { logo, locale, siteUrl, pageTitle, pageDescription, svgMeta } = params;
  const cleanSite = siteUrl.replace(/\/+$/, '');
  const loc = localizeLogo(logo, locale);
  const t = useTranslations(locale);
  const pagePath = localePath(`/logo/${logo.slug}`, locale);
  const pageUrl = `${cleanSite}${pagePath}`;
  const homeUrl = `${cleanSite}${localePath('/', locale)}`;
  const categoryUrl = `${cleanSite}${localePath(`/category/${logo.category}`, locale)}`;
  const copyrightUrl = `${cleanSite}${localePath('/copyright', locale)}`;
  const logoUrls = buildLogoUrls(logo);
  const svgFullUrl = `${cleanSite}${logoUrls.svg}`;
  const pngFullUrl = `${cleanSite}${logoUrls.png}`;
  const webpFullUrl = `${cleanSite}${logoUrls.webp}`;
  const jpgFullUrl = `${cleanSite}${logoUrls.jpg}`;

  const datePublished = formatIsoDate(logo.createdAt || logo.updatedAt);
  const dateModified = formatIsoDate(logo.updatedAt || logo.createdAt);

  const rightsHolder = {
    '@type': 'Organization',
    name: loc.displayName,
    ...(logo.sourceUrl ? { url: logo.sourceUrl } : {}),
  };

  const associatedMedia: Array<Record<string, any>> = [
    {
      '@type': 'ImageObject',
      name: `${loc.displayName} 1024×1024 Transparent PNG`,
      contentUrl: pngFullUrl,
      encodingFormat: 'image/png',
      width: 1024,
      height: 1024,
    },
    {
      '@type': 'ImageObject',
      name: `${loc.displayName} 1024×1024 Transparent WebP`,
      contentUrl: webpFullUrl,
      encodingFormat: 'image/webp',
      width: 1024,
      height: 1024,
    },
    {
      '@type': 'ImageObject',
      name: `${loc.displayName} 1024×1024 JPEG`,
      contentUrl: jpgFullUrl,
      encodingFormat: 'image/jpeg',
      width: 1024,
      height: 1024,
    },
  ];

  if (logo.darkSvgFile) {
    associatedMedia.push({
      '@type': 'ImageObject',
      name: `${loc.displayName} Dark Mode Official SVG`,
      contentUrl: `${cleanSite}${svgUrl(logo.darkSvgFile)}`,
      encodingFormat: 'image/svg+xml',
    });
  }

  if (logo.wordmarkFile) {
    associatedMedia.push({
      '@type': 'ImageObject',
      name: `${loc.displayName} Official Wordmark SVG`,
      contentUrl: `${cleanSite}${svgUrl(logo.wordmarkFile)}`,
      encodingFormat: 'image/svg+xml',
    });
  }

  const alternateNames = Array.from(
    new Set(
      [
        logo.name,
        logo.enName,
        loc.displayName,
        loc.secondaryName,
        ...(loc.localizedAliases ?? []),
        ...(logo.aliases ?? []),
      ].filter(Boolean)
    )
  );

  const suffixLabel = t.vectorLogoSuffix;
  const copyrightNoticeText = t.seo.copyrightNotice(loc.displayName);
  const creditText = t.seo.creditText(loc.displayName);
  const primaryImageName =
    loc.secondaryName && loc.secondaryName.toLowerCase() !== loc.displayName.toLowerCase()
      ? `${loc.displayName} (${loc.secondaryName}) ${suffixLabel}`
      : `${loc.displayName} ${suffixLabel}`;

  // SVG 矢量图可无损缩放到任意分辨率；当 viewBox 固有数值较小（如 0 0 100 100 或 0 0 24 24）时，
  // 按原宽高比等比归一化到至少 1024px 边长（与本站 1024px 高清 PNG 导出对齐），
  // 避免 Google Images / Discover 爬虫将矢量图误判为低分辨率小缩略图。
  const vbRatio = svgMeta.vbWidth > 0 && svgMeta.vbHeight > 0 ? svgMeta.vbWidth / svgMeta.vbHeight : 1;
  const schemaWidth =
    svgMeta.vbWidth >= 1024 || svgMeta.vbHeight >= 1024
      ? Math.round(svgMeta.vbWidth)
      : vbRatio >= 1
        ? 1024
        : Math.max(1, Math.round(1024 * vbRatio));
  const schemaHeight =
    svgMeta.vbWidth >= 1024 || svgMeta.vbHeight >= 1024
      ? Math.round(svgMeta.vbHeight)
      : vbRatio >= 1
        ? Math.max(1, Math.round(1024 / vbRatio))
        : 1024;

  return [
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: t.breadcrumbHome,
          item: homeUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: loc.localizedCategoryName,
          item: categoryUrl,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: `${loc.displayName} ${suffixLabel}`,
          item: pageUrl,
        },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      inLanguage: locale,
      datePublished,
      dateModified,
      keywords: loc.localizedTags.join(', '),
      isPartOf: {
        '@id': websiteId(cleanSite, locale),
      },
      breadcrumb: {
        '@id': `${pageUrl}#breadcrumb`,
      },
      primaryImageOfPage: {
        '@id': `${pageUrl}#primaryimage`,
      },
      mainEntity: {
        '@id': `${pageUrl}#primaryimage`,
      },
      about: {
        '@id': `${pageUrl}#brand`,
      },
      significantLink: categoryUrl,
    },
    {
      '@type': 'ImageObject',
      '@id': `${pageUrl}#primaryimage`,
      url: svgFullUrl,
      contentUrl: svgFullUrl,
      thumbnailUrl: pngFullUrl,
      width: schemaWidth,
      height: schemaHeight,
      representativeOfPage: true,
      contentSize: svgMeta.formattedSize,
      name: primaryImageName,
      caption: `${loc.displayName} SVG Vector Logo (viewBox ${svgMeta.viewBox}, ${svgMeta.formattedSize}, ${ logo.brandColor.toUpperCase() })`,
      description: pageDescription,
      fileFormat: 'image/svg+xml',
      encodingFormat: 'image/svg+xml',
      creator: rightsHolder,
      author: rightsHolder,
      copyrightHolder: rightsHolder,
      copyrightNotice: copyrightNoticeText,
      license: copyrightUrl,
      acquireLicensePage: `${copyrightUrl}#dmca`,
      creditText,
      about: {
        '@id': `${pageUrl}#brand`,
      },
      associatedMedia,
    },
    {
      '@type': 'Brand',
      '@id': `${pageUrl}#brand`,
      name: loc.displayName,
      alternateName: alternateNames,
      description: loc.localizedDescription,
      logo: svgFullUrl,
      image: pngFullUrl,
      ...(logo.sourceUrl
        ? {
            url: logo.sourceUrl,
            sameAs: [logo.sourceUrl],
          }
        : {}),
    },
  ];
}
