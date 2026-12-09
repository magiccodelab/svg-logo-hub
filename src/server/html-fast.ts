// 高频 HTML 片段直出与按入库版本缓存模块：
// 1. 列表页每次渲染 48 张标志卡片，若逐张经过 Astro 异步组件帧（48 × LogoCard + 96 × Icon）会产生大量短命 Promise 与缓冲区分配；
//    此处直接以严格转义的纯字符串拼接完全等价的卡片 DOM，将 48 张卡片渲染耗时压至 <0.1ms；
// 2. 全局搜索对话框（SearchModal）的 12 个精选推荐项在全站每个页面都会渲染，按 (locale, seedRevision) 预渲染缓存后，
//    消除每个页面请求重复触发的 12 次数据库查询与本地化计算。
import { renderIconSvg } from '../data/icon-map';
import { localePath, type Locale } from '../i18n/config';
import { localizeLogo } from '../i18n/dictionaries';
import { useTranslations } from '../i18n/messages';
import { svgUrl } from './assets';
import { getSafeBrandColors } from './colors';
import { getLogoSummaryBySlug, getSeedRevision } from './db';
import type { LogoItem } from './types';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const COPY_ICON_14 = renderIconSvg('Copy', 14);
const DOWNLOAD_ICON_14 = renderIconSvg('Download', 14);
const IMG_CLASS = 'logo-art absolute inset-0 m-auto w-[58%] h-[50%] object-contain select-none pointer-events-none';

/** 批量直出与 LogoCard.astro 100% 等价的 HTML 字符串 */
export function renderLogoCardsHtml(
  logos: readonly LogoItem[],
  locale: Locale = 'zh-CN',
  eagerCount = 0
): string {
  if (logos.length === 0) return '';
  const t = useTranslations(locale);
  const altSuffix = t.vectorLogoSuffix;
  const copySvgTitle = t.card.copySvg;
  const downloadSvgTitle = t.card.downloadSvg;
  const escCopyTitle = escapeHtml(copySvgTitle);
  const escDownloadTitle = escapeHtml(downloadSvgTitle);

  const out: string[] = new Array(logos.length);
  for (let i = 0; i < logos.length; i++) {
    const logo = logos[i];
    const loc = localizeLogo(logo, locale);
    const detailHref = escapeHtml(localePath(`/logo/${logo.slug}`, locale));
    const mainSrc = escapeHtml(svgUrl(logo.svgFile));
    const displayName = loc.displayName;
    const escDisplayName = escapeHtml(displayName);
    const escAlt = escapeHtml(`${displayName} ${altSuffix}`);
    const metaLine =
      loc.secondaryName && loc.secondaryName.toLowerCase() !== displayName.toLowerCase()
        ? loc.secondaryName
        : loc.localizedCategoryName;
    const escMetaLine = escapeHtml(metaLine);

    const seenColors = new Set<string>();
    let dotsHtml = '';
    const rawColors = [logo.brandColor, ...(logo.palette || [])];
    for (let c = 0; c < rawColors.length && seenColors.size < 4; c++) {
      const upper = rawColors[c].toUpperCase();
      if (!seenColors.has(upper)) {
        seenColors.add(upper);
        dotsHtml += `<span class="swatch-dot" style="background-color: ${escapeHtml(upper)}"></span>`;
      }
    }

    const hasDark = Boolean(logo.darkSvgFile);
    const loadingAttr = i < eagerCount ? 'eager' : 'lazy';
    const darkImgHtml = hasDark
      ? `<img src="${escapeHtml(svgUrl(logo.darkSvgFile!))}" alt="" aria-hidden="true" class="${IMG_CLASS} art-dark" loading="lazy" width="160" height="120" />`
      : '';

    const escId = escapeHtml(logo.id);
    const escSlug = escapeHtml(logo.slug);
    const escCopyAria = escapeHtml(`${copySvgTitle} · ${displayName}`);
    const escDownloadAria = escapeHtml(`${downloadSvgTitle} · ${displayName}`);
    const escDownloadName = escapeHtml(`${displayName}.svg`);

    out[i] =
      `<article class="logo-card group relative" data-id="${escId}" data-slug="${escSlug}">` +
      `<a href="${detailHref}" class="logo-card-link block overflow-hidden rounded-xl border border-border bg-surface">` +
      `<div class="logo-stage stage relative aspect-[4/3]">` +
      `<img src="${mainSrc}" alt="${escAlt}" class="${IMG_CLASS} art-light${hasDark ? ' has-dark' : ''}" loading="${loadingAttr}" width="160" height="120" />` +
      darkImgHtml +
      `</div>` +
      `<div class="flex items-center gap-2 px-3 py-2.5 min-w-0">` +
      `<div class="min-w-0 flex-1">` +
      `<h3 class="text-[13px] leading-5 font-medium text-text-primary truncate">${escDisplayName}</h3>` +
      `<p class="text-[11px] leading-4 text-text-muted truncate">${escMetaLine}</p>` +
      `</div>` +
      `<span class="flex -space-x-1 shrink-0" aria-hidden="true">${dotsHtml}</span>` +
      `</div>` +
      `</a>` +
      `<div class="card-actions absolute top-2 right-2 flex items-center gap-1">` +
      `<button type="button" class="copy-svg-action stage-action w-8 h-8 inline-flex items-center justify-center rounded-full cursor-pointer" data-slug="${escSlug}" data-tooltip="${escCopyTitle}" aria-label="${escCopyAria}">${COPY_ICON_14}</button>` +
      `<a href="${mainSrc}" download="${escDownloadName}" class="stage-action w-8 h-8 inline-flex items-center justify-center rounded-full" data-tooltip="${escDownloadTitle}" aria-label="${escDownloadAria}">${DOWNLOAD_ICON_14}</a>` +
      `</div>` +
      `</article>`;
  }

  return out.join('');
}

