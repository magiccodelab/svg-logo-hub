// 品牌资源的对外 URL 契约：页面、静态 SVG 与即时栅格图共用同一套生成规则。
// 约定：列表与 API 一律返回相对路径，由消费方（含 SKILL.md 与 MCP 文档）拼接站点域名。
import { localePath, type Locale } from '../i18n/config';
import type { LogoItem } from './types';

export interface LogoUrls {
  page: string;
  svg: string;
  png: string;
  jpg: string;
  webp: string;
}

export const RASTER_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'] as const;

export type RasterExtension = (typeof RASTER_EXTENSIONS)[number];

/**
 * 拼接静态 SVG 地址。
 * 必须用 encodeURI 保留 `library/...` 子目录斜杠，改用 encodeURIComponent 会让嵌套路径 404。
 */
export function svgUrl(svgFile: string): string {
  return `/logos/${encodeURI(svgFile)}`;
}

/** 品牌详情页的语言无关路径（不含语言前缀），hreflang 与 alternates 由它派生 */
export function logoPagePath(slug: string): string {
  return `/logo/${encodeURIComponent(slug)}`;
}

/** 资源地址：page 随语言带前缀（默认语言无前缀），矢量与栅格图与语言无关 */
export function buildLogoUrls(logo: Pick<LogoItem, 'slug' | 'svgFile'>, locale: Locale = 'zh-CN'): LogoUrls {
  const slug = encodeURIComponent(logo.slug);
  return {
    page: localePath(logoPagePath(logo.slug), locale),
    svg: svgUrl(logo.svgFile),
    png: `/logos/${slug}.png`,
    jpg: `/logos/${slug}.jpg`,
    webp: `/logos/${slug}.webp`,
  };
}

export function rasterContentType(ext: RasterExtension): string {
  if (ext === 'png') return 'image/png';
  if (ext === 'webp') return 'image/webp';
  return 'image/jpeg';
}

/**
 * 判断路径是否为即时栅格请求（/logos/{slug}.{png|jpg|jpeg|webp}）。
 * 只认带栅格扩展名的单段路径，静态 `/logos/x.svg` 与 `library/...` 不会命中。
 */
export function matchRasterPath(pathname: string): { slug: string; ext: RasterExtension } | null {
  const match = /^\/logos\/([^/]+)\.(png|jpe?g|webp)$/i.exec(pathname);
  if (!match) return null;

  let slug: string;
  try {
    slug = decodeURIComponent(match[1]);
  } catch {
    // 畸形百分号编码（如 /logos/%E0.png）：不当作栅格请求，交给静态资源与 404 处理
    return null;
  }

  return { slug, ext: match[2].toLowerCase() as RasterExtension };
}