const FEATURED_MODAL_IDS = [
  'deepseek',
  'google',
  'github',
  'vue',
  'alipay',
  'bilibili',
  'docker',
  'baidufanyi',
  'taobao',
  'android',
  'python',
  'coze',
] as const;

let featuredCacheRevision: string | null = null;
const featuredGridHtmlByLocale = new Map<Locale, string>();

/** 获取全局搜索弹窗精选大厂网格 HTML（每种语言仅构建一次并随入库版本自动失效） */
export function getFeaturedModalGridHtml(locale: Locale = 'zh-CN'): string {
  const rev = getSeedRevision() ?? 'unseeded';
  if (featuredCacheRevision !== rev) {
    featuredCacheRevision = rev;
    featuredGridHtmlByLocale.clear();
  }
  const hit = featuredGridHtmlByLocale.get(locale);
  if (hit !== undefined) return hit;

  const itemsHtml: string[] = [];
  for (const id of FEATURED_MODAL_IDS) {
    const raw = getLogoSummaryBySlug(id, locale);
    if (!raw) continue;
    const logo = localizeLogo(raw, locale);
    const colors = getSafeBrandColors(logo.brandColor);
    const href = escapeHtml(localePath(`/logo/${logo.slug}`, locale));
    const src = escapeHtml(svgUrl(logo.svgFile));
    const style = escapeHtml(
      `--brand-color: ${logo.brandColor}; --brand-light: ${colors.light}; --brand-dark: ${colors.dark};`
    );
    itemsHtml.push(
      `<a href="${href}" class="modal-item flex items-center justify-between gap-2 p-2 rounded-md hover:bg-surface-2 group">` +
        `<div class="flex items-center gap-3 truncate">` +
        `<div class="w-10 h-10 rounded-md logo-viewport-bg flex items-center justify-center p-2 flex-shrink-0">` +
        `<img src="${src}" alt="" width="24" height="24" class="w-full h-full object-contain pointer-events-none" loading="lazy" decoding="async" />` +
        `</div>` +
        `<div class="truncate text-left">` +
        `<div class="brand-title-safe text-body-sm font-semibold truncate" style="${style}">${escapeHtml(logo.displayName)}</div>` +
        `<div class="text-caption text-text-muted truncate">${escapeHtml(logo.secondaryName)}</div>` +
        `</div>` +
        `</div>` +
        `<span class="text-[11px] text-text-muted flex-shrink-0">${escapeHtml(logo.localizedCategoryName)}</span>` +
        `</a>`
    );
  }

  const joined = itemsHtml.join('');
  featuredGridHtmlByLocale.set(locale, joined);
  return joined;
}
